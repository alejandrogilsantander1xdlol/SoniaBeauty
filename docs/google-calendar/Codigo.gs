// Reservas web de Sonia Beauty Studio → Google Calendar
// GENERADO AUTOMÁTICAMENTE desde web/lib/data.ts (herramientas/google-calendar/generar.mjs). No editar a mano.
//
// Qué hace:
//  - GET  ?action=busy&from=AAAA-MM-DD&to=AAAA-MM-DD → horas ocupadas del calendario (solo inicio y fin, sin detalles).
//  - POST (JSON) → comprueba la reserva, vuelve a mirar que el hueco esté libre y crea el evento en el calendario,
//    invitando a la clienta por correo.

var CONFIG = {
  "calendarId": "primary",
  "timeZone": "Europe/Madrid",
  "businessName": "Sonia Beauty Studio",
  "address": "Plaza Mayor, 3, 19110 Mondéjar (Guadalajara)",
  "phone": "+34 652 07 49 43",
  "open": "10:00",
  "close": "20:00",
  "days": [
    1,
    2,
    3,
    4,
    5,
    6
  ],
  "slotStepMinutes": 30,
  "minAdvanceMinutes": 60,
  "bufferMinutes": 0,
  "daysAhead": 45,
  "closedDates": [
    "2026-12-08",
    "2026-12-25",
    "2027-01-01",
    "2027-01-06"
  ]
};

var SERVICES = {
  "mani-trad": {
    "name": "Manicura tradicional",
    "minutes": 30,
    "price": 16
  },
  "mani-semi": {
    "name": "Manicura semipermanente",
    "minutes": 60,
    "price": 19
  },
  "mani-dip": {
    "name": "Manicura semipermanente dipping gel",
    "minutes": 60,
    "price": 26
  },
  "mani-ext": {
    "name": "Extensión de uñas (acrygel, gel, acrílico)",
    "minutes": 90,
    "price": 32
  },
  "mani-relleno": {
    "name": "Relleno acrílico / gel",
    "minutes": 60,
    "price": 19
  },
  "mani-retirar": {
    "name": "Retirar esmalte semipermanente",
    "minutes": 10,
    "price": 6
  },
  "mani-retirada": {
    "name": "Retirada completa de acrílico / gel",
    "minutes": 30,
    "price": 10
  },
  "mani-cab-trad": {
    "name": "Manicura caballero tradicional",
    "minutes": 30,
    "price": 18
  },
  "mani-cab-semi": {
    "name": "Manicura caballero semipermanente",
    "minutes": 45,
    "price": 19
  },
  "pedi-exp-trad": {
    "name": "Pedicura express tradicional",
    "minutes": 30,
    "price": 15
  },
  "pedi-exp-semi": {
    "name": "Pedicura express semipermanente",
    "minutes": 45,
    "price": 16
  },
  "pedi-comp-trad": {
    "name": "Pedicura completa tradicional",
    "minutes": 60,
    "price": 24
  },
  "pedi-comp-semi": {
    "name": "Pedicura completa semipermanente",
    "minutes": 60,
    "price": 31
  },
  "pedi-cab": {
    "name": "Pedicura caballero clásica",
    "minutes": 60,
    "price": 26
  },
  "pedi-cab-semi": {
    "name": "Pedicura caballero semipermanente",
    "minutes": 60,
    "price": 27
  },
  "pedi-retirar": {
    "name": "Retirar semipermanente pies",
    "minutes": 10,
    "price": 7
  },
  "pedi-reconst": {
    "name": "Reconstruir o alargar uña rota (pie)",
    "minutes": 15,
    "price": 5
  },
  "dep-cejas": {
    "name": "Cejas con hilo",
    "minutes": 20,
    "price": 10
  },
  "dep-labios": {
    "name": "Labios con hilo",
    "minutes": 20,
    "price": 7
  },
  "dep-cara": {
    "name": "Cara completa con hilo",
    "minutes": 40,
    "price": 22
  },
  "dep-axilas": {
    "name": "Axilas con cera",
    "minutes": 15,
    "price": 7
  },
  "dep-medio-brazo": {
    "name": "Medio brazo con cera",
    "minutes": 20,
    "price": 11
  },
  "dep-brazos": {
    "name": "Brazos enteros con cera",
    "minutes": 30,
    "price": 16
  },
  "dep-medias-piernas": {
    "name": "Medias piernas con cera",
    "minutes": 30,
    "price": 15
  },
  "dep-piernas": {
    "name": "Piernas enteras con cera",
    "minutes": 45,
    "price": 23
  },
  "dep-ingles": {
    "name": "Ingles con cera (bikini)",
    "minutes": 20,
    "price": 15
  },
  "dep-integral": {
    "name": "Ingles con cera (integral)",
    "minutes": 30,
    "price": 20
  },
  "laminado": {
    "name": "Laminado y diseño de cejas",
    "minutes": 45,
    "price": 20
  },
  "lifting": {
    "name": "Lifting de pestañas",
    "minutes": 45,
    "price": 22
  },
  "madero-facial": {
    "name": "Maderoterapia facial",
    "minutes": 60,
    "price": 25
  },
  "madero-corporal": {
    "name": "Maderoterapia corporal",
    "minutes": 60,
    "price": 40
  },
  "facial": {
    "name": "Higiene facial",
    "minutes": 60,
    "price": 35
  },
  "facial-dermaplaning": {
    "name": "Limpieza facial con dermaplaning",
    "minutes": 60,
    "price": 45
  },
  "facial-profunda": {
    "name": "Higiene facial profunda (microdermoabrasión)",
    "minutes": 60,
    "price": 55
  },
  "facial-dermapen": {
    "name": "Higiene facial nutritiva (Dermapen)",
    "minutes": 60,
    "price": 65
  },
  "spa-manos": {
    "name": "Spa de manos",
    "minutes": 90,
    "price": 56
  },
  "spa-pies": {
    "name": "Spa de pies",
    "minutes": 90,
    "price": 65
  }
};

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
  if (name.length < 2 || phone.replace(/\D/g, "").length < 9 || !/^\S+@\S+\.\S+$/.test(email) || b.consent !== true) return json_({ ok: false, error: "invalid" });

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
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(b.date)) || !/^\d{2}:\d{2}$/.test(String(b.time))) return json_({ ok: false, error: "invalid" });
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
    var description = [
      "Reserva hecha desde la web.",
      "",
      "Clienta: " + name,
      "Teléfono: " + phone,
      "Correo: " + email,
      "",
      "Servicios:",
      list.map(function (x) { return "• " + x.name + " (" + x.minutes + " min, " + x.price + " €)"; }).join("\n"),
      "",
      "Duración total: " + minutes + " min",
      "Total a pagar en el estudio: " + price + " €",
      notes ? "\nNotas de la clienta: " + notes : "",
      "",
      "Para cambiar o cancelar: " + CONFIG.businessName + " · " + CONFIG.phone,
    ].join("\n");
    var ev = cal.createEvent(name + " · " + names.join(" + "), start, end, {
      description: description,
      location: CONFIG.businessName + ", " + CONFIG.address,
      guests: email,
      sendInvites: true,
    });
    ev.setGuestsCanSeeGuests(false);
    ev.setGuestsCanInviteOthers(false);
    ev.setGuestsCanModify(false);
    return json_({ ok: true, id: ev.getId() });
  } catch (err) {
    return json_({ ok: false, error: "server" });
  } finally {
    lock.releaseLock();
  }
}

// Horas ocupadas por día, en minutos desde las 00:00: { "2026-12-15": [[600, 690], ...] }
function busyBetween_(from, to) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(from)) || !/^\d{4}-\d{2}-\d{2}$/.test(String(to))) return { ok: false, error: "invalid" };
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

// Un evento ocupa el hueco salvo que Sonia lo haya rechazado.
function counts_(ev) {
  try { return ev.getMyStatus() !== CalendarApp.GuestStatus.NO; } catch (err) { return true; }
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
