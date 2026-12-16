// Reservas web de Sonia Beauty Studio → Google Calendar
// GENERADO AUTOMÁTICAMENTE desde web/lib/data.ts (herramientas/google-calendar/generar.mjs). No editar a mano.
//
// Qué hace:
//  - GET  ?action=busy&from=AAAA-MM-DD&to=AAAA-MM-DD → horas ocupadas del calendario (solo inicio y fin, sin detalles).
//  - POST (JSON) → comprueba la reserva, vuelve a mirar que el hueco esté libre y crea el evento en el calendario,
//    invitando a la clienta por correo.
//  - GET  ?action=content → servicios, precios, horario, días cerrados y aviso (del panel de Sonia).
//  - enviarRecordatorios() (cada 15 min, la programa configurar()) → correo a la clienta 24 h y 3 h antes de la cita.
//
// Dos profesionales, cada una con su calendario:
//  - Sonia: su calendario principal. Hace todo menos manos.
//  - Compañera: calendario «Compañera · Sonia Beauty Studio» dentro de la cuenta de Sonia (lo crea configurar()). Hace manos y pies.
//  Manicura y spa de manos → compañera. Pedicura y spa de pies → la que esté libre (primero la compañera).
//  Lo demás → Sonia. Una cita de una no ocupa la agenda de la otra.
//
// Primera vez: elegir la función «configurar» y pulsar Ejecutar (da permisos y programa los recordatorios).
// Panel: elegir «crearPanel» y Ejecutar una vez; en el registro sale el enlace a la hoja.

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
  "whatsapp": "https://wa.me/34652074943"
};

// Valores con los que se publicó la web. Si Sonia tiene el panel (hoja de Google), manda lo de la hoja.
var SERVICES = {
  "mani-trad": {
    "name": "Manicura tradicional",
    "names": {
      "es": "Manicura tradicional",
      "en": "Classic manicure",
      "ca": "Manicura tradicional",
      "gl": "Manicura tradicional"
    },
    "cat": "manicura",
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
    "cat": "manicura",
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
    "cat": "manicura",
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
    "cat": "manicura",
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
    "cat": "manicura",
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
    "cat": "manicura",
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
    "cat": "manicura",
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
    "cat": "manicura",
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
    "cat": "manicura",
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
    "cat": "pedicura",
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
    "cat": "pedicura",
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
    "cat": "pedicura",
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
    "cat": "pedicura",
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
    "cat": "pedicura",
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
    "cat": "pedicura",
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
    "cat": "pedicura",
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
    "cat": "pedicura",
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
    "cat": "depilacion",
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
    "cat": "depilacion",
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
    "cat": "depilacion",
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
    "cat": "depilacion",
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
    "cat": "depilacion",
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
    "cat": "depilacion",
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
    "cat": "depilacion",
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
    "cat": "depilacion",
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
    "cat": "depilacion",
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
    "cat": "depilacion",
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
    "cat": "cejas-pestanas",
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
    "cat": "cejas-pestanas",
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
    "cat": "maderoterapia",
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
    "cat": "maderoterapia",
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
    "cat": "facial",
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
    "cat": "facial",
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
    "cat": "facial",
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
    "cat": "facial",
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
    "cat": "spa",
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
    "cat": "spa",
    "minutes": 90,
    "price": 65
  }
};
var CATEGORIES = [
  {
    "id": "manicura",
    "name": "Manicura"
  },
  {
    "id": "pedicura",
    "name": "Pedicura"
  },
  {
    "id": "depilacion",
    "name": "Depilación"
  },
  {
    "id": "cejas-pestanas",
    "name": "Cejas y pestañas"
  },
  {
    "id": "maderoterapia",
    "name": "Maderoterapia colombiana"
  },
  {
    "id": "facial",
    "name": "Higiene facial"
  },
  {
    "id": "spa",
    "name": "Spa de manos y pies"
  }
];

// Quién hace cada servicio (por categoría). El orden es la preferencia cuando lo pueden hacer las dos.
var STAFF_NAMES = { sonia: "Sonia", comp: "Compañera" };
var COMP_CALENDAR_NAME = "Compañera · Sonia Beauty Studio";
function staffRule_(cat, nameEs) {
  if (cat === "manicura") return ["comp"];
  if (cat === "pedicura") return ["comp", "sonia"];
  if (cat === "spa") return /mano/i.test(String(nameEs)) ? ["comp"] : ["comp", "sonia"];
  return ["sonia"];
}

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
    if (p.action === "content") {
      var c = content_();
      return json_({ ok: true, services: c.services, hours: c.hours, closed: c.closed, notice: c.notice });
    }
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

  // --- Servicios (duración y precio salen del panel de Sonia o de esta tabla, no del navegador) ---
  var C = content_();
  var svc = serviceMap_(C);
  var ids = Array.isArray(b.services) ? b.services.slice(0, 10) : [];
  var list = [], seen = {};
  for (var i = 0; i < ids.length; i++) {
    var s = svc[ids[i]];
    if (!s || !s.visible || seen[ids[i]]) return json_({ ok: false, error: "invalid" });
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
  var dayHours = C.hours[weekday];
  if (!dayHours || isClosedDate_(C, b.date)) return json_({ ok: false, error: "closed" });
  if (startMin < toMin_(dayHours.open) || startMin + minutes + CONFIG.bufferMinutes > toMin_(dayHours.close) || startMin % CONFIG.slotStepMinutes) return json_({ ok: false, error: "hours" });
  if (start.getTime() < now.getTime() + CONFIG.minAdvanceMinutes * 60000 || start.getTime() > now.getTime() + (CONFIG.daysAhead + 1) * 86400000) return json_({ ok: false, error: "hours" });

  // --- Comprobar que sigue libre, repartir entre Sonia y la compañera y crear las citas ---
  // (con cerrojo para evitar dos reservas a la vez)
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return json_({ ok: false, error: "server" });
  try {
    // Los servicios van seguidos; cada uno lo hace una profesional que esté libre en ese tramo.
    var segs = [], t = start.getTime();
    list.forEach(function (x) { segs.push({ svc: x, s: new Date(t), e: new Date(t + x.minutes * 60000) }); t += x.minutes * 60000; });
    for (var k = 0; k < segs.length; k++) {
      var until = new Date(segs[k].e.getTime() + (k === segs.length - 1 ? CONFIG.bufferMinutes * 60000 : 0));
      segs[k].who = staffFor_(segs[k].svc).filter(function (w) {
        return !staffCal_(w).getEvents(segs[k].s, until).some(counts_);
      })[0];
      if (!segs[k].who) return json_({ ok: false, error: "busy" });
    }
    // Servicios seguidos de la misma profesional → una sola cita en su calendario
    var groups = [];
    segs.forEach(function (g) {
      var last = groups[groups.length - 1];
      if (last && last.who === g.who) { last.e = g.e; last.items.push(g); }
      else groups.push({ who: g.who, s: g.s, e: g.e, items: [g] });
    });
    var names = list.map(function (x) { return x.name; });
    var when = whenText_(start, end);
    var hm = function (d) { return Utilities.formatDate(d, CONFIG.timeZone, "HH:mm"); };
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
      segs.map(function (g) { return "• " + (segs.length > 1 ? hm(g.s) + " " : "") + g.svc.name + " (" + g.svc.minutes + " min, " + g.svc.price + " €)"; }).join("\n"),
      "",
      "Duración total: " + minutes + " min",
      "Total a pagar en el estudio: " + price + " €",
      notes ? "\nNotas de la clienta: " + notes : "",
      "",
      "Para cambiar o cancelar: " + CONFIG.businessName + " · " + CONFIG.phone,
    ].join("\n");
    var lang = REMINDER[b.lang] ? b.lang : "es";
    var left = start.getTime() - now.getTime();
    var bid = String(start.getTime()) + "-" + Math.floor(Math.random() * 1e6);
    var ids_ = [];
    groups.forEach(function (g, gi) {
      var ev = staffCal_(g.who).createEvent(name + " · " + g.items.map(function (x) { return x.svc.name; }).join(" + "), g.s, g.e, {
        description: description,
        location: CONFIG.businessName + ", " + CONFIG.address,
        guests: email,
        sendInvites: true,
      });
      ev.setGuestsCanSeeGuests(false);
      ev.setGuestsCanInviteOthers(false);
      ev.setGuestsCanModify(false);
      // Datos para los recordatorios (los manda solo la primera cita de la reserva).
      ev.setTag("web", "1");
      ev.setTag("bid", bid);
      ev.setTag("main", gi === 0 ? "1" : "0");
      ev.setTag("who", g.who);
      ev.setTag("lang", lang);
      ev.setTag("name", name);
      ev.setTag("email", email);
      ev.setTag("services", ids.join(","));
      if (gi > 0 || left <= 24 * 3600000) ev.setTag("r24", "1");
      if (gi > 0 || left <= 3 * 3600000) ev.setTag("r3", "1");
      ids_.push(ev.getId());
    });
    avisarSonia_({ name: name, phone: phone, email: email, names: names, when: when, minutes: minutes, price: price, notes: notes,
      parts: segs.map(function (g) { return hm(g.s) + "–" + hm(g.e) + " " + g.svc.name + " → " + STAFF_NAMES[g.who]; }) });
    return json_({ ok: true, id: ids_[0] });
  } catch (err) {
    return json_({ ok: false, error: "server" });
  } finally {
    lock.releaseLock();
  }
}

// Horas ocupadas por día, en minutos desde las 00:00, de cada profesional:
// { ok, busy: {...todas juntas...}, staff: { sonia: { "2026-12-15": [[600, 690]] }, comp: {...} } }
function busyBetween_(from, to) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(from)) || !/^\d{4}-\d{2}-\d{2}$/.test(String(to))) return { ok: false, error: "invalid" };
  var start = Utilities.parseDate(from + " 00:00", CONFIG.timeZone, "yyyy-MM-dd HH:mm");
  var end = Utilities.parseDate(to + " 23:59", CONFIG.timeZone, "yyyy-MM-dd HH:mm");
  if (end < start || end.getTime() - start.getTime() > 70 * 86400000) return { ok: false, error: "invalid" };
  var all = {}, staff = {};
  staffList_().forEach(function (w) {
    var out = busyOf_(staffCal_(w), start, end);
    staff[w] = out;
    Object.keys(out).forEach(function (k) { all[k] = (all[k] || []).concat(out[k]); });
  });
  return { ok: true, busy: all, staff: staff };
}

function busyOf_(cal, start, end) {
  var out = {};
  cal.getEvents(start, end).filter(counts_).forEach(function (ev) {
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
  return out;
}

// Calendario de cada profesional. La compañera solo existe si configurar() ya creó su calendario;
// mientras no exista, todo va al calendario de Sonia (como antes).
var compCal__;
function staffCal_(who) {
  if (who !== "comp") return calendar_();
  if (compCal__ === undefined) {
    compCal__ = null;
    var id = PropertiesService.getScriptProperties().getProperty("COMP_CALENDAR_ID");
    if (id) { try { compCal__ = CalendarApp.getCalendarById(id) || null; } catch (err) { compCal__ = null; } }
  }
  return compCal__;
}
function staffList_() { return staffCal_("comp") ? ["sonia", "comp"] : ["sonia"]; }
function staffFor_(svc) {
  var avail = staffList_();
  var w = staffRule_(svc.cat, svc.name).filter(function (x) { return avail.indexOf(x) >= 0; });
  return w.length ? w : ["sonia"];
}

// Envía los recordatorios pendientes. Se ejecuta cada 15 minutos.
function enviarRecordatorios() {
  var now = new Date();
  var evs = [];
  staffList_().forEach(function (w) { evs = evs.concat(staffCal_(w).getEvents(now, new Date(now.getTime() + 24 * 3600000))); });
  evs.forEach(function (ev) {
    if (ev.getTag("web") !== "1" || ev.getTag("main") === "0" || ev.isAllDayEvent()) return;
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
  var svc = serviceMap_();
  var list = String(ev.getTag("services") || "").split(",").map(function (id) { return svc[id]; }).filter(Boolean);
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
  configurarCompanera_();
  probar();
}

// Crea (una sola vez) el calendario de la compañera dentro de la cuenta de Sonia.
function configurarCompanera_() {
  var props = PropertiesService.getScriptProperties();
  compCal__ = undefined;
  var cal = staffCal_("comp");
  if (!cal) {
    cal = CalendarApp.getCalendarsByName(COMP_CALENDAR_NAME)[0] || CalendarApp.createCalendar(COMP_CALENDAR_NAME, { timeZone: CONFIG.timeZone });
    try { cal.setColor("#8E24AA"); } catch (err) {}
    props.setProperty("COMP_CALENDAR_ID", cal.getId());
    compCal__ = cal;
    Logger.log("Calendario de la compañera creado: «" + cal.getName() + "». Compártelo con ella desde Google Calendar.");
  } else {
    Logger.log("Calendario de la compañera listo: «" + cal.getName() + "».");
  }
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

// Aviso a Sonia por correo de cada reserva nueva (a la cuenta de Google donde está su calendario).
// Si el correo fallara, la reserva se guarda igual.
function avisarSonia_(r) {
  var text = "Nueva reserva desde la web\n\n" +
    "Clienta: " + r.name + "\n" +
    "Teléfono: " + r.phone + "\n" +
    "Correo: " + r.email + "\n" +
    "Cuándo: " + r.when + "\n" +
    (r.parts && r.parts.length ? "Servicios:\n" + r.parts.map(function (x) { return "• " + x; }).join("\n") + "\n" : "Servicios: " + r.names.join(" + ") + "\n") +
    "Duración: " + r.minutes + " min · Total: " + r.price + " €" +
    (r.notes ? "\nNotas: " + r.notes : "") +
    "\n\nLa cita ya está en Google Calendar (en el calendario de quien la hace).";
  try {
    MailApp.sendEmail({ to: calendar_().getId(), subject: "Nueva reserva: " + r.name + " · " + r.when, body: text, name: CONFIG.businessName });
    return true;
  } catch (err) {
    Logger.log("Correo a Sonia falló: " + err);
    return false;
  }
}

// Prueba del aviso a Sonia (botón Ejecutar): manda un correo de ejemplo.
function probarAviso() {
  var start = new Date(Date.now() + 86400000), end = new Date(start.getTime() + 3600000);
  var ok = avisarSonia_({ name: "Clienta de prueba", phone: "600 000 000", email: "prueba@ejemplo.com",
    names: ["Manicura semipermanente"], when: whenText_(start, end), minutes: 60, price: 19, notes: "" });
  Logger.log(ok ? "Correo de prueba enviado a " + calendar_().getId() : "No se pudo enviar el correo de prueba.");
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
