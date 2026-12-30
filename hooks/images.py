"""Build WebP previews without altering original files or lightbox targets."""
from hashlib import sha256
import html
from io import BytesIO
from pathlib import Path
import posixpath
import re
from urllib.parse import unquote, urlsplit

from mkdocs.plugins import event_priority

try:
    from PIL import Image
except ImportError:  # Older local MkDocs installs can still serve the original images.
    Image = None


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
            with image as im:
                if getattr(im, "is_animated", False):
                    return tag
                if not re.search(r"\s(?:width|height)=", tag):
                    attrs.append(f'width="{im.width}" height="{im.height}"')
                icon = 'class="icon-img"' in tag
                cap = 80 if icon else 1440
                if path.name == "wallpaper_3.png" or path.name == "wallpaper_2.png":
                    cap = 1000
                # Preserve text in diagrams, especially coloured labels and thin lines.
                lossless = path.is_relative_to(root / "notes") and im.format == "PNG"
                if lossless:
                    cap = im.width
                key = sha256(data).hexdigest()[:20]
                name = f"{key}-{cap}.webp"
                dest = previews / name
                if not dest.exists():
                    previews.mkdir(parents=True, exist_ok=True)
                    if im.width > cap:
                        im.thumbnail((cap, im.height), Image.Resampling.LANCZOS)
                    im.save(dest, "WEBP", quality=85, method=4, lossless=lossless)
                if dest.stat().st_size < len(data):
                    target = posixpath.relpath(f"assets/previews/{name}", parent)
                    attrs.append(f'srcset="{target} 1x"')
        return tag.replace("<img ", "<img " + " ".join(attrs) + " ", 1) if attrs else tag

    return re.sub(r"<img\s[^>]*>", optimize, output)
