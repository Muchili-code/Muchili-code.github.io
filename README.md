# Muchili-code.github.io
>  我要建立第一个网站，这个网站用使用 mkdocs，之后还会建立其他的网站，不过风格应该不同，这些都是我的尝试

> [!NOTE]
>
> I'm a student in Zhejiang University. In the website I'll share some of my notes during my college life.

Welcome to [Muchili's Blog](https://muchili-code.github.io/). I welcome suggestions for the blog and recommendations for my [navigation site](https://muchili-code.github.io/Navigation/navigation.html).

![招牌照片](./docs/images/wallpaper_2.png)

<span style="font-size:2em; font-weight:bold;">心若有桃花源，何处不是水云间</span>

## 本地预览与检查

首次克隆时使用 `git clone --recurse-submodules`，让 `docs/notes` 与网站记录的 [College-Notes](https://github.com/Muchili-code/College-Notes) 版本一致。在网站根目录执行以下命令。

```sh
python -m pip install -r requirements.txt
python -m mkdocs build --strict
python scripts/check_site.py
python -m mkdocs serve
```

课程主页与标签共用 `mkdocs.yml` 中的课程顺序和标题。`hooks/catalog.py` 会收录对应课程目录中新增的非空笔记、独立网页、PDF 和 DOCX。添加课程时，把课程介绍页放在该课程导航的首项，紧接着列出笔记。发布更新时，先推送笔记库，再推送引用该版本的网站。

站内数学排版使用 Arithmatex 与本地 KaTeX 0.16.22。脚本、样式、WOFF2 字体和许可位于 `docs/assets/katex/`，来自同一版本的 npm 包。离线检查脚本验证站内路径大小写、锚点、公式脚本和索引覆盖。
