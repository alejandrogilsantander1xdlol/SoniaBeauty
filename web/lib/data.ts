// Datos del negocio y catálogo. Todo lo editable de la web está aquí
// (más adelante esto lo gestionará el panel de control).

export type Locale = "es" | "en";
export const locales: Locale[] = ["es", "en"];
export type L = { es: string; en: string };

export const site = {
  name: "Sonia Beauty Studio",
  domain: "soniaestudiodebelleza.es",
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
    reminders: { es: "24 h y 3 h antes, por correo y WhatsApp", en: "24 h and 3 h before, by email and WhatsApp" },
    // Festivos (cerrado). Se gestionan desde el panel.
    closedDates: ["2026-12-08", "2026-12-25", "2027-01-01", "2027-01-06"],
  },
  payments: { es: ["Efectivo", "Tarjeta", "Bizum"], en: ["Cash", "Card", "Bizum"] },
  loyalty: { visits: 5, reward: { es: "tratamiento de parafina de regalo", en: "a complimentary paraffin treatment" } },
};

export type Category = { id: string; image: string; name: L; short: L; description: L };
export type Service = { id: string; cat: string; name: L; price: number; minutes: number };

export const categories: Category[] = [
  {
    id: "manicura", image: "/img/manicura.webp",
    name: { es: "Manicura", en: "Manicure" },
    short: { es: "Tradicional, semipermanente y extensiones", en: "Classic, gel polish and extensions" },
    description: {
      es: "Manos cuidadas y un acabado impecable que dura. Esmaltado tradicional, semipermanente, dipping gel y extensiones de acrygel, gel o acrílico.",
      en: "Well-groomed hands and a flawless, long-lasting finish. Classic polish, gel polish, dipping gel and acrygel, gel or acrylic extensions.",
    },
  },
  {
    id: "pedicura", image: "/img/pedicura.webp",
    name: { es: "Pedicura", en: "Pedicure" },
    short: { es: "Express o completa, para ella y para él", en: "Express or full, for her and him" },
    description: {
      es: "Pies suaves y bonitos. La versión express se centra en uñas y esmalte; la completa incluye además cutículas, durezas, exfoliación e hidratación.",
      en: "Soft, beautiful feet. Express focuses on nails and polish; the full treatment adds cuticles, hard skin, exfoliation and hydration.",
    },
  },
  {
    id: "depilacion", image: "/img/depilacion.webp",
    name: { es: "Depilación", en: "Hair removal" },
    short: { es: "Con hilo y con cera", en: "Threading and waxing" },
    description: {
      es: "Depilación precisa con hilo para el rostro y con cera para el cuerpo, con productos que respetan tu piel.",
      en: "Precise threading for the face and waxing for the body, with products that respect your skin.",
    },
  },
  {
    id: "cejas-pestanas", image: "/img/cejas.webp",
    name: { es: "Cejas y pestañas", en: "Brows & lashes" },
    short: { es: "Laminado y lifting", en: "Lamination and lash lift" },
    description: {
      es: "Una mirada definida y natural sin maquillaje: laminado y diseño de cejas, y lifting de pestañas.",
      en: "Defined, natural-looking eyes without make-up: brow lamination and shaping, and lash lift.",
    },
  },
  {
    id: "maderoterapia", image: "/img/maderoterapia.webp",
    name: { es: "Maderoterapia colombiana", en: "Colombian wood therapy" },
    short: { es: "Facial y corporal", en: "Face and body" },
    description: {
      es: "Técnica de masaje con utensilios de madera de origen colombiano, para rostro y cuerpo.",
      en: "A Colombian massage technique using wooden tools, for face and body.",
    },
  },
  {
    id: "facial", image: "/img/facial.webp",
    name: { es: "Higiene facial", en: "Facials" },
    short: { es: "Limpieza, dermaplaning y más", en: "Cleansing, dermaplaning and more" },
    description: {
      es: "Una piel limpia y luminosa: higiene facial, dermaplaning, microdermoabrasión y tratamiento nutritivo con Dermapen.",
      en: "Clean, glowing skin: facial cleansing, dermaplaning, microdermabrasion and a nourishing Dermapen treatment.",
    },
  },
  {
    id: "spa", image: "/img/spa.webp",
    name: { es: "Spa de manos y pies", en: "Hand & foot spa" },
    short: { es: "Un ritual completo de cuidado", en: "A complete pampering ritual" },
    description: {
      es: "Un ritual relajante para manos o pies: exfoliación, masaje e hidratación profunda.",
      en: "A relaxing ritual for hands or feet: exfoliation, massage and deep hydration.",
    },
  },
];

const s = (id: string, cat: string, es: string, en: string, price: number, minutes: number): Service => ({
  id, cat, name: { es, en }, price, minutes,
});

// Duraciones: las indicadas por Sonia en el formulario. Las marcadas "estimada" están pendientes de confirmar.
export const services: Service[] = [
  s("mani-trad", "manicura", "Manicura tradicional", "Classic manicure", 16, 45), // estimada
  s("mani-semi", "manicura", "Manicura semipermanente", "Gel polish manicure", 19, 60),
  s("mani-dip", "manicura", "Manicura semipermanente dipping gel", "Dipping gel manicure", 26, 60), // estimada
  s("mani-ext", "manicura", "Extensión de uñas (acrygel, gel, acrílico)", "Nail extensions (acrygel, gel, acrylic)", 32, 90),
  s("mani-relleno", "manicura", "Relleno acrílico / gel", "Acrylic / gel infill", 19, 60),
  s("mani-retirar", "manicura", "Retirar esmalte semipermanente", "Gel polish removal", 6, 15), // estimada
  s("mani-retirada", "manicura", "Retirada completa de acrílico / gel", "Full acrylic / gel removal", 10, 30), // estimada
  s("mani-cab-trad", "manicura", "Manicura caballero tradicional", "Men's classic manicure", 18, 30), // estimada
  s("mani-cab-semi", "manicura", "Manicura caballero semipermanente", "Men's gel polish manicure", 19, 45), // estimada

  s("pedi-exp-trad", "pedicura", "Pedicura express tradicional", "Express pedicure, classic polish", 15, 30), // estimada
  s("pedi-exp-semi", "pedicura", "Pedicura express semipermanente", "Express pedicure, gel polish", 16, 45), // estimada
  s("pedi-comp-trad", "pedicura", "Pedicura completa tradicional", "Full pedicure, classic polish", 24, 60), // estimada
  s("pedi-comp-semi", "pedicura", "Pedicura completa semipermanente", "Full pedicure, gel polish", 31, 60),
  s("pedi-cab", "pedicura", "Pedicura caballero clásica", "Men's classic pedicure", 26, 60), // estimada
  s("pedi-cab-semi", "pedicura", "Pedicura caballero semipermanente", "Men's gel polish pedicure", 27, 60), // estimada
  s("pedi-retirar", "pedicura", "Retirar semipermanente pies", "Gel polish removal (feet)", 7, 15), // estimada
  s("pedi-reconst", "pedicura", "Reconstruir o alargar uña rota (pie)", "Broken toenail repair", 5, 15), // estimada

  s("dep-cejas", "depilacion", "Cejas con hilo", "Eyebrow threading", 10, 20),
  s("dep-labios", "depilacion", "Labios con hilo", "Upper lip threading", 7, 20),
  s("dep-cara", "depilacion", "Cara completa con hilo", "Full face threading", 22, 40), // estimada
  s("dep-axilas", "depilacion", "Axilas con cera", "Underarm wax", 7, 15), // estimada
  s("dep-medio-brazo", "depilacion", "Medio brazo con cera", "Half arm wax", 11, 20), // estimada
  s("dep-brazos", "depilacion", "Brazos enteros con cera", "Full arm wax", 16, 30), // estimada
  s("dep-medias-piernas", "depilacion", "Medias piernas con cera", "Half leg wax", 15, 30), // estimada
  s("dep-piernas", "depilacion", "Piernas enteras con cera", "Full leg wax", 23, 45), // estimada
  s("dep-ingles", "depilacion", "Ingles con cera (bikini)", "Bikini wax", 15, 20), // estimada
  s("dep-integral", "depilacion", "Ingles con cera (integral)", "Full bikini (Brazilian) wax", 20, 30), // estimada

  s("laminado", "cejas-pestanas", "Laminado y diseño de cejas", "Brow lamination & shaping", 20, 45),
  s("lifting", "cejas-pestanas", "Lifting de pestañas", "Lash lift", 22, 45),

  s("madero-facial", "maderoterapia", "Maderoterapia facial", "Facial wood therapy", 25, 60), // estimada
  s("madero-corporal", "maderoterapia", "Maderoterapia corporal", "Body wood therapy", 40, 60), // estimada

  s("facial", "facial", "Higiene facial", "Facial cleansing", 35, 60),
  s("facial-dermaplaning", "facial", "Limpieza facial con dermaplaning", "Facial with dermaplaning", 45, 60),
  s("facial-profunda", "facial", "Higiene facial profunda (microdermoabrasión)", "Deep facial (microdermabrasion)", 55, 60),
  s("facial-dermapen", "facial", "Higiene facial nutritiva (Dermapen)", "Nourishing facial (Dermapen)", 65, 60),

  s("spa-manos", "spa", "Spa de manos", "Hand spa", 56, 60), // estimada
  s("spa-pies", "spa", "Spa de pies", "Foot spa", 65, 60), // estimada
];

// Testimonios: EJEMPLOS de maqueta. Se sustituyen por reseñas reales (Google) antes de publicar.
export const testimonialsAreExamples = true;
export const testimonials: { name: string; service: L; text: L }[] = [
  {
    name: "Clienta de ejemplo",
    service: { es: "Manicura semipermanente", en: "Gel polish manicure" },
    text: {
      es: "Aquí irá la opinión real de una clienta sobre su experiencia en el estudio.",
      en: "A real client's review of her experience at the studio will go here.",
    },
  },
  {
    name: "Clienta de ejemplo",
    service: { es: "Higiene facial", en: "Facial cleansing" },
    text: {
      es: "Las reseñas se mostrarán con su nombre, el servicio y su valoración de Google.",
      en: "Reviews will appear with the client's name, the service and their Google rating.",
    },
  },
  {
    name: "Clienta de ejemplo",
    service: { es: "Lifting de pestañas", en: "Lash lift" },
    text: {
      es: "Sonia podrá elegir desde el panel qué reseñas destacar en esta sección.",
      en: "Sonia will be able to choose from the panel which reviews to feature here.",
    },
  },
];

export const euro = (n: number, locale: Locale) =>
  new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
