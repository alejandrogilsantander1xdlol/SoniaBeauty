// Reservas web de Sonia Beauty Studio → Google Calendar
// GENERADO AUTOMÁTICAMENTE desde web/lib/data.ts (herramientas/google-calendar/generar.mjs). No editar a mano.
//
// Qué hace:
//  - GET  ?action=busy&from=AAAA-MM-DD&to=AAAA-MM-DD → horas ocupadas del calendario (solo inicio y fin, sin detalles).
//  - POST (JSON) → comprueba la reserva, vuelve a mirar que el hueco esté libre y crea el evento en el calendario,
//    invitando a la clienta por correo.
//  - enviarRecordatorios() (cada 15 min, la programa configurar()) → correo a la clienta 24 h y 3 h antes de la cita.
//
// Primera vez: elegir la función «configurar» y pulsar Ejecutar (da permisos y programa los recordatorios).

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
  ],
  "whatsapp": "https://wa.me/34652074943",
  "whatsappPhone": "+34652074943"
};

var SERVICES = {
  "mani-trad": {
    "name": "Manicura tradicional",
    "names": {
      "es": "Manicura tradicional",
      "en": "Classic manicure",
      "ca": "Manicura tradicional",
      "gl": "Manicura tradicional"
    },
    "minutes": 30,
    "price": 16
  },
  "mani-semi": {
    "name": "Manicura semipermanente",
    "names": {
      "es": "Manicura semipermanente",
      "en": "Gel polish manicure",
      "ca": "Manicura semipermanent",
      "gl": "Manicura semipermanente"
    },
    "minutes": 60,
    "price": 19
  },
  "mani-dip": {
    "name": "Manicura semipermanente dipping gel",
    "names": {
      "es": "Manicura semipermanente dipping gel",
      "en": "Dipping gel manicure",
      "ca": "Manicura semipermanent dipping gel",
      "gl": "Manicura semipermanente dipping gel"
    },
    "minutes": 60,
    "price": 26
  },
  "mani-ext": {
    "name": "Extensión de uñas (acrygel, gel, acrílico)",
    "names": {
      "es": "Extensión de uñas (acrygel, gel, acrílico)",
      "en": "Nail extensions (acrygel, gel, acrylic)",
      "ca": "Extensió d'ungles (acrygel, gel, acrílic)",
      "gl": "Extensión de uñas (acrygel, xel, acrílico)"
    },
    "minutes": 90,
    "price": 32
  },
  "mani-relleno": {
    "name": "Relleno acrílico / gel",
    "names": {
      "es": "Relleno acrílico / gel",
      "en": "Acrylic / gel infill",
      "ca": "Reompliment acrílic / gel",
      "gl": "Recheo acrílico / xel"
    },
    "minutes": 60,
    "price": 19
  },
  "mani-retirar": {
    "name": "Retirar esmalte semipermanente",
    "names": {
      "es": "Retirar esmalte semipermanente",
      "en": "Gel polish removal",
      "ca": "Retirar esmalt semipermanent",
      "gl": "Retirar esmalte semipermanente"
    },
    "minutes": 10,
    "price": 6
  },
  "mani-retirada": {
    "name": "Retirada completa de acrílico / gel",
    "names": {
      "es": "Retirada completa de acrílico / gel",
      "en": "Full acrylic / gel removal",
      "ca": "Retirada completa d'acrílic / gel",
      "gl": "Retirada completa de acrílico / xel"
    },
    "minutes": 30,
    "price": 10
  },
  "mani-cab-trad": {
    "name": "Manicura caballero tradicional",
    "names": {
      "es": "Manicura caballero tradicional",
      "en": "Men's classic manicure",
      "ca": "Manicura home tradicional",
      "gl": "Manicura cabaleiro tradicional"
    },
    "minutes": 30,
    "price": 18
  },
  "mani-cab-semi": {
    "name": "Manicura caballero semipermanente",
    "names": {
      "es": "Manicura caballero semipermanente",
      "en": "Men's gel polish manicure",
      "ca": "Manicura home semipermanent",
      "gl": "Manicura cabaleiro semipermanente"
    },
    "minutes": 45,
    "price": 19
  },
  "pedi-exp-trad": {
    "name": "Pedicura express tradicional",
    "names": {
      "es": "Pedicura express tradicional",
      "en": "Express pedicure, classic polish",
      "ca": "Pedicura exprés tradicional",
      "gl": "Pedicura express tradicional"
    },
    "minutes": 30,
    "price": 15
  },
  "pedi-exp-semi": {
    "name": "Pedicura express semipermanente",
    "names": {
      "es": "Pedicura express semipermanente",
      "en": "Express pedicure, gel polish",
      "ca": "Pedicura exprés semipermanent",
      "gl": "Pedicura express semipermanente"
    },
    "minutes": 45,
    "price": 16
  },
  "pedi-comp-trad": {
    "name": "Pedicura completa tradicional",
    "names": {
      "es": "Pedicura completa tradicional",
      "en": "Full pedicure, classic polish",
      "ca": "Pedicura completa tradicional",
      "gl": "Pedicura completa tradicional"
    },
    "minutes": 60,
    "price": 24
  },
  "pedi-comp-semi": {
    "name": "Pedicura completa semipermanente",
    "names": {
      "es": "Pedicura completa semipermanente",
      "en": "Full pedicure, gel polish",
      "ca": "Pedicura completa semipermanent",
      "gl": "Pedicura completa semipermanente"
    },
    "minutes": 60,
    "price": 31
  },
  "pedi-cab": {
    "name": "Pedicura caballero clásica",
    "names": {
      "es": "Pedicura caballero clásica",
      "en": "Men's classic pedicure",
      "ca": "Pedicura home clàssica",
      "gl": "Pedicura cabaleiro clásica"
    },
    "minutes": 60,
    "price": 26
  },
  "pedi-cab-semi": {
    "name": "Pedicura caballero semipermanente",
    "names": {
      "es": "Pedicura caballero semipermanente",
      "en": "Men's gel polish pedicure",
      "ca": "Pedicura home semipermanent",
      "gl": "Pedicura cabaleiro semipermanente"
    },
    "minutes": 60,
    "price": 27
  },
  "pedi-retirar": {
    "name": "Retirar semipermanente pies",
    "names": {
      "es": "Retirar semipermanente pies",
      "en": "Gel polish removal (feet)",
      "ca": "Retirar semipermanent dels peus",
      "gl": "Retirar semipermanente dos pés"
    },
    "minutes": 10,
    "price": 7
  },
  "pedi-reconst": {
    "name": "Reconstruir o alargar uña rota (pie)",
    "names": {
      "es": "Reconstruir o alargar uña rota (pie)",
      "en": "Broken toenail repair",
      "ca": "Reconstruir o allargar ungla trencada (peu)",
      "gl": "Reconstruír ou alongar uña rota (pé)"
    },
    "minutes": 15,
    "price": 5
  },
  "dep-cejas": {
    "name": "Cejas con hilo",
    "names": {
      "es": "Cejas con hilo",
      "en": "Eyebrow threading",
      "ca": "Celles amb fil",
      "gl": "Cellas con fío"
    },
    "minutes": 20,
    "price": 10
  },
  "dep-labios": {
    "name": "Labios con hilo",
    "names": {
      "es": "Labios con hilo",
      "en": "Upper lip threading",
      "ca": "Llavi superior amb fil",
      "gl": "Beizo superior con fío"
    },
    "minutes": 20,
    "price": 7
  },
  "dep-cara": {
    "name": "Cara completa con hilo",
    "names": {
      "es": "Cara completa con hilo",
      "en": "Full face threading",
      "ca": "Cara completa amb fil",
      "gl": "Cara completa con fío"
    },
    "minutes": 40,
    "price": 22
  },
  "dep-axilas": {
    "name": "Axilas con cera",
    "names": {
      "es": "Axilas con cera",
      "en": "Underarm wax",
      "ca": "Aixelles amb cera",
      "gl": "Axilas con cera"
    },
    "minutes": 15,
    "price": 7
  },
  "dep-medio-brazo": {
    "name": "Medio brazo con cera",
    "names": {
      "es": "Medio brazo con cera",
      "en": "Half arm wax",
      "ca": "Mig braç amb cera",
      "gl": "Medio brazo con cera"
    },
    "minutes": 20,
    "price": 11
  },
  "dep-brazos": {
    "name": "Brazos enteros con cera",
    "names": {
      "es": "Brazos enteros con cera",
      "en": "Full arm wax",
      "ca": "Braços sencers amb cera",
      "gl": "Brazos enteiros con cera"
    },
    "minutes": 30,
    "price": 16
  },
  "dep-medias-piernas": {
    "name": "Medias piernas con cera",
    "names": {
      "es": "Medias piernas con cera",
      "en": "Half leg wax",
      "ca": "Mitges cames amb cera",
      "gl": "Medias pernas con cera"
    },
    "minutes": 30,
    "price": 15
  },
  "dep-piernas": {
    "name": "Piernas enteras con cera",
    "names": {
      "es": "Piernas enteras con cera",
      "en": "Full leg wax",
      "ca": "Cames senceres amb cera",
      "gl": "Pernas enteiras con cera"
    },
    "minutes": 45,
    "price": 23
  },
  "dep-ingles": {
    "name": "Ingles con cera (bikini)",
    "names": {
      "es": "Ingles con cera (bikini)",
      "en": "Bikini wax",
      "ca": "Engonals amb cera (biquini)",
      "gl": "Ingas con cera (bikini)"
    },
    "minutes": 20,
    "price": 15
  },
  "dep-integral": {
    "name": "Ingles con cera (integral)",
    "names": {
      "es": "Ingles con cera (integral)",
      "en": "Full bikini (Brazilian) wax",
      "ca": "Engonals amb cera (integral)",
      "gl": "Ingas con cera (integral)"
    },
    "minutes": 30,
    "price": 20
  },
  "laminado": {
    "name": "Laminado y diseño de cejas",
    "names": {
      "es": "Laminado y diseño de cejas",
      "en": "Brow lamination & shaping",
      "ca": "Laminat i disseny de celles",
      "gl": "Laminado e deseño de cellas"
    },
    "minutes": 45,
    "price": 20
  },
  "lifting": {
    "name": "Lifting de pestañas",
    "names": {
      "es": "Lifting de pestañas",
      "en": "Lash lift",
      "ca": "Lifting de pestanyes",
      "gl": "Lifting de pestanas"
    },
    "minutes": 45,
    "price": 22
  },
  "madero-facial": {
    "name": "Maderoterapia facial",
    "names": {
      "es": "Maderoterapia facial",
      "en": "Facial wood therapy",
      "ca": "Maderoteràpia facial",
      "gl": "Maderoterapia facial"
    },
    "minutes": 60,
    "price": 25
  },
  "madero-corporal": {
    "name": "Maderoterapia corporal",
    "names": {
      "es": "Maderoterapia corporal",
      "en": "Body wood therapy",
      "ca": "Maderoteràpia corporal",
      "gl": "Maderoterapia corporal"
    },
    "minutes": 60,
    "price": 40
  },
  "facial": {
    "name": "Higiene facial",
    "names": {
      "es": "Higiene facial",
      "en": "Facial cleansing",
      "ca": "Higiene facial",
      "gl": "Hixiene facial"
    },
    "minutes": 60,
    "price": 35
  },
  "facial-dermaplaning": {
    "name": "Limpieza facial con dermaplaning",
    "names": {
      "es": "Limpieza facial con dermaplaning",
      "en": "Facial with dermaplaning",
      "ca": "Neteja facial amb dermaplaning",
      "gl": "Limpeza facial con dermaplaning"
    },
    "minutes": 60,
    "price": 45
  },
  "facial-profunda": {
    "name": "Higiene facial profunda (microdermoabrasión)",
    "names": {
      "es": "Higiene facial profunda (microdermoabrasión)",
      "en": "Deep facial (microdermabrasion)",
      "ca": "Higiene facial profunda (microdermoabrasió)",
      "gl": "Hixiene facial profunda (microdermoabrasión)"
    },
    "minutes": 60,
    "price": 55
  },
  "facial-dermapen": {
    "name": "Higiene facial nutritiva (Dermapen)",
    "names": {
      "es": "Higiene facial nutritiva (Dermapen)",
      "en": "Nourishing facial (Dermapen)",
      "ca": "Higiene facial nutritiva (Dermapen)",
      "gl": "Hixiene facial nutritiva (Dermapen)"
    },
    "minutes": 60,
    "price": 65
  },
  "spa-manos": {
    "name": "Spa de manos",
    "names": {
      "es": "Spa de manos",
      "en": "Hand spa",
      "ca": "Spa de mans",
      "gl": "Spa de mans"
    },
    "minutes": 90,
    "price": 56
  },
  "spa-pies": {
    "name": "Spa de pies",
    "names": {
      "es": "Spa de pies",
      "en": "Foot spa",
      "ca": "Spa de peus",
      "gl": "Spa de pés"
    },
    "minutes": 90,
    "price": 65
  }
};

// Recordatorios por correo a la clienta (24 h y 3 h antes). Los de WhatsApp los envía Sonia a mano.
var REMINDER = {
  "es": {
    "subject": "Recordatorio: tu cita en {biz} {when} a las {time}",
    "tomorrow": "mañana",
    "today": "hoy",
    "body": "Hola {name}:\n\nTe recordamos tu cita en {biz} {when}, {date}, a las {time}.\n\nServicios:\n{services}\n\nDuración aproximada: {minutes} min\nTotal a pagar en el estudio: {price} €\n\nDónde: {address}\n\nSi necesitas cambiarla o cancelarla, escríbenos por WhatsApp: {whatsapp}\n\n¡Te esperamos!\nSonia"
  },
  "en": {
    "subject": "Reminder: your appointment at {biz} {when} at {time}",
    "tomorrow": "tomorrow",
    "today": "today",
    "body": "Hi {name},\n\nThis is a reminder of your appointment at {biz} {when}, {date}, at {time}.\n\nServices:\n{services}\n\nApproximate duration: {minutes} min\nTotal to pay at the studio: {price} €\n\nWhere: {address}\n\nIf you need to change or cancel it, message us on WhatsApp: {whatsapp}\n\nSee you soon!\nSonia"
  },
  "ca": {
    "subject": "Recordatori: la teva cita a {biz} {when} a les {time}",
    "tomorrow": "demà",
    "today": "avui",
    "body": "Hola {name}:\n\nEt recordem la teva cita a {biz} {when}, {date}, a les {time}.\n\nServeis:\n{services}\n\nDurada aproximada: {minutes} min\nTotal a pagar a l'estudi: {price} €\n\nOn: {address}\n\nSi l'has de canviar o cancel·lar, escriu-nos per WhatsApp: {whatsapp}\n\nT'esperem!\nSonia"
  },
  "gl": {
    "subject": "Recordatorio: a túa cita en {biz} {when} ás {time}",
    "tomorrow": "mañá",
    "today": "hoxe",
    "body": "Ola {name}:\n\nLembrámosche a túa cita en {biz} {when}, {date}, ás {time}.\n\nServizos:\n{services}\n\nDuración aproximada: {minutes} min\nTotal para pagar no estudio: {price} €\n\nOnde: {address}\n\nSe precisas cambiala ou cancelala, escríbenos por WhatsApp: {whatsapp}\n\nAgardámoste!\nSonia"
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
    services: list.map(function (x) { return "• " + x.names[lang]; }).join("\n"),
    minutes: minutes,
    price: price,
    address: CONFIG.address,
    whatsapp: CONFIG.whatsapp,
  };
  var fill = function (t) { return t.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] !== undefined ? vars[k] : m; }); };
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
  var text = "Nueva reserva web\n" +
    "Clienta: " + r.name + "\n" +
    "Tel: " + r.phone + "\n" +
    "Cuándo: " + r.when + "\n" +
    "Servicios: " + r.names.join(" + ") + "\n" +
    "Duración: " + r.minutes + " min · Total: " + r.price + " €" +
    (r.notes ? "\nNotas: " + r.notes : "");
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
      body: text + "\n\nCorreo de la clienta: " + r.email + "\n\nLa cita ya está en tu Google Calendar." +
        (key && !waOk ? "\n\n(El aviso por WhatsApp no se pudo enviar esta vez.)" : ""),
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
