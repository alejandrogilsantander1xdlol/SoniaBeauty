// Datos del negocio y catálogo. Todo lo editable de la web está aquí
// (más adelante esto lo gestionará el panel de control).

export type Locale = "es" | "en" | "ca" | "gl";
export const locales: Locale[] = ["es", "en", "ca", "gl"];
export type L = Record<Locale, string>;
// Nombre de cada idioma y su código para fechas, precios y redes sociales.
export const localeInfo: Record<Locale, { label: string; name: string; intl: string; og: string }> = {
  es: { label: "ES", name: "Español", intl: "es-ES", og: "es_ES" },
  en: { label: "EN", name: "English", intl: "en-GB", og: "en_GB" },
  ca: { label: "CA", name: "Català", intl: "ca-ES", og: "ca_ES" },
  gl: { label: "GL", name: "Galego", intl: "gl-ES", og: "gl_ES" },
};

// Versión de revisión: mientras sea true, Google y otros buscadores no indexan la web
// (etiqueta noindex en cada página + robots.txt). Cambiar a false al publicar la versión final.
export const hideFromSearch = false;

export const site = {
  name: "Sonia Beauty Studio",
  domain: "sonia-beauty-studio.vercel.app", // gratuito; si se compra soniaestudiodebelleza.es, cambiarlo aquí
  phoneDisplay: "+34 652 07 49 43",
  phoneE164: "+34652074943",
  whatsapp: "https://wa.me/34652074943",
  email: "sonia.benitez1021@gmail.com",
  address: { street: "Plaza Mayor, 3", city: "Mondéjar", province: "Guadalajara", zip: "19110", country: "ES" },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Plaza+Mayor+3+19110+Mond%C3%A9jar+Guadalajara",
  // Enlace para dejar reseña en Google: se sustituye cuando exista la ficha de Google Business.
  reviewUrl: "",
  social: [
    { name: "Instagram", handle: "@consuelocosmetologa", url: "https://www.instagram.com/consuelocosmetologa" },
    { name: "TikTok", handle: "@sonia1021benitez", url: "https://www.tiktok.com/@sonia1021benitez" },
    { name: "Facebook", handle: "serenity.consuelocosmetologa", url: "https://www.facebook.com/serenity.consuelocosmetologa" },
  ],
  owner: { name: "Sonia Consuelo Benítez Peña", nif: "Z1851950H" },
  hours: { open: "10:00", close: "20:00", days: [1, 2, 3, 4, 5, 6] }, // lunes a sábado
  booking: {
    minAdvanceMinutes: 60, // antelación mínima: 1 hora
    bufferMinutes: 0, // sin descanso entre citas
    slotStepMinutes: 30,
    daysAhead: 45,
    cancelNoticeHours: 1,
    // Dirección del script de Google Calendar de Sonia (termina en /exec). Vacía = reserva de prueba (maqueta).
    // Instrucciones: docs/google-calendar/INSTRUCCIONES.md
    calendarUrl: "https://script.google.com/macros/s/AKfycbzSyW88WnWIY7-F0_8pm31fAALOW-oQZ6G2xtex4DjqITgXtctM7aSDMQkxutWTaTVYJg/exec",
    reminders: { es: "24 h y 3 h antes, por correo y WhatsApp", en: "24 h and 3 h before, by email and WhatsApp", ca: "24 h i 3 h abans, per correu i WhatsApp", gl: "24 h e 3 h antes, por correo e WhatsApp" },
    // Festivos (cerrado). Se gestionan desde el panel.
    closedDates: ["2026-12-08", "2026-12-25", "2027-01-01", "2027-01-06"],
  },
  payments: { es: ["Efectivo", "Tarjeta", "Bizum"], en: ["Cash", "Card", "Bizum"], ca: ["Efectiu", "Targeta", "Bizum"], gl: ["Efectivo", "Tarxeta", "Bizum"] } as Record<Locale, string[]>,
  loyalty: { visits: 5, reward: { es: "un tratamiento de parafina de regalo", en: "a complimentary paraffin treatment", ca: "un tractament de parafina de regal", gl: "un tratamento de parafina de agasallo" } as L },
};

export type Category = { id: string; image: string; name: L; short: L; description: L };
export type Service = { id: string; cat: string; name: L; price: number; minutes: number };

export const categories: Category[] = [
  {
    id: "manicura", image: "/img/manicura.webp",
    name: { es: "Manicura", en: "Manicure", ca: "Manicura", gl: "Manicura" },
    short: { es: "Tradicional, semipermanente y extensiones", en: "Classic, gel polish and extensions", ca: "Tradicional, semipermanent i extensions", gl: "Tradicional, semipermanente e extensións" },
    description: {
      es: "Manos cuidadas y un acabado impecable que dura. Esmaltado tradicional, semipermanente, dipping gel y extensiones de acrygel, gel o acrílico.",
      en: "Well-groomed hands and a flawless, long-lasting finish. Classic polish, gel polish, dipping gel and acrygel, gel or acrylic extensions.",
      ca: "Mans cuidades i un acabat impecable que dura. Esmaltat tradicional, semipermanent, dipping gel i extensions d'acrygel, gel o acrílic.",
      gl: "Mans coidadas e un acabado impecable que dura. Esmaltado tradicional, semipermanente, dipping gel e extensións de acrygel, xel ou acrílico.",
    },
  },
  {
    id: "pedicura", image: "/img/pedicura.webp",
    name: { es: "Pedicura", en: "Pedicure", ca: "Pedicura", gl: "Pedicura" },
    short: { es: "Express o completa, para ella y para él", en: "Express or full, for her and him", ca: "Exprés o completa, per a ella i per a ell", gl: "Express ou completa, para ela e para el" },
    description: {
      es: "Pies suaves y bonitos. La versión express se centra en uñas y esmalte; la completa incluye además cutículas, durezas, exfoliación e hidratación.",
      en: "Soft, beautiful feet. Express focuses on nails and polish; the full treatment adds cuticles, hard skin, exfoliation and hydration.",
      ca: "Peus suaus i bonics. La versió exprés se centra en ungles i esmalt; la completa inclou, a més, cutícules, durícies, exfoliació i hidratació.",
      gl: "Pés suaves e bonitos. A versión express céntrase nas uñas e no esmalte; a completa inclúe ademais cutículas, durezas, exfoliación e hidratación.",
    },
  },
  {
    id: "depilacion", image: "/img/depilacion.webp",
    name: { es: "Depilación", en: "Hair removal", ca: "Depilació", gl: "Depilación" },
    short: { es: "Con hilo y con cera", en: "Threading and waxing", ca: "Amb fil i amb cera", gl: "Con fío e con cera" },
    description: {
      es: "Depilación precisa con hilo para el rostro y con cera para el cuerpo, con productos que respetan tu piel.",
      en: "Precise threading for the face and waxing for the body, with products that respect your skin.",
      ca: "Depilació precisa amb fil per al rostre i amb cera per al cos, amb productes que respecten la teva pell.",
      gl: "Depilación precisa con fío para o rostro e con cera para o corpo, con produtos que respectan a túa pel.",
    },
  },
  {
    id: "cejas-pestanas", image: "/img/cejas.webp",
    name: { es: "Cejas y pestañas", en: "Brows & lashes", ca: "Celles i pestanyes", gl: "Cellas e pestanas" },
    short: { es: "Laminado y lifting", en: "Lamination and lash lift", ca: "Laminat i lifting", gl: "Laminado e lifting" },
    description: {
      es: "Una mirada definida y natural sin maquillaje: laminado y diseño de cejas, y lifting de pestañas.",
      en: "Defined, natural-looking eyes without make-up: brow lamination and shaping, and lash lift.",
      ca: "Una mirada definida i natural sense maquillatge: laminat i disseny de celles, i lifting de pestanyes.",
      gl: "Unha mirada definida e natural sen maquillaxe: laminado e deseño de cellas, e lifting de pestanas.",
    },
  },
  {
    id: "maderoterapia", image: "/img/maderoterapia.webp",
    name: { es: "Maderoterapia colombiana", en: "Colombian wood therapy", ca: "Maderoteràpia colombiana", gl: "Maderoterapia colombiana" },
    short: { es: "Facial y corporal", en: "Face and body", ca: "Facial i corporal", gl: "Facial e corporal" },
    description: {
      es: "Técnica de masaje con utensilios de madera de origen colombiano, para rostro y cuerpo.",
      en: "A Colombian massage technique using wooden tools, for face and body.",
      ca: "Tècnica de massatge amb estris de fusta d'origen colombià, per al rostre i el cos.",
      gl: "Técnica de masaxe con utensilios de madeira de orixe colombiana, para o rostro e o corpo.",
    },
  },
  {
    id: "facial", image: "/img/facial.webp",
    name: { es: "Higiene facial", en: "Facials", ca: "Higiene facial", gl: "Hixiene facial" },
    short: { es: "Limpieza, dermaplaning y más", en: "Cleansing, dermaplaning and more", ca: "Neteja, dermaplaning i més", gl: "Limpeza, dermaplaning e máis" },
    description: {
      es: "Una piel limpia y luminosa: higiene facial, dermaplaning, microdermoabrasión y tratamiento nutritivo con Dermapen.",
      en: "Clean, glowing skin: facial cleansing, dermaplaning, microdermabrasion and a nourishing Dermapen treatment.",
      ca: "Una pell neta i lluminosa: higiene facial, dermaplaning, microdermoabrasió i tractament nutritiu amb Dermapen.",
      gl: "Unha pel limpa e luminosa: hixiene facial, dermaplaning, microdermoabrasión e tratamento nutritivo con Dermapen.",
    },
  },
  {
    id: "spa", image: "/img/spa.webp",
    name: { es: "Spa de manos y pies", en: "Hand & foot spa", ca: "Spa de mans i peus", gl: "Spa de mans e pés" },
    short: { es: "Un ritual completo de cuidado", en: "A complete pampering ritual", ca: "Un ritual complet de cura", gl: "Un ritual completo de coidado" },
    description: {
      es: "Un ritual relajante para manos o pies: exfoliación, masaje e hidratación profunda.",
      en: "A relaxing ritual for hands or feet: exfoliation, massage and deep hydration.",
      ca: "Un ritual relaxant per a mans o peus: exfoliació, massatge i hidratació profunda.",
      gl: "Un ritual relaxante para mans ou pés: exfoliación, masaxe e hidratación profunda.",
    },
  },
];

// Nombre del servicio en [español, inglés, catalán, gallego]
const s = (id: string, cat: string, [es, en, ca, gl]: [string, string, string, string], price: number, minutes: number): Service => ({
  id, cat, name: { es, en, ca, gl }, price, minutes,
});

// Duraciones: confirmadas por Sonia (formulario + lista de duraciones revisada el 10/12/2026).
export const services: Service[] = [
  s("mani-trad", "manicura", ["Manicura tradicional", "Classic manicure", "Manicura tradicional", "Manicura tradicional"], 16, 30),
  s("mani-semi", "manicura", ["Manicura semipermanente", "Gel polish manicure", "Manicura semipermanent", "Manicura semipermanente"], 19, 60),
  s("mani-dip", "manicura", ["Manicura semipermanente dipping gel", "Dipping gel manicure", "Manicura semipermanent dipping gel", "Manicura semipermanente dipping gel"], 26, 60),
  s("mani-ext", "manicura", ["Extensión de uñas (acrygel, gel, acrílico)", "Nail extensions (acrygel, gel, acrylic)", "Extensió d'ungles (acrygel, gel, acrílic)", "Extensión de uñas (acrygel, xel, acrílico)"], 32, 90),
  s("mani-relleno", "manicura", ["Relleno acrílico / gel", "Acrylic / gel infill", "Reompliment acrílic / gel", "Recheo acrílico / xel"], 19, 60),
  s("mani-retirar", "manicura", ["Retirar esmalte semipermanente", "Gel polish removal", "Retirar esmalt semipermanent", "Retirar esmalte semipermanente"], 6, 10),
  s("mani-retirada", "manicura", ["Retirada completa de acrílico / gel", "Full acrylic / gel removal", "Retirada completa d'acrílic / gel", "Retirada completa de acrílico / xel"], 10, 30),
  s("mani-cab-trad", "manicura", ["Manicura caballero tradicional", "Men's classic manicure", "Manicura home tradicional", "Manicura cabaleiro tradicional"], 18, 30),
  s("mani-cab-semi", "manicura", ["Manicura caballero semipermanente", "Men's gel polish manicure", "Manicura home semipermanent", "Manicura cabaleiro semipermanente"], 19, 45),

  s("pedi-exp-trad", "pedicura", ["Pedicura express tradicional", "Express pedicure, classic polish", "Pedicura exprés tradicional", "Pedicura express tradicional"], 15, 30),
  s("pedi-exp-semi", "pedicura", ["Pedicura express semipermanente", "Express pedicure, gel polish", "Pedicura exprés semipermanent", "Pedicura express semipermanente"], 16, 45),
  s("pedi-comp-trad", "pedicura", ["Pedicura completa tradicional", "Full pedicure, classic polish", "Pedicura completa tradicional", "Pedicura completa tradicional"], 24, 60),
  s("pedi-comp-semi", "pedicura", ["Pedicura completa semipermanente", "Full pedicure, gel polish", "Pedicura completa semipermanent", "Pedicura completa semipermanente"], 31, 60),
  s("pedi-cab", "pedicura", ["Pedicura caballero clásica", "Men's classic pedicure", "Pedicura home clàssica", "Pedicura cabaleiro clásica"], 26, 60),
  s("pedi-cab-semi", "pedicura", ["Pedicura caballero semipermanente", "Men's gel polish pedicure", "Pedicura home semipermanent", "Pedicura cabaleiro semipermanente"], 27, 60),
  s("pedi-retirar", "pedicura", ["Retirar semipermanente pies", "Gel polish removal (feet)", "Retirar semipermanent dels peus", "Retirar semipermanente dos pés"], 7, 10),
  s("pedi-reconst", "pedicura", ["Reconstruir o alargar uña rota (pie)", "Broken toenail repair", "Reconstruir o allargar ungla trencada (peu)", "Reconstruír ou alongar uña rota (pé)"], 5, 15),

  s("dep-cejas", "depilacion", ["Cejas con hilo", "Eyebrow threading", "Celles amb fil", "Cellas con fío"], 10, 20),
  s("dep-labios", "depilacion", ["Labios con hilo", "Upper lip threading", "Llavi superior amb fil", "Beizo superior con fío"], 7, 20),
  s("dep-cara", "depilacion", ["Cara completa con hilo", "Full face threading", "Cara completa amb fil", "Cara completa con fío"], 22, 40),
  s("dep-axilas", "depilacion", ["Axilas con cera", "Underarm wax", "Aixelles amb cera", "Axilas con cera"], 7, 15),
  s("dep-medio-brazo", "depilacion", ["Medio brazo con cera", "Half arm wax", "Mig braç amb cera", "Medio brazo con cera"], 11, 20),
  s("dep-brazos", "depilacion", ["Brazos enteros con cera", "Full arm wax", "Braços sencers amb cera", "Brazos enteiros con cera"], 16, 30),
  s("dep-medias-piernas", "depilacion", ["Medias piernas con cera", "Half leg wax", "Mitges cames amb cera", "Medias pernas con cera"], 15, 30),
  s("dep-piernas", "depilacion", ["Piernas enteras con cera", "Full leg wax", "Cames senceres amb cera", "Pernas enteiras con cera"], 23, 45),
  s("dep-ingles", "depilacion", ["Ingles con cera (bikini)", "Bikini wax", "Engonals amb cera (biquini)", "Ingas con cera (bikini)"], 15, 20),
  s("dep-integral", "depilacion", ["Ingles con cera (integral)", "Full bikini (Brazilian) wax", "Engonals amb cera (integral)", "Ingas con cera (integral)"], 20, 30),

  s("laminado", "cejas-pestanas", ["Laminado y diseño de cejas", "Brow lamination & shaping", "Laminat i disseny de celles", "Laminado e deseño de cellas"], 20, 45),
  s("lifting", "cejas-pestanas", ["Lifting de pestañas", "Lash lift", "Lifting de pestanyes", "Lifting de pestanas"], 22, 45),

  s("madero-facial", "maderoterapia", ["Maderoterapia facial", "Facial wood therapy", "Maderoteràpia facial", "Maderoterapia facial"], 25, 60),
  s("madero-corporal", "maderoterapia", ["Maderoterapia corporal", "Body wood therapy", "Maderoteràpia corporal", "Maderoterapia corporal"], 40, 60),

  s("facial", "facial", ["Higiene facial", "Facial cleansing", "Higiene facial", "Hixiene facial"], 35, 60),
  s("facial-dermaplaning", "facial", ["Limpieza facial con dermaplaning", "Facial with dermaplaning", "Neteja facial amb dermaplaning", "Limpeza facial con dermaplaning"], 45, 60),
  s("facial-profunda", "facial", ["Higiene facial profunda (microdermoabrasión)", "Deep facial (microdermabrasion)", "Higiene facial profunda (microdermoabrasió)", "Hixiene facial profunda (microdermoabrasión)"], 55, 60),
  s("facial-dermapen", "facial", ["Higiene facial nutritiva (Dermapen)", "Nourishing facial (Dermapen)", "Higiene facial nutritiva (Dermapen)", "Hixiene facial nutritiva (Dermapen)"], 65, 60),

  s("spa-manos", "spa", ["Spa de manos", "Hand spa", "Spa de mans", "Spa de mans"], 56, 90),
  s("spa-pies", "spa", ["Spa de pies", "Foot spa", "Spa de peus", "Spa de pés"], 65, 90),
];

// Opiniones: la sección está oculta mientras esta lista esté vacía.
// Cuando haya reseñas reales en Google, se añaden aquí (nombre, servicio y texto) y la sección aparece sola.
export const testimonials: { name: string; service: L; text: L }[] = [];

// El gallego usa el mismo formato de euros que el español ("19 €"); así no depende de que el navegador traiga datos de gallego.
export const euro = (n: number, locale: Locale) =>
  new Intl.NumberFormat(locale === "en" ? "en-IE" : locale === "gl" ? "es-ES" : localeInfo[locale].intl, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

// Nombres de días y meses en gallego escritos a mano: algunos navegadores no traen el gallego
// y mostrarían las fechas en inglés.
export const glDates = {
  ws: ["dom.", "luns", "mar.", "mér.", "xov.", "ven.", "sáb."],
  wl: ["domingo", "luns", "martes", "mércores", "xoves", "venres", "sábado"],
  ms: ["xan.", "feb.", "mar.", "abr.", "maio", "xuño", "xul.", "ago.", "set.", "out.", "nov.", "dec."],
  ml: ["xaneiro", "febreiro", "marzo", "abril", "maio", "xuño", "xullo", "agosto", "setembro", "outubro", "novembro", "decembro"],
};

// Formatea una fecha: día corto/largo, mes corto, o "15 de marzo".
export function dateLabel(date: Date, opts: Intl.DateTimeFormatOptions, locale: Locale) {
  if (locale !== "gl") return new Intl.DateTimeFormat(localeInfo[locale].intl, opts).format(date);
  if (opts.weekday) return (opts.weekday === "long" ? glDates.wl : glDates.ws)[date.getDay()];
  if (opts.day) return `${date.getDate()} de ${glDates.ml[date.getMonth()]}`;
  return glDates.ms[date.getMonth()];
}

// ---------------------------------------------------------------------------
// Contenido editable por Sonia desde su hoja de Google (panel).
// Estos son los valores por defecto: los usa la web hasta que llega lo de la hoja
// (y siempre, si la hoja no está disponible).
// ---------------------------------------------------------------------------
export type Hours = Record<number, { open: string; close: string }>; // 0 = domingo … 6 = sábado; sin clave = cerrado
export type ClosedRange = [string, string, string]; // desde, hasta (AAAA-MM-DD), motivo
export type Notice = { text: L; from: string; to: string } | null;
export type SiteContent = { services: Service[]; hours: Hours; closed: ClosedRange[]; notice: Notice };

export const defaultHours: Hours = Object.fromEntries(site.hours.days.map((d) => [d, { open: site.hours.open, close: site.hours.close }]));
export const defaultContent: SiteContent = {
  services,
  hours: defaultHours,
  closed: site.booking.closedDates.map((d): ClosedRange => [d, d, ""]),
  notice: null,
};

export const isClosedDate = (key: string, closed: ClosedRange[]) => closed.some(([a, b]) => key >= a && key <= b);

const hourWords: Record<Locale, { days: string[]; range: string; and: string; closed: string; hol: string; midday: string; plural: boolean }> = {
  es: { days: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"], range: "a", and: "y", closed: "cerrado", hol: "festivos", midday: "sin cerrar a mediodía", plural: false },
  en: { days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], range: "to", and: "and", closed: "closed", hol: "public holidays", midday: "open through lunchtime", plural: true },
  ca: { days: ["diumenge", "dilluns", "dimarts", "dimecres", "dijous", "divendres", "dissabte"], range: "a", and: "i", closed: "tancat", hol: "festius", midday: "sense tancar al migdia", plural: false },
  gl: { days: ["domingo", "luns", "martes", "mércores", "xoves", "venres", "sábado"], range: "a", and: "e", closed: "pechado", hol: "festivos", midday: "sen pechar ao mediodía", plural: false },
};
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// Texto del horario a partir de los días: «Lunes a sábado: 10:00 – 20:00», «Domingo y festivos: cerrado»…
export function hoursInfo(hours: Hours, locale: Locale) {
  const w = hourWords[locale];
  const order = [1, 2, 3, 4, 5, 6, 0];
  const groups: { from: number; to: number; open: string; close: string }[] = [];
  let prev: number | null = null;
  for (const d of order) {
    const h = hours[d];
    const last = groups[groups.length - 1];
    if (h && last && prev !== null && hours[prev] && last.to === prev && last.open === h.open && last.close === h.close) last.to = d;
    else if (h) groups.push({ from: d, to: d, open: h.open, close: h.close });
    prev = d;
  }
  const label = (g: { from: number; to: number }) => cap(g.from === g.to ? w.days[g.from] : `${w.days[g.from]} ${w.range} ${w.days[g.to]}`);
  const span = (g: { open: string; close: string }) => `${g.open} – ${g.close}`;
  const closedDays = order.filter((d) => !hours[d]).map((d) => w.days[d] + (w.plural ? "s" : ""));
  const closedLabel = closedDays.length
    ? `${closedDays.length > 1 ? closedDays.slice(0, -1).join(", ") + ", " + closedDays[closedDays.length - 1] : closedDays[0]} ${w.and} ${w.hol}`
    : w.hol;
  const lines = [...groups.map((g) => `${label(g)}: ${span(g)}`), `${cap(closedLabel)}: ${w.closed}`];
  const hero = groups.length === 1 ? `${label(groups[0])} · ${span(groups[0])}` : groups.map((g) => `${label(g)} ${span(g)}`).join(" · ");
  return { lines, hero: hero || lines[lines.length - 1], sentence: `${lines.join(". ")}. ${cap(w.midday)}.` };
}

// Sustituye {hours} en un texto por la frase del horario.
export const fillHours = (text: string, hours: Hours, locale: Locale) => text.replace(/\{hours\}/g, () => hoursInfo(hours, locale).sentence);
