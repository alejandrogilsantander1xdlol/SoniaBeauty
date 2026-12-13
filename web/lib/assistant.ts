import { euro, services, type Locale } from "./data";

// Preguntas y respuestas del asistente, por tema (dudas generales + cada servicio).
// Respuestas prudentes: lo que depende de cada caso se deriva a WhatsApp con Sonia.
// En las respuestas, {p:id} se sustituye por el precio del servicio y {m:id} por su duración,
// así siempre coinciden con la carta de precios. k = palabras clave (sin tildes) para entender
// lo que escribe la clienta; tk = palabras que identifican el tema.

export type QA = { q: string; a: string; k: string[] };
export type Topic = { id: string; label: string; tk: string[]; qa: QA[] };

const es: Topic[] = [
  {
    id: "general", label: "Dudas generales", tk: [],
    qa: [
      { q: "¿Cómo reservo?", a: "Pulsa «Reservar cita», elige el servicio, el día y la hora, y recibirás la confirmación al momento. Puedes reservar hasta 1 hora antes si queda hueco.", k: ["reserv", "cita", "agend", "pedir hora", "turno"] },
      { q: "¿Qué horario tenéis?", a: "De lunes a sábado de 10:00 a 20:00, sin cerrar a mediodía. Domingos y festivos, cerrado.", k: ["horario", "abri", "abre", "cierr", "domingo", "sabado", "festivo", "a que hora"] },
      { q: "¿Dónde estáis?", a: "En Plaza Mayor, 3, Mondéjar (Guadalajara). En «Visítanos» tienes el botón «Cómo llegar». Si necesitas saber dónde aparcar, pregúntale a Sonia por WhatsApp.", k: ["donde", "direcc", "ubica", "llegar", "plaza", "aparc", "parking", "mapa"] },
      { q: "¿Cómo puedo pagar?", a: "En el estudio, en efectivo, con tarjeta o por Bizum. No se cobra nada por adelantado.", k: ["pago", "paga", "tarjeta", "bizum", "efectivo", "adelant"] },
      { q: "¿Cuánto cuesta?", a: "Tienes todos los precios en la carta de «Servicios», con IVA incluido. Por ejemplo: manicura semipermanente {p:mani-semi}, pedicura completa desde {p:pedi-comp-trad} y cejas con hilo {p:dep-cejas}. Toca una categoría para verla entera.", k: ["precio", "cuesta", "cuanto vale", "cuanto es", "cuanto cobr", "tarifa", "caro", "barato"] },
      { q: "¿Puedo cancelar o cambiar mi cita?", a: "Sí, avisa con al menos 1 hora de antelación, desde el enlace de tu confirmación o por WhatsApp.", k: ["cancel", "anul", "cambiar", "mover", "aplaz"] },
      { q: "¿Y si llego tarde?", a: "Avisa a Sonia por WhatsApp en cuanto lo sepas. Las citas van seguidas, así que puede que haya que acortar el servicio o buscar otra hora.", k: ["tarde", "retras"] },
      { q: "No sé qué servicio elegir", a: "Cuéntale a Sonia por WhatsApp qué te gustaría conseguir y te recomendará lo que mejor te va. Aquí cada experiencia es personalizada.", k: ["no se", "elegir", "recomiend", "aconsej", "primera vez"] },
      { q: "Tengo alergias o piel sensible", a: "Indícalo en «¿Algo que debamos saber?» al reservar o, mejor, cuéntaselo antes a Sonia por WhatsApp (también si tomas medicación). Así podrá adaptar el tratamiento o decirte si es mejor no hacerlo.", k: ["alerg", "sensib", "reaccion", "irrit", "medicac", "dermatitis"] },
      { q: "Estoy embarazada, ¿puedo venir?", a: "Muchos servicios se pueden hacer, pero algunos conviene evitarlos o adaptarlos durante el embarazo o la lactancia, como la maderoterapia o ciertos tratamientos faciales. Cuéntaselo a Sonia por WhatsApp antes de reservar.", k: ["embaraz", "lactan", "bebe"] },
      { q: "¿Atendéis a hombres?", a: "Sí, hay manicura y pedicura de caballero. Para otros servicios, pregúntale a Sonia por WhatsApp.", k: ["hombre", "caballero", "chico", "masculin", "novio", "marido"] },
      { q: "¿Tenéis tarjeta de fidelidad?", a: "Sí: cada 5 manicuras, un tratamiento de parafina de regalo.", k: ["fidel", "premio", "puntos", "gratis"] },
      { q: "¿Puedo reservar para otra persona?", a: "Sí. Al reservar, pon su nombre y sus datos de contacto para que le lleguen la confirmación y los recordatorios.", k: ["otra persona", "para mi madre", "para mi hija", "amiga", "regalar"] },
      { q: "¿Me recordaréis la cita?", a: "Sí, 24 h y 3 h antes, por correo y por WhatsApp.", k: ["recuerd", "recordator", "olvid"] },
    ],
  },
  {
    id: "manicura", label: "Manicura", tk: ["manicur", "mano", "manos", "esmalt", "gel", "acril", "semiperm", "dipping"],
    qa: [
      { q: "¿Qué diferencia hay entre tradicional, semipermanente y dipping gel?", a: "La tradicional usa esmalte normal: queda bonita, pero dura menos ({p:mani-trad}, {m:mani-trad} min). El semipermanente se seca con lámpara y aguanta mucho más con brillo ({p:mani-semi}). El dipping gel se aplica en polvo y es aún más resistente ({p:mani-dip}).", k: ["diferenc", "tradicional", "dipping", "cual es mejor", "que elijo"] },
      { q: "¿Cuánto dura el semipermanente?", a: "Suele durar entre 2 y 3 semanas, según lo rápido que crezca tu uña y cómo la cuides en casa.", k: ["cuanto dura", "dura", "aguanta", "semanas"] },
      { q: "¿Estropea las uñas?", a: "Bien aplicado y bien retirado, no. Lo que más las daña es arrancarlo en casa. Para quitarlo puedes reservar «Retirar esmalte semipermanente» ({p:mani-retirar}, {m:mani-retirar} min).", k: ["estrope", "dana", "danar", "debil", "arranc", "quitar", "retirar"] },
      { q: "¿Duele?", a: "No, la manicura no duele. Con el gel puede notarse un poco de calor bajo la lámpara durante unos segundos.", k: ["duele", "dolor", "molest", "calor"] },
      { q: "Tengo alergia al gel o al acrílico", a: "Algunas personas tienen sensibilidad a los geles o acrílicos (picor, rojez o hinchazón alrededor de la uña). Si te ha pasado alguna vez, cuéntaselo a Sonia por WhatsApp antes de reservar para valorar otra opción, como el esmaltado tradicional.", k: ["alerg", "picor", "pica", "hinch", "rojez", "reaccion"] },
      { q: "Tengo hongos o la uña dañada", a: "Si hay hongos u otra infección no conviene aplicar producto: primero debe tratarlo un profesional sanitario. Si solo está débil o mordida, cuéntaselo a Sonia y te dirá la mejor opción.", k: ["hongo", "infecc", "mordid", "rota", "danad", "amarill"] },
      { q: "¿Cada cuánto se rellenan las extensiones?", a: "Lo habitual es hacer un relleno cada 3 o 4 semanas ({p:mani-relleno}, {m:mani-relleno} min). La extensión completa cuesta {p:mani-ext} y dura {m:mani-ext} min.", k: ["extens", "rellen", "postiz", "acrygel", "largas"] },
      { q: "¿Puedo llevar un diseño?", a: "Sí, trae una foto de tu idea. Sonia te dirá si se puede hacer y si cambia el tiempo o el precio.", k: ["diseno", "decora", "foto", "idea", "dibujo", "nail art"] },
    ],
  },
  {
    id: "pedicura", label: "Pedicura", tk: ["pedicur", "pie", "pies", "talon"],
    qa: [
      { q: "¿Qué diferencia hay entre express y completa?", a: "La express se centra en las uñas y el esmalte (desde {p:pedi-exp-trad}). La completa añade cutículas, durezas, exfoliación e hidratación (desde {p:pedi-comp-trad}, {m:pedi-comp-trad} min).", k: ["diferenc", "express", "complet", "cual"] },
      { q: "Tengo diabetes o mala circulación", a: "Avísale a Sonia por WhatsApp antes de reservar. Algunos cuidados del pie diabético debe hacerlos un podólogo, y ella te dirá qué se puede hacer en el estudio con total seguridad.", k: ["diabet", "circulac", "azucar"] },
      { q: "Tengo una uña encarnada, hongos o una herida", a: "Eso debe verlo primero un podólogo. La pedicura se encarga de durezas leves, cutículas y esmalte, no de tratar problemas médicos del pie.", k: ["encarn", "hongo", "herida", "infecc", "podolog", "callo"] },
      { q: "¿Duele?", a: "No. Es un tratamiento cómodo y relajante.", k: ["duele", "dolor", "molest", "cosquill"] },
      { q: "Se me ha roto una uña del pie", a: "Se puede reconstruir o alargar ({p:pedi-reconst}, {m:pedi-reconst} min). Si la uña está muy dañada o hay herida, mejor consultarlo antes por WhatsApp.", k: ["rota", "roto", "partid", "reconstru", "alarg"] },
      { q: "¿Qué calzado llevo?", a: "Si eliges esmaltado tradicional, trae calzado abierto para que no se estropee mientras seca. Con semipermanente sales con el esmalte seco.", k: ["calzado", "zapat", "sandal", "chancl"] },
    ],
  },
  {
    id: "depilacion", label: "Depilación", tk: ["depil", "cera", "hilo", "vello", "pelo", "axila", "ingle", "pierna", "bigote", "labio", "brazo"],
    qa: [
      { q: "¿Duele?", a: "Se nota un tirón rápido, sobre todo las primeras veces. Con sesiones regulares el vello sale más fino y molesta menos.", k: ["duele", "dolor", "molest", "aguant"] },
      { q: "¿Qué largo debe tener el vello?", a: "Para la cera, lo ideal es que mida unos 0,5 cm: más o menos 2 o 3 semanas sin depilar ni rasurar.", k: ["largo", "crecer", "rasur", "cuchill", "cuanto tiempo"] },
      { q: "Tengo la piel sensible", a: "Es normal que la zona quede algo roja unas horas. Si tu piel es muy sensible o has tenido reacciones, díselo a Sonia por WhatsApp antes de la cita.", k: ["sensib", "rojez", "roja", "granit", "alerg", "irrit"] },
      { q: "Uso retinol o tomo medicación para el acné", a: "Los retinoides, algunos ácidos y la medicación para el acné (como la isotretinoína) vuelven la piel más frágil y no se recomienda la cera en esas zonas. Cuéntaselo a Sonia por WhatsApp antes de reservar.", k: ["retin", "acido", "isotret", "roacut", "acne", "medicac"] },
      { q: "¿Qué cuidados tengo después?", a: "Durante las 24 horas siguientes evita el sol, la sauna, la piscina y las cremas con perfume.", k: ["despues", "cuidado", "sol", "playa", "piscina"] },
      { q: "¿Hilo o cera para la cara?", a: "En la cara se trabaja con hilo, que es más preciso. Cejas {p:dep-cejas}, labio superior {p:dep-labios} y cara completa {p:dep-cara}.", k: ["hilo", "cara", "ceja", "labio", "bigote", "facial"] },
      { q: "Tengo varices", a: "La cera no se aplica sobre varices, heridas ni piel quemada por el sol. Coméntaselo a Sonia y valorará la mejor opción.", k: ["varic", "variz", "herida", "quemad"] },
    ],
  },
  {
    id: "cejas-pestanas", label: "Cejas y pestañas", tk: ["ceja", "pestan", "laminad", "lifting", "mirada", "ojo"],
    qa: [
      { q: "¿Qué es el laminado y el lifting?", a: "El laminado peina y fija las cejas para que se vean más pobladas y ordenadas ({p:laminado}). El lifting eleva y curva tus pestañas naturales ({p:lifting}). Cada uno dura unos {m:lifting} min.", k: ["que es", "laminad", "lifting", "consiste"] },
      { q: "¿Cuánto dura el resultado?", a: "Normalmente el lifting dura de 6 a 8 semanas y el laminado de 4 a 6, según tu pelo y tus cuidados.", k: ["cuanto dura", "dura", "semanas"] },
      { q: "Tengo los ojos sensibles o alergias", a: "Se usan productos cerca de los ojos. Si tienes alergias, ojos sensibles, conjuntivitis o alguna irritación, cuéntaselo antes a Sonia por WhatsApp: puede que haya que hacer una prueba previa o esperar.", k: ["alerg", "sensib", "conjuntiv", "irrit", "pica", "lagrim"] },
      { q: "¿Puedo ir con lentillas?", a: "Mejor quítatelas antes del tratamiento y trae tus gafas o el estuche.", k: ["lentilla", "lente", "gafas"] },
      { q: "¿Qué cuidados tengo después?", a: "Durante las primeras 24 horas no las mojes y evita el vapor y el maquillaje en la zona.", k: ["despues", "cuidado", "mojar", "maquill", "rimel"] },
      { q: "¿Duele?", a: "No. Es un tratamiento tranquilo: estarás con los ojos cerrados y relajada.", k: ["duele", "dolor", "molest"] },
    ],
  },
  {
    id: "maderoterapia", label: "Maderoterapia", tk: ["madero", "madera", "celulit", "reduct", "modela", "corporal"],
    qa: [
      { q: "¿Qué es la maderoterapia?", a: "Es una técnica de masaje de origen colombiano que usa utensilios de madera. Hay versión facial ({p:madero-facial}) y corporal ({p:madero-corporal}), de {m:madero-corporal} min cada una.", k: ["que es", "consiste", "madera"] },
      { q: "¿Duele?", a: "Es un masaje intenso y en algunas zonas puede resultar algo molesto, pero la presión se adapta a ti. Díselo a Sonia en cualquier momento.", k: ["duele", "dolor", "molest", "fuerte"] },
      { q: "¿Cuántas sesiones necesito?", a: "Depende de cada persona y de lo que quieras conseguir. En la primera visita Sonia te recomendará un plan a tu medida.", k: ["sesion", "cuantas", "resultad", "adelgaz", "se nota"] },
      { q: "¿Quién no debería hacerla?", a: "No se recomienda durante el embarazo ni con varices, problemas de circulación o de coagulación, heridas o una cirugía reciente. Si es tu caso, consúltalo con tu médico y con Sonia antes de reservar.", k: ["contraind", "embaraz", "varic", "circulac", "operac", "cirug", "anticoag", "no puedo"] },
      { q: "¿Pueden salir moratones?", a: "Puede quedar algo de rojez. Si te salen moratones con facilidad, díselo a Sonia para ajustar la presión.", k: ["morat", "hemato", "rojez", "marca"] },
    ],
  },
  {
    id: "facial", label: "Higiene facial", tk: ["facial", "cara", "piel", "limpieza", "higiene", "dermapen", "dermaplaning", "acne", "poro", "mancha"],
    qa: [
      { q: "¿Qué tratamiento facial elijo?", a: "Higiene facial ({p:facial}) para una limpieza completa; dermaplaning ({p:facial-dermaplaning}) para una piel más lisa y luminosa; microdermoabrasión ({p:facial-profunda}) para una limpieza profunda; y Dermapen ({p:facial-dermapen}) para nutrir. Si dudas, cuéntale a Sonia cómo es tu piel.", k: ["cual", "elijo", "diferenc", "recomiend", "mejor"] },
      { q: "Tengo acné", a: "Con acné leve, una higiene facial ayuda. Si está muy inflamado o sigues un tratamiento médico (por ejemplo, isotretinoína), consúltalo antes: el dermaplaning o la microdermoabrasión pueden no estar indicados.", k: ["acne", "grano", "espinill", "brote", "isotret", "roacut"] },
      { q: "Tengo la piel sensible o rosácea", a: "Cuéntaselo a Sonia por WhatsApp antes de reservar para elegir el tratamiento más suave y adaptar los productos.", k: ["sensib", "rosace", "rojez", "cuperos", "alerg", "reacc"] },
      { q: "¿El Dermapen duele?", a: "Se nota un leve pinchazo o cosquilleo, y la piel puede quedar algo roja unas horas.", k: ["dermapen", "duele", "dolor", "aguja", "pinch"] },
      { q: "¿Con el dermaplaning el vello sale más fuerte?", a: "No, es un mito: el vello vuelve a crecer igual.", k: ["dermaplaning", "vello", "pelo", "fuerte", "crece"] },
      { q: "¿Cada cuánto me hago una limpieza?", a: "Lo más habitual es cada 4 a 6 semanas, aunque depende de tu piel.", k: ["cada cuanto", "frecuen", "cuantas veces", "al mes"] },
      { q: "¿Puedo maquillarme después?", a: "Lo ideal es dejar la piel respirar el resto del día y usar protector solar.", k: ["maquill", "despues", "protector"] },
    ],
  },
  {
    id: "spa", label: "Spa de manos y pies", tk: ["spa", "parafina", "relaj", "mimo"],
    qa: [
      { q: "¿Qué incluye el spa?", a: "Exfoliación, masaje e hidratación profunda. El spa de manos cuesta {p:spa-manos} y el de pies {p:spa-pies}; cada uno dura {m:spa-pies} min.", k: ["incluye", "que es", "consiste", "que hace"] },
      { q: "¿Puedo hacer manos y pies el mismo día?", a: "Cada spa dura {m:spa-manos} min. Si quieres los dos, pregúntale a Sonia por WhatsApp cómo combinarlos.", k: ["los dos", "ambos", "manos y pies", "mismo dia", "junto"] },
      { q: "¿Puedo regalarlo?", a: "Sí, puedes reservarlo a nombre de esa persona: pon su nombre y sus datos al hacer la reserva.", k: ["regal", "sorpresa", "cumple"] },
      { q: "Tengo alergia a algún producto o aroma", a: "Díselo a Sonia por WhatsApp antes de la cita para que adapte los productos.", k: ["alerg", "aroma", "olor", "perfume", "sensib"] },
    ],
  },
];

const en: Topic[] = [
  {
    id: "general", label: "General questions", tk: [],
    qa: [
      { q: "How do I book?", a: "Tap “Book now”, choose the service, day and time, and you'll get an instant confirmation. You can book up to 1 hour ahead if there's a free slot.", k: ["book", "appointment", "reserv", "slot"] },
      { q: "What are your opening hours?", a: "Monday to Saturday, 10:00 to 20:00, open through lunchtime. Closed on Sundays and public holidays.", k: ["hours", "open", "close", "sunday", "saturday", "holiday", "what time"] },
      { q: "Where are you?", a: "Plaza Mayor, 3, Mondéjar (Guadalajara). In “Visit us” there's a “Get directions” button. For parking tips, ask Sonia on WhatsApp.", k: ["where", "address", "location", "directions", "find you", "park"] },
      { q: "How can I pay?", a: "At the studio, by cash, card or Bizum. Nothing is charged in advance.", k: ["pay", "paying", "payment", "card", "cash", "bizum", "deposit"] },
      { q: "How much does it cost?", a: "All prices are in the «Services» menu, VAT included. For example: gel polish manicure {p:mani-semi}, full pedicure from {p:pedi-comp-trad} and eyebrow threading {p:dep-cejas}. Tap a category to see it all.", k: ["price", "cost", "how much", "expensive", "cheap", "rate"] },
      { q: "Can I cancel or change my booking?", a: "Yes, just let us know at least 1 hour in advance, using the link in your confirmation or via WhatsApp.", k: ["cancel", "change", "resched", "move"] },
      { q: "What if I'm running late?", a: "Message Sonia on WhatsApp as soon as you know. Appointments run back to back, so the service may need to be shortened or moved.", k: ["late", "delay"] },
      { q: "I don't know which service to choose", a: "Tell Sonia on WhatsApp what you'd like and she'll recommend what suits you best. Every experience here is personalised.", k: ["choose", "recommend", "advice", "which one", "first time", "not sure"] },
      { q: "I have allergies or sensitive skin", a: "Mention it in “Anything we should know?” when booking or, better still, tell Sonia beforehand on WhatsApp (also if you take any medication). She can then adapt the treatment or tell you if it's best to skip it.", k: ["allerg", "sensitive", "reaction", "irritat", "medication", "dermatitis"] },
      { q: "I'm pregnant, can I come?", a: "Many services are fine, but some are best avoided or adapted during pregnancy or breastfeeding, such as wood therapy or certain facials. Tell Sonia on WhatsApp before booking.", k: ["pregnan", "breastfeed", "baby"] },
      { q: "Do you treat men?", a: "Yes, there are men's manicures and pedicures. For other services, ask Sonia on WhatsApp.", k: ["men", "man", "male", "boyfriend", "husband"] },
      { q: "Do you have a loyalty card?", a: "Yes: every 5 manicures, a complimentary paraffin treatment.", k: ["loyalty", "reward", "points", "free"] },
      { q: "Can I book for someone else?", a: "Yes. When booking, enter their name and contact details so they get the confirmation and reminders.", k: ["someone else", "for my mum", "for my daughter", "friend", "gift"] },
      { q: "Will you remind me?", a: "Yes, 24 h and 3 h before, by email and WhatsApp.", k: ["remind", "forget"] },
    ],
  },
  {
    id: "manicura", label: "Manicure", tk: ["manicure", "nail", "hand", "polish", "gel", "acryl", "dipping"],
    qa: [
      { q: "What's the difference between classic, gel polish and dipping gel?", a: "Classic uses regular polish: it looks lovely but lasts less ({p:mani-trad}, {m:mani-trad} min). Gel polish is cured under a lamp and lasts much longer with shine ({p:mani-semi}). Dipping gel is applied as a powder and is even tougher ({p:mani-dip}).", k: ["difference", "classic", "dipping", "which is better", "which one"] },
      { q: "How long does gel polish last?", a: "Usually 2 to 3 weeks, depending on how fast your nails grow and how you look after them at home.", k: ["how long", "last", "weeks"] },
      { q: "Does it damage my nails?", a: "Not if it's applied and removed properly. Peeling it off at home is what really damages them. To remove it you can book “Gel polish removal” ({p:mani-retirar}, {m:mani-retirar} min).", k: ["damage", "ruin", "weak", "peel", "remov"] },
      { q: "Does it hurt?", a: "No, a manicure doesn't hurt. With gel you may feel a little heat under the lamp for a few seconds.", k: ["hurt", "pain", "painful", "heat"] },
      { q: "I'm allergic to gel or acrylic", a: "Some people become sensitive to gels or acrylics (itching, redness or swelling around the nail). If that has happened to you, tell Sonia on WhatsApp before booking so she can suggest another option, such as classic polish.", k: ["allerg", "itch", "swell", "red", "reaction"] },
      { q: "I have a fungal infection or a damaged nail", a: "If there's fungus or another infection, no product should be applied: a health professional should treat it first. If the nail is just weak or bitten, tell Sonia and she'll suggest the best option.", k: ["fung", "infect", "bitten", "broken", "damaged", "yellow"] },
      { q: "How often do extensions need an infill?", a: "Usually every 3 to 4 weeks ({p:mani-relleno}, {m:mani-relleno} min). A full set of extensions is {p:mani-ext} and takes {m:mani-ext} min.", k: ["extension", "infill", "fill", "acrygel", "long nails"] },
      { q: "Can I bring a design?", a: "Yes, bring a photo of your idea. Sonia will tell you if it can be done and whether it changes the time or price.", k: ["design", "nail art", "photo", "idea", "decorat"] },
    ],
  },
  {
    id: "pedicura", label: "Pedicure", tk: ["pedicure", "foot", "feet", "toe", "heel"],
    qa: [
      { q: "What's the difference between express and full?", a: "Express focuses on nails and polish (from {p:pedi-exp-trad}). Full adds cuticles, hard skin, exfoliation and hydration (from {p:pedi-comp-trad}, {m:pedi-comp-trad} min).", k: ["difference", "express", "full", "which"] },
      { q: "I have diabetes or poor circulation", a: "Let Sonia know on WhatsApp before booking. Some diabetic foot care must be done by a podiatrist, and she'll tell you what can be done safely at the studio.", k: ["diabet", "circulation", "sugar"] },
      { q: "I have an ingrown nail, fungus or a wound", a: "A podiatrist should see that first. A pedicure takes care of light hard skin, cuticles and polish, not medical foot problems.", k: ["ingrown", "fung", "wound", "infect", "podiatr", "corn"] },
      { q: "Does it hurt?", a: "No. It's a comfortable, relaxing treatment.", k: ["hurt", "pain", "ticklish"] },
      { q: "I've broken a toenail", a: "It can be rebuilt or lengthened ({p:pedi-reconst}, {m:pedi-reconst} min). If the nail is badly damaged or there's a wound, check on WhatsApp first.", k: ["broken", "broke", "split", "repair"] },
      { q: "What shoes should I wear?", a: "If you choose classic polish, wear open shoes so it doesn't smudge while drying. With gel polish you leave with dry nails.", k: ["shoes", "sandal", "flip flop", "wear"] },
    ],
  },
  {
    id: "depilacion", label: "Hair removal", tk: ["wax", "thread", "hair", "underarm", "bikini", "leg", "lip", "arm", "brow"],
    qa: [
      { q: "Does it hurt?", a: "You'll feel a quick pull, especially the first few times. With regular sessions hair grows back finer and it's more comfortable.", k: ["hurt", "pain", "painful"] },
      { q: "How long should my hair be?", a: "For waxing, ideally about 0.5 cm: roughly 2 to 3 weeks without waxing or shaving.", k: ["how long", "length", "grow", "shav", "razor"] },
      { q: "I have sensitive skin", a: "It's normal for the area to stay slightly red for a few hours. If your skin is very sensitive or you've had reactions, tell Sonia on WhatsApp before your appointment.", k: ["sensitive", "red", "bumps", "allerg", "irritat"] },
      { q: "I use retinol or take acne medication", a: "Retinoids, some acids and acne medication (such as isotretinoin) make the skin more fragile, so waxing those areas isn't recommended. Tell Sonia on WhatsApp before booking.", k: ["retin", "acid", "isotret", "roaccut", "accutane", "acne", "medication"] },
      { q: "How should I look after my skin afterwards?", a: "For the next 24 hours avoid the sun, saunas, swimming pools and perfumed creams.", k: ["after", "aftercare", "sun", "beach", "pool"] },
      { q: "Threading or wax for the face?", a: "The face is done with threading, which is more precise. Brows {p:dep-cejas}, upper lip {p:dep-labios} and full face {p:dep-cara}.", k: ["thread", "face", "brow", "lip", "moustache", "facial"] },
      { q: "I have varicose veins", a: "Wax isn't applied over varicose veins, wounds or sunburnt skin. Mention it to Sonia and she'll suggest the best option.", k: ["varicose", "vein", "wound", "sunburn"] },
    ],
  },
  {
    id: "cejas-pestanas", label: "Brows & lashes", tk: ["brow", "lash", "lamination", "lift", "eye"],
    qa: [
      { q: "What are brow lamination and lash lift?", a: "Lamination brushes and sets your brows so they look fuller and neater ({p:laminado}). A lash lift lifts and curls your natural lashes ({p:lifting}). Each takes about {m:lifting} min.", k: ["what is", "laminat", "lash lift", "how does"] },
      { q: "How long do the results last?", a: "A lash lift usually lasts 6 to 8 weeks and lamination 4 to 6, depending on your hair and aftercare.", k: ["how long", "last", "weeks"] },
      { q: "I have sensitive eyes or allergies", a: "Products are used close to the eyes. If you have allergies, sensitive eyes, conjunctivitis or any irritation, tell Sonia on WhatsApp beforehand: a patch test or waiting may be needed.", k: ["allerg", "sensitive", "conjunctiv", "irritat", "itch", "watery"] },
      { q: "Can I wear contact lenses?", a: "It's best to take them out before the treatment, so bring your glasses or lens case.", k: ["contact", "lens", "glasses"] },
      { q: "How do I look after them afterwards?", a: "For the first 24 hours keep them dry and avoid steam and make-up in the area.", k: ["after", "aftercare", "wet", "make-up", "makeup", "mascara"] },
      { q: "Does it hurt?", a: "No. It's a calm treatment: you'll relax with your eyes closed.", k: ["hurt", "pain"] },
    ],
  },
  {
    id: "maderoterapia", label: "Wood therapy", tk: ["wood", "cellulite", "contour", "sculpt", "body"],
    qa: [
      { q: "What is wood therapy?", a: "A Colombian massage technique that uses wooden tools. There's a facial version ({p:madero-facial}) and a body version ({p:madero-corporal}), {m:madero-corporal} min each.", k: ["what is", "how does", "wooden"] },
      { q: "Does it hurt?", a: "It's an intense massage and some areas can feel a little uncomfortable, but the pressure is adapted to you. Tell Sonia at any time.", k: ["hurt", "pain", "strong"] },
      { q: "How many sessions do I need?", a: "It depends on each person and what you want to achieve. On your first visit Sonia will recommend a plan tailored to you.", k: ["sessions", "how many", "results", "weight", "notice"] },
      { q: "Who shouldn't have it?", a: "It isn't recommended during pregnancy or with varicose veins, circulation or clotting problems, wounds or recent surgery. If that's your case, check with your doctor and with Sonia before booking.", k: ["contraind", "pregnan", "varicose", "circulation", "surgery", "operation", "anticoag", "can't"] },
      { q: "Can it leave bruises?", a: "Some redness is possible. If you bruise easily, tell Sonia so she can adjust the pressure.", k: ["bruis", "red", "marks"] },
    ],
  },
  {
    id: "facial", label: "Facials", tk: ["facial", "face", "skin", "cleans", "dermapen", "dermaplaning", "acne", "pore", "spot"],
    qa: [
      { q: "Which facial should I choose?", a: "Facial cleansing ({p:facial}) for a thorough clean; dermaplaning ({p:facial-dermaplaning}) for smoother, brighter skin; microdermabrasion ({p:facial-profunda}) for a deep clean; and Dermapen ({p:facial-dermapen}) to nourish. If in doubt, tell Sonia about your skin.", k: ["which", "choose", "difference", "recommend", "best"] },
      { q: "I have acne", a: "For mild acne, a facial cleansing helps. If it's very inflamed or you're on medical treatment (for example isotretinoin), check first: dermaplaning or microdermabrasion may not be suitable.", k: ["acne", "pimple", "spots", "breakout", "isotret", "roaccut", "accutane"] },
      { q: "I have sensitive skin or rosacea", a: "Tell Sonia on WhatsApp before booking so she can choose the gentlest treatment and adapt the products.", k: ["sensitive", "rosacea", "redness", "allerg", "reaction"] },
      { q: "Does Dermapen hurt?", a: "You'll feel a slight prickle or tingle, and your skin may stay a little red for a few hours.", k: ["dermapen", "hurt", "pain", "needle"] },
      { q: "Does hair grow back thicker after dermaplaning?", a: "No, that's a myth: hair grows back the same.", k: ["dermaplaning", "hair", "thicker", "grow back"] },
      { q: "How often should I have a facial?", a: "Most commonly every 4 to 6 weeks, although it depends on your skin.", k: ["how often", "frequen", "every month"] },
      { q: "Can I wear make-up afterwards?", a: "Ideally let your skin breathe for the rest of the day and use sunscreen.", k: ["make-up", "makeup", "after", "sunscreen"] },
    ],
  },
  {
    id: "spa", label: "Hand & foot spa", tk: ["spa", "paraffin", "relax", "pamper"],
    qa: [
      { q: "What does the spa include?", a: "Exfoliation, massage and deep hydration. The hand spa is {p:spa-manos} and the foot spa {p:spa-pies}; each takes {m:spa-pies} min.", k: ["include", "what is", "what do"] },
      { q: "Can I have hands and feet on the same day?", a: "Each spa takes {m:spa-manos} min. If you'd like both, ask Sonia on WhatsApp how to combine them.", k: ["both", "hands and feet", "same day", "together"] },
      { q: "Can I give it as a gift?", a: "Yes, you can book it in that person's name: enter their name and details when booking.", k: ["gift", "present", "surprise", "birthday"] },
      { q: "I'm allergic to a product or scent", a: "Tell Sonia on WhatsApp before your appointment so she can adapt the products.", k: ["allerg", "scent", "smell", "perfume", "sensitive"] },
    ],
  },
];

const ca: Topic[] = [
  {
    id: "general", label: "Dubtes generals", tk: [],
    qa: [
      { q: "Com reservo?", a: "Prem «Reservar cita», tria el servei, el dia i l'hora, i rebràs la confirmació al moment. Pots reservar fins a 1 hora abans si hi ha una hora lliure.", k: ["reserv", "cita", "demanar hora", "torn"] },
      { q: "Quin horari teniu?", a: "De dilluns a dissabte de 10:00 a 20:00, sense tancar al migdia. Diumenges i festius, tancat.", k: ["horari", "obri", "obre", "tanca", "diumenge", "dissabte", "festiu", "a quina hora"] },
      { q: "On sou?", a: "A la Plaza Mayor, 3, Mondéjar (Guadalajara). A «Visita'ns» tens el botó «Com arribar-hi». Si vols saber on aparcar, pregunta-ho a la Sonia per WhatsApp.", k: ["on sou", "on es", "adreca", "ubica", "arribar", "plaza", "aparc", "parking", "mapa"] },
      { q: "Com puc pagar?", a: "A l'estudi, en efectiu, amb targeta o per Bizum. No es cobra res per avançat.", k: ["pagar", "pagament", "targeta", "bizum", "efectiu", "avancat"] },
      { q: "Quant costa?", a: "Tens tots els preus a la carta de «Serveis», amb l'IVA inclòs. Per exemple: manicura semipermanent {p:mani-semi}, pedicura completa des de {p:pedi-comp-trad} i celles amb fil {p:dep-cejas}. Toca una categoria per veure-la sencera.", k: ["preu", "costa", "quant val", "quant es", "tarifa", "car", "barat"] },
      { q: "Puc cancel·lar o canviar la cita?", a: "Sí, avisa amb almenys 1 hora d'antelació, des de l'enllaç de la confirmació o per WhatsApp.", k: ["cancel", "anul", "canviar", "moure", "ajorn"] },
      { q: "I si arribo tard?", a: "Avisa la Sonia per WhatsApp tan aviat com ho sàpigues. Les cites van seguides, així que potser caldrà escurçar el servei o buscar una altra hora.", k: ["tard", "retard"] },
      { q: "No sé quin servei triar", a: "Explica-li a la Sonia per WhatsApp què t'agradaria aconseguir i et recomanarà el que et va millor. Aquí cada experiència és personalitzada.", k: ["no se", "triar", "escollir", "recoman", "aconsell", "primera vegada"] },
      { q: "Tinc al·lèrgies o la pell sensible", a: "Indica-ho a «Hi ha alguna cosa que hàgim de saber?» en reservar o, millor, explica-li abans a la Sonia per WhatsApp (també si prens medicació). Així podrà adaptar el tractament o dir-te si és millor no fer-lo.", k: ["alergi", "allergi", "sensib", "reaccio", "irrit", "medicac", "dermatitis"] },
      { q: "Estic embarassada, puc venir?", a: "Molts serveis es poden fer, però alguns convé evitar-los o adaptar-los durant l'embaràs o la lactància, com la maderoteràpia o certs tractaments facials. Explica-li a la Sonia per WhatsApp abans de reservar.", k: ["embaras", "lactan", "nado"] },
      { q: "Atendeu homes?", a: "Sí, hi ha manicura i pedicura per a home. Per a altres serveis, pregunta-ho a la Sonia per WhatsApp.", k: ["home", "homes", "noi", "masculi", "xicot", "marit"] },
      { q: "Teniu targeta de fidelitat?", a: "Sí: cada 5 manicures, un tractament de parafina de regal.", k: ["fidel", "premi", "punts", "gratis"] },
      { q: "Puc reservar per a una altra persona?", a: "Sí. En reservar, posa el seu nom i les seves dades de contacte perquè li arribin la confirmació i els recordatoris.", k: ["altra persona", "per a la meva mare", "per a la meva filla", "amiga", "regalar"] },
      { q: "Em recordareu la cita?", a: "Sí, 24 h i 3 h abans, per correu i per WhatsApp.", k: ["record", "oblid"] },
    ],
  },
  {
    id: "manicura", label: "Manicura", tk: ["manicur", "ungl", "mans", "esmalt", "gel", "acril", "semiperm", "dipping"],
    qa: [
      { q: "Quina diferència hi ha entre tradicional, semipermanent i dipping gel?", a: "La tradicional fa servir esmalt normal: queda bonica, però dura menys ({p:mani-trad}, {m:mani-trad} min). El semipermanent s'asseca amb làmpada i aguanta molt més amb brillantor ({p:mani-semi}). El dipping gel s'aplica en pols i és encara més resistent ({p:mani-dip}).", k: ["diferenc", "tradicional", "dipping", "quina es millor", "quina trio"] },
      { q: "Quant dura el semipermanent?", a: "Sol durar entre 2 i 3 setmanes, segons com de ràpid et creixi l'ungla i com la cuidis a casa.", k: ["quant dura", "dura", "aguanta", "setmanes"] },
      { q: "Fa malbé les ungles?", a: "Ben aplicat i ben retirat, no. El que més les fa malbé és arrencar-lo a casa. Per treure'l pots reservar «Retirar esmalt semipermanent» ({p:mani-retirar}, {m:mani-retirar} min).", k: ["malbe", "danya", "debil", "arrenc", "treure", "retirar"] },
      { q: "Fa mal?", a: "No, la manicura no fa mal. Amb el gel pot notar-se una mica de calor sota la làmpada durant uns segons.", k: ["fa mal", "dolor", "molest", "calor"] },
      { q: "Tinc al·lèrgia al gel o a l'acrílic", a: "Algunes persones tenen sensibilitat als gels o acrílics (picor, envermelliment o inflor al voltant de l'ungla). Si t'ha passat alguna vegada, explica-li a la Sonia per WhatsApp abans de reservar per valorar una altra opció, com l'esmaltat tradicional.", k: ["alergi", "allergi", "picor", "pica", "infl", "vermell", "reaccio"] },
      { q: "Tinc fongs o l'ungla malmesa", a: "Si hi ha fongs o una altra infecció no convé aplicar producte: primer l'ha de tractar un professional sanitari. Si només és dèbil o rosegada, explica-li a la Sonia i et dirà la millor opció.", k: ["fong", "infecc", "roseg", "trencad", "malmes", "groga"] },
      { q: "Cada quant es reomplen les extensions?", a: "El més habitual és fer un reompliment cada 3 o 4 setmanes ({p:mani-relleno}, {m:mani-relleno} min). L'extensió completa costa {p:mani-ext} i dura {m:mani-ext} min.", k: ["extens", "reompl", "postis", "acrygel", "llargues"] },
      { q: "Puc portar un disseny?", a: "Sí, porta una foto de la teva idea. La Sonia et dirà si es pot fer i si canvia el temps o el preu.", k: ["disseny", "decora", "foto", "idea", "dibuix", "nail art"] },
    ],
  },
  {
    id: "pedicura", label: "Pedicura", tk: ["pedicur", "peu", "peus", "talo"],
    qa: [
      { q: "Quina diferència hi ha entre exprés i completa?", a: "L'exprés se centra en les ungles i l'esmalt (des de {p:pedi-exp-trad}). La completa hi afegeix cutícules, durícies, exfoliació i hidratació (des de {p:pedi-comp-trad}, {m:pedi-comp-trad} min).", k: ["diferenc", "expres", "complet", "quina"] },
      { q: "Tinc diabetis o mala circulació", a: "Avisa la Sonia per WhatsApp abans de reservar. Algunes cures del peu diabètic les ha de fer un podòleg, i ella et dirà què es pot fer a l'estudi amb tota seguretat.", k: ["diabet", "circulac", "sucre"] },
      { q: "Tinc una ungla encarnada, fongs o una ferida", a: "Això ho ha de veure primer un podòleg. La pedicura s'encarrega de durícies lleus, cutícules i esmalt, no de tractar problemes mèdics del peu.", k: ["encarn", "fong", "ferida", "infecc", "podol", "ull de poll"] },
      { q: "Fa mal?", a: "No. És un tractament còmode i relaxant.", k: ["fa mal", "dolor", "molest", "pessigolle"] },
      { q: "Se m'ha trencat una ungla del peu", a: "Es pot reconstruir o allargar ({p:pedi-reconst}, {m:pedi-reconst} min). Si l'ungla està molt malmesa o hi ha ferida, millor consultar-ho abans per WhatsApp.", k: ["trenca", "partid", "reconstru", "allarg"] },
      { q: "Quin calçat porto?", a: "Si tries esmaltat tradicional, porta calçat obert perquè no s'espatlli mentre s'asseca. Amb semipermanent surts amb l'esmalt sec.", k: ["calcat", "sabat", "sandal", "xancl"] },
    ],
  },
  {
    id: "depilacion", label: "Depilació", tk: ["depil", "cera", "fil", "pel", "aixell", "engonal", "cama", "cames", "bigoti", "llavi", "brac"],
    qa: [
      { q: "Fa mal?", a: "Es nota una estirada ràpida, sobretot les primeres vegades. Amb sessions regulars el pèl surt més fi i molesta menys.", k: ["fa mal", "dolor", "molest", "aguant"] },
      { q: "Quina llargada ha de tenir el pèl?", a: "Per a la cera, l'ideal és que faci uns 0,5 cm: més o menys 2 o 3 setmanes sense depilar ni afaitar.", k: ["llarg", "creixer", "afait", "fulla", "quant temps"] },
      { q: "Tinc la pell sensible", a: "És normal que la zona quedi una mica vermella unes hores. Si la teva pell és molt sensible o has tingut reaccions, digues-ho a la Sonia per WhatsApp abans de la cita.", k: ["sensib", "vermell", "gra", "alergi", "allergi", "irrit"] },
      { q: "Faig servir retinol o prenc medicació per a l'acne", a: "Els retinoides, alguns àcids i la medicació per a l'acne (com la isotretinoïna) fan la pell més fràgil i no es recomana la cera en aquestes zones. Explica-li a la Sonia per WhatsApp abans de reservar.", k: ["retin", "acid", "isotret", "roacut", "acne", "medicac"] },
      { q: "Quines cures he de tenir després?", a: "Durant les 24 hores següents evita el sol, la sauna, la piscina i les cremes amb perfum.", k: ["despres", "cura", "cures", "sol", "platja", "piscina"] },
      { q: "Fil o cera per a la cara?", a: "A la cara es treballa amb fil, que és més precís. Celles {p:dep-cejas}, llavi superior {p:dep-labios} i cara completa {p:dep-cara}.", k: ["fil", "cara", "cella", "llavi", "bigoti", "facial"] },
      { q: "Tinc varices", a: "La cera no s'aplica sobre varices, ferides ni pell cremada pel sol. Comenta-ho a la Sonia i valorarà la millor opció.", k: ["varic", "ferida", "cremad"] },
    ],
  },
  {
    id: "cejas-pestanas", label: "Celles i pestanyes", tk: ["cella", "celles", "pestany", "laminat", "lifting", "mirada", "ull", "ulls"],
    qa: [
      { q: "Què és el laminat i el lifting?", a: "El laminat pentina i fixa les celles perquè es vegin més poblades i ordenades ({p:laminado}). El lifting eleva i corba les teves pestanyes naturals ({p:lifting}). Cadascun dura uns {m:lifting} min.", k: ["que es", "laminat", "lifting", "consisteix"] },
      { q: "Quant dura el resultat?", a: "Normalment el lifting dura de 6 a 8 setmanes i el laminat de 4 a 6, segons el teu pèl i les teves cures.", k: ["quant dura", "dura", "setmanes"] },
      { q: "Tinc els ulls sensibles o al·lèrgies", a: "Es fan servir productes a prop dels ulls. Si tens al·lèrgies, ulls sensibles, conjuntivitis o alguna irritació, explica-li abans a la Sonia per WhatsApp: potser caldrà fer una prova prèvia o esperar.", k: ["alergi", "allergi", "sensib", "conjuntiv", "irrit", "pica", "llagrim"] },
      { q: "Puc anar-hi amb lents de contacte?", a: "Millor treu-te-les abans del tractament i porta les ulleres o l'estoig.", k: ["lent", "lentilla", "ulleres"] },
      { q: "Quines cures he de tenir després?", a: "Durant les primeres 24 hores no les mullis i evita el vapor i el maquillatge a la zona.", k: ["despres", "cura", "mullar", "maquill", "rimel"] },
      { q: "Fa mal?", a: "No. És un tractament tranquil: estaràs amb els ulls tancats i relaxada.", k: ["fa mal", "dolor", "molest"] },
    ],
  },
  {
    id: "maderoterapia", label: "Maderoteràpia", tk: ["madero", "fusta", "cel·lulit", "cellulit", "reduct", "model", "corporal"],
    qa: [
      { q: "Què és la maderoteràpia?", a: "És una tècnica de massatge d'origen colombià que fa servir estris de fusta. Hi ha versió facial ({p:madero-facial}) i corporal ({p:madero-corporal}), de {m:madero-corporal} min cadascuna.", k: ["que es", "consisteix", "fusta"] },
      { q: "Fa mal?", a: "És un massatge intens i en algunes zones pot resultar una mica molest, però la pressió s'adapta a tu. Digues-ho a la Sonia en qualsevol moment.", k: ["fa mal", "dolor", "molest", "fort"] },
      { q: "Quantes sessions necessito?", a: "Depèn de cada persona i del que vulguis aconseguir. A la primera visita la Sonia et recomanarà un pla a la teva mida.", k: ["sessio", "quantes", "resultat", "aprim", "es nota"] },
      { q: "Qui no l'hauria de fer?", a: "No es recomana durant l'embaràs ni amb varices, problemes de circulació o de coagulació, ferides o una cirurgia recent. Si és el teu cas, consulta-ho amb el teu metge i amb la Sonia abans de reservar.", k: ["contraind", "embaras", "varic", "circulac", "operac", "cirurg", "anticoag", "no puc"] },
      { q: "Poden sortir blaus?", a: "Pot quedar una mica d'envermelliment. Si et surten blaus amb facilitat, digues-ho a la Sonia per ajustar la pressió.", k: ["blau", "hemato", "vermell", "marca"] },
    ],
  },
  {
    id: "facial", label: "Higiene facial", tk: ["facial", "cara", "pell", "neteja", "higiene", "dermapen", "dermaplaning", "acne", "porus", "taca"],
    qa: [
      { q: "Quin tractament facial trio?", a: "Higiene facial ({p:facial}) per a una neteja completa; dermaplaning ({p:facial-dermaplaning}) per a una pell més llisa i lluminosa; microdermoabrasió ({p:facial-profunda}) per a una neteja profunda; i Dermapen ({p:facial-dermapen}) per nodrir. Si dubtes, explica-li a la Sonia com és la teva pell.", k: ["quin", "trio", "diferenc", "recoman", "millor"] },
      { q: "Tinc acne", a: "Amb acne lleu, una higiene facial ajuda. Si està molt inflamat o segueixes un tractament mèdic (per exemple, isotretinoïna), consulta-ho abans: el dermaplaning o la microdermoabrasió poden no estar indicats.", k: ["acne", "gra", "barb", "brot", "isotret", "roacut"] },
      { q: "Tinc la pell sensible o rosàcia", a: "Explica-li a la Sonia per WhatsApp abans de reservar per triar el tractament més suau i adaptar els productes.", k: ["sensib", "rosaci", "vermell", "cuperos", "alergi", "allergi", "reacc"] },
      { q: "El Dermapen fa mal?", a: "Es nota una lleu punxada o pessigolleig, i la pell pot quedar una mica vermella unes hores.", k: ["dermapen", "fa mal", "dolor", "agulla", "punx"] },
      { q: "Amb el dermaplaning el pèl surt més fort?", a: "No, és un mite: el pèl torna a créixer igual.", k: ["dermaplaning", "pel", "fort", "creix"] },
      { q: "Cada quant em faig una neteja?", a: "El més habitual és cada 4 a 6 setmanes, tot i que depèn de la teva pell.", k: ["cada quant", "frequen", "quantes vegades", "al mes"] },
      { q: "Puc maquillar-me després?", a: "L'ideal és deixar respirar la pell la resta del dia i fer servir protector solar.", k: ["maquill", "despres", "protector"] },
    ],
  },
  {
    id: "spa", label: "Spa de mans i peus", tk: ["spa", "parafina", "relax", "mimar"],
    qa: [
      { q: "Què inclou l'spa?", a: "Exfoliació, massatge i hidratació profunda. L'spa de mans costa {p:spa-manos} i el de peus {p:spa-pies}; cadascun dura {m:spa-pies} min.", k: ["inclou", "que es", "consisteix", "que fan"] },
      { q: "Puc fer mans i peus el mateix dia?", a: "Cada spa dura {m:spa-manos} min. Si vols els dos, pregunta-li a la Sonia per WhatsApp com combinar-los.", k: ["els dos", "tots dos", "mans i peus", "mateix dia", "junt"] },
      { q: "El puc regalar?", a: "Sí, pots reservar-lo a nom d'aquesta persona: posa el seu nom i les seves dades en fer la reserva.", k: ["regal", "sorpresa", "aniversari"] },
      { q: "Tinc al·lèrgia a algun producte o aroma", a: "Digues-ho a la Sonia per WhatsApp abans de la cita perquè adapti els productes.", k: ["alergi", "allergi", "aroma", "olor", "perfum", "sensib"] },
    ],
  },
];

const gl: Topic[] = [
  {
    id: "general", label: "Dúbidas xerais", tk: [],
    qa: [
      { q: "Como reservo?", a: "Preme «Reservar cita», escolle o servizo, o día e a hora, e recibirás a confirmación ao momento. Podes reservar ata 1 hora antes se queda unha hora libre.", k: ["reserv", "cita", "pedir hora", "quenda"] },
      { q: "Que horario tedes?", a: "De luns a sábado de 10:00 a 20:00, sen pechar ao mediodía. Domingos e festivos, pechado.", k: ["horario", "abri", "abre", "pech", "domingo", "sabado", "festivo", "a que hora"] },
      { q: "Onde estades?", a: "Na Plaza Mayor, 3, Mondéjar (Guadalajara). En «Visítanos» tes o botón «Como chegar». Se queres saber onde aparcar, pregúntalle a Sonia por WhatsApp.", k: ["onde", "enderezo", "ubica", "chegar", "plaza", "aparc", "parking", "mapa"] },
      { q: "Como podo pagar?", a: "No estudio, en efectivo, con tarxeta ou por Bizum. Non se cobra nada por adiantado.", k: ["pagar", "pagamento", "tarxeta", "bizum", "efectivo", "adiant"] },
      { q: "Canto custa?", a: "Tes todos os prezos na carta de «Servizos», co IVE incluído. Por exemplo: manicura semipermanente {p:mani-semi}, pedicura completa desde {p:pedi-comp-trad} e cellas con fío {p:dep-cejas}. Toca unha categoría para vela enteira.", k: ["prezo", "custa", "canto val", "canto e", "tarifa", "caro", "barato"] },
      { q: "Podo cancelar ou cambiar a cita?", a: "Si, avisa con polo menos 1 hora de antelación, desde a ligazón da confirmación ou por WhatsApp.", k: ["cancel", "anul", "cambiar", "mover", "adiar"] },
      { q: "E se chego tarde?", a: "Avisa a Sonia por WhatsApp en canto o saibas. As citas van seguidas, así que pode que haxa que acurtar o servizo ou buscar outra hora.", k: ["tarde", "atras"] },
      { q: "Non sei que servizo escoller", a: "Cóntalle a Sonia por WhatsApp que che gustaría conseguir e recomendarache o que mellor che vai. Aquí cada experiencia é personalizada.", k: ["non sei", "escoller", "recomend", "aconsell", "primeira vez"] },
      { q: "Teño alerxias ou a pel sensible", a: "Indícao en «Algo que debamos saber?» ao reservar ou, mellor, cóntallo antes a Sonia por WhatsApp (tamén se tomas medicación). Así poderá adaptar o tratamento ou dicirche se é mellor non facelo.", k: ["alerx", "alerg", "sensib", "reacc", "irrit", "medicac", "dermatite"] },
      { q: "Estou embarazada, podo vir?", a: "Moitos servizos pódense facer, pero algúns convén evitalos ou adaptalos durante o embarazo ou a lactación, como a maderoterapia ou certos tratamentos faciais. Cóntallo a Sonia por WhatsApp antes de reservar.", k: ["embaraz", "lactac", "bebe"] },
      { q: "Atendedes homes?", a: "Si, hai manicura e pedicura de cabaleiro. Para outros servizos, pregúntalle a Sonia por WhatsApp.", k: ["home", "homes", "cabaleiro", "rapaz", "masculin", "mozo", "marido"] },
      { q: "Tedes tarxeta de fidelidade?", a: "Si: cada 5 manicuras, un tratamento de parafina de agasallo.", k: ["fidel", "premio", "puntos", "gratis"] },
      { q: "Podo reservar para outra persoa?", a: "Si. Ao reservar, pon o seu nome e os seus datos de contacto para que lle cheguen a confirmación e os recordatorios.", k: ["outra persoa", "para a miña nai", "para a miña filla", "amiga", "agasall"] },
      { q: "Lembrarédesme a cita?", a: "Si, 24 h e 3 h antes, por correo e por WhatsApp.", k: ["lembr", "recordator", "esquec"] },
    ],
  },
  {
    id: "manicura", label: "Manicura", tk: ["manicur", "una", "unas", "man", "mans", "esmalt", "xel", "gel", "acril", "semiperm", "dipping"],
    qa: [
      { q: "Que diferenza hai entre tradicional, semipermanente e dipping gel?", a: "A tradicional usa esmalte normal: queda bonita, pero dura menos ({p:mani-trad}, {m:mani-trad} min). O semipermanente sécase con lámpada e aguanta moito máis con brillo ({p:mani-semi}). O dipping gel aplícase en po e é aínda máis resistente ({p:mani-dip}).", k: ["diferenz", "tradicional", "dipping", "cal e mellor", "cal escollo"] },
      { q: "Canto dura o semipermanente?", a: "Adoita durar entre 2 e 3 semanas, segundo o rápido que che medre a uña e como a coides na casa.", k: ["canto dura", "dura", "aguanta", "semanas"] },
      { q: "Estraga as uñas?", a: "Ben aplicado e ben retirado, non. O que máis as estraga é arrincalo na casa. Para quitalo podes reservar «Retirar esmalte semipermanente» ({p:mani-retirar}, {m:mani-retirar} min).", k: ["estrag", "dana", "danar", "debil", "arrinc", "quitar", "retirar"] },
      { q: "Doe?", a: "Non, a manicura non doe. Co xel pode notarse un pouco de calor baixo a lámpada durante uns segundos.", k: ["doe", "dor", "molest", "calor"] },
      { q: "Teño alerxia ao xel ou ao acrílico", a: "Algunhas persoas teñen sensibilidade aos xeles ou acrílicos (proído, vermellidade ou inchazo arredor da uña). Se che pasou algunha vez, cóntallo a Sonia por WhatsApp antes de reservar para valorar outra opción, como o esmaltado tradicional.", k: ["alerx", "alerg", "proido", "proe", "inchaz", "vermell", "reacc"] },
      { q: "Teño fungos ou a uña danada", a: "Se hai fungos ou outra infección non convén aplicar produto: primeiro debe tratalo un profesional sanitario. Se só está débil ou roída, cóntallo a Sonia e dirache a mellor opción.", k: ["fung", "infecc", "roid", "rota", "danad", "amarel"] },
      { q: "Cada canto se rechean as extensións?", a: "O habitual é facer un recheo cada 3 ou 4 semanas ({p:mani-relleno}, {m:mani-relleno} min). A extensión completa custa {p:mani-ext} e dura {m:mani-ext} min.", k: ["extens", "rech", "postiz", "acrygel", "longas"] },
      { q: "Podo levar un deseño?", a: "Si, trae unha foto da túa idea. Sonia dirache se se pode facer e se cambia o tempo ou o prezo.", k: ["deseno", "decora", "foto", "idea", "debuxo", "nail art"] },
    ],
  },
  {
    id: "pedicura", label: "Pedicura", tk: ["pedicur", "pe", "pes", "talon"],
    qa: [
      { q: "Que diferenza hai entre express e completa?", a: "A express céntrase nas uñas e no esmalte (desde {p:pedi-exp-trad}). A completa engade cutículas, durezas, exfoliación e hidratación (desde {p:pedi-comp-trad}, {m:pedi-comp-trad} min).", k: ["diferenz", "express", "complet", "cal"] },
      { q: "Teño diabetes ou mala circulación", a: "Avísalle a Sonia por WhatsApp antes de reservar. Algúns coidados do pé diabético debe facelos un podólogo, e ela dirache que se pode facer no estudio con total seguridade.", k: ["diabet", "circulac", "azucre"] },
      { q: "Teño unha uña encravada, fungos ou unha ferida", a: "Iso debe velo primeiro un podólogo. A pedicura encárgase de durezas leves, cutículas e esmalte, non de tratar problemas médicos do pé.", k: ["encrav", "encarn", "fung", "ferida", "infecc", "podolog", "calo"] },
      { q: "Doe?", a: "Non. É un tratamento cómodo e relaxante.", k: ["doe", "dor", "molest", "cóxegas", "coxegas"] },
      { q: "Rompeuseme unha uña do pé", a: "Pódese reconstruír ou alongar ({p:pedi-reconst}, {m:pedi-reconst} min). Se a uña está moi danada ou hai ferida, mellor consultalo antes por WhatsApp.", k: ["rota", "romp", "partid", "reconstru", "along"] },
      { q: "Que calzado levo?", a: "Se escolles esmaltado tradicional, trae calzado aberto para que non se estrague mentres seca. Con semipermanente saes co esmalte seco.", k: ["calzado", "zapat", "sandal", "chancl"] },
    ],
  },
  {
    id: "depilacion", label: "Depilación", tk: ["depil", "cera", "fio", "pelo", "vel", "axila", "inga", "perna", "bigote", "beizo", "brazo"],
    qa: [
      { q: "Doe?", a: "Nótase un tirón rápido, sobre todo as primeiras veces. Con sesións regulares o pelo sae máis fino e molesta menos.", k: ["doe", "dor", "molest", "aguant"] },
      { q: "Que lonxitude debe ter o pelo?", a: "Para a cera, o ideal é que mida uns 0,5 cm: máis ou menos 2 ou 3 semanas sen depilar nin rapar.", k: ["lonx", "longo", "medrar", "rapar", "afeit", "canto tempo"] },
      { q: "Teño a pel sensible", a: "É normal que a zona quede algo vermella unhas horas. Se a túa pel é moi sensible ou tiveches reaccións, dillo a Sonia por WhatsApp antes da cita.", k: ["sensib", "vermell", "gran", "alerx", "alerg", "irrit"] },
      { q: "Uso retinol ou tomo medicación para o acne", a: "Os retinoides, algúns ácidos e a medicación para o acne (como a isotretinoína) fan a pel máis fráxil e non se recomenda a cera nesas zonas. Cóntallo a Sonia por WhatsApp antes de reservar.", k: ["retin", "acido", "isotret", "roacut", "acne", "medicac"] },
      { q: "Que coidados teño despois?", a: "Durante as 24 horas seguintes evita o sol, a sauna, a piscina e as cremas con perfume.", k: ["despois", "coidado", "sol", "praia", "piscina"] },
      { q: "Fío ou cera para a cara?", a: "Na cara trabállase con fío, que é máis preciso. Cellas {p:dep-cejas}, beizo superior {p:dep-labios} e cara completa {p:dep-cara}.", k: ["fio", "cara", "cella", "beizo", "bigote", "facial"] },
      { q: "Teño varices", a: "A cera non se aplica sobre varices, feridas nin pel queimada polo sol. Coméntallo a Sonia e valorará a mellor opción.", k: ["varic", "ferida", "queimad"] },
    ],
  },
  {
    id: "cejas-pestanas", label: "Cellas e pestanas", tk: ["cella", "pestana", "laminad", "lifting", "mirada", "ollo"],
    qa: [
      { q: "Que é o laminado e o lifting?", a: "O laminado peitea e fixa as cellas para que se vexan máis poboadas e ordenadas ({p:laminado}). O lifting eleva e curva as túas pestanas naturais ({p:lifting}). Cada un dura uns {m:lifting} min.", k: ["que e", "laminad", "lifting", "consiste"] },
      { q: "Canto dura o resultado?", a: "Normalmente o lifting dura de 6 a 8 semanas e o laminado de 4 a 6, segundo o teu pelo e os teus coidados.", k: ["canto dura", "dura", "semanas"] },
      { q: "Teño os ollos sensibles ou alerxias", a: "Úsanse produtos preto dos ollos. Se tes alerxias, ollos sensibles, conxuntivite ou algunha irritación, cóntallo antes a Sonia por WhatsApp: pode que haxa que facer unha proba previa ou agardar.", k: ["alerx", "alerg", "sensib", "conxuntiv", "irrit", "proe", "bagoa"] },
      { q: "Podo ir con lentes de contacto?", a: "Mellor quítaas antes do tratamento e trae as lentes ou o estoxo.", k: ["lente", "lentilla", "gafas"] },
      { q: "Que coidados teño despois?", a: "Durante as primeiras 24 horas non as molles e evita o vapor e a maquillaxe na zona.", k: ["despois", "coidado", "mollar", "maquill", "rimmel", "rimel"] },
      { q: "Doe?", a: "Non. É un tratamento tranquilo: estarás cos ollos pechados e relaxada.", k: ["doe", "dor", "molest"] },
    ],
  },
  {
    id: "maderoterapia", label: "Maderoterapia", tk: ["madero", "madeira", "celulit", "reduct", "model", "corporal"],
    qa: [
      { q: "Que é a maderoterapia?", a: "É unha técnica de masaxe de orixe colombiana que usa utensilios de madeira. Hai versión facial ({p:madero-facial}) e corporal ({p:madero-corporal}), de {m:madero-corporal} min cada unha.", k: ["que e", "consiste", "madeira"] },
      { q: "Doe?", a: "É unha masaxe intensa e nalgunhas zonas pode resultar algo molesta, pero a presión adáptase a ti. Dillo a Sonia en calquera momento.", k: ["doe", "dor", "molest", "forte"] },
      { q: "Cantas sesións necesito?", a: "Depende de cada persoa e do que queiras conseguir. Na primeira visita Sonia recomendarache un plan á túa medida.", k: ["sesion", "cantas", "resultad", "adelgaz", "se nota"] },
      { q: "Quen non debería facela?", a: "Non se recomenda durante o embarazo nin con varices, problemas de circulación ou de coagulación, feridas ou unha cirurxía recente. Se é o teu caso, consúltao co teu médico e con Sonia antes de reservar.", k: ["contraind", "embaraz", "varic", "circulac", "operac", "cirurx", "anticoag", "non podo"] },
      { q: "Poden saír negróns?", a: "Pode quedar algo de vermellidade. Se che saen negróns con facilidade, dillo a Sonia para axustar a presión.", k: ["negron", "hemato", "morado", "vermell", "marca"] },
    ],
  },
  {
    id: "facial", label: "Hixiene facial", tk: ["facial", "cara", "pel", "limpeza", "hixiene", "dermapen", "dermaplaning", "acne", "poro", "mancha"],
    qa: [
      { q: "Que tratamento facial escollo?", a: "Hixiene facial ({p:facial}) para unha limpeza completa; dermaplaning ({p:facial-dermaplaning}) para unha pel máis lisa e luminosa; microdermoabrasión ({p:facial-profunda}) para unha limpeza profunda; e Dermapen ({p:facial-dermapen}) para nutrir. Se dubidas, cóntalle a Sonia como é a túa pel.", k: ["cal", "escollo", "diferenz", "recomend", "mellor"] },
      { q: "Teño acne", a: "Con acne leve, unha hixiene facial axuda. Se está moi inflamado ou segues un tratamento médico (por exemplo, isotretinoína), consúltao antes: o dermaplaning ou a microdermoabrasión poden non estar indicados.", k: ["acne", "gran", "espinh", "brote", "isotret", "roacut"] },
      { q: "Teño a pel sensible ou rosácea", a: "Cóntallo a Sonia por WhatsApp antes de reservar para escoller o tratamento máis suave e adaptar os produtos.", k: ["sensib", "rosace", "vermell", "cuperos", "alerx", "alerg", "reacc"] },
      { q: "O Dermapen doe?", a: "Nótase un leve pinchazo ou cóxegas, e a pel pode quedar algo vermella unhas horas.", k: ["dermapen", "doe", "dor", "agulla", "pinch"] },
      { q: "Co dermaplaning o pelo sae máis forte?", a: "Non, é un mito: o pelo volve medrar igual.", k: ["dermaplaning", "pelo", "vel", "forte", "medra"] },
      { q: "Cada canto me fago unha limpeza?", a: "O máis habitual é cada 4 a 6 semanas, aínda que depende da túa pel.", k: ["cada canto", "frecuen", "cantas veces", "ao mes"] },
      { q: "Podo maquillarme despois?", a: "O ideal é deixar respirar a pel o resto do día e usar protector solar.", k: ["maquill", "despois", "protector"] },
    ],
  },
  {
    id: "spa", label: "Spa de mans e pés", tk: ["spa", "parafina", "relax", "mimo"],
    qa: [
      { q: "Que inclúe o spa?", a: "Exfoliación, masaxe e hidratación profunda. O spa de mans custa {p:spa-manos} e o de pés {p:spa-pies}; cada un dura {m:spa-pies} min.", k: ["inclue", "que e", "consiste", "que fan"] },
      { q: "Podo facer mans e pés o mesmo día?", a: "Cada spa dura {m:spa-manos} min. Se queres os dous, pregúntalle a Sonia por WhatsApp como combinalos.", k: ["os dous", "ambos", "mans e pes", "mesmo dia", "xunt"] },
      { q: "Podo agasallalo?", a: "Si, podes reservalo a nome desa persoa: pon o seu nome e os seus datos ao facer a reserva.", k: ["agasall", "regal", "sorpresa", "aniversario"] },
      { q: "Teño alerxia a algún produto ou aroma", a: "Dillo a Sonia por WhatsApp antes da cita para que adapte os produtos.", k: ["alerx", "alerg", "aroma", "cheiro", "olor", "perfume", "sensib"] },
    ],
  },
];

export const assistantTopics: Record<Locale, Topic[]> = { es, en, ca, gl };

// Sustituye {p:id} y {m:id} por el precio y la duración reales del servicio.
export const fillAnswer = (text: string, locale: Locale) =>
  text.replace(/\{([pm]):([\w-]+)\}/g, (_, kind: string, id: string) => {
    const s = services.find((x) => x.id === id);
    if (!s) return "";
    return kind === "p" ? euro(s.price, locale) : String(s.minutes);
  });

// Minúsculas, sin tildes ni signos, para comparar lo que escribe la clienta.
export const normalize = (s: string) =>
  ` ${s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[·'’]/g, "").replace(/[^a-z0-9]+/g, " ")} `;

// Busca la respuesta que mejor encaja con una pregunta escrita.
// Puntúa las palabras clave de cada pregunta (x2) y las del tema; si se está viendo un tema, lo favorece.
export function findAnswer(text: string, topics: Topic[], current?: string): { topic: Topic; qa: QA } | null {
  const n = normalize(text);
  // Palabras cortas (3 letras o menos) deben coincidir enteras; las largas, por el principio de palabra.
  const has = (k: string) => {
    const w = normalize(k).trim();
    if (!w) return false;
    return w.length <= 3 ? n.includes(` ${w} `) : n.includes(` ${w}`);
  };
  let best: { topic: Topic; qa: QA } | null = null, bestScore = 0;
  for (const topic of topics) {
    const topicHits = topic.tk.filter(has).length;
    for (const qa of topic.qa) {
      const hits = qa.k.filter(has).length;
      if (!hits) continue;
      const score = hits * 2 + topicHits + (topic.id === current ? 1 : 0);
      if (score > bestScore) { best = { topic, qa }; bestScore = score; }
    }
  }
  return best;
}
