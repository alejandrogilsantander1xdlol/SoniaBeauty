// Herramienta SOLO de vista previa: no forma parte de la web (Next.js, carpeta web/).
// Toma la web compilada (web/out) y genera una copia HTML que se abre con doble clic,
// para revisar el diseño sin servidor. Uso (desde la raíz del repositorio):
//   cd web && npx next build && cd .. && node herramientas/vista-previa-html/export.mjs
// Genera docs/web/Sonia_Beauty_Studio_web_HTML.zip
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));
const web = path.resolve(here, "..", "..", "web");
const ts = createRequire(path.join(web, "package.json"))("typescript");
const out = path.join(web, "out");
const dest = path.join(here, "salida", "Sonia_Beauty_Studio_web_HTML");
const zipPath = path.resolve(web, "..", "docs", "web", "Sonia_Beauty_Studio_web_HTML.zip");

// 1) Datos y textos desde lib/*.ts
const tmp = fs.mkdtempSync(path.join(fs.realpathSync(require("node:os").tmpdir()), "sbs-"));
for (const f of ["data", "i18n"]) {
  const src = fs.readFileSync(path.join(web, "lib", f + ".ts"), "utf8");
  const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
  fs.writeFileSync(path.join(tmp, f + ".js"), js);
}
const data = require(path.join(tmp, "data.js"));
const { dict } = require(path.join(tmp, "i18n.js"));
const rel = (p) => p.replace(/^\//, "");
const payload = {
  site: data.site,
  categories: data.categories.map((c) => ({ ...c, image: rel(c.image) })),
  services: data.services,
  dict,
};

// 2) Carpeta de salida limpia
fs.rmSync(dest, { recursive: true, force: true });
fs.mkdirSync(path.join(dest, "assets", "fonts"), { recursive: true });
fs.cpSync(path.join(web, "public", "img"), path.join(dest, "img"), { recursive: true });
fs.copyFileSync(path.join(web, "public", "favicon.svg"), path.join(dest, "favicon.svg"));
fs.copyFileSync(path.join(here, "app.js"), path.join(dest, "assets", "app.js"));
fs.writeFileSync(path.join(dest, "assets", "data.js"), "window.SBS = " + JSON.stringify(payload) + ";\n");

// 3) Páginas
const legal = ["aviso-legal", "privacidad", "cookies"];
const pages = [];
for (const l of ["es", "en"]) {
  const p = l === "en" ? "en-" : "";
  pages.push([`${l}/index.html`, l === "en" ? "en.html" : "index.html"]);
  pages.push([`${l}/reservar/index.html`, `${p}reservar.html`]);
  for (const s of legal) pages.push([`${l}/legal/${s}/index.html`, `${p}${s}.html`]);
}
const mapHref = (h) => {
  const m = h.match(/^([^?#]*)(.*)$/);
  let [, p, rest] = m;
  let r;
  if (p === "/" || p === "/es/" || p === "/es") r = "index.html";
  else if (p === "/en/" || p === "/en") r = "en.html";
  else if ((r = p.match(/^\/(es|en)\/reservar\/?$/))) r = (r[1] === "en" ? "en-" : "") + "reservar.html";
  else if ((r = p.match(/^\/(es|en)\/legal\/([^/]+)\/?$/))) r = (r[1] === "en" ? "en-" : "") + r[2] + ".html";
  else r = rel(p);
  return r + rest;
};

const cssFiles = new Set();
for (const [from, to] of pages) {
  let html = fs.readFileSync(path.join(out, from), "utf8");
  html = html.replace(/<link[^>]+rel="stylesheet"[^>]*>/g, (tag) => {
    const href = tag.match(/href="([^"]+)"/)?.[1];
    if (href) cssFiles.add(href);
    return "";
  });
  html = html.replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g, "");
  html = html.replace(/<link[^>]+href="\/_next\/[^"]*"[^>]*>/g, "");
  html = html.replace(/(href|src)="(\/[^"]*)"/g, (_, a, v) => `${a}="${mapHref(v)}"`);
  html = html.replace("</head>", '<link rel="stylesheet" href="assets/styles.css"></head>');
  html = html.replace("</body>", '<script src="assets/data.js"></script><script src="assets/app.js"></script></body>');
  fs.writeFileSync(path.join(dest, to), html);
}

// 4) Estilos y fuentes
let css = "";
for (const href of cssFiles) css += fs.readFileSync(path.join(out, href), "utf8") + "\n";
css = css.replace(/url\((["']?)\/_next\/static\/media\/([^)"']+)\1\)/g, (_, q, name) => {
  fs.copyFileSync(path.join(out, "_next", "static", "media", name), path.join(dest, "assets", "fonts", name));
  return `url(fonts/${name})`;
});
fs.writeFileSync(path.join(dest, "assets", "styles.css"), css);

fs.writeFileSync(path.join(dest, "LEEME.txt"),
  "Sonia Beauty Studio - web en HTML (maqueta)\n\n" +
  "Abre index.html con doble clic (version en ingles: en.html).\n" +
  "No necesita internet ni instalar nada. La reserva es una simulacion: no envia datos.\n" +
  "Para publicarla, sube esta carpeta completa a cualquier hosting.\n");

// 5) Archivo único: todas las páginas, estilos, fuentes (latin) e imágenes en un solo .html
{
  const single = path.resolve(web, "..", "docs", "web", "Sonia_Beauty_Studio_web.html");
  const logoD = fs.readFileSync(path.join(web, "components", "Logo.tsx"), "utf8").match(/<path d="([^"]+)"/)[1];
  const views = {};
  for (const [, to] of pages) {
    const html = fs.readFileSync(path.join(dest, to), "utf8");
    let body = html.match(/<body[^>]*>([\s\S]*)<\/body>/)[1]
      .replace(/<script src="assets\/[^"]+"><\/script>/g, "")
      .split(logoD).join("__LOGO_D__")
      .replace(/(["(])img\/([\w.-]+)/g, "$1__IMG:$2__");
    views[to] = { lang: html.match(/<html lang="(\w+)"/)[1], title: html.match(/<title>([\s\S]*?)<\/title>/)[1], body };
  }
  const fontCss = css.replace(/@font-face\{[^}]*\}/g, (block) => {
    const woff2 = block.match(/url\(fonts\/([^)]+\.woff2)\)/);
    if (!woff2 || !/-latin-\d/.test(woff2[1])) return "";
    const b64 = fs.readFileSync(path.join(dest, "assets", "fonts", woff2[1])).toString("base64");
    return block.replace(/src:[^;}]+/, `src:url(data:font/woff2;base64,${b64}) format("woff2")`);
  });
  const imgs = {};
  for (const f of fs.readdirSync(path.join(dest, "img"))) imgs[f] = fs.readFileSync(path.join(dest, "img", f)).toString("base64");
  const fav = "data:image/svg+xml;base64," + fs.readFileSync(path.join(dest, "favicon.svg")).toString("base64");
  const safe = (o) => JSON.stringify(o).replace(/<\/(script)/gi, "<\\/$1").replace(/<!--/g, "<\\!--");
  const router = `
window.SBS_SINGLE = true;
(function () {
  var V = window.SBS_VIEWS, IM = window.SBS_IMGS, LD = window.SBS_LOGO, blobs = {}, ctl = null, current = "index.html";
  Object.keys(IM).forEach(function (n) {
    var bin = atob(IM[n]), u8 = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    blobs[n] = URL.createObjectURL(new Blob([u8], { type: "image/webp" }));
  });
  window.SBS.categories.forEach(function (c) { c.image = blobs[c.image.replace("img/", "")]; });
  function show(href) {
    var m = href.match(/^([\\w.-]+\\.html)?(\\?[^#]*)?(#.*)?$/);
    if (!m) return false;
    var file = m[1] || current, v = V[file];
    if (!v) return false;
    if (ctl) ctl.abort();
    document.documentElement.lang = v.lang;
    document.title = v.title.replace(/&amp;/g, "&");
    document.body.innerHTML = v.body.replace(/__IMG:([\\w.-]+)__/g, function (x, n) { return blobs[n] || ""; }).split("__LOGO_D__").join(LD);
    window.SBS_QUERY = m[2] || "";
    current = file;
    ctl = window.SBSInit();
    var el = m[3] && m[3].length > 1 ? document.getElementById(decodeURIComponent(m[3].slice(1))) : null;
    if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
    return true;
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var h = a.getAttribute("href");
    if (/^[\\w.-]+\\.html/.test(h) && show(h)) e.preventDefault();
  });
  document.addEventListener("DOMContentLoaded", function () { show("index.html"); });
})();`;
  const out1 = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#f7f3e8"><title>${views["index.html"].title}</title>
<link rel="icon" href="${fav}"><style>${fontCss}</style>
<script>window.SBS = ${safe(payload)};</script>
<script>window.SBS_VIEWS = ${safe(views)};</script>
<script>window.SBS_LOGO = ${safe(logoD)}; window.SBS_IMGS = ${safe(imgs)};</script>
<script>${fs.readFileSync(path.join(here, "app.js"), "utf8")}</script>
<script>${router}</script>
</head><body></body></html>
`;
  fs.writeFileSync(single, out1);
  console.log("Archivo único:", single, (out1.length / 1024 / 1024).toFixed(2) + " MB");
}

// 6) ZIP
fs.mkdirSync(path.dirname(zipPath), { recursive: true });
fs.rmSync(zipPath, { force: true });
execFileSync("zip", ["-qr", zipPath, path.basename(dest)], { cwd: path.dirname(dest) });
fs.rmSync(path.dirname(dest), { recursive: true, force: true });
fs.rmSync(tmp, { recursive: true, force: true });
console.log("HTML:", dest, "\nZIP:", zipPath, "\nCSS:", [...cssFiles].join(", "));
