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
    if path.suffix in (".pdf", ".docx"):
        kind = path.suffix[1:].upper()
    elif path.suffix == ".html":
        kind = "网页"
    elif "历年卷" in src:
        kind = "历年卷"
        title += " 历年卷解答" if "解答" in src else " 历年卷"
    elif re.search("复习|提纲|exam", title + path.stem, re.I):
        kind = "复习提纲"
    else:
        kind = "笔记"
    topics = [name for name, pattern in TOPICS.items()
              if re.search(pattern, course + " " + title, re.I)]
    return dict(title=title, dest=file.dest_uri, kind=kind, topics=topics,
                download=kind in ("PDF", "DOCX"))


def _chapter_order(path):
    return re.sub(r"\d+", lambda match: match.group().zfill(8), path.casefold())


def on_nav(nav, *, config, files):
    courses.clear()
    by_note.clear()
    for section in config.nav:
        for grade, children in section.items():
            if not isinstance(children, list) or "College" not in grade:
                continue
            for child in children:
                if not isinstance(child, dict):
                    continue
                title, items = next(iter(child.items()))
                index, *links = list(_targets(items))
                index_file = files.get_file_from_path(index[1])
                if not links or not index_file:
                    continue
                prefix = "/".join(links[0][1].split("/")[:3]) + "/"
                course = dict(name=title, year="大二" if "College 2" in grade else "大三",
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

    if src == "Tag/tag.md":
        entries = [e for c in courses for e in c["entries"]]
        return html + render(
            "catalog.html", courses=courses, topics=list(TOPICS), total=len(entries),
            kinds=list(dict.fromkeys(e["kind"] for e in entries)), filters=True,
        )
    if src == "index.md":
        return html.replace("<!-- course-shelf -->", render("shelf.html", courses=courses))
    if src in by_note:
        course = by_note[src]
        return render("note-links.html", course=course, source=quote(src[6:])) + html
    if "<!-- course-directory -->" in html:
        course = next(c for c in courses if c["index"] == src)
        listing = render("catalog.html", courses=[course], filters=False)
        return html.replace("<!-- course-directory -->", listing)
