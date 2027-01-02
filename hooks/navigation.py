import json
from pathlib import Path

from jinja2 import Environment, FileSystemLoader, StrictUndefined
from mkdocs.plugins import event_priority


TEMPLATES = Environment(
    loader=FileSystemLoader(Path(__file__).resolve().parents[1] / "overrides" / "partials"),
    autoescape=True,
    trim_blocks=True,
    lstrip_blocks=True,
    undefined=StrictUndefined,
)


# Render before the statistics plugin counts the page's words.
@event_priority(50)
def on_page_markdown(markdown, *, page, **kwargs):
    if page.file.src_uri not in ("Navigation/navigation.md", "research/index.md"):
        return

    data_file = Path(__file__).resolve().parents[1] / "docs" / "Navigation" / "sites.json"
    categories = json.loads(data_file.read_text(encoding="utf-8"))
    if page.file.src_uri == "research/index.md":
        sites = next(group["sites"] for group in categories if group["id"] == "cat-research")
        links = [f"- [{s['title']}]({s['url']}) · {s['description']}" for s in sites]
        links.append("\n[回到导航站](../Navigation/navigation.md#cat-research)")
        return markdown.replace("<!-- research-sites -->", "\n".join(links))
    # Some older downloads contain a 404 response or no bytes despite their .png suffix.
    for group in categories:
        buckets = group.get("subgroups") or [group]
        for bucket in buckets:
            for site in bucket.get("sites", ()):
                icon = data_file.parent / "images" / site["icon"]
                if not icon.is_file():
                    site["icon"] = None
                elif icon.suffix.lower() != ".svg":
                    with icon.open("rb") as file:
                        start = file.read(64).lstrip()
                    if not start or start.startswith(b"<"):
                        site["icon"] = None
    navigation = TEMPLATES.get_template("navigation.html").render(categories=categories)
    return f"{markdown}\n\n{navigation}"
