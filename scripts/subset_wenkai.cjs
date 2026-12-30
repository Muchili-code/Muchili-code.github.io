// Optional maintenance command, run after mkdocs build. The site serves the committed results.
const fs = require("node:fs");
const path = require("node:path");
const subset = require("subset-font");
const root = path.resolve(__dirname, "..");
const dir = path.join(root, "docs/css/fonts");
const site = path.resolve(process.argv[3] || "site");
const read = file => fs.readFileSync(file, "utf8");

function ranges(chars) {
  const blocks = [];
  for (const c of chars) {
    const n = c.codePointAt(0);
    const last = blocks.at(-1);
    if (last && last[1] === n - 1) last[1] = n;
    else blocks.push([n, n]);
  }
  return blocks.map(([a, b]) => "U+" + a.toString(16) + (a === b ? "" : "-" + b.toString(16))).join(",");
}

async function main() {
  if (!process.argv[2]) throw Error("Expected the path to LXGWWenKaiScreen.ttf");
  const font = fs.readFileSync(process.argv[2]);
  const initial = ["index.html", "Tag/tag.html", "indices/index.html", "indices/tech/index.html"];
  const files = fs.readdirSync(site, {recursive: true}).filter(f => f.endsWith(".html")).sort();
  if (files.length < initial.length) throw Error("Build the site before refreshing fonts");
  const known = new Set();
  const cssPath = path.join(dir, "reading.css");
  const header = read(cssPath).split("/* Generated CJK ranges */")[0].trimEnd();
  let css = header + "\n/* Generated CJK ranges */\n";
  for (const [name, list] of [["index", initial], ["notes", files]]) {
    const chars = [];
    for (const file of list) {
      const html = read(path.join(site, file));
      for (const ch of html.match(/[\u2e80-\u9fff\uf900-\ufaff\uff01-\uff65]/gu) || []) {
        if (!known.has(ch)) chars.push(ch);
        known.add(ch);
      }
    }
    if (!chars.length) continue;
    chars.sort();
    const data = await subset(font, chars.join(""), {targetFormat: "woff2"});
    fs.writeFileSync(path.join(dir, "wenkai-" + name + ".woff2"), data);
    css += '@font-face {\n  font-family: "LXGW WenKai Screen";\n' +
      '  src: local("LXGW WenKai Screen"), url("wenkai-' + name + '.woff2") format("woff2");\n' +
      '  font-display: swap;\n  unicode-range: ' + ranges(chars) + ';\n}\n';
    console.log(name, chars.length, "characters", data.length, "bytes");
  }
  fs.writeFileSync(cssPath, css, "utf8");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
