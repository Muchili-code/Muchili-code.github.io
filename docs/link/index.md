---
title: 友情链接
glightbox: false
hide:
  - statistics
  - toc
comments: true
---

<style>
  .friend-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
    margin: 20px 0 40px;
  }

  .md-typeset a.friend-card {
    display: flex;
    align-items: center;
    gap: 15px;
    min-height: 92px;
    padding: 14px 18px;
    border-radius: 14px;
    border: 1px solid var(--reading-line);
    background: color-mix(in srgb, var(--md-default-fg-color) 2.5%, var(--md-default-bg-color));
    color: var(--md-default-fg-color);
    text-decoration: none;
    transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
  }

  .md-typeset a.friend-card:hover,
  .md-typeset a.friend-card:focus-visible {
    transform: translateY(-2px);
    text-decoration: none;
    border-color: var(--reading-accent);
    background: color-mix(in srgb, var(--reading-accent) 9%, var(--md-default-bg-color));
    box-shadow: 0 6px 18px color-mix(in srgb, var(--reading-accent) 16%, transparent);
  }

  .md-typeset a.friend-card:focus-visible {
    outline: 2px solid var(--reading-accent);
    outline-offset: 2px;
  }

  .md-typeset .friend-card img.friend-avatar {
    width: 58px;
    height: 58px;
    border-radius: 50%;
    object-fit: cover;
    flex: 0 0 58px;
    margin: 0;
    box-shadow: none;
    border: 1px solid var(--reading-line);
  }

  .friend-body {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
    flex: 1;
  }

  .friend-name {
    font-size: 0.98rem;
    font-weight: 700;
    line-height: 1.3;
    color: var(--reading-accent);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    transition: color 0.2s ease;
  }

  .md-typeset a.friend-card:hover .friend-name,
  .md-typeset a.friend-card:focus-visible .friend-name {
    color: var(--md-accent-fg-color);
  }

  [data-md-color-scheme="slate"] .md-typeset a.friend-card:hover .friend-name,
  [data-md-color-scheme="slate"] .md-typeset a.friend-card:focus-visible .friend-name {
    color: #b4e2ff;
  }

  .friend-desc {
    font-size: 0.84rem;
    line-height: 1.5;
    color: var(--md-default-fg-color--light);
    overflow-wrap: anywhere;
  }

  @media (max-width: 768px) {
    .friend-grid {
      grid-template-columns: 1fr;
    }
  }
</style>

# 我的朋友们和大佬

<div class="friend-grid">
  <a class="friend-card" href="https://www.cnblogs.com/Muchilli" target="_blank" rel="noopener noreferrer">
    <img class="friend-avatar" loading="lazy" decoding="async" alt="" src="https://avatars.githubusercontent.com/u/176311727?s=400&u=953f4d2a796d80a222e47435383aefddf0a94371&v=4">
    <span class="friend-body">
      <span class="friend-name">慕迟离</span>
      <span class="friend-desc">Keep the beginner's mind · 闻见知行</span>
    </span>
  </a>

  <a class="friend-card" href="https://blog-of-eden.vercel.app/" target="_blank" rel="noopener noreferrer">
    <img class="friend-avatar" loading="lazy" decoding="async" alt="" src="https://blog-of-eden.vercel.app/images/art/e00f1b0a3fc0b8bb.png">
    <span class="friend-body">
      <span class="friend-name">Eden Silas</span>
      <span class="friend-desc">听自己的心，徘徊还是所向披靡</span>
    </span>
  </a>

  <a class="friend-card" href="https://note.tonycrane.cc/" target="_blank" rel="noopener noreferrer">
    <img class="friend-avatar" loading="lazy" decoding="async" alt="" src="https://avatars.githubusercontent.com/u/44120331?v=4">
    <span class="friend-body">
      <span class="friend-name">鹤翔万里</span>
      <span class="friend-desc">ZJU MkDocs 笔记流鼻祖</span>
    </span>
  </a>

  <a class="friend-card" href="https://note.noughtq.top/" target="_blank" rel="noopener noreferrer">
    <img class="friend-avatar" loading="lazy" decoding="async" alt="" src="https://avatars.githubusercontent.com/u/88835299?v=4">
    <span class="friend-body">
      <span class="friend-name">NoughtQ</span>
      <span class="friend-desc">CS笔记大全</span>
    </span>
  </a>

  <a class="friend-card" href="https://isshikihugh.github.io/zju-cs-asio/" target="_blank" rel="noopener noreferrer">
    <img class="friend-avatar" loading="lazy" decoding="async" alt="" src="https://avatars.githubusercontent.com/u/48550237?v=4">
    <span class="friend-body">
      <span class="friend-name">ZJU CS</span>
      <span class="friend-desc">各类与 ZJU-CS 有关的网站</span>
    </span>
  </a>

  <a class="friend-card" href="https://wcowin.work/" target="_blank" rel="noopener noreferrer">
    <img class="friend-avatar" loading="lazy" decoding="async" alt="" src="https://pic4.zhimg.com/80/v2-a0456a5f527c1923f096759f2926012f_1440w.webp">
    <span class="friend-body">
      <span class="friend-name">Wcowin’s blog</span>
      <span class="friend-desc">循此苦旅，以达星辰</span>
    </span>
  </a>

  <a class="friend-card" href="https://bixingwu.com/mymkdocs/" target="_blank" rel="noopener noreferrer">
    <img class="friend-avatar" loading="lazy" decoding="async" alt="" src="https://avatars.githubusercontent.com/u/157186956?v=4">
    <span class="friend-body">
      <span class="friend-name">BiXing's Notebook</span>
      <span class="friend-desc">ACEEer, bxgg 真神</span>
    </span>
  </a>

  <a class="friend-card" href="https://xw-soleil.github.io/" target="_blank" rel="noopener noreferrer">
    <img class="friend-avatar" loading="lazy" decoding="async" alt="" src="https://xw-soleil.github.io/img/myavatar.jpg">
    <span class="friend-body">
      <span class="friend-name">Soleil’s Notebook</span>
      <span class="friend-desc">ACEEer, xw 亦神</span>
    </span>
  </a>

  <a class="friend-card" href="https://www.aboatwithflow.top/" target="_blank" rel="noopener noreferrer">
    <img class="friend-avatar" loading="lazy" decoding="async" alt="" src="https://avatars.githubusercontent.com/u/140944302?v=4">
    <span class="friend-body">
      <span class="friend-name">Aboat’s Blog</span>
      <span class="friend-desc">ACEEer, Aboat Withflow</span>
    </span>
  </a>

  <a class="friend-card" href="https://www.z-cosy.top/" target="_blank" rel="noopener noreferrer">
    <img class="friend-avatar" loading="lazy" decoding="async" alt="" src="https://www.z-cosy.top/avatar.svg">
    <span class="friend-body">
      <span class="friend-name">Z-cozy</span>
      <span class="friend-desc">wbgg</span>
    </span>
  </a>

  <a class="friend-card" href="https://blog.unmyic.com/" target="_blank" rel="noopener noreferrer">
    <img class="friend-avatar" loading="lazy" decoding="async" alt="" src="https://blog.unmyic.com/img/avatar.png">
    <span class="friend-body">
      <span class="friend-name">unmyic</span>
      <span class="friend-desc">jfgg</span>
    </span>
  </a>

  <a class="friend-card" href="https://aprsev.github.io/" target="_blank" rel="noopener noreferrer">
    <img class="friend-avatar" loading="lazy" decoding="async" alt="" src="https://aprsev.github.io/pic/nav-logo.png">
    <span class="friend-body">
      <span class="friend-name">aprsev</span>
      <span class="friend-desc">Aprsev house</span>
    </span>
  </a>

  <a class="friend-card" href="https://lh-0124.github.io/LHstudy/" target="_blank" rel="noopener noreferrer">
    <img class="friend-avatar" loading="lazy" decoding="async" alt="" src="https://lh-0124.github.io/img/%E5%A4%B4%E5%83%8F.jpg">
    <span class="friend-body">
      <span class="friend-name">LH's Study Site</span>
      <span class="friend-desc">98 学习天地版主</span>
    </span>
  </a>

  <a class="friend-card" href="https://sherlock-miller.github.io/webshow/" target="_blank" rel="noopener noreferrer">
    <img class="friend-avatar" loading="lazy" decoding="async" alt="" src="https://sherlock-miller.github.io/webshow/mark.svg" style="box-sizing: border-box; padding: 4px; background: #fff;">
    <span class="friend-body">
      <span class="friend-name">Webshow</span>
      <span class="friend-desc">去逛逛独立网站</span>
    </span>
  </a>
</div>
