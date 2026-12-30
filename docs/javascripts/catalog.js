(() => {
  const root = document.querySelector("[data-catalog]");
  const form = root.querySelector("form");
  const status = root.querySelector('[role="status"]');
  const groups = [...root.querySelectorAll("[data-course]")];
  const params = new URLSearchParams(location.search);

  function filter() {
    const values = new FormData(form);
    const terms = values.get("q").trim().toLowerCase().split(/\s+/);
    const course = values.get("course");
    const topic = values.get("topic");
    const kind = values.get("kind");
    let count = 0;

    for (const group of groups) {
      let found = 0;
      for (const row of group.querySelectorAll("li")) {
        const topics = row.dataset.topics;
        const haystack = [group.dataset.course, topics, row.textContent].join(" ").toLowerCase();
        row.hidden = Boolean(
          (course && group.dataset.course !== course) ||
          (topic && !topics.split(" ").includes(topic)) ||
          (kind && row.dataset.kind !== kind) ||
          !terms.every(word => haystack.includes(word))
        );
        if (!row.hidden) found++;
      }
      group.hidden = found === 0;
      count += found;
    }
    status.textContent = count ? `找到 ${count} 份资料` : "没找到符合条件的资料，试试其他关键词或重置筛选。";
    for (const [key, value] of values) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    const query = params.toString();
    history.replaceState(null, "", location.pathname + (query ? "?" + query : "") + location.hash);
  }

  form.hidden = false;
  for (const field of form.elements) {
    if (!field.name || !params.has(field.name)) continue;
    field.value = params.get(field.name);
    if (field.selectedIndex === -1) field.selectedIndex = 0;
  }
  form.addEventListener("input", filter);
  // The reset event fires before the browser restores the default values.
  form.addEventListener("reset", () => requestAnimationFrame(filter));
  form.addEventListener("submit", event => event.preventDefault());
  filter();
})();
