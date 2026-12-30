// Keep native anchors, downloads and mail links intact.
for (const link of document.querySelectorAll("a[href]")) {
  if (!/^https?:$/.test(link.protocol) || link.origin === location.origin) continue;
  if (!link.target) link.target = "_blank";
  if (link.target === "_blank") link.relList.add("noopener");
  link.classList.add("cross-origin");
}
