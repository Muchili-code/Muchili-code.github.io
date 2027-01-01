导航页维护

修改网站或分类时，编辑 sites.json。每个分类包含 id、icon、title 和 sites，排列顺序同时决定侧栏和正文的顺序。分类 id 用于页面锚点，已发布的 id 建议保留。

每个站点填写 title（名称）、url（网址）、description（简述）和 icon（文件名）。图标文件放在 images/ 下。没有专用图标时，可填写 default.svg。图片缺失或无法加载时，页面显示站名首字。

navigation.md 是 MkDocs 的页面入口，对应 /Navigation/navigation.html。hooks/navigation.py 在构建时读取站点清单，用 overrides/partials/navigation.html 生成页面。分类标题、侧栏和手机分类条共用清单中的 icon。题记、快捷入口和按钮图形在模板中维护。

nav_style.css 控制布局和主题。首屏根据博客配色切换 images/west-lake-day.webp 和 images/west-lake-night.webp。换图时建议保留 3:1 的宽高比，把主要景物放在右侧三分之一区域，避开居中的题记和搜索框。

正文用分类标题、细线和留白分组。站点按列对齐，宽屏最多 7 列，常规手机 3 列。站名和简介自动换行。点击图标、文字或周围留白都能打开站点，按 Tab 可依次聚焦站点和收藏按钮。

浅色模式的天空渐变固定不动。images/ 下的 west-lake-mist.svg 绘制远山与薄雾，west-lake-water.svg 绘制柳岸、石桥、三潭印月与湖面日光，west-lake-boat.svg 绘制篷船与倒影。石桥、石塔和湖面反光与夜景的位置相对应。

向下滚动时远山缓慢下移，湖面约以两倍速度下移，小舟向左下方行进，回滚时沿原路返回。视差幅度在 nav_style.css 的 .nav-lake 和两个伪元素上调节。小舟图层取原画的右下局部，倒影和水纹随船一起移动。

夜间沿用同一套湖景视差。images/ 下的 west-lake-night-hills.svg 绘制山影与薄雾，west-lake-night-water.svg 绘制石桥、三潭印月和湖面，west-lake-night-boat.svg 绘制小舟、渔灯和倒影。桌面端滚过首屏后，月牙在水面银光上方渐显。月牙和银光的横向位置均对应原画的 x=1180。

夜间星空由 CSS 中的内嵌 SVG 和渐变组成。两层星空都在湖景后方，避免星点穿过山脊。桌面端每向下滚动 100 像素，远层下移 7 像素，近层下移 18 像素。通过 nav_style.css 中两个 --drift 值调节比例。

日夜湖景与星空共用 nav_script.js 的滚动监听。湖景按滚动进度移动，短列表按至少两屏的行程计算，避免筛选后小舟移动过快。宽度小于 500 像素、主要使用触摸操作或启用减少动态效果时，背景保持静止，月牙只出现在首屏插画里。

nav_script.js 在浏览器内按站名、简介、分类和域名筛选，多个关键词用空格分隔。按 Ctrl+K（Mac 上为 ⌘K）聚焦搜索，按 ↓ 选中第一项，回车打开，Esc 清空。顶部博客搜索仍用于全站检索。

点击站点图标右上角的星标可收藏或取消收藏。已收藏的站点会显示金星。侧栏和手机分类条的「我的收藏」按原分类展示收藏，再点一次恢复全部。点击任意分类会退出收藏并跳转至相应分组。

收藏按网址保存在当前浏览器的 localStorage 中，键为 muchili.nav.favorites。首次收藏时会提示保存范围。没有账号同步，清除站点数据会删除收藏。协议、域名或端口不同的页面各自保存，本机预览中的收藏不会出现在正式站点。

桌面侧栏用短竖线和文字颜色提示当前分类。折叠时图标留在原位，文字随栏宽变化淡出。拖动上下边缘可调节高度，点击恢复按钮可重置高度。侧栏偏好沿用 sidebarState、sidebarTop 和 sidebarBottom。视口宽度不超过 840 像素时，分类改为横向排列，当前分类用下划线标记。

download_icons.py 可按 OtherSite.json 单独下载图标。
