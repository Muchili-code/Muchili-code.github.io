"""Check a built site offline, including URL case, anchors and note coverage."""

import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


ORIGIN = "https://muchili-code.github.io/"
CATALOG = "Tag/tag.html"


class Page(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.source = source
        self.ids = set()
        self.targets = set()
        self.errors = []
        self.has_math = False
        self.has_renderer = False

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if attr.get("id"):
            if attr["id"] in self.ids:
                self.errors.append(f"{self.source}: duplicate id {attr['id']}")
            self.ids.add(attr["id"])
        if tag == "a" and attr.get("name"):
            self.ids.add(attr["name"])
        if "arithmatex" in (attr.get("class") or "").split():
            self.has_math = True
        if tag == "script" and (attr.get("src") or "").endswith("javascripts/katex.js"):
            self.has_renderer = True

        keys = ["href", "src", "poster"]
        if tag == "object":
            keys.append("data")
        urls = [(attr.get(key) or "").strip() for key in keys]
        # A valid full-size src can mask a broken WebP preview in an ordinary link scan.
        if tag in ("img", "source") and attr.get("srcset") and "data:" not in attr["srcset"]:
            urls.extend(item.split()[0] for item in attr["srcset"].split(",") if item.strip())
        for href in urls:
            if not href or ("hreflang" in attr and href in ("#en", "#zh")):
                continue
            url = urlsplit(urljoin(ORIGIN + self.source, href))
            if url.hostname != urlsplit(ORIGIN).hostname:
                continue
            path = unquote(url.path).lstrip("/")
            if not path or path.endswith("/"):
                path += "index.html"
            self.targets.add((path, unquote(url.fragment)))


def check(root):
    files = {p.relative_to(root).as_posix() for p in root.rglob("*") if p.is_file()}
    pages = {}
    errors = []
    for src in sorted(files):
        if not src.endswith(".html"):
            continue
        page = pages[src] = Page(src)
        page.feed((root / src).read_text(encoding="utf-8-sig"))
        page.close()
        errors.extend(page.errors)
        if page.has_math and not page.has_renderer:
            errors.append(f"{src}: missing math renderer")

    for src, page in pages.items():
        for dest, fragment in sorted(page.targets):
            if dest not in files:
                errors.append(f"{src}: missing {dest}")
            elif dest in pages and fragment and not fragment.startswith(":~:"):
                if fragment not in pages[dest].ids:
                    errors.append(f"{src}: missing {dest}#{fragment}")

    if CATALOG not in pages:
        errors.append(f"Missing {CATALOG}, check the build directory")
    else:
        indexed = {dest for dest, _ in pages[CATALOG].targets}
        resources = {p for p in files if p.startswith("notes/") and
                     p.lower().endswith((".html", ".pdf", ".docx"))}
        for path in sorted(resources - indexed):
            errors.append(f"{CATALOG}: missing resource {path}")
        if not resources:
            errors.append("Missing course resources, check the docs/notes submodule")
        print(f"{len(resources & indexed)} of {len(resources)} course resources linked")

    count = sum(len(page.targets) for page in pages.values())
    print(f"{len(pages)} HTML files, {count} distinct local references, {len(errors)} errors")
    for error in errors:
        print(error)
    return bool(errors)


if __name__ == "__main__":
    sys.exit(check(Path(sys.argv[1] if len(sys.argv) > 1 else "site")))
