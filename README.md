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

课程总览、课程主页与标签索引共用 `mkdocs.yml` 中的课程顺序和标题。`hooks/catalog.py` 会收录对应课程目录中新增的非空笔记、独立网页、PDF 和 DOCX。添加课程时，把课程介绍页放在该课程导航的首项，紧接着列出笔记。发布更新时，先推送笔记库，再推送引用该版本的网站。

站内数学排版使用 Arithmatex 与本地 KaTeX 0.16.22。脚本、样式、WOFF2 字体和许可位于 `docs/assets/katex/`，来自同一版本的 npm 包。离线检查脚本验证站内路径大小写、锚点、公式脚本和索引覆盖。

## 图片和字体

日夜封面的桌面与竖屏 WebP 位于 `docs/images/cover-*.webp`。换图时同时更新这四个文件和 `docs/css/home.css` 里的小图占位。正文和导航图标由 `hooks/images.py` 在构建时生成预览图，正文灯箱仍链接原件。缺少 Pillow 时本地会使用原图。

站内使用 [霞鹜文楷屏幕版 v1.530](https://github.com/lxgw/LxgwWenKai-Screen/releases/tag/v1.530) 和 [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) 的拉丁字符，授权文件在 `docs/css/fonts/`。中文按首页和索引、其余页面分包，未收录的字使用设备字体。新增文章后如需补字，先完成上面的站点构建，再用 Node.js 22 和原版字体生成网页子集。日常构建无需 Node.js。

```sh
npm install --no-save --package-lock=false subset-font@2.10.0
node scripts/subset_wenkai.cjs "路径/LXGWWenKaiScreen.ttf"
python -m mkdocs build --strict
```
