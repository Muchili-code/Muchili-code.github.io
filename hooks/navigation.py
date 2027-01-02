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


def _iter_group_sites(group):
    if "subgroups" in group:
        for subgroup in group.get("subgroups", ()):
            yield from subgroup.get("sites", ())
    else:
        yield from group.get("sites", ())


# Render before the statistics plugin counts the page's words.
@event_priority(50)
def on_page_markdown(markdown, *, page, **kwargs):
    if page.file.src_uri not in ("Navigation/navigation.md", "research/index.md"):
        return

    data_file = Path(__file__).resolve().parents[1] / "docs" / "Navigation" / "sites.json"
    categories = json.loads(data_file.read_text(encoding="utf-8"))
    if page.file.src_uri == "research/index.md":
        research_group = next((g for g in categories if g.get("id") == "cat-research"), None)
        sites = list(_iter_group_sites(research_group)) if research_group else []
        links = [f"- [{s['title']}]({s['url']}) · {s['description']}" for s in sites]
        links.append("\n[回到导航站](../Navigation/navigation.md#cat-research)")
        return markdown.replace("<!-- research-sites -->", "\n".join(links))

    # Guard against missing or corrupt local icon files so cards degrade to letter badges.
    for group in categories:
        for site in _iter_group_sites(group):
            icon_name = site.get("icon")
            if not icon_name:
                site["icon"] = None
                continue
            icon = data_file.parent / "images" / icon_name
            if not icon.is_file():
                site["icon"] = None
            elif icon.suffix.lower() != ".svg":
                with icon.open("rb") as file:
                    start = file.read(64).lstrip()
                if not start or start.startswith(b"<"):
                    site["icon"] = None
    navigation = TEMPLATES.get_template("navigation.html").render(categories=categories)
    return f"{markdown}\n\n{navigation}"
