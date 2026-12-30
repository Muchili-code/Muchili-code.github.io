// Arithmatex has already identified math. Never scan regular expressions or code.
(() => {
  function render(node, tex, displayMode) {
    katex.render(tex, node, {
      displayMode,
      throwOnError: false,
      strict: "ignore",
      trust: false
    });
  }

  for (const node of document.querySelectorAll(".arithmatex")) {
    const value = node.textContent.trim();
    const display = value.startsWith("\\[") && value.endsWith("\\]");
    if (display || (value.startsWith("\\(") && value.endsWith("\\)"))) {
      render(node, value.slice(2, -2), display);
    }
  }

  // MkDocs copies heading text into the ToC without its Arithmatex spans.
  for (const link of document.querySelectorAll('.md-nav__link[href*="#"]')) {
    const walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.data.includes("\\(") && !node.parentElement.closest(".katex, code")) texts.push(node);
    }
    for (const node of texts) {
      const pieces = node.data.split(/\\\((.+?)\\\)/g);
      node.replaceWith(...pieces.map((part, i) => {
        if (i % 2 === 0) return part;
        const span = document.createElement("span");
        render(span, part, false);
        return span;
      }));
    }
  }
})();
