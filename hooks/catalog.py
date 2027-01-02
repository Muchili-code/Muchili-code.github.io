"""Use MkDocs' course navigation for the course pages and searchable index."""

import posixpath
import re
from pathlib import Path, PurePosixPath
from urllib.parse import quote

from jinja2 import Environment, FileSystemLoader, StrictUndefined
from mkdocs.exceptions import PluginError
from mkdocs.plugins import event_priority

TEMPLATES = Environment(
    loader=FileSystemLoader(Path(__file__).resolve().parents[1] / "overrides" / "partials"),
    autoescape=True,
    undefined=StrictUndefined,
    trim_blocks=True,
    lstrip_blocks=True,
)
REPOSITORY = "https://github.com/Muchili-code/College-Notes"
TOPICS = {
    "编程语言": r"Java|编程|语法|汇编|正则|关键字|设计模式|程序|Web",
    "算法与结构": r"数据结构|查找|数组|图像分割|排序|树|链表|线性表|栈|队列",
    "信号与图像": r"图像|形态学|滤波|频域|变换|Fourier|配准|分割",
    "医学成像": r"医学成像|(?<![a-z])(?:CT|PET|MRI|SPECT)(?![a-z])|超声|光学",
    "硬件与系统": r"ARM|嵌入式|存储器|Linux|操作系统|传感|检测",
    "测量与统计": r"误差|测量|回归|最小二乘|传感|检测|动态测试",
    "机器学习": r"特征提取|神经网络|聚类",
}
courses = []
by_note = {}


def _targets(items):
    for item in items:
        if isinstance(item, str):
            yield PurePosixPath(item).stem, item
        else:
            for label, target in item.items():
                if isinstance(target, list):
                    yield from _targets(target)
                else:
                    yield str(label), target


def _entry(title, src, course, files):
    file = files.get_file_from_path(src)
    if not file:
        raise PluginError(f"Missing course resource: {src}")
    path = PurePosixPath(src)
    suffix = path.suffix.lower()
    if suffix in (".pdf", ".docx"):
        kind = suffix[1:].upper()
    elif suffix == ".html":
        kind = "网页"
    elif "历年卷" in src:
        kind = "历年卷"
        if "历年卷" not in title:
            title += " 历年卷解答" if "解答" in src else " 历年卷"
    elif re.search("复习|提纲|exam", title + path.stem, re.I):
        kind = "复习提纲"
    else:
        kind = "笔记"
    topics = [name for name, pattern in TOPICS.items()
              if re.search(pattern, course + " " + title, re.I)]
    number = re.match(r"^(\d+(?:-\d+)?)\.\s*", title)
    kinds = [kind]
    if kind in ("PDF", "DOCX"):
        if "历年卷" in src:
            kinds.append("历年卷")
        elif "复习" in title:
            kinds.append("复习提纲")
    return dict(title=title, dest=file.dest_uri, kind=kind, kinds=kinds, topics=topics,
                chapter=number[1] if number else "",
                label=title[number.end():] if number else title,
                download=kind in ("PDF", "DOCX"))


def _chapter_order(path):
    return re.sub(r"\d+", lambda match: match.group().zfill(8), path.casefold())


def _years(sections):
    # Recognise the year landing page, independent of the tab name and nesting.
    for section in sections:
        if not isinstance(section, dict):
            continue
        for label, items in section.items():
            if not isinstance(items, list) or not items:
                continue
            if isinstance(items[0], str) and re.fullmatch(r"indices/College\d+/index\.md", items[0]):
                yield label, items
            else:
                yield from _years(items)


def on_nav(nav, *, config, files):
    courses.clear()
    by_note.clear()
    for grade, children in _years(config.nav):
        year_index = files.get_file_from_path(children[0])
        if not year_index:
            continue
        for child in children[1:]:
            if not isinstance(child, dict):
                continue
            title, items = next(iter(child.items()))
            targets = list(_targets(items))
            if len(targets) < 2:
                continue
            index, *links = targets
            index_file = files.get_file_from_path(index[1])
            if not index_file:
                continue
            prefix = "/".join(links[0][1].split("/")[:3]) + "/"
            course = dict(name=title, year=grade, year_dest=year_index.dest_uri,
                          index=index[1], dest=index_file.dest_uri, entries=[])
            listed = dict((src, label) for label, src in links)
            # Keep curated navigation order. Append new chapters and downloadable
            # files under this course even before they receive a custom label.
            extras = {}
            for f in files:
                if not f.src_uri.startswith(prefix) or f.src_uri in listed:
                    continue
                p = PurePosixPath(f.src_uri)
                if p.suffix.lower() not in (".md", ".pdf", ".docx", ".html"):
                    continue
                if p.suffix.lower() == ".md" and not f.content_string.strip():
                    continue
                extras[f.src_uri] = p.stem
            # File names such as 10.排序 belong after 9.查找.
            for src in sorted(extras, key=_chapter_order):
                listed[src] = extras[src]
            for src, label in listed.items():
                entry = _entry(label, src, title, files)
                course["entries"].append(entry)
                by_note[src] = course
            courses.append(course)
    if not courses:
        raise PluginError("No courses found in the site navigation")


def _section_links(page):
    # Navigation and landing pages always use the same titles and destinations.
    for item in page.parent.children:
        if item is page:
            continue
        pages = item.children if item.is_section else [item]
        pages = [child for child in pages if child.is_page]
        if not pages:
            continue
        first, *rest = pages
        yield dict(title=item.title, dest=first.file.dest_uri, pages=rest)


# Remove the leading marker before the statistics plugin inserts reading time.
@event_priority(50)
def on_page_markdown(markdown, *, page, **kwargs):
    if page.file.src_uri.startswith("notes/"):
        # The Material sidebar supplies the table of contents.
        return re.sub(r"(?i)\A((?:\s*#[^\n]*\n)?\s*)\[toc\][ \t]*(?=\n|$)", r"\1", markdown)


def on_page_content(html, *, page, **kwargs):
    src = page.file.src_uri

    def link(dest):
        return quote(posixpath.relpath(dest, posixpath.dirname(page.file.dest_uri)))

    def render(name, **data):
        return TEMPLATES.get_template(name).render(link=link, repository=REPOSITORY, **data)

    if "<!-- section-index -->" in html:
        return html.replace("<!-- section-index -->",
                            render("section-index.html", sections=_section_links(page)))
    if src == "indices/index.md":
        return html.replace("<!-- course-overview -->", render("courses.html", courses=courses))
    if src == "Tag/tag.md":
        entries = [e for c in courses for e in c["entries"]]
        return html + render(
            "catalog.html", courses=courses, topics=list(TOPICS), total=len(entries),
            kinds=list(dict.fromkeys(k for e in entries for k in e["kinds"])), filters=True,
        )
    if src == "index.md":
        return html.replace("<!-- course-shelf -->", render("shelf.html", courses=courses))
    if src in by_note:
        course = by_note[src]
        return render("note-links.html", course=course, source=quote(src.removeprefix("notes/"))) + html
    if "<!-- course-directory -->" in html:
        course = next((c for c in courses if c["index"] == src), None)
        if course is not None:
            listing = render("catalog.html", courses=[course], filters=False)
            return html.replace("<!-- course-directory -->", listing)
