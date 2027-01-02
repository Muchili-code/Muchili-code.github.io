"""Build WebP previews without altering original files, and skip GLightbox on image-free pages."""
from hashlib import sha256
import html
from io import BytesIO
from pathlib import Path
import posixpath
import re
from urllib.parse import unquote, urlsplit

from mkdocs.plugins import event_priority

try:
    from PIL import Image, ImageOps
except ImportError:  # Older local MkDocs installs can still serve the original images.
    Image = None
    ImageOps = None

_SKIPPED_PREVIEWS = set()


def on_pre_build(*, config, **kwargs):
    _SKIPPED_PREVIEWS.clear()


@event_priority(-50)
def on_page_content(output, *, page, **kwargs):
    """Disable GLightbox asset injection on pages with no lightbox-wrapped images."""
    if "glightbox" not in page.meta:
        if not re.search(r"""class=(["'])[^"']*\bglightbox\b""", output):
            page.meta["glightbox"] = False
    return output


@event_priority(-100)
def on_post_page(output, *, page, config, **kwargs):
    root = Path(config.docs_dir).resolve()
    parent = posixpath.dirname(page.file.dest_uri)
    previews = Path(config.site_dir) / "assets" / "previews"

    def optimize(match):
        tag = match[0]
        src = re.search(r"""\ssrc=(["'])(.*?)\1""", tag, re.I)
        if not src or "srcset=" in tag:
            return tag
        url = urlsplit(html.unescape(src[2]))
        if url.netloc or url.scheme or not url.path.lower().endswith((".jpg", ".png", ".jpeg")):
            return tag
        path = (root / parent / unquote(url.path)).resolve()
        if not path.is_relative_to(root) or not path.is_file() or path.stat().st_size < 5000:
            return tag

        attrs = []
        if "loading=" not in tag:
            attrs.append('loading="lazy"')
        if "decoding=" not in tag:
            attrs.append('decoding="async"')
        if Image:
            data = path.read_bytes()
            try:
                image = Image.open(BytesIO(data))
            except OSError:
                return tag  # Unsupported file: retain the original URL and browser fallback.
            with image as raw_im:
                if getattr(raw_im, "is_animated", False):
                    return tag
                im = ImageOps.exif_transpose(raw_im)
                width_attr = re.search(r"""\swidth=(["']?)(\d+)\1""", tag, re.I)
                has_dims = re.search(r"\s(?:width|height)=", tag, re.I)
                if not has_dims:
                    attrs.append(f'width="{im.width}" height="{im.height}"')
                icon = 'class="icon-img"' in tag
                if icon:
                    cap = 80
                elif width_attr:
                    cap = min(1440, max(80, int(width_attr[2]) * 2))
                else:
                    cap = 1440
                # Preserve text in diagrams, especially coloured labels and thin lines.
                lossless = path.is_relative_to(root / "notes") and raw_im.format == "PNG"
                if lossless:
                    cap = im.width
                key = sha256(data).hexdigest()[:20]
                name = f"{key}-{cap}.webp"
                dest = previews / name
                if name not in _SKIPPED_PREVIEWS:
                    if not dest.exists():
                        previews.mkdir(parents=True, exist_ok=True)
                        work = im.copy()
                        if work.width > cap:
                            work.thumbnail((cap, work.height), Image.Resampling.LANCZOS)
                        work.save(dest, "WEBP", quality=85, method=4, lossless=lossless)
                    if dest.stat().st_size < len(data):
                        target = posixpath.relpath(f"assets/previews/{name}", parent)
                        attrs.append(f'srcset="{target} 1x"')
                    else:
                        dest.unlink(missing_ok=True)
                        _SKIPPED_PREVIEWS.add(name)
        return tag.replace("<img ", "<img " + " ".join(attrs) + " ", 1) if attrs else tag

    return re.sub(r"<img\s[^>]*>", optimize, output)
