(() => {
  const STORAGE_KEY = "snow-effect";
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let isReduced = reducedMotion.matches;

  const iconSnow =
    '<svg viewBox="0 0 1024 1024" aria-hidden="true"><path d="M893.58 709.22l-83.45-48.18 53.06-35.03c9.22-6.09 11.76-18.49 5.67-27.71-6.09-9.22-18.5-11.76-27.71-5.67l-69.75 46.05-108.95-62.9-0.37-127.34 109.32-63.12 69.75 46.05c3.39 2.24 7.22 3.31 11 3.31 6.49 0 12.86-3.16 16.71-8.98 6.09-9.22 3.55-21.62-5.67-27.71l-53.06-35.03 83.45-48.18c9.57-5.52 12.84-17.75 7.32-27.32s-17.75-12.84-27.32-7.32l-83.45 48.18-3.81-63.47c-0.66-11.03-10.16-19.44-21.16-18.77-11.03 0.66-19.43 10.14-18.77 21.16l5.01 83.43-108.93 62.89L532 350.23V224l74.76-37.38c9.88-4.94 13.88-16.95 8.94-26.83-4.94-9.88-16.95-13.88-26.83-8.94L532 179.28V82.92c0-11.05-8.95-20-20-20s-20 8.95-20 20v96.36l-56.87-28.44c-9.88-4.94-21.89-0.93-26.83 8.94-4.94 9.88-0.94 21.89 8.94 26.83L492 224v125.8l-110.09 64-109.31-63.12 5.01-83.43c0.66-11.03-7.74-20.5-18.77-21.16-11.03-0.66-20.5 7.74-21.16 18.77l-3.81 63.47-83.45-48.18c-9.57-5.52-21.8-2.25-27.32 7.32s-2.25 21.8 7.32 27.32l83.45 48.18L160.81 398c-9.22 6.09-11.76 18.49-5.67 27.71 3.85 5.83 10.21 8.98 16.71 8.98 3.78 0 7.61-1.07 11-3.31l69.75-46.05 108.95 62.9 0.37 127.34-109.32 63.11-69.75-46.05c-9.22-6.08-21.62-3.55-27.71 5.67-6.09 9.22-3.55 21.62 5.67 27.71l53.06 35.03-83.45 48.18c-9.57 5.52-12.84 17.75-7.32 27.32 3.7 6.42 10.43 10 17.34 10 3.39 0 6.83-0.86 9.98-2.68l83.45-48.18 3.81 63.47c0.64 10.62 9.45 18.8 19.95 18.8 0.4 0 0.81-0.01 1.22-0.04 11.03-0.66 19.43-10.14 18.77-21.16l-5.01-83.43 108.93-62.89L492 673.77V800l-74.76 37.38c-9.88 4.94-13.88 16.95-8.94 26.83 3.5 7.01 10.57 11.06 17.9 11.06 3.01 0 6.06-0.68 8.93-2.12L492 844.72v96.36c0 11.05 8.95 20 20 20s20-8.95 20-20v-96.36l56.87 28.44c9.88 4.94 21.89 0.93 26.83-8.94 4.94-9.88 0.94-21.89-8.94-26.83L532 800V674.2l110.09-63.99 109.32 63.12-5.01 83.43c-0.66 11.03 7.74 20.5 18.77 21.16 0.41 0.02 0.81 0.04 1.22 0.04 10.5 0 19.31-8.19 19.95-18.8l3.81-63.47 83.45 48.18c3.15 1.82 6.59 2.68 9.98 2.68 6.91 0 13.63-3.59 17.34-10 5.51-9.58 2.23-21.81-7.34-27.33zM401.91 576.01l-0.37-127.36 110.08-63.99 110.46 63.33 0.37 127.36-110.08 63.99-110.46-63.33z"/></svg>';
  const iconNoSnow =
    '<svg viewBox="0 0 1024 1024" aria-hidden="true"><path d="M417.24 186.62L492 224v116.36c0 11.05 8.95 20 20 20s20-8.95 20-20V224l74.76-37.38c9.88-4.94 13.88-16.95 8.94-26.83-4.94-9.88-16.95-13.88-26.83-8.94L532 179.28V82.92c0-11.05-8.95-20-20-20s-20 8.95-20 20v96.36l-56.87-28.44c-9.88-4.94-21.89-0.93-26.83 8.94-4.94 9.89-0.94 21.9 8.94 26.84zM751.4 350.68l-108.93 62.89-69.21-39.67c-9.58-5.49-21.8-2.18-27.3 7.41-5.49 9.58-2.18 21.8 7.41 27.3l68.22 39.1-0.85 20.56c-0.46 11.04 8.12 20.35 19.16 20.81 0.28 0.01 0.56 0.02 0.84 0.02 10.66 0 19.52-8.42 19.97-19.17l0.88-21.19 109.82-63.41 69.75 46.05c3.39 2.24 7.22 3.31 11 3.31 6.49 0 12.86-3.16 16.71-8.98 6.09-9.22 3.55-21.62-5.67-27.71l-53.06-35.03 83.45-48.18c9.57-5.52 12.84-17.75 7.32-27.32s-17.75-12.84-27.32-7.32l-83.45 48.18-3.81-63.47c-0.66-11.03-10.16-19.44-21.16-18.77-11.03 0.66-19.43 10.14-18.77 21.16l5 83.43zM841.16 592.62l-43.55 28.75c-9.22 6.08-11.76 18.49-5.67 27.71 3.85 5.83 10.21 8.98 16.71 8.98 3.78 0 7.61-1.07 11-3.31L863.2 626c9.22-6.08 11.76-18.49 5.67-27.71-6.09-9.21-18.49-11.75-27.71-5.67zM912.31 884.03L139.97 111.69c-7.81-7.81-20.47-7.81-28.28 0s-7.81 20.47 0 28.28L237.61 265.9l-3.75 62.42-83.45-48.18c-9.56-5.52-21.8-2.25-27.32 7.32s-2.25 21.8 7.32 27.32l83.45 48.18-53.06 35.03c-9.22 6.09-11.76 18.49-5.67 27.71 3.85 5.83 10.21 8.98 16.71 8.98 3.78 0 7.61-1.07 11-3.31l69.75-46.05 108.95 62.9 0.37 127.34-109.31 63.12-69.75-46.05c-9.22-6.08-21.62-3.55-27.71 5.67-6.09 9.22-3.55 21.62 5.67 27.71l53.06 35.03-83.45 48.18c-9.57 5.52-12.84 17.75-7.32 27.32 3.7 6.42 10.43 10 17.34 10 3.39 0 6.83-0.86 9.98-2.68l83.45-48.18 3.81 63.47c0.64 10.62 9.45 18.8 19.95 18.8 0.4 0 0.81-0.01 1.22-0.04 11.03-0.66 19.43-10.14 18.77-21.16l-5.01-83.43 108.93-62.89L492 673.77V800l-74.76 37.38c-9.88 4.94-13.88 16.95-8.94 26.83 3.5 7.01 10.57 11.06 17.9 11.06 3.01 0 6.06-0.68 8.93-2.12L492 844.72v96.36c0 11.05 8.95 20 20 20s20-8.95 20-20v-96.36l56.87 28.44c9.88 4.94 21.89 0.93 26.83-8.94 4.94-9.88 0.94-21.89-8.94-26.83L532 800V674.2l72.04-41.87 279.99 279.99c3.91 3.91 9.02 5.86 14.14 5.86s10.24-1.95 14.14-5.86c7.82-7.82 7.82-20.48 0-28.29zM275.42 303.7l108.77 108.77-2.28 1.32-109.31-63.11 2.82-46.98z m236.95 335.64l-110.46-63.33-0.37-127.35 11.91-6.92 161.33 161.33-62.41 36.27z"/></svg>';

  let isSnowing = false;
  let width = window.innerWidth || document.documentElement.clientWidth;
  let height = window.innerHeight || document.documentElement.clientHeight;
  let canvas = null;
  let ctx = null;
  let particles = [];
  let lastTime = 0;
  let rafId = null;
  let sprites = null;

  function readPref() {
    try { return localStorage.getItem(STORAGE_KEY) === "true"; } catch { return false; }
  }

  function writePref(enabled) {
    try { localStorage.setItem(STORAGE_KEY, String(enabled)); } catch { /* ignore */ }
  }

  function isSnowDisabledPage() {
    return Boolean(document.querySelector('meta[name="disable-snow"]'));
  }

  function isDarkTheme() {
    return document.body?.getAttribute("data-md-color-scheme") === "slate";
  }

  function createSprite(coreColor, midColor, glowColor) {
    const size = 32;
    const off = document.createElement("canvas");
    off.width = size;
    off.height = size;
    const c = off.getContext("2d");
    const half = size / 2;
    const grad = c.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, coreColor);
    grad.addColorStop(0.42, midColor);
    grad.addColorStop(1, glowColor);
    c.fillStyle = grad;
    c.beginPath();
    c.arc(half, half, half, 0, Math.PI * 2);
    c.fill();
    return off;
  }

  function getSprite() {
    if (!sprites) {
      sprites = {
        dark: createSprite("rgba(255,255,255,1)", "rgba(190,242,255,0.65)", "rgba(128,237,247,0)"),
        light: createSprite("rgba(120,185,228,0.95)", "rgba(145,208,242,0.5)", "rgba(160,218,248,0)"),
      };
    }
    return isDarkTheme() ? sprites.dark : sprites.light;
  }

  function velocity(r) { return 70 / r + 30; }
  function sineComponent(h, a) { return [2 * Math.PI / Math.max(h, 1), Math.random() * a, Math.random() * 2 * Math.PI]; }

  function calcSine(components, y) {
    let sum = 0;
    for (let i = 0; i < components.length; i++) {
      const [f, a, p] = components[i];
      sum += Math.sin(y * f + p) * a;
    }
    return sum;
  }

  function genParticle() {
    const r = Math.random() * 3.5 + 1.5;
    return {
      radius: r,
      x: Math.random() * width,
      y: -r * 2,
      opacity: Math.random() * 0.65 + 0.3,
      sine: [
        sineComponent(height, 3),
        sineComponent(height / 2, 2),
        sineComponent(height / 5, 1),
        sineComponent(height / 10, 0.5),
      ],
    };
  }

  function ensureCanvas() {
    if (ctx) return ctx;
    canvas = document.createElement("canvas");
    canvas.id = "snow-canvas";
    canvas.setAttribute("aria-hidden", "true");
    canvas.width = width;
    canvas.height = height;
    canvas.style.cssText =
      "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;";
    if ((document.documentElement.dataset.darkreaderMode || "").startsWith("filter")) {
      canvas.style.filter = "invert(1)";
    }
    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");
    return ctx;
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function tick(now) {
    rafId = null;
    if (!isSnowing || document.hidden || isReduced || isSnowDisabledPage()) return;

    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
    lastTime = now;

    if (particles.length < 100 && Math.random() < 0.12) {
      particles.push(genParticle());
    }

    const context = ensureCanvas();
    const sprite = getSprite();
    context.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const v = velocity(p.radius);
      p.x += (calcSine(p.sine, p.y) * v) / 5 * dt;
      p.y += v * dt;
      if (p.y - p.radius * 2 > height) {
        particles[i] = genParticle();
        continue;
      }
      const drawSize = p.radius * 4.2;
      context.globalAlpha = p.opacity;
      context.drawImage(sprite, p.x - drawSize / 2, p.y - drawSize / 2, drawSize, drawSize);
    }
    context.globalAlpha = 1;
    rafId = requestAnimationFrame(tick);
  }

  function turnOnSnow() {
    if (isReduced || isSnowDisabledPage()) {
      turnOffSnow();
      return;
    }
    isSnowing = true;
    ensureCanvas();
    canvas.style.display = "block";
    lastTime = 0;
    if (rafId === null) rafId = requestAnimationFrame(tick);
  }

  function turnOffSnow() {
    isSnowing = false;
    stopLoop();
    if (canvas) {
      canvas.style.display = "none";
      if (ctx) ctx.clearRect(0, 0, width, height);
    }
  }

  function syncButton(btn, active) {
    btn.setAttribute("aria-pressed", String(active));
    const label = active ? "关闭雪花特效" : "开启雪花特效";
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    btn.innerHTML = active ? iconSnow : iconNoSnow;
  }

  function setupSnowToggle() {
    const existing = document.querySelector(".snowflake-toggle");
    if (isSnowDisabledPage()) {
      turnOffSnow();
      existing?.remove();
      return;
    }
    if (existing) return;

    const headerInner = document.querySelector(".md-header__inner");
    if (!headerInner) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "md-header__button md-icon snowflake-toggle";

    const initialActive = !isReduced && readPref();
    btn.hidden = isReduced;
    syncButton(btn, initialActive);
    if (initialActive) turnOnSnow();
    else turnOffSnow();

    btn.addEventListener("click", () => {
      if (isReduced) return;
      const next = !isSnowing;
      writePref(next);
      syncButton(btn, next);
      if (next) turnOnSnow();
      else turnOffSnow();
    });

    const target =
      headerInner.querySelector('[data-md-component="palette"]') ||
      headerInner.querySelector('label[for="__search"]') ||
      headerInner.querySelector(".md-search");
    if (target) target.parentNode.insertBefore(btn, target);
    else headerInner.appendChild(btn);
  }

  function setupHeimu() {
    for (const el of document.querySelectorAll(".heimu")) {
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
      if (el.dataset.heimuReady) continue;
      el.dataset.heimuReady = "1";
      el.addEventListener("click", event => {
        if (event.target.closest("a")) return;
        el.classList.toggle("is-revealed");
      });
      el.addEventListener("keydown", event => {
        if (event.key !== "Enter" && event.key !== " ") return;
        if (event.target.closest("a")) return;
        event.preventDefault();
        el.classList.toggle("is-revealed");
      });
    }
  }

  window.addEventListener("resize", () => {
    width = window.innerWidth || document.documentElement.clientWidth;
    height = window.innerHeight || document.documentElement.clientHeight;
    if (canvas) {
      canvas.width = width;
      canvas.height = height;
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopLoop();
    } else if (isSnowing && !isReduced && !isSnowDisabledPage()) {
      lastTime = 0;
      if (rafId === null) rafId = requestAnimationFrame(tick);
    }
  });

  reducedMotion.addEventListener("change", event => {
    isReduced = event.matches;
    const btn = document.querySelector(".snowflake-toggle");
    if (btn) btn.hidden = isReduced;
    if (isReduced && isSnowing) {
      turnOffSnow();
      if (btn) syncButton(btn, false);
    }
  });

  function init() {
    setupSnowToggle();
    setupHeimu();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

  if (typeof window.document$ !== "undefined") {
    window.document$.subscribe(init);
  }
})();
