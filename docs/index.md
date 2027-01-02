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
    <a href="relay/index.html" target="_blank" rel="noopener">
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

<section id="blog-info" class="journal-book" aria-labelledby="blog-heading">
  <div class="book-spread">
    <div class="book-gutter" aria-hidden="true"></div>
    <div class="book-story">
      <div class="book-heading">
        <h2 id="blog-heading"><svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><rect x="5" y="3" width="19" height="22" rx="3" fill="var(--fill)"/><path d="M10 3v22M3 8h4m-4 6h4m-4 6h4M14 9h6m-6 4h4"/><path d="M13 3v5l2.5-1L18 8V3Z" fill="var(--accent)"/></svg><span>Blog 信息</span></h2>
        <a class="book-updated" href="changelog.html"><span class="book-updated-label">上次更新</span> <span class="book-date">{{ git_revision_date_localized }}</span></a>
      </div>
      <div class="book-text">
        <p>这是我的<mark>笔记本</mark>，用来记录大学<span class="book-phrase">学习生活</span>和一些<span class="book-phrase">个人感悟。</span> <a href="https://blog-of-eden.vercel.app/">我的个人主页 <svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M7 21 21 7M8 7h13v13"/></svg></a></p>
      </div>
      <dl class="book-totals">
        <div>
          <dt><svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><rect x="4" y="6" width="16" height="19" rx="2" fill="var(--fill)"/><path d="M8 3h10l6 6v11a2 2 0 0 1-2 2H8Z" fill="var(--back)"/><path d="M18 3v6h6m-12 4h8m-8 4h5"/></svg>页面</dt>
          <dd>{{ pages }}</dd>
        </div>
        <div>
          <dt><svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="m4 24 2-8 14-14q5 1 6 6L12 22Z" fill="var(--fill)"/><path d="m6 16 6 6-8 2Z" fill="var(--back)"/><path d="m16 6 6 6M9 19l10-10m-5 15h10"/></svg>字数</dt>
          <dd>{{ words }}</dd>
        </div>
        <div>
          <dt><svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><rect x="2.5" y="4" width="23" height="20" rx="2.5" fill="var(--fill)"/><path d="M3 10h22M6 7h.2m3 0h.2m.5 7L7 17l3 3m8-6 3 3-3 3m-3-7-2 8"/></svg>代码行</dt>
          <dd>{{ codes }}</dd>
        </div>
        <div>
          <dt><svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><rect x="3" y="4" width="22" height="20" rx="3" fill="var(--fill)"/><circle cx="18" cy="10" r="2" fill="var(--accent)"/><path d="m3 19 7-7 6 7 4-3 5 5-2 3H5l-2-2Z" fill="var(--back)"/></svg>图片</dt>
          <dd>{{ images }}</dd>
        </div>
      </dl>
      <div class="book-plans">
        <div class="book-tabs" role="tablist" aria-label="计划与寄语">
          <button role="tab" id="plan-short" aria-selected="false" tabindex="-1" aria-controls="short-note" type="button">短期计划</button>
          <button role="tab" id="plan-long" aria-selected="false" tabindex="-1" aria-controls="long-note" type="button">长期计划</button>
          <button role="tab" id="plan-words" aria-selected="true" aria-controls="personal-note" type="button">对自己说的话</button>
        </div>
        <div class="book-pad">
          <div class="book-words">
            <p role="tabpanel" tabindex="0" id="short-note" aria-labelledby="plan-short" hidden>好好学习，天天向上</p>
            <p role="tabpanel" tabindex="0" id="long-note" aria-labelledby="plan-long" hidden>全面发展，屹立群山之巅！</p>
            <p role="tabpanel" tabindex="0" id="personal-note" aria-labelledby="plan-words"><strong><svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 2.5 17 11l8 3-8 3-3 8.5-3-8.5-8-3 8-3Z" fill="var(--accent)"/></svg> 星河璀璨，志凌九霄</strong><br><span class="book-phrase">放弃的理由可以有很多个，</span><span class="book-phrase">但是坚持的理由只要一个。</span></p>
            <svg class="book-plane" aria-hidden="true" viewBox="0 0 136 57" fill="none">
              <path d="M2 47q25 13 48-8c21-21-13-28-15-12s47 16 64-5" stroke="currentColor" stroke-width="1.7" stroke-dasharray="4 5" stroke-linecap="round"/>
              <path d="M92 17 132 3 115 37 108 24 99 29 101 22Z" fill="#c0e6f6" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              <path d="M99 29 106 21 132 3 101 22m5-1 9 16" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
    <div class="book-rings" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="journal-music">
      <figure class="book-print">
        <button class="book-print-inner" type="button" aria-label="放大窗边插画" aria-haspopup="dialog" aria-controls="journal-photo-view">
          <img loading="lazy" src="images/wallpaper_2.png" width="480" height="270" alt="窗边的少女与雨后的夜空">
          <span class="book-zoom" aria-hidden="true"><svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="m18 18 7 7M12 8v8m-4-4h8"/></svg></span>
        </button>
        <figcaption>听听歌，舒缓一整天的疲惫！<span class="book-stars" aria-hidden="true">✧</span></figcaption>
        <svg class="book-stamp" aria-hidden="true" viewBox="0 0 108 92" fill="none" stroke="currentColor" stroke-linecap="round">
          <g transform="rotate(-16 60 47)">
            <circle cx="62" cy="46" r="38" stroke-width="2.5"/><circle cx="62" cy="46" r="33" stroke-width="1.2" stroke-dasharray="2 2.5"/>
            <g fill="currentColor" stroke="none" text-anchor="middle" font-family="Georgia,serif" font-weight="bold"><text x="62" y="27" font-size="9" letter-spacing="1">Z J U</text><text x="62" y="69" font-size="8" letter-spacing="1">MUCHILI</text></g>
            <path d="M46 52h31l-5 6H52z M60 50V31L48 48h12M64 32v16h12z" stroke-width="1.7"/>
            <path d="M0 35q6-5 14 0t13 0 12 0M1 42q6-5 14 0t13 0 12 0M2 49q6-5 14 0t13 0 12 0" stroke-width="2"/>
          </g>
        </svg>
      </figure>
      <div class="book-audio">
        <audio controls preload="none" aria-label="潮汐手记，原创钢琴曲" src="assets/audio/tide-journal.mp3"></audio>
        <div class="music-controls" hidden>
          <button class="music-toggle" type="button" aria-label="播放潮汐手记">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path class="play-shape" d="M7 4v16l13-8Z"/><path class="pause-shape" d="M5 4h5v16H5zm9 0h5v16h-5z"/></svg>
          </button>
          <div class="book-track">
            <div><strong title="原创钢琴曲">潮汐手记<span class="book-meter" aria-hidden="true"><i></i><i></i><i></i><i></i></span></strong><span><span class="music-elapsed">0:00</span> / <span class="music-duration">1:00</span></span></div>
            <input type="range" min="0" max="60" step="0.1" value="0" aria-label="播放进度">
          </div>
          <button type="button" class="music-loop" aria-label="单曲循环" aria-pressed="false" title="单曲循环"><svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="m16 3 5 4-5 4m5-4H9a5 5 0 0 0-5 5v2m8 11-5-4 5-4m-5 4h12a5 5 0 0 0 5-5v-2"/></svg></button>
        </div>
        <a class="book-previous" title="网易云原曲" href="https://music.163.com/#/song?id=2089023383" target="_blank" rel="noopener">以前在听的歌 <svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M7 21 21 7M8 7h13v13"/></svg></a>
      </div>
    </div>
  </div>
  <div class="journal-cards" id="card-trio">
    <section class="journal-card book-profile">
      <div class="book-card-heading">
        <h2><svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M7 13v7q7 5 14 0v-7" fill="var(--fill)"/><path d="m1.5 11 12-6L26 11l-12.5 6Z" fill="var(--fill)"/><path d="M25.5 11v8m0 0-1 3h2Z" fill="var(--accent)"/><path d="M13 11h2"/></svg><span>About me</span></h2>
        <span class="book-number"><svg class="book-barcode" aria-hidden="true" viewBox="0 0 82 14" preserveAspectRatio="none"><path stroke="currentColor" d="M1 0v14 M4 0v14 M6 0v14 M9 0v14 M10 0v14 M11 0v14 M15 0v14 M16 0v14 M20 0v14 M23 0v14 M26 0v14 M27 0v14 M28 0v14 M32 0v14 M34 0v14 M36 0v14 M37 0v14 M42 0v14 M44 0v14 M46 0v14 M47 0v14 M48 0v14 M52 0v14 M54 0v14 M55 0v14 M60 0v14 M62 0v14 M63 0v14 M64 0v14 M68 0v14 M72 0v14 M73 0v14 M75 0v14 M79 0v14 M81 0v14"/></svg>ZJU ’23</span>
      </div>
      <div class="book-student">
        <img alt="小熊头像" width="60" height="60" src="images/kuma.png">
        <div>
          <p>A college student in ZJU majoring in Biomedical Engineering.</p>
          <div class="book-labels"><span>ZJU</span><span>BME</span><span>ENFJ</span></div>
        </div>
      </div>
      <p class="book-bio">Optimistic ENFJ &amp; technical lover.</p>
      <div class="book-pledge">Make BME Great Again! <span aria-hidden="true">✩</span></div>
    </section>
    <section class="journal-card book-links">
      <div class="book-card-heading">
        <h2><svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="m14 2.5 3.7 7.3 8.2 1.4-6 5.7 1.5 8.3-7.4-4-7.4 4 1.5-8.3-6-5.7 8.2-1.4Z" fill="var(--fill)"/></svg><span>我的收藏</span></h2>
        <span class="book-flag" aria-hidden="true"></span>
      </div>
      <nav aria-label="我的收藏">
        <a href="Navigation/navigation.html">
          <svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M2 8h2M3 7v2M23 23h3m-1.5-1.5v3" stroke="#dc9c24" stroke-width="1.4"/><circle cx="14" cy="14" r="10.5" fill="#f7c985"/><circle cx="14" cy="14" r="8.7" fill="#edf8fb" stroke-width="1.3"/><path d="M14 5.5v2m0 13v2m-8.5-8.5h2m13 0h2" stroke-width="1.4"/><path d="m8 20 4-8 8-4-4 8Z" fill="#88c8e8"/><path d="m20 8-8 4 4 4Z" fill="#f2907b"/><circle cx="14" cy="14" r=".8" fill="#fff"/></svg>
          <span>我的个人导航站</span><svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M4 14h19m-7-7 7 7-7 7"/></svg>
        </a>
        <a href="link/index.html">
          <svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M11 4c0-2 2.1-2.2 3-.7C15 1.8 17 2 17 4c0 1.7-3 3.2-3 3.2S11 5.7 11 4Z" stroke="#a05d69" stroke-width="1.1" fill="#f79798"/><path d="M1.5 23v-2.2c1-6.5 12-6.5 13 0V23Z" fill="#85c7ee"/><path d="M13 24v-2q.7-5 6.5-5 6 0 7 5v2Z" fill="#d3baf0"/><circle cx="8" cy="12" r="4.2" fill="#ffe7b6"/><circle cx="20" cy="12.8" r="4.2" fill="#f5ccae"/><path d="M6.5 13v.1M9.5 13v.1m9 .5v.1m3-.1v.1" stroke-width="1.3"/></svg>
          <span>我的大佬朋友们</span><svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M4 14h19m-7-7 7 7-7 7"/></svg>
        </a>
        <a href="https://blog-of-eden.vercel.app/" target="_blank" rel="noopener">
          <svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M18 4h4v9h-4Z" fill="#e59b7b"/><path d="M4 12v12h20V12L14 4Z" fill="#fff0c9"/><path d="M1 13 14 2l13 11-2 2L14 6 3 15Z" fill="#ef9476"/><path d="M8 24v-7a2.5 2.5 0 0 1 5 0v7Z" fill="#80bfae"/><path d="M16 15h5v5h-5Z" fill="#9bd7f0"/><circle cx="14" cy="10" r="1.35" fill="#f7cf73"/></svg>
          <span>我的个人生活主页</span><svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M7 21 21 7M8 7h13v13"/></svg>
        </a>
        <a href="indices/Site_Instruction/index.html">
          <svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M3 23 19.5 3.5l5 4.5-16.3 18Z" fill="#f5d078"/><path d="m17 7 2 2m-5 2 1.5 1.5m-5 2 2 2m-5 2L9 20" stroke-width="1.3"/><path d="M3 6 6 3l17 16 2 6-6-2Z" fill="#89d5b6"/><path d="m3 6 3-3 4 4-3 3Z" fill="#f4a29a"/><path d="m23 19 2 6-6-2Z" fill="#fff0cc"/><path d="m9 8.5 12 12" stroke-width="1"/></svg>
          <span>建站资料</span><svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M4 14h19m-7-7 7 7-7 7"/></svg>
        </a>
      </nav>
    </section>
    <section class="journal-card book-work">
      <div class="book-card-heading">
        <h2><svg class="book-icon" viewBox="0 0 28 28" aria-hidden="true"><rect x="4" y="5" width="20" height="21" rx="3" fill="var(--fill)"/><path d="M8 10h12v12H8z" fill="var(--back)" stroke="none"/><path d="M10 4h2a2 2 0 0 1 4 0h2v4h-8Z" fill="var(--back)"/><path d="m9 15 3 3 7-6m-6 10h6"/></svg><span>To Do List</span></h2>
        <svg class="book-clip" aria-hidden="true" viewBox="0 0 32 66" fill="none">
          <path d="M7 20V49a10 10 0 0 0 20 0V10a7 7 0 0 0-14 0v38a4 4 0 0 0 8 0V18" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M7 20V49m7-38v36m13-34v36" stroke="white" opacity=".5" stroke-width="1"/>
        </svg>
      </div>
      <ul class="book-tasks">
        <li><span>补充<del><a href="indices/College2/index.html">大二</a></del>的笔记</span></li>
        <li>
          <span>优化首页的<span class="book-phrase">内容与排版形式</span></span>
          <div class="book-progress"><progress value="75" max="100" aria-label="首页排版进度"></progress><span>75%</span></div>
        </li>
        <li><span>调整大三的笔记排版</span></li>
      </ul>
    </section>
  </div>
</section>

<figure class="journal-favorite">
  <h2>芳乃太美啦</h2>
  <img loading="lazy" src="images/朝武芳乃.png" alt="朝武芳乃眨眼的收藏插画" width="846" height="506">
  <figcaption>Ciallo～(∠・ω＜)⌒☆</figcaption>
</figure>
