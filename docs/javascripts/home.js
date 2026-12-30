const clock = document.getElementById("site-age");
const start = Date.parse(clock.dateTime);

function showAge() {
  const seconds = Math.max(0, Math.floor((Date.now() - start) / 1000));
  const days = Math.floor(seconds / 86400);
  const time = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
  clock.textContent = days + " 天 " + time.map(n => String(n).padStart(2, "0")).join("∶");
}

showAge();
setInterval(showAge, 1000);

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function setupCover() {
  const cover = document.querySelector(".journal-cover");
  const art = cover.querySelector(".cover-art");
  const title = cover.querySelector(".cover-copy");
  const header = document.querySelector(".md-header");
  let height = cover.offsetHeight;
  let frame;
  let previous;

  function paint() {
    frame = null;
    const y = Math.min(height, Math.max(0, window.scrollY));
    if (y === previous) return;
    previous = y;
    header.classList.toggle("past-cover-top", y > 50);
    const travel = reducedMotion.matches ? 0 : y;
    const progress = travel / height;

    // The cover scrolls with the page. Moving the art down by 70% of that
    // distance leaves a net upward motion of 30%, matching the original.
    art.style.transform = `translateY(${travel * .7}px) scale(${1 + progress * .1})`;
    art.style.opacity = 1 - progress * .8;
    title.style.transform = `translateY(${travel * .5}px)`;
    title.style.opacity = Math.max(0, 1 - progress * 2);
  }

  function requestPaint() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function refresh() {
    previous = undefined;
    height = cover.offsetHeight;
    requestPaint();
  }

  window.addEventListener("scroll", requestPaint, { passive: true });
  window.addEventListener("resize", refresh);
  window.addEventListener("pageshow", refresh);
  reducedMotion.addEventListener("change", refresh);
  paint();
}

function revealJournal() {
  if (reducedMotion.matches || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove("await-reveal");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -24px" });

  for (const item of document.querySelectorAll(
    ".journal-meta, .profile-sheet, .journal-title, .projects a, .paper-card, .journal-favorite"
  )) {
    if (item.getBoundingClientRect().bottom < 0) continue;
    item.classList.add("reveal-item", "await-reveal");
    observer.observe(item);
  }
}

function setupShortcuts() {
  const group = document.querySelector(".journal-shortcuts");
  const drawer = document.querySelector(".journal-drawer");
  const buttons = [...group.querySelectorAll("button")];
  const panelFor = button => document.getElementById(button.getAttribute("aria-controls"));
  let active;
  let animation;

  function select(button, fromFragment = false) {
    const oldHeight = drawer.getBoundingClientRect().height;
    animation?.cancel();
    active = button;
    for (const control of buttons) {
      control.setAttribute("aria-expanded", String(control === active));
      panelFor(control).hidden = control !== active;
    }

    const newHeight = drawer.offsetHeight;
    if (!reducedMotion.matches && oldHeight !== newHeight) {
      animation = drawer.animate(
        [{ height: oldHeight + "px" }, { height: newHeight + "px" }],
        { duration: 320, easing: "cubic-bezier(.2,.7,.25,1)" }
      );
    }
    if (fromFragment) return;
    const target = button ? panelFor(button).id : "start-content";
    history.replaceState(history.state, "", "#" + target);
    if (!button) return;

    // On a short screen, reveal the panel while keeping its controls in reach.
    const rect = group.getBoundingClientRect();
    const headroom = rect.top - document.querySelector(".md-header").offsetHeight - 12;
    const distance = Math.min(headroom, rect.bottom + newHeight + 16 - innerHeight);
    if (distance > 0) {
      window.scrollBy({ top: distance, behavior: reducedMotion.matches ? "instant" : "smooth" });
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      select(active === button ? null : button);
    });
  }
  group.parentElement.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !active) return;
    active.focus({ preventScroll: true });
    select(null);
  });

  // Keep bookmarked addresses of the four original sections usable.
  function openFragment() {
    const button = buttons.find(control => "#" + panelFor(control).id === location.hash);
    if (!button) return;
    select(button, true);
    group.scrollIntoView({ block: "start", behavior: "instant" });
  }
  window.addEventListener("hashchange", openFragment);
  openFragment();
}

function setupMusic() {
  const player = document.querySelector(".journal-music");
  const audio = player.querySelector("audio");
  const controls = player.querySelector(".music-controls");
  const toggle = controls.querySelector(".music-toggle");
  const loop = controls.querySelector(".music-loop");
  const bar = controls.querySelector("input");
  const elapsed = controls.querySelector(".music-elapsed");
  const duration = controls.querySelector(".music-duration");
  const time = seconds => Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");

  function updateTime() {
    if (Number.isFinite(audio.duration)) {
      bar.max = audio.duration;
      duration.textContent = time(Math.round(audio.duration));
    }
    bar.value = audio.currentTime;
    elapsed.textContent = time(audio.currentTime);
    bar.setAttribute("aria-valuetext", elapsed.textContent + " / " + duration.textContent);
    bar.style.setProperty("--played", (100 * bar.value / bar.max) + "%");
  }

  function syncPlayButton() {
    toggle.classList.toggle("is-playing", !audio.paused);
    toggle.setAttribute("aria-label", (audio.paused ? "播放" : "暂停") + "潮汐手记");
  }

  function useNativeControls() {
    controls.hidden = true;
    audio.controls = true;
  }

  toggle.addEventListener("click", async () => {
    if (!audio.paused) return audio.pause();
    try {
      await audio.play();
    } catch {
      useNativeControls();
    }
  });
  bar.addEventListener("input", () => {
    audio.currentTime = bar.valueAsNumber;
    updateTime();
  });
  loop.addEventListener("click", () => {
    audio.loop = !audio.loop;
    loop.setAttribute("aria-pressed", String(audio.loop));
  });
  audio.addEventListener("error", useNativeControls);
  audio.addEventListener("play", syncPlayButton);
  audio.addEventListener("pause", syncPlayButton);
  audio.addEventListener("timeupdate", updateTime);
  audio.addEventListener("loadedmetadata", updateTime);
  if (audio.error) return;
  updateTime();
  audio.controls = false;
  controls.hidden = false;
}

setupCover();
setupShortcuts();
setupMusic();
revealJournal();
