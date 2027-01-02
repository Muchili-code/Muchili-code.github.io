(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const page = $(".nav-page-wrapper");
  const siteHeader = $(".md-header");
  const sky = $(".nav-sky", page);
  const sidebar = $(".nav-sidebar", page);
  const menu = $(".sidebar-menu", sidebar);
  const main = $(".nav-main", page);
  const search = $(".site-search", page);
  const input = $("input", search);
  const clear = $("button", search);
  const shortcut = $("kbd", search);
  const status = $("#search-count", search);
  const favoritesOnly = $(".favorites-only", menu);
  const hint = $(".favorite-hint", page);
  const empty = $(".nav-empty", main);
  const phone = matchMedia("(max-width: 840px)");
  const skyMotion = matchMedia("(min-width: 500px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const scrollTimeline = CSS.supports("animation-timeline: scroll(root block)");

  const store = (key, value) => {
    try {
      if (value === undefined) return localStorage.getItem(key);
      value === null ? localStorage.removeItem(key) : localStorage.setItem(key, value);
      return true;
    } catch { return value === undefined ? null : false; }
  };

  const favKey = "muchili.nav.favorites";
  const favorites = new Set();
  try {
    const saved = JSON.parse(store(favKey));
    if (Array.isArray(saved)) saved.forEach(u => favorites.add(u));
  } catch { /* ignore invalid saved data */ }

  let starred = false;
  let hintTimer;
  const explainFavorites = persisted => {
    if (persisted && store("muchili.nav.favoritesExplained")) return;
    hint.textContent = persisted
      ? "已加入「我的收藏」，仅保存在当前浏览器中。"
      : "浏览器无法保存收藏，关闭此页后将丢失。";
    if (persisted) store("muchili.nav.favoritesExplained", "1");
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => { hint.textContent = ""; }, 4200);
  };

  const setStarUI = (star, saved) => {
    star.setAttribute("aria-pressed", String(saved));
    star.title = saved ? "取消收藏" : "收藏站点";
  };

  const replaceBrokenImg = img => {
    const name = img.closest(".nav-card")?.querySelector(".title")?.textContent || "?";
    const letter = document.createElement("span");
    letter.className = "icon-letter";
    letter.setAttribute("aria-hidden", "true");
    letter.textContent = name[0];
    img.replaceWith(letter);
  };

  // Single delegated handlers replace ~160 per-card click/error closures.
  main.addEventListener("error", e => {
    if (e.target.matches?.("img.icon-img")) replaceBrokenImg(e.target);
  }, true);

  main.addEventListener("click", e => {
    const star = e.target.closest(".site-star");
    if (!star) return;
    const url = star.closest(".site-tile").querySelector(".nav-card").getAttribute("href");
    const added = !favorites.has(url);
    added ? favorites.add(url) : favorites.delete(url);
    const persisted = store(favKey, JSON.stringify([...favorites]));
    if (added) explainFavorites(persisted);
    else hint.textContent = "";
    setStarUI(star, added);
    if (starred) {
      filterSites();
      favoritesOnly.focus({ preventScroll: true });
    }
  });

  const normalize = t => t.normalize("NFKC").toLowerCase();
  const indexTile = (tile, labels) => {
    const card = $(".nav-card", tile);
    const star = $(".site-star", tile);
    const url = card.getAttribute("href");
    const text = normalize([$(".title", card).textContent, $(".desc", card).textContent, ...labels, card.hostname].join(" "));
    const img = $("img.icon-img", card);
    if (img?.complete && !img.naturalWidth) replaceBrokenImg(img);
    setStarUI(star, favorites.has(url));
    star.hidden = false;
    return { tile, card, url, text };
  };
  const groups = [...menu.querySelectorAll("a.sidebar-item")].map(link => {
    const section = document.getElementById(link.getAttribute("href").slice(1));
    const category = $(".sidebar-text", link).textContent;
    const subEls = [...section.querySelectorAll(".nav-subgroup")];
    const subgroups = subEls.length
      ? subEls.map(el => {
          const subTitle = $(".subgroup-title", el)?.textContent || "";
          return { el, sites: [...el.querySelectorAll(".site-tile")].map(t => indexTile(t, [category, subTitle])) };
        })
      : [{ el: null, sites: [...section.querySelectorAll(".site-tile")].map(t => indexTile(t, [category])) }];
    return { link, section, subgroups };
  });

  // Measure only after layout changes; keep scroll frames free of DOM reads/writes.
  let selected, tracking = false, layoutDirty = true, headerSolid = false;
  let lastRange = -1, lastInnerH = -1, visible = [], scrollRange = 0, mainBottom = 0;

  function measureLayout(y) {
    layoutDirty = false;
    scrollRange = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    mainBottom = main.getBoundingClientRect().bottom + y;
    visible = starred ? [] : groups.filter(g => !g.section.hidden);
    if (visible.length) {
      const margin = parseFloat(getComputedStyle(visible[0].section).scrollMarginTop) + 10;
      for (const g of visible) g.start = g.section.getBoundingClientRect().top + y - margin;
    }
    const move = skyMotion.matches && scrollRange > 0;
    sky.classList.toggle("moving", move);
    if (move && (scrollRange !== lastRange || innerHeight !== lastInnerH)) {
      lastRange = scrollRange;
      lastInnerH = innerHeight;
      sky.style.setProperty("--sky-range", scrollRange + "px");
      sky.style.setProperty("--lake-scale", String(Math.min(1, scrollRange / Math.max(2 * innerHeight, 1))));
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
      sky.style.setProperty("--lake-progress", String(offset / Math.max(scrollRange, 2 * innerHeight, 1)));
    }
    const end = phone.matches || !y ? innerHeight : mainBottom - y;
    const limit = end < innerHeight ? Math.round(end) + "px" : "";
    const resized = sidebar.style.getPropertyValue("--rail-end") !== limit;
    if (resized) sidebar.style.setProperty("--rail-end", limit);

    let current = visible[0];
    for (const g of visible) {
      if (g.start > y) break;
      current = g;
    }
    if (current && y > 0 && y >= scrollRange - 3) {
      const target = visible.find(g => g.link.hash === location.hash);
      current = target && target.start >= y - 12 ? target : visible.at(-1);
    }
    if (selected !== current?.link) {
      selected?.removeAttribute("aria-current");
      selected = current?.link;
      selected?.setAttribute("aria-current", "location");
    } else if (!measured && !resized) return;
    if (!selected || (menu.scrollHeight <= menu.clientHeight && menu.scrollWidth <= menu.clientWidth)) return;
    const item = selected.getBoundingClientRect();
    const box = menu.getBoundingClientRect();
    if (item.right > box.right || item.left < box.left) menu.scrollLeft += item.left - box.left + (item.width - box.width) / 2;
    if (item.bottom > box.bottom || item.top < box.top) menu.scrollTop += item.top - box.top + (item.height - box.height) / 2;
  }

  const scheduleTracking = () => {
    if (!tracking) requestAnimationFrame(trackCategory);
    tracking = true;
  };
  const invalidateLayout = () => {
    layoutDirty = true;
    scheduleTracking();
  };

  skyMotion.addEventListener("change", invalidateLayout);
  window.addEventListener("scroll", scheduleTracking, { passive: true });
  window.addEventListener("load", invalidateLayout);
  window.addEventListener("resize", invalidateLayout);
  new ResizeObserver(invalidateLayout).observe(main);

  let firstMatch;
  function filterSites() {
    const query = normalize(input.value.trim());
    const words = query ? query.split(/\s+/) : [];
    let total = 0;
    firstMatch = null;
    for (const g of groups) {
      let count = 0;
      for (const sub of g.subgroups) {
        let subCount = 0;
        for (const s of sub.sites) {
          s.tile.hidden = (starred && !favorites.has(s.url)) || !words.every(w => s.text.includes(w));
          if (s.tile.hidden) continue;
          if (!firstMatch) firstMatch = s.card;
          subCount++;
        }
        if (sub.el) sub.el.hidden = subCount === 0;
        count += subCount;
      }
      g.section.hidden = count === 0;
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
      $("h2", empty).textContent = noStars ? "还没有收藏站点" : "没有找到匹配的站点";
      $("p", empty).textContent = noStars
        ? "点击站点右上角的星标，收藏会保存在当前浏览器中。"
        : starred ? "试试其他关键词，或再点一次「我的收藏」返回全部站点。" : "试试站点名称、分类或域名。";
    }
    invalidateLayout();
  }

  const resetFilters = () => { input.value = ""; starred = false; filterSites(); };
  const clearSearch = () => { input.value = ""; filterSites(); input.focus(); };

  search.hidden = favoritesOnly.hidden = false;
  if (/Mac|iPhone|iPad/.test(navigator.platform)) shortcut.textContent = "⌘ K";
  input.addEventListener("input", filterSites);
  clear.addEventListener("click", clearSearch);
  input.addEventListener("keydown", e => {
    if (e.isComposing) return;
    if (e.key === "Escape") { e.preventDefault(); input.value ? clearSearch() : input.blur(); }
    else if (e.key === "Enter" && input.value.trim() && firstMatch) { e.preventDefault(); firstMatch.click(); }
    else if (e.key === "ArrowDown" && firstMatch) { e.preventDefault(); firstMatch.focus(); }
  });
  document.addEventListener("keydown", e => {
    if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "k" || e.altKey || e.shiftKey || e.isComposing ||
        $("#__search:checked, #__drawer:checked")) return;
    e.preventDefault();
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
  $("button", empty).addEventListener("click", () => { resetFilters(); input.focus(); });

  const reveal = hash => {
    const target = groups.find(g => g.link.hash === hash);
    if (!target || (!starred && !target.section.hidden)) return;
    resetFilters();
    return target.section;
  };
  page.addEventListener("click", e => {
    const link = e.target.closest('a[href^="#"]');
    if (link && !e.ctrlKey && !e.metaKey && !e.shiftKey) reveal(link.hash);
  });
  window.addEventListener("hashchange", () => {
    reveal(location.hash)?.scrollIntoView();
    scheduleTracking();
  });

  filterSites();
  trackCategory();

  // Sidebar collapse & vertical resize
  const toggle = $("#toggleBtn", sidebar);
  const setCollapsed = collapsed => {
    page.classList.toggle("sidebar-collapsed", collapsed);
    toggle.title = collapsed ? "展开分类栏" : "折叠分类栏";
    toggle.setAttribute("aria-label", toggle.title);
    toggle.setAttribute("aria-expanded", String(!collapsed));
    invalidateLayout();
  };
  setCollapsed(store("sidebarState") === "collapsed");
  $(".sidebar-footer", sidebar).hidden = false;
  toggle.addEventListener("click", () => {
    const collapse = !page.classList.contains("sidebar-collapsed");
    setCollapsed(collapse);
    store("sidebarState", collapse ? "collapsed" : "expanded");
  });

  const setBounds = (top, bottom) => {
    sidebar.style.setProperty("--sidebar-top", top || "");
    sidebar.style.setProperty("--sidebar-bottom", bottom || "");
    sidebar.classList.toggle("resized", !!bottom);
  };
  setBounds(store("sidebarTop"), store("sidebarBottom"));
  $("#resetBtn", sidebar).addEventListener("click", () => {
    setBounds(null, null);
    store("sidebarTop", null);
    store("sidebarBottom", null);
  });
  for (const handle of sidebar.querySelectorAll(".resizer")) {
    const fromTop = handle.classList.contains("top");
    handle.addEventListener("pointerdown", e => {
      if (e.button !== 0 || phone.matches) return;
      handle.setPointerCapture(e.pointerId);
      const { top, bottom } = sidebar.getBoundingClientRect();
      handle.onpointermove = m => {
        const d = m.clientY - e.clientY;
        const start = fromTop ? Math.min(top + d, bottom - 150) : top;
        const end = fromTop ? bottom : Math.max(top + 150, bottom + d);
        setBounds(Math.max(0, start) + "px", Math.max(8, innerHeight - end) + "px");
      };
      handle.onlostpointercapture = () => {
        handle.onpointermove = null;
        store("sidebarTop", sidebar.style.getPropertyValue("--sidebar-top") || null);
        store("sidebarBottom", sidebar.style.getPropertyValue("--sidebar-bottom") || null);
      };
    });
  }

  // Rotate footer quotes only while visible.
  const quote = $("#typing-text", main);
  const quotes = [
    quote.innerText,
    "真理无法被传授，而应在每个人自己的命运中寻得",
    "既然没有所谓的彼岸，那么每一个当下本身就是金子",
    "人不是被事情困扰，而是被对事情的看法困扰",
    "生活不可能像你想象得那么好，但也不会像你想象得那么糟"
  ];
  let index = 0, timer;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = setInterval(() => {
        quote.style.opacity = "0";
        setTimeout(() => {
          quote.textContent = quotes[index = (index + 1) % quotes.length];
          quote.style.opacity = "1";
        }, 250);
      }, 9000);
    }).observe(quote.parentElement);
  }
})();
