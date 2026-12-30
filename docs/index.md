---
title: 慕迟离的笔记本
author: Muchili
date: "2025-07-31"
description: 浙江大学生物医学工程本科生慕迟离的作品、课程笔记与个人收藏。
template: home.html
statistics: true
comments: true
glightbox: false
hide:
  - statistics
  - navigation
  - toc
---

<div class="journal-meta">
  <span>我的手账 <i>Muchili’s journal</i></span>
  <span>本站已运行 <time id="site-age" datetime="2024-10-28T00:00:00+08:00">自 2024 年 10 月 28 日起</time></span>
</div>

<section class="profile-sheet" id="about">
  <div class="profile-spread">
    <div class="profile-copy">
      <div class="journal-signature">
        <img src="images/kuma.png" width="68" height="68" alt="小熊头像">
        <div>
          <h2>嗨，我是<mark>慕迟离</mark>！</h2>
          <span>ZJU ’23　·　Biomedical Engineering</span>
        </div>
      </div>
      <p>浙大生物医学工程本科生，正在摸索感兴趣的方向（似乎没有感兴趣的方向，maybe 较为浑噩）。平时喜欢阅读和钻研。纯天然牛马体质人，欢迎找我~</p>
      <p>这是我的<mark>笔记本</mark>，基于 MkDocs Material 搭建，记录大学生活、课程笔记和一些个人感悟。</p>
      <nav class="journal-contact" aria-label="个人链接">
        <a href="https://blog-of-eden.vercel.app/">生活博客 ↗</a>
        <a href="https://github.com/Muchili-code">GitHub ↗</a>
        <a href="mailto:2979568058@qq.com">给我写信 ↗</a>
      </nav>
    </div>
    <figure>
      <img src="images/wallpaper_3.png" alt="伸出双手的蓝发少女插画" width="480" height="280">
      <figcaption>Make BME Great Again!　✧</figcaption>
    </figure>
  </div>
  <nav class="journal-shortcuts" aria-label="首页快捷入口">
    <a href="#recent">◷　最近更新</a>
    <a href="#about">☺　关于我</a>
    <a href="#statistics">▥　站点统计</a>
    <a href="#recommend">☆　推荐阅读</a>
  </nav>
</section>

<section id="projects">
  <h2 class="journal-title">我的作品 <i>My works</i></h2>
  <div class="projects">
    <a href="relay/index.html">
      <div><svg width="60" height="60" viewBox="0 0 64 64" fill="none" stroke="#334959" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M22 7h18m-15 1v15L10 48q-4 9 5 9h33q8 0 5-8L37 23V8" fill="#d3edf9"/><path d="M19 36q6-4 13 0t12-1l8 15q2 5-4 5H15q-5 0-3-5z" fill="#64cbb0"/><circle cx="25" cy="45" r="3" fill="white"/><circle cx="33" cy="30" r="2"/><path d="M47 14l3 6 5 2-5 2-3 6-2-6-6-2 6-2z" fill="#ffce6b"/></svg><div><i>AI Lab</i><h3>慕迟离的 AI 小站</h3></div></div>
      <p>在一个地方比较模型、查阅接口文档，接入常用的 AI 服务。</p>
    </a>
    <a href="Navigation/navigation.html">
      <div><svg width="60" height="60" viewBox="0 0 64 64" fill="none" stroke="#334959" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><circle cx="31" cy="33" r="25" fill="#a4d7ef"/><circle cx="31" cy="33" r="19" fill="#fffbef"/><path d="m19 46 8-18 17-8-8 17Z" fill="#fe997d"/><path d="m19 46 8-18 9 9Z" fill="#91bbd8"/><path d="M31 14v3m0 32v3M12 33h3m32 0h3"/></svg><div><i>Bookmarks</i><h3>个人导航站</h3></div></div>
      <p>把读论文、写代码和日常上网用得最多的站点分门别类。</p>
    </a>
    <a href="Tag/tag.html">
      <div><svg width="60" height="60" viewBox="0 0 64 64" fill="none" stroke="#334959" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="m7 16 39-9 9 39-40 10z" fill="#ecb984"/><path d="m13 16 38-6 5 40-37 6z" fill="#fffaf0"/><path d="M12 15h41v42H12z" fill="#8ab8f6"/><path d="M20 15v42M8 22h8M8 30h8M8 38h8M8 46h8"/><path d="M26 23h21v12H26z" fill="white"/><path d="M30 29h13M39 57v-9h6v9l-3-2z" fill="#f8a396"/></svg><div><i>College Notes</i><h3>大学课程笔记</h3></div></div>
      <p>从数据结构到医学成像，整理上课时的笔记、复习提纲和历年题解。</p>
    </a>
  </div>
</section>

<section id="recommend">
  <h2 class="journal-title">推荐阅读 <i>Reading</i></h2>
  <!-- course-shelf -->
  <nav class="journal-contact" aria-label="更多学习资料">
    <a href="Tag/tag.html">笔记纲要</a>
    <a href="Navigation/navigation.html">个人导航页</a>
    <a href="https://github.com/Muchili-code/College-Notes">ZJU 课程资料库 ↗</a>
  </nav>
</section>

<section id="statistics">
  <h2 class="journal-title">Blog 信息 <i>About this blog</i></h2>
  <div class="journal-stats">
    <span><strong>{{ pages }}</strong> 个页面</span><span><strong>{{ words }}</strong> 个字</span>
    <span><strong>{{ codes }}</strong> 行代码</span><span><strong>{{ images }}</strong> 张图片</span>
  </div>
  <div class="journal-columns">
    <div id="recent">
      <h3>最近更新</h3>
      <p>本页更新于 {{ git_revision_date_localized }}</p>
      <a href="changelog.html">查看更新记录 →</a>
    </div>
    <div>
      <h3>About me</h3>
      <p>A college student in ZJU majoring in Biomedical Engineering.<br>Optimistic ENFJ &amp; technical lover.</p>
    </div>
    <div>
      <h3>听听歌</h3>
      <p>舒缓一整天的疲惫！</p>
      <a href="https://music.163.com/#/song?id=2089023383">♫　在网易云音乐打开 ↗</a>
    </div>
  </div>
  <div class="journal-columns">
    <div>
      <h3>写给自己</h3>
      <p>短期计划　好好学习，天天向上</p>
      <p>长期计划　全面发展，屹立群山之巅！</p>
      <p class="handwriting">⭐ 星河璀璨，🚀 志凌九霄<br>放弃的理由可以有很多个，但是坚持的理由只要一个。</p>
    </div>
    <div class="journal-collection">
      <h3>我的收藏</h3>
      <a href="Navigation/navigation.html">我的个人导航站</a>
      <a href="link/index.html">我的大佬朋友们</a>
      <a href="https://blog-of-eden.vercel.app/">我的个人生活主页</a>
      <a href="indices/Site_Instruction/index.html">建站资料</a>
    </div>
    <div>
      <h3>To Do List</h3>
      <p>□　补充<del><a href="indices/College2/index.html">大二</a></del>的笔记</p>
      <p>□　优化首页的内容与排版形式</p>
      <progress max="100" value="75" aria-label="首页排版进度"></progress>　75%
      <p>□　调整大三的笔记排版</p>
    </div>
  </div>
</section>

<figure class="journal-favorite">
  <h2>芳乃太美啦</h2>
  <img loading="lazy" src="images/朝武芳乃.png" alt="朝武芳乃眨眼的收藏插画" width="846" height="506">
  <figcaption>Ciallo～(∠・ω＜)⌒☆</figcaption>
</figure>
