(() => {
  const page = document.querySelector(".nav-page-wrapper");
  const siteHeader = document.querySelector(".md-header");
  const sky = page.querySelector(".nav-sky");
  const sidebar = page.querySelector(".nav-sidebar");
  const menu = sidebar.querySelector(".sidebar-menu");
  const main = page.querySelector(".nav-main");
  const search = page.querySelector(".site-search");
  const input = search.querySelector("input");
  const clear = search.querySelector("button");
  const shortcut = search.querySelector("kbd");
  const status = search.querySelector("#search-count");
  const favoritesOnly = menu.querySelector(".favorites-only");
  const hint = page.querySelector(".favorite-hint");
  const empty = main.querySelector(".nav-empty");
  const phone = matchMedia("(max-width: 840px)");
  // A narrow desktop window can have a horizontal menu and still support motion.
  const skyMotion = matchMedia("(min-width: 500px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const scrollTimeline = CSS.supports("animation-timeline: scroll(root block)");

  // Privacy settings or a full storage quota mustn't disable navigation.
  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function save(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
      return true;
    } catch { return false; }
  }

  const favoritesKey = "muchili.nav.favorites";
  const favorites = new Set();
  try {
    const saved = JSON.parse(read(favoritesKey));
    if (Array.isArray(saved)) saved.forEach(url => favorites.add(url));
  } catch { /* Ignore invalid saved data. */ }

  let starred = false;
  let hintTimer;
  function explainFavorites(persisted) {
    if (persisted && read("muchili.nav.favoritesExplained")) return;
    hint.textContent = persisted
      ? "已加入「我的收藏」，仅保存在当前浏览器中。"
      : "浏览器无法保存收藏，关闭此页后将丢失。";
    if (persisted) save("muchili.nav.favoritesExplained", "1");
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => { hint.textContent = ""; }, 4200);
  }

  // Index the static markup once. Relative links stay portable across preview URLs.
  const normalize = text => text.normalize("NFKC").toLowerCase();
  const groups = [...menu.querySelectorAll("a.sidebar-item")].map(link => {
    const section = document.getElementById(link.getAttribute("href").slice(1));
    const category = link.querySelector(".sidebar-text").textContent;
    const sites = [...section.querySelectorAll(".site-tile")].map(tile => {
      const card = tile.querySelector(".nav-card");
      const star = tile.querySelector(".site-star");
      const url = card.getAttribute("href");
      const name = card.querySelector(".title").textContent;
      const description = card.querySelector(".desc").textContent;
      const text = normalize([name, description, category, card.hostname].join(" "));
      const img = card.querySelector("img");
      if (img) {
        const fallback = () => {
          const letter = document.createElement("span");
          letter.className = "icon-letter";
          letter.setAttribute("aria-hidden", "true");
          letter.textContent = name[0];
          img.replaceWith(letter);
        };
        if (img.complete && !img.naturalWidth) fallback();
        else img.addEventListener("error", fallback, { once: true });
      }
      function showStar() {
        const saved = favorites.has(url);
        star.setAttribute("aria-pressed", String(saved));
        star.title = saved ? "取消收藏" : "收藏站点";
      }
      showStar();
      star.hidden = false;
      star.addEventListener("click", () => {
        if (favorites.has(url)) favorites.delete(url);
        else favorites.add(url);
        const persisted = save(favoritesKey, JSON.stringify([...favorites]));
        if (favorites.has(url)) explainFavorites(persisted);
        else hint.textContent = "";
        showStar();
        if (starred) {
          filterSites();
          favoritesOnly.focus({ preventScroll: true });
        }
      });
      return { tile, card, url, text };
    });
    return { link, section, sites };
  });

  // Measure after layout changes, never once per category per scroll frame.
  let selected;
  let tracking = false;
  let layoutDirty = true;
  let headerSolid = false;
  let lastRange = -1;
  let lastInnerH = -1;
  let visible, scrollRange, mainBottom;
  function measureLayout(y) {
    layoutDirty = false;
    scrollRange = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    mainBottom = main.getBoundingClientRect().bottom + y;
    visible = starred ? [] : groups.filter(group => !group.section.hidden);
    if (visible.length) {
      const margin = parseFloat(getComputedStyle(visible[0].section).scrollMarginTop) + 10;
      for (const group of visible) group.start = group.section.getBoundingClientRect().top + y - margin;
    }
    // A scroll timeline without a scroll range would show its endpoint.
    sky.classList.toggle("moving", skyMotion.matches && scrollRange > 0);
    if (skyMotion.matches && (scrollRange !== lastRange || innerHeight !== lastInnerH)) {
      lastRange = scrollRange;
      lastInnerH = innerHeight;
      sky.style.setProperty("--sky-range", scrollRange + "px");
      const lakeScale = Math.min(1, scrollRange / Math.max(2 * innerHeight, 1));
      sky.style.setProperty("--lake-scale", String(lakeScale));
    }
  }

  function trackCategory() {
    tracking = false;
    const y = window.scrollY;
    const solid = y > 24;
    if (solid !== headerSolid) {
      headerSolid = solid;
      siteHeader?.classList.toggle("nav-header-solid", solid);
    }
    const measured = layoutDirty;
    if (measured) measureLayout(y);
    if (!scrollTimeline && skyMotion.matches) {
      const offset = Math.min(scrollRange, Math.max(0, y));
      sky.style.setProperty("--sky-scroll", offset + "px");
      const progress = offset / Math.max(scrollRange, 2 * innerHeight, 1);
      sky.style.setProperty("--lake-progress", String(progress));
    }
    // As the footer enters the viewport, keep the top of the rail below the header.
    const end = phone.matches || !y ? innerHeight : mainBottom - y;
    const limit = end < innerHeight ? Math.round(end) + "px" : "";
    const resized = sidebar.style.getPropertyValue("--rail-end") !== limit;
    if (resized) sidebar.style.setProperty("--rail-end", limit);

    let current = visible[0];
    for (const group of visible) {
      if (group.start > y) break;
      current = group;
    }
    if (current && y > 0 && y >= scrollRange - 3) {
      // On tall screens several anchors can land at the same scroll position.
      const target = visible.find(group => group.link.hash === location.hash);
      current = target && target.start >= y - 12 ? target : visible.at(-1);
    }
    if (selected !== current?.link) {
      selected?.removeAttribute("aria-current");
      selected = current?.link;
      selected?.setAttribute("aria-current", "location");
    } else if (!measured && !resized) {
      return;
    }
    if (!selected) return;
    if (menu.scrollHeight <= menu.clientHeight && menu.scrollWidth <= menu.clientWidth) return;
    const item = selected.getBoundingClientRect();
    const box = menu.getBoundingClientRect();
    if (item.right > box.right || item.left < box.left) {
      menu.scrollLeft += item.left - box.left + (item.width - box.width) / 2;
    }
    if (item.bottom > box.bottom || item.top < box.top) {
      menu.scrollTop += item.top - box.top + (item.height - box.height) / 2;
    }
  }
  function scheduleTracking() {
    if (!tracking) requestAnimationFrame(trackCategory);
    tracking = true;
  }
  function invalidateLayout() {
    layoutDirty = true;
    scheduleTracking();
  }
  skyMotion.addEventListener("change", invalidateLayout);
  window.addEventListener("scroll", scheduleTracking, { passive: true });
  window.addEventListener("load", invalidateLayout);
  window.addEventListener("resize", invalidateLayout);
  const sizes = new ResizeObserver(invalidateLayout);
  sizes.observe(main);

  let firstMatch;
  function filterSites() {
    const query = normalize(input.value.trim());
    const words = query ? query.split(/\s+/) : [];
    let total = 0;
    firstMatch = null;
    for (const group of groups) {
      let count = 0;
      for (const { tile, card, url, text } of group.sites) {
        tile.hidden = (starred && !favorites.has(url)) || !words.every(word => text.includes(word));
        if (tile.hidden) continue;
        if (!firstMatch) firstMatch = card;
        count++;
      }
      group.section.hidden = count === 0;
      total += count;
    }
    clear.hidden = !input.value;
    shortcut.hidden = !!input.value;
    status.textContent = query ? total + " 个结果" : "";
    favoritesOnly.setAttribute("aria-pressed", String(starred));
    favoritesOnly.title = starred ? "返回全部站点" : "我的收藏（当前浏览器）";
    input.placeholder = starred ? "在收藏中搜索" : "搜索站点、分类或域名";
    empty.hidden = total > 0;
    if (!total) {
      const noStars = starred && !query;
      empty.querySelector("h2").textContent = noStars ? "还没有收藏站点" : "没有找到匹配的站点";
      empty.querySelector("p").textContent = noStars ? "点击站点右上角的星标，收藏会保存在当前浏览器中。" :
        starred ? "试试其他关键词，或再点一次「我的收藏」返回全部站点。" : "试试站点名称、分类或域名。";
    }
    invalidateLayout();
  }
  function resetFilters() {
    input.value = "";
    starred = false;
    filterSites();
  }
  function clearSearch() {
    input.value = "";
    filterSites();
    input.focus();
  }

  search.hidden = false;
  favoritesOnly.hidden = false;
  if (/Mac|iPhone|iPad/.test(navigator.platform)) shortcut.textContent = "⌘ K";
  input.addEventListener("input", filterSites);
  clear.addEventListener("click", clearSearch);
  input.addEventListener("keydown", event => {
    if (event.isComposing) return;
    if (event.key === "Escape") {
      event.preventDefault();
      if (input.value) clearSearch();
      else input.blur();
    } else if (event.key === "Enter" && input.value.trim() && firstMatch) {
      event.preventDefault();
      firstMatch.click();
    } else if (event.key === "ArrowDown" && firstMatch) {
      event.preventDefault();
      firstMatch.focus();
    }
  });
  document.addEventListener("keydown", event => {
    if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k" ||
        event.altKey || event.shiftKey || event.isComposing ||
        document.querySelector("#__search:checked, #__drawer:checked")) return;
    event.preventDefault();
    search.scrollIntoView({ block: "center", behavior: "instant" });
    input.focus({ preventScroll: true });
    input.select();
  });
  favoritesOnly.addEventListener("click", () => {
    starred = !starred;
    input.value = "";
    filterSites();
    if (page.getBoundingClientRect().top < 0) window.scrollTo({ top: 0 });
  });
  empty.querySelector("button").addEventListener("click", () => {
    resetFilters();
    input.focus();
  });
  // Category links leave the favorites filter before the native fragment jump.
  function reveal(hash) {
    const target = groups.find(group => group.link.hash === hash);
    if (!target || (!starred && !target.section.hidden)) return;
    resetFilters();
    return target.section;
  }
  page.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey) reveal(link.hash);
  });
  window.addEventListener("hashchange", () => {
    reveal(location.hash)?.scrollIntoView();
    scheduleTracking();
  });

  filterSites();
  trackCategory();

  // Retain the old sidebar preference keys. Clamp their effective values in CSS.
  const toggle = sidebar.querySelector("#toggleBtn");
  const reset = sidebar.querySelector("#resetBtn");
  function setCollapsed(collapsed) {
    page.classList.toggle("sidebar-collapsed", collapsed);
    toggle.title = collapsed ? "展开分类栏" : "折叠分类栏";
    toggle.setAttribute("aria-label", toggle.title);
    toggle.setAttribute("aria-expanded", String(!collapsed));
    invalidateLayout();
  }
  setCollapsed(read("sidebarState") === "collapsed");
  sidebar.querySelector(".sidebar-footer").hidden = false;
  toggle.addEventListener("click", () => {
    const collapse = !page.classList.contains("sidebar-collapsed");
    setCollapsed(collapse);
    save("sidebarState", collapse ? "collapsed" : "expanded");
  });

  function setBounds(top, bottom) {
    sidebar.style.setProperty("--sidebar-top", top || "");
    sidebar.style.setProperty("--sidebar-bottom", bottom || "");
    sidebar.classList.toggle("resized", !!bottom);
  }
  setBounds(read("sidebarTop"), read("sidebarBottom"));
  reset.addEventListener("click", () => {
    setBounds(null, null);
    save("sidebarTop", null);
    save("sidebarBottom", null);
  });
  for (const handle of sidebar.querySelectorAll(".resizer")) {
    const fromTop = handle.classList.contains("top");
    handle.addEventListener("pointerdown", event => {
      if (event.button !== 0 || phone.matches) return;
      handle.setPointerCapture(event.pointerId);
      const { top, bottom } = sidebar.getBoundingClientRect();
      handle.onpointermove = move => {
        const delta = move.clientY - event.clientY;
        const start = fromTop ? Math.min(top + delta, bottom - 150) : top;
        const end = fromTop ? bottom : Math.max(top + 150, bottom + delta);
        setBounds(Math.max(0, start) + "px", Math.max(8, innerHeight - end) + "px");
      };
      handle.onlostpointercapture = () => {
        handle.onpointermove = null;
        save("sidebarTop", sidebar.style.getPropertyValue("--sidebar-top") || null);
        save("sidebarBottom", sidebar.style.getPropertyValue("--sidebar-bottom") || null);
      };
    });
  }

  // Rotate the original quotes only while the footer can actually be read.
  const quote = main.querySelector("#typing-text");
  const quotes = [
    quote.innerText,
    "真理无法被传授，而应在每个人自己的命运中寻得",
    "既然没有所谓的彼岸，那么每一个当下本身就是金子",
    "人不是被事情困扰，而是被对事情的看法困扰",
    "生活不可能像你想象得那么好，但也不会像你想象得那么糟"
  ];
  let index = 0;
  let timer;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = setInterval(() => {
        quote.style.opacity = "0";
        setTimeout(() => {
          index = (index + 1) % quotes.length;
          quote.textContent = quotes[index];
          quote.style.opacity = "1";
        }, 250);
      }, 9000);
    }).observe(quote.parentElement);
  }
})();
