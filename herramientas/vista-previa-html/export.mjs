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
for (const f of ["data", "i18n", "assistant"]) {
  const src = fs.readFileSync(path.join(web, "lib", f + ".ts"), "utf8");
  const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
  fs.writeFileSync(path.join(tmp, f + ".js"), js);
}
const data = require(path.join(tmp, "data.js"));
const { dict } = require(path.join(tmp, "i18n.js"));
const { assistantTopics, fillAnswer } = require(path.join(tmp, "assistant.js"));
const { locales } = data;
// Las respuestas con {hours} llevan el horario por defecto (la vista previa no lee la hoja de Sonia)
for (const l of locales) for (const f of dict[l].faq.items) f.a = data.fillHours(f.a, data.defaultHours, l);
const rel = (p) => p.replace(/^\//, "");
const payload = {
  site: data.site,
  categories: data.categories.map((c) => ({ ...c, image: rel(c.image) })),
  services: data.services,
  dict,
  locales,
  glDates: data.glDates,
  // Respuestas del asistente con precios y duraciones ya puestos
  assistant: Object.fromEntries(locales.map((l) => [l, assistantTopics[l].map((tp) => ({ ...tp, qa: tp.qa.map((x) => ({ ...x, a: fillAnswer(x.a, l) })) }))])),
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
// Español: index.html, reservar.html…; otros idiomas: en.html, en-reservar.html, ca-cookies.html…
const prefix = (l) => (l === "es" ? "" : `${l}-`);
const homeFile = (l) => (l === "es" ? "index.html" : `${l}.html`);
for (const l of locales) {
  const p = prefix(l);
  pages.push([`${l}/index.html`, homeFile(l)]);
  pages.push([`${l}/reservar/index.html`, `${p}reservar.html`]);
  for (const s of legal) pages.push([`${l}/legal/${s}/index.html`, `${p}${s}.html`]);
}
const mapHref = (h) => {
  const m = h.match(/^([^?#]*)(.*)$/);
  let [, p, rest] = m;
  let r;
  const L = `(${locales.join("|")})`;
  if (p === "/") r = "index.html";
  else if ((r = p.match(new RegExp(`^\\/${L}\\/?$`)))) r = homeFile(r[1]);
  else if ((r = p.match(new RegExp(`^\\/${L}\\/reservar\\/?$`)))) r = prefix(r[1]) + "reservar.html";
  else if ((r = p.match(new RegExp(`^\\/${L}\\/legal\\/([^/]+)\\/?$`)))) r = prefix(r[1]) + r[2] + ".html";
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
  "Abre index.html con doble clic (otros idiomas: en.html, ca.html, gl.html).\n" +
  "No necesita internet ni instalar nada. La reserva es una simulacion: no envia datos.\n" +
  "Para publicarla, sube esta carpeta completa a cualquier hosting.\n");

// 5) Archivo único para WhatsApp (se ve aunque el visor no ejecute JavaScript)
{
  const { buildSingle } = await import("./archivo-unico.mjs");
  const outFile = path.resolve(web, "..", "docs", "web", "Sonia_Beauty_Studio_web.html");
  const size = buildSingle({ dest, pages, css, payload, web, here, outFile });
  console.log("Archivo único:", outFile, (size / 1024 / 1024).toFixed(2) + " MB");
}

// 6) ZIP
fs.mkdirSync(path.dirname(zipPath), { recursive: true });
fs.rmSync(zipPath, { force: true });
execFileSync("zip", ["-qr", zipPath, path.basename(dest)], { cwd: path.dirname(dest) });
fs.rmSync(path.dirname(dest), { recursive: true, force: true });
fs.rmSync(tmp, { recursive: true, force: true });
console.log("HTML:", dest, "\nZIP:", zipPath, "\nCSS:", [...cssFiles].join(", "));
