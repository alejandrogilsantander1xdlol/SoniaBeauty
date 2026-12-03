// Genera UN solo .html para enviar por WhatsApp.
// Clave: la portada va escrita en el propio HTML (texto, imágenes en base64 y carta de
// precios completa), así se ve aunque el visor del móvil NO ejecute JavaScript
// (vista previa de WhatsApp / iPhone). Si hay JavaScript, se activan pestañas, reserva,
// asistente, inglés y páginas legales.
import fs from "node:fs";
import path from "node:path";

export function buildSingle({ dest, pages, css, payload, web, here, outFile }) {
  const logoD = fs.readFileSync(path.join(web, "components", "Logo.tsx"), "utf8").match(/<path d="([^"]+)"/)[1];
  const mime = (f) => (f.endsWith(".webp") ? "image/webp" : f.endsWith(".png") ? "image/png" : "image/jpeg");
  const dataUri = {};
  for (const f of fs.readdirSync(path.join(dest, "img")))
    dataUri[f] = `data:${mime(f)};base64,` + fs.readFileSync(path.join(dest, "img", f)).toString("base64");
  const read = (f) => fs.readFileSync(path.join(dest, f), "utf8");
  const bodyOf = (html) => html.match(/<body[^>]*>([\s\S]*)<\/body>/)[1].replace(/<script src="assets\/[^"]+"><\/script>/g, "");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // ---- Portada estática (ES) ----
  const indexHtml = read("index.html");
  let home = bodyOf(indexHtml);
  // Imágenes incrustadas
  home = home.replace(/src="img\/([\w.-]+)"/g, (_, n) => `src="${dataUri[n]}" data-img="${n}"`);
  // Carta de precios completa (sin JS se ven todas las categorías una debajo de otra)
  const { dict, categories, services } = payload;
  const T = dict.es;
  const euro = (n) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
  const panels = categories.slice(1).map((c) => {
    const items = services.filter((s) => s.cat === c.id).map((s) =>
      `<li class="menu__item"><div><span class="menu__name">${esc(s.name.es)}</span><span class="menu__meta">${s.minutes} ${T.catalog.min}</span></div>` +
      `<div class="menu__price">${euro(s.price)}</div><a class="btn btn--ghost btn--sm" href="reservar.html?s=${s.id}">${T.catalog.book}</a></li>`).join("");
    const img = c.image.replace("img/", "");
    return `<div class="menu__panel menu__panel--static"><div class="menu__panel-head"><div><h3>${esc(c.name.es)}</h3><p>${esc(c.description.es)}</p></div>` +
      `<div class="arch menu__thumb"><img src="${dataUri[img]}" data-img="${img}" alt=""></div></div><ul class="menu__list">${items}</ul>` +
      `<p class="menu__note">${T.catalog.note}</p></div>`;
  }).join("");
  const i = home.indexOf('id="precios"'), j = home.indexOf("</section>", i);
  const tail = "</div></div></div>";
  if (i < 0 || home.slice(j - tail.length, j) !== tail) throw new Error("No encuentro el final de la carta de precios");
  home = home.slice(0, j - tail.length) + panels + home.slice(j - tail.length);
  // Ancla para "Cómo reservar"
  const k = home.indexOf(T.how.eyebrow);
  const sec = home.lastIndexOf('<section class="section section--dark">', k);
  if (sec < 0) throw new Error("No encuentro la sección Cómo reservar");
  home = home.slice(0, sec) + '<section class="section section--dark" id="reservar">' + home.slice(sec + '<section class="section section--dark">'.length);
  // Enlaces internos: con JS navegan (data-route); sin JS llevan a una sección de la misma página
  home = home.replace(/href="([\w.-]+\.html)([^"]*)"/g, (_, file, rest) => {
    const route = file + rest;
    let fb = "#";
    if (file === "index.html") fb = rest.startsWith("#") ? rest : "#";
    else if (/reservar\.html$/.test(file)) fb = "#reservar";
    return `href="${fb}" data-route="${route}"`;
  });

  // ---- Resto de vistas (solo con JS): imágenes y logo como marcadores ----
  const views = {};
  for (const [, to] of pages) {
    if (to === "index.html") continue;
    const html = read(to);
    views[to] = {
      lang: html.match(/<html lang="(\w+)"/)[1],
      title: html.match(/<title>([\s\S]*?)<\/title>/)[1],
      body: bodyOf(html).split(logoD).join("__LOGO_D__").replace(/(["(])img\/([\w.-]+)/g, "$1__IMG:$2__"),
    };
  }

  // ---- Estilos: fuentes latin incrustadas + reglas sin JavaScript ----
  const fontCss = css.replace(/@font-face\{[^}]*\}/g, (block) => {
    const woff2 = block.match(/url\(fonts\/([^)]+\.woff2)\)/);
    if (!woff2 || !/-latin-\d/.test(woff2[1])) return "";
    const b64 = fs.readFileSync(path.join(dest, "assets", "fonts", woff2[1])).toString("base64");
    return block.replace(/src:[^;}]+/, `src:url(data:font/woff2;base64,${b64}) format("woff2")`);
  });
  const noJs = `
html:not(.js) .reveal{opacity:1;transform:none}
html:not(.js) .menu{display:block}
html:not(.js) .menu__tabs{display:none}
html:not(.js) .menu__panel+.menu__panel{margin-top:28px}
html.js .menu__panel--static{display:none}
html:not(.js) .assistant-fab,html:not(.js) .burger{display:none}`;
  const fav = "data:image/svg+xml;base64," + fs.readFileSync(path.join(dest, "favicon.svg")).toString("base64");
  const safe = (o) => JSON.stringify(o).replace(/<\/(script)/gi, "<\\/$1").replace(/<!--/g, "<\\!--");

  const router = `
window.SBS_SINGLE = true;
(function () {
  var V = window.SBS_VIEWS, LD = window.SBS_LOGO, IMG = {}, ctl = null, current = "index.html";
  function show(href) {
    var m = href.match(/^([\\w.-]+\\.html)?(\\?[^#]*)?(#.*)?$/);
    if (!m) return false;
    var file = m[1] || current, v = V[file];
    if (!v) return false;
    if (file === current && !m[2] && m[3] && m[3].length > 1) {
      var t = document.getElementById(decodeURIComponent(m[3].slice(1)));
      if (t) { document.body.style.overflow = ""; t.scrollIntoView({ behavior: "smooth", block: "start" }); return true; }
    }
    if (ctl) ctl.abort();
    document.documentElement.lang = v.lang;
    document.title = v.title.replace(/&amp;/g, "&");
    document.body.innerHTML = v.body.replace(/__IMG:([\\w.-]+)__/g, function (x, n) { return IMG[n] || ""; }).split("__LOGO_D__").join(LD);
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
    var h = a.getAttribute("data-route") || a.getAttribute("href");
    if (/^[\\w.-]+\\.html/.test(h) && show(h)) e.preventDefault();
  });
  document.addEventListener("DOMContentLoaded", function () {
    Array.prototype.forEach.call(document.querySelectorAll("img[data-img]"), function (im) { IMG[im.getAttribute("data-img")] = im.getAttribute("src"); });
    window.SBS.categories.forEach(function (c) { c.image = IMG[c.image.replace("img/", "")] || c.image; });
    V["index.html"] = { lang: "es", title: document.title, body: document.body.innerHTML };
    ctl = window.SBSInit();
  });
})();`;

  const title = indexHtml.match(/<title>([\s\S]*?)<\/title>/)[1];
  const html = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.className += " js"; window.SBS_SINGLE = true;</script>
<meta name="theme-color" content="#f7f3e8"><title>${title}</title>
<link rel="icon" href="${fav}"><style>${fontCss}${noJs}</style>
<script>window.SBS = ${safe(payload)};</script>
<script>window.SBS_VIEWS = ${safe(views)}; window.SBS_LOGO = ${safe(logoD)};</script>
<script>${fs.readFileSync(path.join(here, "app.js"), "utf8")}</script>
<script>${router}</script>
</head><body>${home}</body></html>
`;
  fs.writeFileSync(outFile, html);
  return html.length;
}
