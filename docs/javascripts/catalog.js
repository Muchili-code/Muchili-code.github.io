(() => {
  const root = document.querySelector(".full-index");
  const form = root.querySelector("form");
  const { q, course, kind } = form.elements;
  const summary = form.querySelector(".index-results");
  const topics = [...form.querySelectorAll("[data-topic]")];
  const courses = [...root.querySelectorAll("[data-filter]")];
  const groups = [...root.querySelectorAll("[data-course]")];
  const params = new URLSearchParams(location.search);
  // Material uses "q" to open its site-wide search. Translate older index links first.
  if (params.has("q")) {
    if (!params.has("keyword")) params.set("keyword", params.get("q"));
    params.delete("q");
  }
  let topic = topics.find(b => b.dataset.topic === params.get("topic"))?.dataset.topic || "";

  function filter() {
    const search = q.value.trim();
    const terms = search.toLowerCase().split(/\s+/);
    const state = { keyword: search, course: course.value, topic, kind: kind.value };
    let count = 0;

    for (const button of topics) {
      button.setAttribute("aria-pressed", button.dataset.topic === topic);
    }
    for (const link of courses) {
      link.setAttribute("aria-current", link.dataset.filter === course.value);
    }
    for (const group of groups) {
      let found = 0;
      for (const row of group.querySelectorAll("li")) {
        const tags = row.dataset.topics;
        const text = [group.dataset.course, tags, row.dataset.kind, row.textContent].join(" ").toLowerCase();
        row.hidden = Boolean(
          (course.value && group.dataset.course !== course.value) ||
          (topic && !tags.split(" ").includes(topic)) ||
          (kind.value && !row.dataset.kind.split(" ").includes(kind.value)) ||
          !terms.every(word => text.includes(word))
        );
        if (!row.hidden) found++;
      }
      group.hidden = found === 0;
      count += found;
    }
    summary.hidden = !Object.values(state).some(Boolean);
    summary.querySelector("[role=status]").textContent = count
      ? [course.value, count + " 份资料"].filter(Boolean).join(" · ")
      : "没有匹配的笔记";
    for (const [key, value] of Object.entries(state)) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    const query = params.toString();
    const hash = location.hash.startsWith("#course-") && !summary.hidden ? "" : location.hash;
    history.replaceState(history.state, "", location.pathname + (query ? "?" + query : "") + hash);
  }

  for (const field of [q, course, kind]) {
    field.value = params.get(field === q ? "keyword" : field.name) || "";
    if (field.selectedIndex === -1) field.selectedIndex = 0;
  }
  for (const button of topics) {
    button.addEventListener("click", () => {
      topic = topic === button.dataset.topic ? "" : button.dataset.topic;
      filter();
    });
  }
  for (const link of courses) {
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      course.value = link.dataset.filter;
      filter();
      if (form.getBoundingClientRect().top < 60) form.scrollIntoView({block: "start"});
    });
  }
  form.hidden = false;
  form.addEventListener("input", filter);
  form.addEventListener("reset", () => {
    topic = "";
    requestAnimationFrame(filter);
  });
  form.addEventListener("submit", event => event.preventDefault());
  filter();
})();
