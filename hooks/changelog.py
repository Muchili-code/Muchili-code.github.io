"""Lightweight MkDocs hook replacing mkdocs-changelog-plugin.

Keeps 100% compatibility with docs/changelog.yml and docs/changelog.md
(`changelog: True` frontmatter + `{{ YYYY }}` placeholders) without
polluting every page with global CSS or overwriting docs/css/timeline.css.
"""

from pathlib import Path
import re

from jinja2 import Environment, FileSystemLoader, StrictUndefined
from mkdocs.plugins import event_priority
import yaml

REPO_ROOT = Path(__file__).resolve().parents[1]
CHANGELOG_DATA = REPO_ROOT / "docs" / "changelog.yml"
TEMPLATES = Environment(
    loader=FileSystemLoader(REPO_ROOT / "overrides" / "partials"),
    autoescape=True,
    trim_blocks=True,
    lstrip_blocks=True,
    undefined=StrictUndefined,
)


def _load_sections():
    if not CHANGELOG_DATA.is_file():
        return {}
    raw = yaml.safe_load(CHANGELOG_DATA.read_text(encoding="utf-8")) or []
    sections = {}
    for year_block in raw:
        if not isinstance(year_block, dict):
            continue
        for year, entries in year_block.items():
            items = []
            for entry in entries or ():
                if not isinstance(entry, dict):
                    continue
                for date, change_list in entry.items():
                    changes = []
                    for change in change_list or ():
                        if not isinstance(change, dict):
                            continue
                        for kind, content in change.items():
                            if isinstance(content, dict):
                                text = str(content.get("text", ""))
                                href = content.get("href")
                            else:
                                text = str(content)
                                href = None
                            changes.append({"type": str(kind), "text": text, "href": href})
                    items.append({"time": str(date), "changes": changes})
            sections[str(year)] = items
    return sections


@event_priority(50)
def on_page_markdown(markdown, *, page, **kwargs):
    if not page.meta.get("changelog"):
        return markdown

    sections = _load_sections()
    template = TEMPLATES.get_template("changelog.html")

    for year, items in sections.items():
        rendered = template.render(items=items)
        pattern = r"\{\{\s*" + re.escape(year) + r"\s*\}\}"
        markdown = re.sub(pattern, lambda _m, html=rendered: html, markdown, flags=re.IGNORECASE)

    return markdown
