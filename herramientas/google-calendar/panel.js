// =====================================================================================
// PANEL DE SONIA: hoja de Google con servicios, precios, horario, días cerrados y aviso.
// La crea la función crearPanel() (una sola vez). La web y las reservas la leen al momento.
// Si la hoja no existe o falla, se usan los datos con los que se publicó la web.
// =====================================================================================

var TABS = { help: "Cómo usar", services: "Servicios", hours: "Horario", closed: "Días cerrados", notice: "Aviso" };
var TR_LANGS = ["en", "ca", "gl"];
var DAY_NAMES = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
var DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];
var CACHE_SECONDS = 30;

function panel_() {
  var id = PropertiesService.getScriptProperties().getProperty("PANEL_ID");
  if (!id) return null;
  try { return SpreadsheetApp.openById(id); } catch (err) { return null; }
}

// Lo que la web y las reservas necesitan. Se guarda 30 segundos para que la web vaya rápida.
function content_(fresh) {
  var cache = CacheService.getScriptCache();
  if (!fresh) {
    var hit = cache.get("content");
    if (hit) return JSON.parse(hit);
  }
  var out = null, ss = panel_();
  if (ss) {
    try { out = readPanel_(ss); } catch (err) { Logger.log("No se pudo leer el panel: " + err); }
  }
  if (!out) out = defaultContent_();
  try { cache.put("content", JSON.stringify(out), CACHE_SECONDS); } catch (err) {}
  return out;
}

function defaultContent_() {
  var hours = {};
  CONFIG.days.forEach(function (d) { hours[d] = { open: CONFIG.open, close: CONFIG.close }; });
  return {
    source: "web",
    services: Object.keys(SERVICES).map(function (id) {
      var s = SERVICES[id];
      return { id: id, cat: s.cat, name: s.names, price: s.price, minutes: s.minutes, visible: true };
    }),
    hours: hours,
    closed: CONFIG.closedDates.map(function (d) { return [d, d, ""]; }),
    notice: null,
    warnings: [],
  };
}

// Servicios por id (incluye los ocultos, para que los recordatorios de citas ya hechas sigan funcionando).
function serviceMap_(content) {
  var map = {};
  Object.keys(SERVICES).forEach(function (id) {
    var s = SERVICES[id];
    map[id] = { name: s.name, names: s.names, minutes: s.minutes, price: s.price, cat: s.cat, visible: false };
  });
  (content || content_()).services.forEach(function (s) {
    map[s.id] = { name: s.name.es, names: s.name, minutes: s.minutes, price: s.price, cat: s.cat, visible: s.visible !== false };
  });
  return map;
}

function isClosedDate_(content, key) {
  return content.closed.some(function (r) { return key >= r[0] && key <= r[1]; });
}

// ---------- Lectura de la hoja ----------

function readPanel_(ss) {
  var warnings = [];
  var services = readServices_(ss, warnings);
  if (!services.length) { warnings.push("No hay ningún servicio válido: se usan los de la web."); services = defaultContent_().services; }
  return {
    source: "panel",
    services: services,
    hours: readHours_(ss, warnings),
    closed: readClosed_(ss, warnings),
    notice: readNotice_(ss, warnings),
    warnings: warnings,
  };
}

var SV = { cat: 0, name: 1, price: 2, minutes: 3, visible: 4, en: 5, ca: 6, gl: 7, id: 8, base: 9 };

function readServices_(ss, warnings) {
  var sh = ss.getSheetByName(TABS.services);
  if (!sh) { warnings.push("Falta la pestaña «" + TABS.services + "»."); return []; }
  var last = sh.getLastRow();
  if (last < 2) return [];
  var rows = sh.getRange(2, 1, last - 1, 10).getValues();
  var catByName = {};
  CATEGORIES.forEach(function (c) { catByName[norm_(c.name)] = c.id; });
  var used = {}, out = [];
  rows.forEach(function (r, i) {
    var row = i + 2, name = String(r[SV.name] || "").trim();
    if (!name) return;
    var cat = catByName[norm_(r[SV.cat])];
    var price = num_(r[SV.price]), minutes = Math.round(num_(r[SV.minutes]));
    if (!cat) { warnings.push("Fila " + row + " («" + name + "»): elige una categoría de la lista."); return; }
    if (!(price >= 0)) { warnings.push("Fila " + row + " («" + name + "»): el precio no es un número."); return; }
    if (!(minutes >= 5 && minutes <= 600)) { warnings.push("Fila " + row + " («" + name + "»): la duración debe ser en minutos (por ejemplo 45)."); return; }
    // Identificador: se crea solo para los servicios nuevos y no cambia aunque se cambie el nombre
    var id = String(r[SV.id] || "").trim();
    if (!id || used[id]) {
      id = uniqueId_(slug_(name), used);
      sh.getRange(row, SV.id + 1).setValue(id);
    }
    used[id] = true;
    var names = { es: name };
    var tr = translateRow_(sh, row, name, r[SV.base], [r[SV.en], r[SV.ca], r[SV.gl]], SV.en + 1, SV.base + 1);
    TR_LANGS.forEach(function (l, k) { names[l] = tr[k] || name; });
    out.push({ id: id, cat: cat, name: names, price: Math.round(price * 100) / 100, minutes: minutes, visible: !/^no$/i.test(String(r[SV.visible]).trim()) });
  });
  return out;
}

function readHours_(ss, warnings) {
  var sh = ss.getSheetByName(TABS.hours);
  if (!sh) { warnings.push("Falta la pestaña «" + TABS.hours + "»: se usa el horario de la web."); return defaultContent_().hours; }
  var rows = sh.getRange(2, 1, 7, 4).getValues(), hours = {};
  rows.forEach(function (r, i) {
    var name = String(r[0] || "").trim(), d = -1;
    for (var k = 0; k < 7; k++) if (norm_(DAY_NAMES[k]) === norm_(name)) d = k;
    if (d < 0) return;
    if (/^no$/i.test(String(r[1]).trim())) return; // cerrado ese día
    var open = time_(r[2]), close = time_(r[3]);
    if (!open || !close || open >= close) { warnings.push("Horario, " + name + ": revisa las horas (formato 10:00)."); return; }
    hours[d] = { open: open, close: close };
  });
  return hours;
}

function readClosed_(ss, warnings) {
  var sh = ss.getSheetByName(TABS.closed);
  if (!sh) return defaultContent_().closed;
  var last = sh.getLastRow();
  if (last < 2) return [];
  var today = Utilities.formatDate(new Date(), CONFIG.timeZone, "yyyy-MM-dd"), out = [];
  sh.getRange(2, 1, last - 1, 3).getValues().forEach(function (r, i) {
    if (r[0] === "" && r[1] === "") return;
    var from = day_(r[0]), to = r[1] === "" ? from : day_(r[1]);
    if (!from || !to) { warnings.push("Días cerrados, fila " + (i + 2) + ": la fecha no se entiende (usa 24/12/2026)."); return; }
    if (to < from) { var t = from; from = to; to = t; }
    if (to >= today) out.push([from, to, String(r[2] || "").trim()]);
  });
  return out;
}

var NT = { show: 0, text: 1, en: 2, ca: 3, gl: 4, from: 5, to: 6, base: 7 };

function readNotice_(ss, warnings) {
  var sh = ss.getSheetByName(TABS.notice);
  if (!sh) return null;
  var r = sh.getRange(2, 1, 1, 8).getValues()[0];
  var text = String(r[NT.text] || "").trim();
  if (!/^s[ií]$/i.test(String(r[NT.show]).trim()) || !text) return null;
  var from = r[NT.from] === "" ? "" : day_(r[NT.from]), to = r[NT.to] === "" ? "" : day_(r[NT.to]);
  if (from === null || to === null) { warnings.push("Aviso: la fecha «desde» o «hasta» no se entiende."); from = from || ""; to = to || ""; }
  var tr = translateRow_(sh, 2, text, r[NT.base], [r[NT.en], r[NT.ca], r[NT.gl]], NT.en + 1, NT.base + 1);
  return { text: { es: text, en: tr[0] || text, ca: tr[1] || text, gl: tr[2] || text }, from: from, to: to };
}

// Traduce solo lo que haga falta y lo deja escrito en la hoja (así Sonia puede corregirlo).
// Si cambia el texto en español, las traducciones se rehacen.
function translateRow_(sh, row, es, base, current, firstCol, baseCol) {
  var changed = String(base || "") !== es;
  var out = current.map(function (x) { return String(x || "").trim(); });
  var done = 0;
  TR_LANGS.forEach(function (l, k) {
    if (out[k] && !changed) return;
    var t = translate_(es, l);
    if (t) { out[k] = t; sh.getRange(row, firstCol + k).setValue(t); done++; }
    else if (changed) out[k] = ""; // traducción vieja de otro texto: mejor mostrar el español
  });
  // Se apunta qué texto se tradujo solo cuando las 3 traducciones salieron bien (si no, se reintenta)
  if (changed && done === TR_LANGS.length) sh.getRange(row, baseCol).setValue(es);
  return out;
}

function translate_(text, lang) {
  try { return LanguageApp.translate(text, "es", lang); } catch (err) { return ""; }
}

// ---------- Utilidades ----------

function norm_(s) {
  return String(s || "").trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}
function slug_(s) {
  return norm_(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "servicio";
}
function uniqueId_(base, used) {
  var id = base, n = 2;
  while (used[id]) id = base + "-" + n++;
  return id;
}
function num_(v) {
  if (typeof v === "number") return v;
  var s = String(v || "").replace(/[€\s]/g, "").replace(",", ".");
  return s === "" ? NaN : Number(s);
}
function time_(v) {
  if (isDate_(v)) return Utilities.formatDate(v, CONFIG.timeZone, "HH:mm");
  var m = String(v || "").trim().match(/^(\d{1,2})[:.h](\d{2})$/) || String(v || "").trim().match(/^(\d{1,2})$/);
  if (!m) return "";
  var h = Number(m[1]), mi = Number(m[2] || 0);
  if (h > 23 || mi > 59) return "";
  return (h < 10 ? "0" : "") + h + ":" + (mi < 10 ? "0" : "") + mi;
}
function day_(v) {
  if (isDate_(v)) return Utilities.formatDate(v, CONFIG.timeZone, "yyyy-MM-dd");
  var s = String(v || "").trim(), m;
  if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/))) return m[1] + "-" + pad_(m[2]) + "-" + pad_(m[3]);
  if ((m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/))) return m[3] + "-" + pad_(m[2]) + "-" + pad_(m[1]);
  return null;
}
function pad_(x) { x = String(Number(x)); return x.length < 2 ? "0" + x : x; }

// ---------- Crear la hoja (una sola vez) ----------

function crearPanel() {
  var ex = panel_();
  if (ex) { Logger.log("El panel ya existe. Ábrelo aquí: " + ex.getUrl()); return; }
  var ss = SpreadsheetApp.create(CONFIG.businessName + " · Panel de la web");
  ss.setSpreadsheetTimeZone(CONFIG.timeZone);
  try { ss.setSpreadsheetLocale("es_ES"); } catch (err) {}
  var head = function (sh, cols) {
    sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight("bold").setBackground("#362412").setFontColor("#ede2cc").setWrap(true);
    sh.setFrozenRows(1);
  };
  var yesNo = SpreadsheetApp.newDataValidation().requireValueInList(["Sí", "No"], true).setAllowInvalid(false).build();

  // Servicios
  var sv = ss.getSheets()[0];
  sv.setName(TABS.services);
  head(sv, ["Categoría", "Servicio (en español)", "Precio (€)", "Duración (minutos)", "¿Se ve en la web?", "Inglés (automático)", "Catalán (automático)", "Gallego (automático)", "Código (no tocar)", "base"]);
  var rows = Object.keys(SERVICES).map(function (id) {
    var s = SERVICES[id], c = CATEGORIES.filter(function (x) { return x.id === s.cat; })[0];
    return [c ? c.name : "", s.names.es, s.price, s.minutes, "Sí", s.names.en, s.names.ca, s.names.gl, id, s.names.es];
  });
  sv.getRange(2, 1, rows.length, 10).setValues(rows);
  var max = 200;
  sv.getRange(2, 1, max, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(CATEGORIES.map(function (c) { return c.name; }), true).setAllowInvalid(false).build());
  sv.getRange(2, 5, max, 1).setDataValidation(yesNo);
  sv.getRange(2, 3, max, 1).setNumberFormat("0.00 €");
  sv.getRange(2, 4, max, 1).setNumberFormat("0");
  sv.getRange(2, 9, max, 1).setFontColor("#9a9a9a");
  sv.hideColumns(10);
  [150, 300, 90, 110, 120, 240, 240, 240, 150].forEach(function (w, i) { sv.setColumnWidth(i + 1, w); });

  // Horario
  var hs = ss.insertSheet(TABS.hours);
  head(hs, ["Día", "¿Abre?", "Abre a las", "Cierra a las"]);
  hs.getRange(2, 3, 7, 2).setNumberFormat("@");
  hs.getRange(2, 1, 7, 4).setValues(DAY_ORDER.map(function (d) {
    var open = CONFIG.days.indexOf(d) >= 0;
    return [DAY_NAMES[d], open ? "Sí" : "No", open ? CONFIG.open : "", open ? CONFIG.close : ""];
  }));
  hs.getRange(2, 2, 7, 1).setDataValidation(yesNo);
  hs.getRange(2, 1, 7, 1).setFontWeight("bold");
  [120, 80, 110, 110].forEach(function (w, i) { hs.setColumnWidth(i + 1, w); });

  // Días cerrados
  var cs = ss.insertSheet(TABS.closed);
  head(cs, ["Desde", "Hasta (si es un solo día, déjalo vacío)", "Motivo (solo para ti)"]);
  if (CONFIG.closedDates.length) {
    cs.getRange(2, 1, CONFIG.closedDates.length, 3).setValues(CONFIG.closedDates.map(function (d) {
      return [Utilities.parseDate(d + " 12:00", CONFIG.timeZone, "yyyy-MM-dd HH:mm"), "", "Festivo"];
    }));
  }
  cs.getRange(2, 1, max, 2).setNumberFormat("dd/mm/yyyy").setDataValidation(SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).setHelpText("Escribe una fecha, por ejemplo 24/12/2026").build());
  [120, 260, 260].forEach(function (w, i) { cs.setColumnWidth(i + 1, w); });

  // Aviso
  var ns = ss.insertSheet(TABS.notice);
  head(ns, ["¿Mostrar?", "Texto del aviso (en español)", "Inglés (automático)", "Catalán (automático)", "Gallego (automático)", "Desde (opcional)", "Hasta (opcional)", "base"]);
  ns.getRange(2, 1, 1, 8).setValues([["No", "", "", "", "", "", "", ""]]);
  ns.getRange(2, 1).setDataValidation(yesNo);
  ns.getRange(2, 6, 1, 2).setNumberFormat("dd/mm/yyyy").setDataValidation(SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).build());
  ns.getRange(2, 2, 1, 4).setWrap(true);
  ns.hideColumns(8);
  [90, 320, 260, 260, 260, 110, 110].forEach(function (w, i) { ns.setColumnWidth(i + 1, w); });

  // Cómo usar
  var hp = ss.insertSheet(TABS.help, 0);
  var help = [
    ["Panel de la web de " + CONFIG.businessName],
    [""],
    ["Lo que cambies aquí se ve en la web en menos de un minuto. No hace falta guardar: Google guarda solo."],
    [""],
    ["SERVICIOS"],
    ["• Cambiar precio o duración: escribe el número nuevo (la duración, en minutos)."],
    ["• Quitar un servicio de la web: en «¿Se ve en la web?» elige No. Para que vuelva, elige Sí."],
    ["• Añadir un servicio: en una fila vacía, elige la categoría, escribe el nombre en español, el precio y la duración."],
    ["  Las traducciones y el código se rellenan solos al abrir la web."],
    ["• El orden de las filas es el orden en la web."],
    ["• Si una traducción automática no te gusta, corrígela a mano. Si cambias el texto en español, se vuelve a traducir."],
    ["• No borres ni cambies la columna «Código». Mejor ocultar un servicio que borrar su fila."],
    [""],
    ["HORARIO"],
    ["• «¿Abre?»: Sí o No para cada día. Horas con este formato: 10:00, 14:30, 20:00."],
    [""],
    ["DÍAS CERRADOS"],
    ["• Festivos y vacaciones: una fila por día o por periodo (Desde – Hasta). Las filas pasadas se pueden borrar."],
    ["• Para bloquear solo unas horas, crea un evento en tu Google Calendar."],
    [""],
    ["AVISO"],
    ["• Escribe el texto, elige «¿Mostrar?» = Sí y aparecerá en una franja arriba de la web."],
    ["• Con «Desde» y «Hasta» se muestra solo esos días. Para quitarlo, elige No."],
  ];
  hp.getRange(1, 1, help.length, 1).setValues(help).setWrap(true);
  hp.setColumnWidth(1, 820);
  hp.getRange(1, 1).setFontSize(16).setFontWeight("bold");
  [5, 14, 17, 21].forEach(function (r) { hp.getRange(r, 1).setFontWeight("bold"); });
  ss.setActiveSheet(sv);

  PropertiesService.getScriptProperties().setProperty("PANEL_ID", ss.getId());
  CacheService.getScriptCache().remove("content");
  Logger.log("Panel creado. Ábrelo aquí: " + ss.getUrl());
}

// Comprobar el panel (botón Ejecutar): resume lo que la web está leyendo y avisa de errores.
function probarPanel() {
  var c = content_(true);
  Logger.log("Leído de: " + (c.source === "panel" ? "la hoja del panel" : "los datos de la web (no hay panel)"));
  Logger.log("Servicios visibles: " + c.services.filter(function (s) { return s.visible; }).length + " de " + c.services.length);
  Logger.log("Horario: " + JSON.stringify(c.hours));
  Logger.log("Días cerrados: " + JSON.stringify(c.closed));
  Logger.log("Aviso: " + (c.notice ? c.notice.text.es : "ninguno"));
  Logger.log(c.warnings.length ? "REVISAR:\n- " + c.warnings.join("\n- ") : "Todo correcto.");
  var ss = panel_();
  if (ss) Logger.log("Panel: " + ss.getUrl());
}
function isDate_(v) { return Object.prototype.toString.call(v) === "[object Date]" && !isNaN(v.getTime()); }
