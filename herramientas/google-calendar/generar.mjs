// Genera el script de Google (Apps Script) que conecta la web con el Google Calendar de Sonia.
// Toma servicios, horario y festivos de web/lib/data.ts para que coincidan siempre con la web.
// Uso (desde la raíz del repositorio):  node herramientas/google-calendar/generar.mjs
// Resultado: docs/google-calendar/Codigo.gs y docs/google-calendar/appsscript.json
// Si cambian servicios, precios, horario o festivos: volver a generar y pegar Codigo.gs de nuevo
// en el proyecto de Apps Script (Implementar → Gestionar implementaciones → Editar → Nueva versión).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..", "..");
const web = path.join(root, "web");
const ts = createRequire(path.join(web, "package.json"))("typescript");

const tmp = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), "sbs-gas-"));
const src = fs.readFileSync(path.join(web, "lib", "data.ts"), "utf8");
fs.writeFileSync(path.join(tmp, "data.js"), ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText);
const { site, services } = require(path.join(tmp, "data.js"));
fs.rmSync(tmp, { recursive: true, force: true });

const config = {
  calendarId: "primary",
  timeZone: "Europe/Madrid",
  businessName: site.name,
  address: `${site.address.street}, ${site.address.zip} ${site.address.city} (${site.address.province})`,
  phone: site.phoneDisplay,
  open: site.hours.open,
  close: site.hours.close,
  days: site.hours.days,
  slotStepMinutes: site.booking.slotStepMinutes,
  minAdvanceMinutes: site.booking.minAdvanceMinutes,
  bufferMinutes: site.booking.bufferMinutes,
  daysAhead: site.booking.daysAhead,
  closedDates: site.booking.closedDates,
};
const table = Object.fromEntries(services.map((s) => [s.id, { name: s.name.es, names: s.name, minutes: s.minutes, price: s.price }]));
config.whatsapp = site.whatsapp;
config.whatsappPhone = "+" + site.whatsapp.replace(/\D/g, "");

// Textos del correo de recordatorio en los 4 idiomas de la web ({name}, {when}, {date}, {time}…)
const reminder = {
  es: { subject: "Recordatorio: tu cita en {biz} {when} a las {time}", tomorrow: "mañana", today: "hoy",
    body: "Hola {name}:\n\nTe recordamos tu cita en {biz} {when}, {date}, a las {time}.\n\nServicios:\n{services}\n\nDuración aproximada: {minutes} min\nTotal a pagar en el estudio: {price} €\n\nDónde: {address}\n\nSi necesitas cambiarla o cancelarla, escríbenos por WhatsApp: {whatsapp}\n\n¡Te esperamos!\nSonia" },
  en: { subject: "Reminder: your appointment at {biz} {when} at {time}", tomorrow: "tomorrow", today: "today",
    body: "Hi {name},\n\nThis is a reminder of your appointment at {biz} {when}, {date}, at {time}.\n\nServices:\n{services}\n\nApproximate duration: {minutes} min\nTotal to pay at the studio: {price} €\n\nWhere: {address}\n\nIf you need to change or cancel it, message us on WhatsApp: {whatsapp}\n\nSee you soon!\nSonia" },
  ca: { subject: "Recordatori: la teva cita a {biz} {when} a les {time}", tomorrow: "demà", today: "avui",
    body: "Hola {name}:\n\nEt recordem la teva cita a {biz} {when}, {date}, a les {time}.\n\nServeis:\n{services}\n\nDurada aproximada: {minutes} min\nTotal a pagar a l'estudi: {price} €\n\nOn: {address}\n\nSi l'has de canviar o cancel·lar, escriu-nos per WhatsApp: {whatsapp}\n\nT'esperem!\nSonia" },
  gl: { subject: "Recordatorio: a túa cita en {biz} {when} ás {time}", tomorrow: "mañá", today: "hoxe",
    body: "Ola {name}:\n\nLembrámosche a túa cita en {biz} {when}, {date}, ás {time}.\n\nServizos:\n{services}\n\nDuración aproximada: {minutes} min\nTotal para pagar no estudio: {price} €\n\nOnde: {address}\n\nSe precisas cambiala ou cancelala, escríbenos por WhatsApp: {whatsapp}\n\nAgardámoste!\nSonia" },
};

const code = `// Reservas web de ${site.name} → Google Calendar
// GENERADO AUTOMÁTICAMENTE desde web/lib/data.ts (herramientas/google-calendar/generar.mjs). No editar a mano.
//
// Qué hace:
//  - GET  ?action=busy&from=AAAA-MM-DD&to=AAAA-MM-DD → horas ocupadas del calendario (solo inicio y fin, sin detalles).
//  - POST (JSON) → comprueba la reserva, vuelve a mirar que el hueco esté libre y crea el evento en el calendario,
//    invitando a la clienta por correo.
//  - enviarRecordatorios() (cada 15 min, la programa configurar()) → correo a la clienta 24 h y 3 h antes de la cita.
//
// Primera vez: elegir la función «configurar» y pulsar Ejecutar (da permisos y programa los recordatorios).

var CONFIG = ${JSON.stringify(config, null, 2)};

var SERVICES = ${JSON.stringify(table, null, 2)};

// Recordatorios por correo a la clienta (24 h y 3 h antes). Los de WhatsApp los envía Sonia a mano.
var REMINDER = ${JSON.stringify(reminder, null, 2)};

function doGet(e) {
  var p = (e && e.parameter) || {};
  try {
    if (p.action === "busy") return json_(busyBetween_(p.from, p.to));
    return json_({ ok: true, service: "reservas" });
  } catch (err) {
    return json_({ ok: false, error: "server" });
  }
}

function doPost(e) {
  var b;
  try { b = JSON.parse((e && e.postData && e.postData.contents) || "{}"); } catch (err) { return json_({ ok: false, error: "invalid" }); }
  if (b.website) return json_({ ok: true }); // robot: se ignora sin avisar

  // --- Datos de la clienta ---
  var name = String(b.name || "").trim().slice(0, 80);
  var phone = String(b.phone || "").trim().slice(0, 30);
  var email = String(b.email || "").trim().slice(0, 120);
  var notes = String(b.notes || "").trim().slice(0, 500);
  if (name.length < 2 || phone.replace(/\\D/g, "").length < 9 || !/^\\S+@\\S+\\.\\S+$/.test(email) || b.consent !== true) return json_({ ok: false, error: "invalid" });

  // --- Servicios (duración y precio salen de esta tabla, no del navegador) ---
  var ids = Array.isArray(b.services) ? b.services.slice(0, 10) : [];
  var list = [], seen = {};
  for (var i = 0; i < ids.length; i++) {
    var s = SERVICES[ids[i]];
    if (!s || seen[ids[i]]) return json_({ ok: false, error: "invalid" });
    seen[ids[i]] = true; list.push(s);
  }
  if (!list.length) return json_({ ok: false, error: "invalid" });
  var minutes = 0, price = 0;
  list.forEach(function (x) { minutes += x.minutes; price += x.price; });

  // --- Día y hora ---
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(String(b.date)) || !/^\\d{2}:\\d{2}$/.test(String(b.time))) return json_({ ok: false, error: "invalid" });
  var start = Utilities.parseDate(b.date + " " + b.time, CONFIG.timeZone, "yyyy-MM-dd HH:mm");
  var end = new Date(start.getTime() + minutes * 60000);
  var startMin = toMin_(b.time);
  var weekday = Number(Utilities.formatDate(start, CONFIG.timeZone, "u")) % 7; // 0 = domingo
  var now = new Date();
  if (CONFIG.days.indexOf(weekday) < 0 || CONFIG.closedDates.indexOf(b.date) >= 0) return json_({ ok: false, error: "closed" });
  if (startMin < toMin_(CONFIG.open) || startMin + minutes + CONFIG.bufferMinutes > toMin_(CONFIG.close) || startMin % CONFIG.slotStepMinutes) return json_({ ok: false, error: "hours" });
  if (start.getTime() < now.getTime() + CONFIG.minAdvanceMinutes * 60000 || start.getTime() > now.getTime() + (CONFIG.daysAhead + 1) * 86400000) return json_({ ok: false, error: "hours" });

  // --- Comprobar que sigue libre y crear el evento (con cerrojo para evitar dos reservas a la vez) ---
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return json_({ ok: false, error: "server" });
  try {
    var cal = calendar_();
    var clash = cal.getEvents(start, new Date(end.getTime() + CONFIG.bufferMinutes * 60000)).some(counts_);
    if (clash) return json_({ ok: false, error: "busy" });
    var names = list.map(function (x) { return x.name; });
    var when = whenText_(start, end);
    var description = [
      "Reserva hecha desde la web.",
      "",
      "Fecha y hora: " + when,
      "",
      "Clienta: " + name,
      "Teléfono: " + phone,
      "Correo: " + email,
      "",
      "Servicios:",
      list.map(function (x) { return "• " + x.name + " (" + x.minutes + " min, " + x.price + " €)"; }).join("\\n"),
      "",
      "Duración total: " + minutes + " min",
      "Total a pagar en el estudio: " + price + " €",
      notes ? "\\nNotas de la clienta: " + notes : "",
      "",
      "Para cambiar o cancelar: " + CONFIG.businessName + " · " + CONFIG.phone,
    ].join("\\n");
    var ev = cal.createEvent(name + " · " + names.join(" + "), start, end, {
      description: description,
      location: CONFIG.businessName + ", " + CONFIG.address,
      guests: email,
      sendInvites: true,
    });
    ev.setGuestsCanSeeGuests(false);
    ev.setGuestsCanInviteOthers(false);
    ev.setGuestsCanModify(false);
    // Datos para los recordatorios. Si la cita es muy pronto, no se envía el que ya no toca.
    var lang = REMINDER[b.lang] ? b.lang : "es";
    var left = start.getTime() - now.getTime();
    ev.setTag("web", "1");
    ev.setTag("lang", lang);
    ev.setTag("name", name);
    ev.setTag("email", email);
    ev.setTag("services", ids.join(","));
    if (left <= 24 * 3600000) ev.setTag("r24", "1");
    if (left <= 3 * 3600000) ev.setTag("r3", "1");
    avisarSonia_({ name: name, phone: phone, email: email, names: names, when: when, minutes: minutes, price: price, notes: notes });
    return json_({ ok: true, id: ev.getId() });
  } catch (err) {
    return json_({ ok: false, error: "server" });
  } finally {
    lock.releaseLock();
  }
}

// Horas ocupadas por día, en minutos desde las 00:00: { "2026-12-15": [[600, 690], ...] }
function busyBetween_(from, to) {
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(String(from)) || !/^\\d{4}-\\d{2}-\\d{2}$/.test(String(to))) return { ok: false, error: "invalid" };
  var start = Utilities.parseDate(from + " 00:00", CONFIG.timeZone, "yyyy-MM-dd HH:mm");
  var end = Utilities.parseDate(to + " 23:59", CONFIG.timeZone, "yyyy-MM-dd HH:mm");
  if (end < start || end.getTime() - start.getTime() > 70 * 86400000) return { ok: false, error: "invalid" };
  var out = {};
  calendar_().getEvents(start, end).filter(counts_).forEach(function (ev) {
    var s = ev.isAllDayEvent() ? ev.getAllDayStartDate() : ev.getStartTime();
    var e = ev.isAllDayEvent() ? ev.getAllDayEndDate() : ev.getEndTime();
    // Repartir el evento entre los días que toca
    for (var d = new Date(Math.max(s.getTime(), start.getTime())); d < e && d <= end; ) {
      var key = Utilities.formatDate(d, CONFIG.timeZone, "yyyy-MM-dd");
      var dayStart = Utilities.parseDate(key + " 00:00", CONFIG.timeZone, "yyyy-MM-dd HH:mm");
      var dayEnd = new Date(dayStart.getTime() + 86400000);
      var a = Math.round((Math.max(s.getTime(), dayStart.getTime()) - dayStart.getTime()) / 60000);
      var z = Math.round((Math.min(e.getTime(), dayEnd.getTime()) - dayStart.getTime()) / 60000);
      if (z > a) (out[key] = out[key] || []).push([a, z]);
      d = dayEnd;
    }
  });
  return { ok: true, busy: out };
}

// Envía los recordatorios pendientes. Se ejecuta cada 15 minutos.
function enviarRecordatorios() {
  var now = new Date();
  var evs = calendar_().getEvents(now, new Date(now.getTime() + 24 * 3600000));
  evs.forEach(function (ev) {
    if (ev.getTag("web") !== "1" || ev.isAllDayEvent()) return;
    var left = ev.getStartTime().getTime() - now.getTime();
    var which = null;
    if (left <= 3 * 3600000 && ev.getTag("r3") !== "1") which = "r3";
    else if (left <= 24 * 3600000 && ev.getTag("r24") !== "1") which = "r24";
    if (!which) return;
    // Si la clienta rechazó la invitación, no se le escribe
    var email = ev.getTag("email");
    var guest = ev.getGuestByEmail(email);
    if (guest && guest.getGuestStatus() === CalendarApp.GuestStatus.NO) { ev.setTag("r24", "1"); ev.setTag("r3", "1"); return; }
    try {
      var sameDay = Utilities.formatDate(ev.getStartTime(), CONFIG.timeZone, "yyyy-MM-dd") === Utilities.formatDate(now, CONFIG.timeZone, "yyyy-MM-dd");
      var msg = reminderText_(ev, sameDay ? "today" : "tomorrow");
      MailApp.sendEmail({ to: email, subject: msg.subject, body: msg.body, name: CONFIG.businessName });
    } catch (err) {
      return; // se reintenta en la siguiente vuelta
    }
    ev.setTag(which, "1");
    if (which === "r3") ev.setTag("r24", "1");
  });
}

function reminderText_(ev, whenKey) {
  var lang = REMINDER[ev.getTag("lang")] ? ev.getTag("lang") : "es";
  var R = REMINDER[lang], start = ev.getStartTime();
  var list = String(ev.getTag("services") || "").split(",").map(function (id) { return SERVICES[id]; }).filter(Boolean);
  var minutes = 0, price = 0;
  list.forEach(function (x) { minutes += x.minutes; price += x.price; });
  var vars = {
    biz: CONFIG.businessName,
    name: ev.getTag("name") || "",
    when: R[whenKey],
    date: Utilities.formatDate(start, CONFIG.timeZone, "dd/MM/yyyy"),
    time: Utilities.formatDate(start, CONFIG.timeZone, "HH:mm"),
    services: list.map(function (x) { return "• " + x.names[lang]; }).join("\\n"),
    minutes: minutes,
    price: price,
    address: CONFIG.address,
    whatsapp: CONFIG.whatsapp,
  };
  var fill = function (t) { return t.replace(/\\{(\\w+)\\}/g, function (m, k) { return vars[k] !== undefined ? vars[k] : m; }); };
  return { subject: fill(R.subject), body: fill(R.body) };
}

// Primera vez (y si alguna vez hiciera falta rehacerlo): da los permisos, programa los recordatorios
// cada 15 minutos y comprueba que lee el calendario.
function configurar() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === "enviarRecordatorios") ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger("enviarRecordatorios").timeBased().everyMinutes(15).create();
  Logger.log("Recordatorios programados cada 15 minutos.");
  probar();
}

// Un evento ocupa el hueco salvo que Sonia lo haya rechazado.
function counts_(ev) {
  try { return ev.getMyStatus() !== CalendarApp.GuestStatus.NO; } catch (err) { return true; }
}

// «lunes 14/12/2026, de 15:30 a 16:30 (hora de España)»
function whenText_(start, end) {
  var tz = CONFIG.timeZone;
  var days = ["", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];
  return days[Number(Utilities.formatDate(start, tz, "u"))] + " " + Utilities.formatDate(start, tz, "dd/MM/yyyy") +
    ", de " + Utilities.formatDate(start, tz, "HH:mm") + " a " + Utilities.formatDate(end, tz, "HH:mm") + " (hora de España)";
}

// Aviso a Sonia de cada reserva nueva: WhatsApp (CallMeBot, gratis) + correo de respaldo.
// La clave de CallMeBot NO va en el código: se guarda en Configuración del proyecto → Propiedades del script,
// con el nombre CALLMEBOT_APIKEY. Si falta o CallMeBot falla, la reserva se guarda igual y llega el correo.
function avisarSonia_(r) {
  var text = "Nueva reserva web\\n" +
    "Clienta: " + r.name + "\\n" +
    "Tel: " + r.phone + "\\n" +
    "Cuándo: " + r.when + "\\n" +
    "Servicios: " + r.names.join(" + ") + "\\n" +
    "Duración: " + r.minutes + " min · Total: " + r.price + " €" +
    (r.notes ? "\\nNotas: " + r.notes : "");
  var props = PropertiesService.getScriptProperties();
  var key = props.getProperty("CALLMEBOT_APIKEY");
  var to = props.getProperty("CALLMEBOT_PHONE") || CONFIG.whatsappPhone;
  var waOk = false;
  if (key) {
    try {
      var res = UrlFetchApp.fetch("https://api.callmebot.com/whatsapp.php?phone=" + encodeURIComponent(to) +
        "&text=" + encodeURIComponent(text) + "&apikey=" + encodeURIComponent(key), { muteHttpExceptions: true });
      waOk = res.getResponseCode() === 200;
      if (!waOk) Logger.log("CallMeBot respondió " + res.getResponseCode() + ": " + res.getContentText().slice(0, 300));
    } catch (err) {
      Logger.log("CallMeBot falló: " + err);
    }
  }
  try {
    MailApp.sendEmail({
      to: calendar_().getId(),
      subject: "Nueva reserva: " + r.name + " · " + r.when,
      body: text + "\\n\\nCorreo de la clienta: " + r.email + "\\n\\nLa cita ya está en tu Google Calendar." +
        (key && !waOk ? "\\n\\n(El aviso por WhatsApp no se pudo enviar esta vez.)" : ""),
      name: CONFIG.businessName,
    });
  } catch (err) {
    Logger.log("Correo a Sonia falló: " + err);
  }
  return waOk;
}

// Prueba del aviso a Sonia (botón Ejecutar): manda un WhatsApp y un correo de ejemplo.
function probarAviso() {
  var start = new Date(Date.now() + 86400000), end = new Date(start.getTime() + 3600000);
  var ok = avisarSonia_({ name: "Clienta de prueba", phone: "600 000 000", email: "prueba@ejemplo.com",
    names: ["Manicura semipermanente"], when: whenText_(start, end), minutes: 60, price: 19, notes: "" });
  Logger.log(ok ? "WhatsApp enviado. Revisa también el correo." : "WhatsApp NO enviado (revisa CALLMEBOT_APIKEY). El correo sí se ha enviado.");
}

function calendar_() {
  return CONFIG.calendarId === "primary" ? CalendarApp.getDefaultCalendar() : CalendarApp.getCalendarById(CONFIG.calendarId);
}

function toMin_(hhmm) { var p = String(hhmm).split(":"); return Number(p[0]) * 60 + Number(p[1]); }

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Prueba manual desde el editor (botón Ejecutar): muestra en el registro las horas ocupadas de los próximos 7 días.
function probar() {
  var tz = CONFIG.timeZone, now = new Date();
  var r = busyBetween_(Utilities.formatDate(now, tz, "yyyy-MM-dd"), Utilities.formatDate(new Date(now.getTime() + 6 * 86400000), tz, "yyyy-MM-dd"));
  Logger.log(JSON.stringify(r));
}
`;

const manifest = {
  timeZone: "Europe/Madrid",
  dependencies: {},
  exceptionLogging: "STACKDRIVER",
  runtimeVersion: "V8",
  oauthScopes: [
    "https://www.googleapis.com/auth/calendar",
    "https://www.googleapis.com/auth/script.send_mail",
    "https://www.googleapis.com/auth/script.scriptapp",
    "https://www.googleapis.com/auth/script.external_request",
  ],
  webapp: { executeAs: "USER_DEPLOYING", access: "ANYONE_ANONYMOUS" },
};

const outDir = path.join(root, "docs", "google-calendar");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "Codigo.gs"), code);
fs.writeFileSync(path.join(outDir, "appsscript.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log("Generado:", path.join(outDir, "Codigo.gs"), `(${services.length} servicios)`);
