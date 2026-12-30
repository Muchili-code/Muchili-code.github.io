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

<section class="profile-sheet" id="profile">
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
  <div class="journal-shortcuts" role="group" aria-label="首页快捷入口">
    <button type="button" id="show-recent" aria-controls="recent" aria-expanded="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg>最近更新
    </button>
    <button type="button" id="show-about" aria-controls="about" aria-expanded="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>关于我
    </button>
    <button type="button" id="show-statistics" aria-controls="statistics" aria-expanded="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v18h18M7 16l5-6 4 3 5-8m-5 0h5v5"/></svg>站点统计
    </button>
    <button type="button" id="show-recommend" aria-controls="recommend" aria-expanded="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/></svg>推荐阅读
    </button>
  </div>
  <div class="journal-drawer">
    <section id="recent" class="journal-panel" aria-labelledby="show-recent" hidden>
      <p>本页更新于 {{ git_revision_date_localized }}</p>
      <p>首页换上了海边手账，<a href="Tag/tag.html">课程笔记</a>也可以按课程、主题和资料类型筛选了。</p>
      <a href="changelog.html">查看完整更新记录 →</a>
    </section>
    <section id="about" class="journal-panel" aria-labelledby="show-about" hidden>
      <p>ZJU 本科 23 级 BMEer，喜欢阅读和钻研，正在摸索感兴趣的方向。</p>
      <p class="handwriting">Make BME Great Again！</p>
      <nav class="journal-contact" aria-label="关于我的链接">
        <a href="https://blog-of-eden.vercel.app/">我的博客 ↗</a>
        <a href="https://github.com/Muchili-code/College-Notes">ZJU 课程资料库 ↗</a>
        <a href="https://github.com/Muchili-code">GitHub ↗</a>
        <a href="mailto:2979568058@qq.com">我的邮箱 ↗</a>
      </nav>
    </section>
    <section id="statistics" class="journal-panel" aria-labelledby="show-statistics" hidden>
      <div class="journal-stats">
        <span><strong>{{ pages }}</strong> 个页面</span><span><strong>{{ words }}</strong> 个字</span>
        <span><strong>{{ codes }}</strong> 行代码</span><span><strong>{{ images }}</strong> 张图片</span>
      </div>
      <p>上次更新于 {{ git_revision_date_localized }}</p>
    </section>
    <section id="recommend" class="journal-panel" aria-labelledby="show-recommend" hidden>
      <nav class="journal-contact" aria-label="推荐阅读入口">
        <a href="Tag/tag.html">笔记纲要 →</a>
        <a href="Navigation/navigation.html">个人导航页 →</a>
        <a href="https://github.com/Muchili-code/College-Notes">ZJU 课程资料库 ↗</a>
      </nav>
      <!-- course-shelf -->
    </section>
  </div>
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

<section id="blog-info" class="paper-card blog-card" aria-labelledby="blog-heading">
  <h2 id="blog-heading" class="card-heading">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 16v5H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10M3 17h7m2-6 8-8 2 2-8 8-3 1Z"/></svg>
    Blog 信息
  </h2>
  <div class="blog-spread">
    <div class="blog-copy">
      <ul class="blog-facts">
        <li>这是我的<mark>笔记本</mark>，用来记录大学学习生活和一些个人感悟。<a href="https://blog-of-eden.vercel.app/">我的个人主页 ↗</a></li>
        <li><a href="changelog.html">上次更新</a> 于 {{ git_revision_date_localized }}</li>
        <li>本站共有 <b>{{ pages }}</b> 个页面，<b>{{ words }}</b> 个字，<b>{{ codes }}</b> 行代码，<b>{{ images }}</b> 张图片。</li>
      </ul>
      <div class="journal-plans" role="group" aria-label="我的计划与寄语">
        <input type="radio" id="plan-short" name="plan" checked>
        <label for="plan-short">短期计划</label>
        <input type="radio" id="plan-long" name="plan">
        <label for="plan-long">长期计划</label>
        <input type="radio" id="plan-words" name="plan">
        <label for="plan-words">对自己说的话</label>
        <div class="plan-pages">
          <p>好好学习，天天向上</p>
          <p>全面发展，屹立群山之巅！</p>
          <p>⭐ 星河璀璨，🚀 志凌九霄<br>放弃的理由可以有很多个，但是坚持的理由只要一个。</p>
        </div>
      </div>
    </div>
    <div class="journal-music">
      <div class="music-print">
        <img src="images/wallpaper_2.png" alt="窗边的少女与雨后的夜空" width="480" height="270" loading="lazy">
        <div class="music-caption">
          <h3>潮汐手记</h3>
          <span>原创钢琴曲 · 海边手账</span>
        </div>
        <audio controls preload="metadata" aria-label="潮汐手记" src="assets/audio/tide-journal.mp3"></audio>
        <div class="music-controls" hidden>
          <button class="music-toggle" type="button" aria-label="播放潮汐手记">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path class="play-shape" d="M6 4v16l14-8Z"/><path class="pause-shape" d="M5 4h5v16H5zm9 0h5v16h-5z"/></svg>
          </button>
          <span class="music-elapsed">0:00</span>
          <input type="range" min="0" max="60" step="0.1" value="0" aria-label="播放进度">
          <span class="music-duration">1:00</span>
          <button type="button" class="music-loop" aria-label="单曲循环" aria-pressed="false" title="单曲循环">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 2 4 4-4 4m4-4H7a4 4 0 0 0-4 4v2m6 10-4-4 4-4m-4 4h12a4 4 0 0 0 4-4v-2"/></svg>
          </button>
        </div>
      </div>
      <p><span>听听歌，舒缓一整天的疲惫！</span><a href="https://music.163.com/#/song?id=2089023383">网易云原曲 ↗</a></p>
    </div>
  </div>
</section>

<div class="journal-columns">
  <section class="paper-card">
    <h2 class="card-heading">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3zM14 10h4m-4 4h3M5 16a3.5 3.5 0 0 1 7 0"/><circle cx="8.5" cy="10" r="2.2"/></svg>
      About me
    </h2>
    <p>A college student in ZJU majoring in Biomedical Engineering.</p>
    <p>Optimistic ENFJ &amp; technical lover.</p>
    <p class="handwriting">Make BME Great Again！</p>
  </section>
  <section class="paper-card journal-collection">
    <h2 class="card-heading">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6.5 7 1-5 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-5 7-1Z"/></svg>
      我的收藏
    </h2>
    <a href="Navigation/navigation.html">我的个人导航站</a>
    <a href="link/index.html">我的大佬朋友们</a>
    <a href="https://blog-of-eden.vercel.app/">我的个人生活主页</a>
    <a href="indices/Site_Instruction/index.html">建站资料</a>
  </section>
  <section class="paper-card">
    <h2 class="card-heading">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5H4v16h16V5h-4M9 3h6v4H9zM8 13l3 3 5-6"/></svg>
      To Do List
    </h2>
    <ul class="journal-todos">
      <li>补充<del><a href="indices/College2/index.html">大二</a></del>的笔记</li>
      <li>优化首页的内容与排版形式<br><progress max="100" value="75" aria-label="首页排版进度"></progress>　75%</li>
      <li>调整大三的笔记排版</li>
    </ul>
  </section>
</div>

<figure class="journal-favorite">
  <h2>芳乃太美啦</h2>
  <img loading="lazy" src="images/朝武芳乃.png" alt="朝武芳乃眨眼的收藏插画" width="846" height="506">
  <figcaption>Ciallo～(∠・ω＜)⌒☆</figcaption>
</figure>
