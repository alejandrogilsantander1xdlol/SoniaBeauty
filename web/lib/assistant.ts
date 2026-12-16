import { euro, defaultContent, fillHours, type Locale, type SiteContent } from "./data";

// Preguntas y respuestas del asistente, por tema (dudas generales + cada servicio).
// Respuestas prudentes: lo que depende de cada caso se deriva a WhatsApp con Sonia.
// En las respuestas, {p:id} se sustituye por el precio del servicio y {m:id} por su duración,
// así siempre coinciden con la carta de precios. w = caso delicado: junto a la respuesta sale
// directamente el botón para escribir a Sonia por WhatsApp.

export type QA = { q: string; a: string; w?: boolean };
export type Topic = { id: string; label: string; qa: QA[] };

const es: Topic[] = [
  {
    id: "general", label: "Dudas generales",
    qa: [
      { q: "¿Cómo reservo?", a: "Pulsa «Reservar cita», elige el servicio, el día y la hora, y recibirás la confirmación al momento. Puedes reservar hasta 1 hora antes si queda hueco." },
      { q: "¿Qué horario tenéis?", a: "{hours}" },
      { q: "¿Dónde estáis?", a: "En Plaza Mayor, 3, Mondéjar (Guadalajara). En «Visítanos» tienes el botón «Cómo llegar». Si necesitas saber dónde aparcar, pregúntale a Sonia por WhatsApp." },
      { q: "¿Cómo puedo pagar?", a: "En el estudio, en efectivo, con tarjeta o por Bizum. No se cobra nada por adelantado." },
      { q: "¿Cuánto cuesta?", a: "Tienes todos los precios en la carta de «Servicios», con IVA incluido. Por ejemplo: manicura semipermanente {p:mani-semi}, pedicura completa desde {p:pedi-comp-trad} y cejas con hilo {p:dep-cejas}. Toca una categoría para verla entera." },
      { q: "¿Puedo cancelar o cambiar mi cita?", a: "Sí, avisa con al menos 1 hora de antelación, desde el enlace de tu confirmación o por WhatsApp." },
      { q: "¿Y si llego tarde?", a: "Avisa a Sonia por WhatsApp en cuanto lo sepas. Las citas van seguidas, así que puede que haya que acortar el servicio o buscar otra hora." },
      { q: "No sé qué servicio elegir", a: "Cuéntale a Sonia por WhatsApp qué te gustaría conseguir y te recomendará lo que mejor te va. Aquí cada experiencia es personalizada.", w: true },
      { q: "Tengo alergias o piel sensible", a: "Indícalo en «¿Algo que debamos saber?» al reservar o, mejor, cuéntaselo antes a Sonia por WhatsApp (también si tomas medicación). Así podrá adaptar el tratamiento o decirte si es mejor no hacerlo.", w: true },
      { q: "Estoy embarazada, ¿puedo venir?", a: "Muchos servicios se pueden hacer, pero algunos conviene evitarlos o adaptarlos durante el embarazo o la lactancia, como la maderoterapia o ciertos tratamientos faciales. Cuéntaselo a Sonia por WhatsApp antes de reservar.", w: true },
      { q: "¿Atendéis a hombres?", a: "Sí, hay manicura y pedicura de caballero. Para otros servicios, pregúntale a Sonia por WhatsApp." },
      { q: "¿Tenéis tarjeta de fidelidad?", a: "Sí: cada 5 visitas, un tratamiento de parafina de regalo. Pide tu tarjeta en el estudio y te la sellamos en cada visita." },
      { q: "¿Puedo reservar para otra persona?", a: "Sí. Al reservar, pon su nombre y sus datos de contacto para que le lleguen la confirmación y los recordatorios." },
      { q: "¿Me recordaréis la cita?", a: "Sí, 24 h y 3 h antes, por correo y por WhatsApp." },
    ],
  },
  {
    id: "manicura", label: "Manicura",
    qa: [
      { q: "¿Qué diferencia hay entre tradicional, semipermanente y dipping gel?", a: "La tradicional usa esmalte normal: queda bonita, pero dura menos ({p:mani-trad}, {m:mani-trad} min). El semipermanente se seca con lámpara y aguanta mucho más con brillo ({p:mani-semi}). El dipping gel se aplica en polvo y es aún más resistente ({p:mani-dip})." },
      { q: "¿Cuánto dura el semipermanente?", a: "Suele durar entre 2 y 3 semanas, según lo rápido que crezca tu uña y cómo la cuides en casa." },
      { q: "¿Estropea las uñas?", a: "Bien aplicado y bien retirado, no. Lo que más las daña es arrancarlo en casa. Para quitarlo puedes reservar «Retirar esmalte semipermanente» ({p:mani-retirar}, {m:mani-retirar} min)." },
      { q: "¿Duele?", a: "No, la manicura no duele. Con el gel puede notarse un poco de calor bajo la lámpara durante unos segundos." },
      { q: "Tengo alergia al gel o al acrílico", a: "Algunas personas tienen sensibilidad a los geles o acrílicos (picor, rojez o hinchazón alrededor de la uña). Si te ha pasado alguna vez, cuéntaselo a Sonia por WhatsApp antes de reservar para valorar otra opción, como el esmaltado tradicional.", w: true },
      { q: "Tengo hongos o la uña dañada", a: "Si hay hongos u otra infección no conviene aplicar producto: primero debe tratarlo un profesional sanitario. Si solo está débil o mordida, cuéntaselo a Sonia y te dirá la mejor opción.", w: true },
      { q: "¿Cada cuánto se rellenan las extensiones?", a: "Lo habitual es hacer un relleno cada 3 o 4 semanas ({p:mani-relleno}, {m:mani-relleno} min). La extensión completa cuesta {p:mani-ext} y dura {m:mani-ext} min." },
      { q: "¿Puedo llevar un diseño?", a: "Sí, trae una foto de tu idea. Sonia te dirá si se puede hacer y si cambia el tiempo o el precio." },
    ],
  },
  {
    id: "pedicura", label: "Pedicura",
    qa: [
      { q: "¿Qué diferencia hay entre express y completa?", a: "La express se centra en las uñas y el esmalte (desde {p:pedi-exp-trad}). La completa añade cutículas, durezas, exfoliación e hidratación (desde {p:pedi-comp-trad}, {m:pedi-comp-trad} min)." },
      { q: "Tengo diabetes o mala circulación", a: "Avísale a Sonia por WhatsApp antes de reservar. Algunos cuidados del pie diabético debe hacerlos un podólogo, y ella te dirá qué se puede hacer en el estudio con total seguridad.", w: true },
      { q: "Tengo una uña encarnada, hongos o una herida", a: "Eso debe verlo primero un podólogo. La pedicura se encarga de durezas leves, cutículas y esmalte, no de tratar problemas médicos del pie.", w: true },
      { q: "¿Duele?", a: "No. Es un tratamiento cómodo y relajante." },
      { q: "Se me ha roto una uña del pie", a: "Se puede reconstruir o alargar ({p:pedi-reconst}, {m:pedi-reconst} min). Si la uña está muy dañada o hay herida, mejor consultarlo antes por WhatsApp." },
      { q: "¿Qué calzado llevo?", a: "Si eliges esmaltado tradicional, trae calzado abierto para que no se estropee mientras seca. Con semipermanente sales con el esmalte seco." },
    ],
  },
  {
    id: "depilacion", label: "Depilación",
    qa: [
      { q: "¿Duele?", a: "Se nota un tirón rápido, sobre todo las primeras veces. Con sesiones regulares el vello sale más fino y molesta menos." },
      { q: "¿Qué largo debe tener el vello?", a: "Para la cera, lo ideal es que mida unos 0,5 cm: más o menos 2 o 3 semanas sin depilar ni rasurar." },
      { q: "Tengo la piel sensible", a: "Es normal que la zona quede algo roja unas horas. Si tu piel es muy sensible o has tenido reacciones, díselo a Sonia por WhatsApp antes de la cita.", w: true },
      { q: "Uso retinol o tomo medicación para el acné", a: "Los retinoides, algunos ácidos y la medicación para el acné (como la isotretinoína) vuelven la piel más frágil y no se recomienda la cera en esas zonas. Cuéntaselo a Sonia por WhatsApp antes de reservar.", w: true },
      { q: "¿Qué cuidados tengo después?", a: "Durante las 24 horas siguientes evita el sol, la sauna, la piscina y las cremas con perfume." },
      { q: "¿Hilo o cera para la cara?", a: "En la cara se trabaja con hilo, que es más preciso. Cejas {p:dep-cejas}, labio superior {p:dep-labios} y cara completa {p:dep-cara}." },
      { q: "Tengo varices", a: "La cera no se aplica sobre varices, heridas ni piel quemada por el sol. Coméntaselo a Sonia y valorará la mejor opción.", w: true },
    ],
  },
  {
    id: "cejas-pestanas", label: "Cejas y pestañas",
    qa: [
      { q: "¿Qué es el laminado y el lifting?", a: "El laminado peina y fija las cejas para que se vean más pobladas y ordenadas ({p:laminado}). El lifting eleva y curva tus pestañas naturales ({p:lifting}). Cada uno dura unos {m:lifting} min." },
      { q: "¿Cuánto dura el resultado?", a: "Normalmente el lifting dura de 6 a 8 semanas y el laminado de 4 a 6, según tu pelo y tus cuidados." },
      { q: "Tengo los ojos sensibles o alergias", a: "Se usan productos cerca de los ojos. Si tienes alergias, ojos sensibles, conjuntivitis o alguna irritación, cuéntaselo antes a Sonia por WhatsApp: puede que haya que hacer una prueba previa o esperar.", w: true },
      { q: "¿Puedo ir con lentillas?", a: "Mejor quítatelas antes del tratamiento y trae tus gafas o el estuche." },
      { q: "¿Qué cuidados tengo después?", a: "Durante las primeras 24 horas no las mojes y evita el vapor y el maquillaje en la zona." },
      { q: "¿Duele?", a: "No. Es un tratamiento tranquilo: estarás con los ojos cerrados y relajada." },
    ],
  },
  {
    id: "maderoterapia", label: "Maderoterapia",
    qa: [
      { q: "¿Qué es la maderoterapia?", a: "Es una técnica de masaje de origen colombiano que usa utensilios de madera. Hay versión facial ({p:madero-facial}) y corporal ({p:madero-corporal}), de {m:madero-corporal} min cada una." },
      { q: "¿Duele?", a: "Es un masaje intenso y en algunas zonas puede resultar algo molesto, pero la presión se adapta a ti. Díselo a Sonia en cualquier momento." },
      { q: "¿Cuántas sesiones necesito?", a: "Depende de cada persona y de lo que quieras conseguir. En la primera visita Sonia te recomendará un plan a tu medida." },
      { q: "¿Quién no debería hacerla?", a: "No se recomienda durante el embarazo ni con varices, problemas de circulación o de coagulación, heridas o una cirugía reciente. Si es tu caso, consúltalo con tu médico y con Sonia antes de reservar.", w: true },
      { q: "¿Pueden salir moratones?", a: "Puede quedar algo de rojez. Si te salen moratones con facilidad, díselo a Sonia para ajustar la presión." },
    ],
  },
  {
    id: "facial", label: "Higiene facial",
    qa: [
      { q: "¿Qué tratamiento facial elijo?", a: "Higiene facial ({p:facial}) para una limpieza completa; dermaplaning ({p:facial-dermaplaning}) para una piel más lisa y luminosa; microdermoabrasión ({p:facial-profunda}) para una limpieza profunda; y Dermapen ({p:facial-dermapen}) para nutrir. Si dudas, cuéntale a Sonia cómo es tu piel." },
      { q: "Tengo acné", a: "Con acné leve, una higiene facial ayuda. Si está muy inflamado o sigues un tratamiento médico (por ejemplo, isotretinoína), consúltalo antes: el dermaplaning o la microdermoabrasión pueden no estar indicados.", w: true },
      { q: "Tengo la piel sensible o rosácea", a: "Cuéntaselo a Sonia por WhatsApp antes de reservar para elegir el tratamiento más suave y adaptar los productos.", w: true },
      { q: "¿El Dermapen duele?", a: "Se nota un leve pinchazo o cosquilleo, y la piel puede quedar algo roja unas horas." },
      { q: "¿Con el dermaplaning el vello sale más fuerte?", a: "No, es un mito: el vello vuelve a crecer igual." },
      { q: "¿Cada cuánto me hago una limpieza?", a: "Lo más habitual es cada 4 a 6 semanas, aunque depende de tu piel." },
      { q: "¿Puedo maquillarme después?", a: "Lo ideal es dejar la piel respirar el resto del día y usar protector solar." },
    ],
  },
  {
    id: "spa", label: "Spa de manos y pies",
    qa: [
      { q: "¿Qué incluye el spa?", a: "Exfoliación, masaje e hidratación profunda. El spa de manos cuesta {p:spa-manos} y el de pies {p:spa-pies}; cada uno dura {m:spa-pies} min." },
      { q: "¿Puedo hacer manos y pies el mismo día?", a: "Cada spa dura {m:spa-manos} min. Si quieres los dos, pregúntale a Sonia por WhatsApp cómo combinarlos." },
      { q: "¿Puedo regalarlo?", a: "Sí, puedes reservarlo a nombre de esa persona: pon su nombre y sus datos al hacer la reserva." },
      { q: "Tengo alergia a algún producto o aroma", a: "Díselo a Sonia por WhatsApp antes de la cita para que adapte los productos.", w: true },
    ],
  },
];

const en: Topic[] = [
  {
    id: "general", label: "General questions",
    qa: [
      { q: "How do I book?", a: "Tap “Book now”, choose the service, day and time, and you'll get an instant confirmation. You can book up to 1 hour ahead if there's a free slot." },
      { q: "What are your opening hours?", a: "{hours}" },
      { q: "Where are you?", a: "Plaza Mayor, 3, Mondéjar (Guadalajara). In “Visit us” there's a “Get directions” button. For parking tips, ask Sonia on WhatsApp." },
      { q: "How can I pay?", a: "At the studio, by cash, card or Bizum. Nothing is charged in advance." },
      { q: "How much does it cost?", a: "All prices are in the «Services» menu, VAT included. For example: gel polish manicure {p:mani-semi}, full pedicure from {p:pedi-comp-trad} and eyebrow threading {p:dep-cejas}. Tap a category to see it all." },
      { q: "Can I cancel or change my booking?", a: "Yes, just let us know at least 1 hour in advance, using the link in your confirmation or via WhatsApp." },
      { q: "What if I'm running late?", a: "Message Sonia on WhatsApp as soon as you know. Appointments run back to back, so the service may need to be shortened or moved." },
      { q: "I don't know which service to choose", a: "Tell Sonia on WhatsApp what you'd like and she'll recommend what suits you best. Every experience here is personalised.", w: true },
      { q: "I have allergies or sensitive skin", a: "Mention it in “Anything we should know?” when booking or, better still, tell Sonia beforehand on WhatsApp (also if you take any medication). She can then adapt the treatment or tell you if it's best to skip it.", w: true },
      { q: "I'm pregnant, can I come?", a: "Many services are fine, but some are best avoided or adapted during pregnancy or breastfeeding, such as wood therapy or certain facials. Tell Sonia on WhatsApp before booking.", w: true },
      { q: "Do you treat men?", a: "Yes, there are men's manicures and pedicures. For other services, ask Sonia on WhatsApp." },
      { q: "Do you have a loyalty card?", a: "Yes: every 5 visits, a complimentary paraffin treatment. Ask for your card at the studio and we will stamp it on every visit." },
      { q: "Can I book for someone else?", a: "Yes. When booking, enter their name and contact details so they get the confirmation and reminders." },
      { q: "Will you remind me?", a: "Yes, 24 h and 3 h before, by email and WhatsApp." },
    ],
  },
  {
    id: "manicura", label: "Manicure",
    qa: [
      { q: "What's the difference between classic, gel polish and dipping gel?", a: "Classic uses regular polish: it looks lovely but lasts less ({p:mani-trad}, {m:mani-trad} min). Gel polish is cured under a lamp and lasts much longer with shine ({p:mani-semi}). Dipping gel is applied as a powder and is even tougher ({p:mani-dip})." },
      { q: "How long does gel polish last?", a: "Usually 2 to 3 weeks, depending on how fast your nails grow and how you look after them at home." },
      { q: "Does it damage my nails?", a: "Not if it's applied and removed properly. Peeling it off at home is what really damages them. To remove it you can book “Gel polish removal” ({p:mani-retirar}, {m:mani-retirar} min)." },
      { q: "Does it hurt?", a: "No, a manicure doesn't hurt. With gel you may feel a little heat under the lamp for a few seconds." },
      { q: "I'm allergic to gel or acrylic", a: "Some people become sensitive to gels or acrylics (itching, redness or swelling around the nail). If that has happened to you, tell Sonia on WhatsApp before booking so she can suggest another option, such as classic polish.", w: true },
      { q: "I have a fungal infection or a damaged nail", a: "If there's fungus or another infection, no product should be applied: a health professional should treat it first. If the nail is just weak or bitten, tell Sonia and she'll suggest the best option.", w: true },
      { q: "How often do extensions need an infill?", a: "Usually every 3 to 4 weeks ({p:mani-relleno}, {m:mani-relleno} min). A full set of extensions is {p:mani-ext} and takes {m:mani-ext} min." },
      { q: "Can I bring a design?", a: "Yes, bring a photo of your idea. Sonia will tell you if it can be done and whether it changes the time or price." },
    ],
  },
  {
    id: "pedicura", label: "Pedicure",
    qa: [
      { q: "What's the difference between express and full?", a: "Express focuses on nails and polish (from {p:pedi-exp-trad}). Full adds cuticles, hard skin, exfoliation and hydration (from {p:pedi-comp-trad}, {m:pedi-comp-trad} min)." },
      { q: "I have diabetes or poor circulation", a: "Let Sonia know on WhatsApp before booking. Some diabetic foot care must be done by a podiatrist, and she'll tell you what can be done safely at the studio.", w: true },
      { q: "I have an ingrown nail, fungus or a wound", a: "A podiatrist should see that first. A pedicure takes care of light hard skin, cuticles and polish, not medical foot problems.", w: true },
      { q: "Does it hurt?", a: "No. It's a comfortable, relaxing treatment." },
      { q: "I've broken a toenail", a: "It can be rebuilt or lengthened ({p:pedi-reconst}, {m:pedi-reconst} min). If the nail is badly damaged or there's a wound, check on WhatsApp first." },
      { q: "What shoes should I wear?", a: "If you choose classic polish, wear open shoes so it doesn't smudge while drying. With gel polish you leave with dry nails." },
    ],
  },
  {
    id: "depilacion", label: "Hair removal",
    qa: [
      { q: "Does it hurt?", a: "You'll feel a quick pull, especially the first few times. With regular sessions hair grows back finer and it's more comfortable." },
      { q: "How long should my hair be?", a: "For waxing, ideally about 0.5 cm: roughly 2 to 3 weeks without waxing or shaving." },
      { q: "I have sensitive skin", a: "It's normal for the area to stay slightly red for a few hours. If your skin is very sensitive or you've had reactions, tell Sonia on WhatsApp before your appointment.", w: true },
      { q: "I use retinol or take acne medication", a: "Retinoids, some acids and acne medication (such as isotretinoin) make the skin more fragile, so waxing those areas isn't recommended. Tell Sonia on WhatsApp before booking.", w: true },
      { q: "How should I look after my skin afterwards?", a: "For the next 24 hours avoid the sun, saunas, swimming pools and perfumed creams." },
      { q: "Threading or wax for the face?", a: "The face is done with threading, which is more precise. Brows {p:dep-cejas}, upper lip {p:dep-labios} and full face {p:dep-cara}." },
      { q: "I have varicose veins", a: "Wax isn't applied over varicose veins, wounds or sunburnt skin. Mention it to Sonia and she'll suggest the best option.", w: true },
    ],
  },
  {
    id: "cejas-pestanas", label: "Brows & lashes",
    qa: [
      { q: "What are brow lamination and lash lift?", a: "Lamination brushes and sets your brows so they look fuller and neater ({p:laminado}). A lash lift lifts and curls your natural lashes ({p:lifting}). Each takes about {m:lifting} min." },
      { q: "How long do the results last?", a: "A lash lift usually lasts 6 to 8 weeks and lamination 4 to 6, depending on your hair and aftercare." },
      { q: "I have sensitive eyes or allergies", a: "Products are used close to the eyes. If you have allergies, sensitive eyes, conjunctivitis or any irritation, tell Sonia on WhatsApp beforehand: a patch test or waiting may be needed.", w: true },
      { q: "Can I wear contact lenses?", a: "It's best to take them out before the treatment, so bring your glasses or lens case." },
      { q: "How do I look after them afterwards?", a: "For the first 24 hours keep them dry and avoid steam and make-up in the area." },
      { q: "Does it hurt?", a: "No. It's a calm treatment: you'll relax with your eyes closed." },
    ],
  },
  {
    id: "maderoterapia", label: "Wood therapy",
    qa: [
      { q: "What is wood therapy?", a: "A Colombian massage technique that uses wooden tools. There's a facial version ({p:madero-facial}) and a body version ({p:madero-corporal}), {m:madero-corporal} min each." },
      { q: "Does it hurt?", a: "It's an intense massage and some areas can feel a little uncomfortable, but the pressure is adapted to you. Tell Sonia at any time." },
      { q: "How many sessions do I need?", a: "It depends on each person and what you want to achieve. On your first visit Sonia will recommend a plan tailored to you." },
      { q: "Who shouldn't have it?", a: "It isn't recommended during pregnancy or with varicose veins, circulation or clotting problems, wounds or recent surgery. If that's your case, check with your doctor and with Sonia before booking.", w: true },
      { q: "Can it leave bruises?", a: "Some redness is possible. If you bruise easily, tell Sonia so she can adjust the pressure." },
    ],
  },
  {
    id: "facial", label: "Facials",
    qa: [
      { q: "Which facial should I choose?", a: "Facial cleansing ({p:facial}) for a thorough clean; dermaplaning ({p:facial-dermaplaning}) for smoother, brighter skin; microdermabrasion ({p:facial-profunda}) for a deep clean; and Dermapen ({p:facial-dermapen}) to nourish. If in doubt, tell Sonia about your skin." },
      { q: "I have acne", a: "For mild acne, a facial cleansing helps. If it's very inflamed or you're on medical treatment (for example isotretinoin), check first: dermaplaning or microdermabrasion may not be suitable.", w: true },
      { q: "I have sensitive skin or rosacea", a: "Tell Sonia on WhatsApp before booking so she can choose the gentlest treatment and adapt the products.", w: true },
      { q: "Does Dermapen hurt?", a: "You'll feel a slight prickle or tingle, and your skin may stay a little red for a few hours." },
      { q: "Does hair grow back thicker after dermaplaning?", a: "No, that's a myth: hair grows back the same." },
      { q: "How often should I have a facial?", a: "Most commonly every 4 to 6 weeks, although it depends on your skin." },
      { q: "Can I wear make-up afterwards?", a: "Ideally let your skin breathe for the rest of the day and use sunscreen." },
    ],
  },
  {
    id: "spa", label: "Hand & foot spa",
    qa: [
      { q: "What does the spa include?", a: "Exfoliation, massage and deep hydration. The hand spa is {p:spa-manos} and the foot spa {p:spa-pies}; each takes {m:spa-pies} min." },
      { q: "Can I have hands and feet on the same day?", a: "Each spa takes {m:spa-manos} min. If you'd like both, ask Sonia on WhatsApp how to combine them." },
      { q: "Can I give it as a gift?", a: "Yes, you can book it in that person's name: enter their name and details when booking." },
      { q: "I'm allergic to a product or scent", a: "Tell Sonia on WhatsApp before your appointment so she can adapt the products.", w: true },
    ],
  },
];

const ca: Topic[] = [
  {
    id: "general", label: "Dubtes generals",
    qa: [
      { q: "Com reservo?", a: "Prem «Reservar cita», tria el servei, el dia i l'hora, i rebràs la confirmació al moment. Pots reservar fins a 1 hora abans si hi ha una hora lliure." },
      { q: "Quin horari teniu?", a: "{hours}" },
      { q: "On sou?", a: "A la Plaza Mayor, 3, Mondéjar (Guadalajara). A «Visita'ns» tens el botó «Com arribar-hi». Si vols saber on aparcar, pregunta-ho a la Sonia per WhatsApp." },
      { q: "Com puc pagar?", a: "A l'estudi, en efectiu, amb targeta o per Bizum. No es cobra res per avançat." },
      { q: "Quant costa?", a: "Tens tots els preus a la carta de «Serveis», amb l'IVA inclòs. Per exemple: manicura semipermanent {p:mani-semi}, pedicura completa des de {p:pedi-comp-trad} i celles amb fil {p:dep-cejas}. Toca una categoria per veure-la sencera." },
      { q: "Puc cancel·lar o canviar la cita?", a: "Sí, avisa amb almenys 1 hora d'antelació, des de l'enllaç de la confirmació o per WhatsApp." },
      { q: "I si arribo tard?", a: "Avisa la Sonia per WhatsApp tan aviat com ho sàpigues. Les cites van seguides, així que potser caldrà escurçar el servei o buscar una altra hora." },
      { q: "No sé quin servei triar", a: "Explica-li a la Sonia per WhatsApp què t'agradaria aconseguir i et recomanarà el que et va millor. Aquí cada experiència és personalitzada.", w: true },
      { q: "Tinc al·lèrgies o la pell sensible", a: "Indica-ho a «Hi ha alguna cosa que hàgim de saber?» en reservar o, millor, explica-li abans a la Sonia per WhatsApp (també si prens medicació). Així podrà adaptar el tractament o dir-te si és millor no fer-lo.", w: true },
      { q: "Estic embarassada, puc venir?", a: "Molts serveis es poden fer, però alguns convé evitar-los o adaptar-los durant l'embaràs o la lactància, com la maderoteràpia o certs tractaments facials. Explica-li a la Sonia per WhatsApp abans de reservar.", w: true },
      { q: "Atendeu homes?", a: "Sí, hi ha manicura i pedicura per a home. Per a altres serveis, pregunta-ho a la Sonia per WhatsApp." },
      { q: "Teniu targeta de fidelitat?", a: "Sí: cada 5 visites, un tractament de parafina de regal. Demana la teva targeta a l'estudi i te la segellem a cada visita." },
      { q: "Puc reservar per a una altra persona?", a: "Sí. En reservar, posa el seu nom i les seves dades de contacte perquè li arribin la confirmació i els recordatoris." },
      { q: "Em recordareu la cita?", a: "Sí, 24 h i 3 h abans, per correu i per WhatsApp." },
    ],
  },
  {
    id: "manicura", label: "Manicura",
    qa: [
      { q: "Quina diferència hi ha entre tradicional, semipermanent i dipping gel?", a: "La tradicional fa servir esmalt normal: queda bonica, però dura menys ({p:mani-trad}, {m:mani-trad} min). El semipermanent s'asseca amb làmpada i aguanta molt més amb brillantor ({p:mani-semi}). El dipping gel s'aplica en pols i és encara més resistent ({p:mani-dip})." },
      { q: "Quant dura el semipermanent?", a: "Sol durar entre 2 i 3 setmanes, segons com de ràpid et creixi l'ungla i com la cuidis a casa." },
      { q: "Fa malbé les ungles?", a: "Ben aplicat i ben retirat, no. El que més les fa malbé és arrencar-lo a casa. Per treure'l pots reservar «Retirar esmalt semipermanent» ({p:mani-retirar}, {m:mani-retirar} min)." },
      { q: "Fa mal?", a: "No, la manicura no fa mal. Amb el gel pot notar-se una mica de calor sota la làmpada durant uns segons." },
      { q: "Tinc al·lèrgia al gel o a l'acrílic", a: "Algunes persones tenen sensibilitat als gels o acrílics (picor, envermelliment o inflor al voltant de l'ungla). Si t'ha passat alguna vegada, explica-li a la Sonia per WhatsApp abans de reservar per valorar una altra opció, com l'esmaltat tradicional.", w: true },
      { q: "Tinc fongs o l'ungla malmesa", a: "Si hi ha fongs o una altra infecció no convé aplicar producte: primer l'ha de tractar un professional sanitari. Si només és dèbil o rosegada, explica-li a la Sonia i et dirà la millor opció.", w: true },
      { q: "Cada quant es reomplen les extensions?", a: "El més habitual és fer un reompliment cada 3 o 4 setmanes ({p:mani-relleno}, {m:mani-relleno} min). L'extensió completa costa {p:mani-ext} i dura {m:mani-ext} min." },
      { q: "Puc portar un disseny?", a: "Sí, porta una foto de la teva idea. La Sonia et dirà si es pot fer i si canvia el temps o el preu." },
    ],
  },
  {
    id: "pedicura", label: "Pedicura",
    qa: [
      { q: "Quina diferència hi ha entre exprés i completa?", a: "L'exprés se centra en les ungles i l'esmalt (des de {p:pedi-exp-trad}). La completa hi afegeix cutícules, durícies, exfoliació i hidratació (des de {p:pedi-comp-trad}, {m:pedi-comp-trad} min)." },
      { q: "Tinc diabetis o mala circulació", a: "Avisa la Sonia per WhatsApp abans de reservar. Algunes cures del peu diabètic les ha de fer un podòleg, i ella et dirà què es pot fer a l'estudi amb tota seguretat.", w: true },
      { q: "Tinc una ungla encarnada, fongs o una ferida", a: "Això ho ha de veure primer un podòleg. La pedicura s'encarrega de durícies lleus, cutícules i esmalt, no de tractar problemes mèdics del peu.", w: true },
      { q: "Fa mal?", a: "No. És un tractament còmode i relaxant." },
      { q: "Se m'ha trencat una ungla del peu", a: "Es pot reconstruir o allargar ({p:pedi-reconst}, {m:pedi-reconst} min). Si l'ungla està molt malmesa o hi ha ferida, millor consultar-ho abans per WhatsApp." },
      { q: "Quin calçat porto?", a: "Si tries esmaltat tradicional, porta calçat obert perquè no s'espatlli mentre s'asseca. Amb semipermanent surts amb l'esmalt sec." },
    ],
  },
  {
    id: "depilacion", label: "Depilació",
    qa: [
      { q: "Fa mal?", a: "Es nota una estirada ràpida, sobretot les primeres vegades. Amb sessions regulars el pèl surt més fi i molesta menys." },
      { q: "Quina llargada ha de tenir el pèl?", a: "Per a la cera, l'ideal és que faci uns 0,5 cm: més o menys 2 o 3 setmanes sense depilar ni afaitar." },
      { q: "Tinc la pell sensible", a: "És normal que la zona quedi una mica vermella unes hores. Si la teva pell és molt sensible o has tingut reaccions, digues-ho a la Sonia per WhatsApp abans de la cita.", w: true },
      { q: "Faig servir retinol o prenc medicació per a l'acne", a: "Els retinoides, alguns àcids i la medicació per a l'acne (com la isotretinoïna) fan la pell més fràgil i no es recomana la cera en aquestes zones. Explica-li a la Sonia per WhatsApp abans de reservar.", w: true },
      { q: "Quines cures he de tenir després?", a: "Durant les 24 hores següents evita el sol, la sauna, la piscina i les cremes amb perfum." },
      { q: "Fil o cera per a la cara?", a: "A la cara es treballa amb fil, que és més precís. Celles {p:dep-cejas}, llavi superior {p:dep-labios} i cara completa {p:dep-cara}." },
      { q: "Tinc varices", a: "La cera no s'aplica sobre varices, ferides ni pell cremada pel sol. Comenta-ho a la Sonia i valorarà la millor opció.", w: true },
    ],
  },
  {
    id: "cejas-pestanas", label: "Celles i pestanyes",
    qa: [
      { q: "Què és el laminat i el lifting?", a: "El laminat pentina i fixa les celles perquè es vegin més poblades i ordenades ({p:laminado}). El lifting eleva i corba les teves pestanyes naturals ({p:lifting}). Cadascun dura uns {m:lifting} min." },
      { q: "Quant dura el resultat?", a: "Normalment el lifting dura de 6 a 8 setmanes i el laminat de 4 a 6, segons el teu pèl i les teves cures." },
      { q: "Tinc els ulls sensibles o al·lèrgies", a: "Es fan servir productes a prop dels ulls. Si tens al·lèrgies, ulls sensibles, conjuntivitis o alguna irritació, explica-li abans a la Sonia per WhatsApp: potser caldrà fer una prova prèvia o esperar.", w: true },
      { q: "Puc anar-hi amb lents de contacte?", a: "Millor treu-te-les abans del tractament i porta les ulleres o l'estoig." },
      { q: "Quines cures he de tenir després?", a: "Durant les primeres 24 hores no les mullis i evita el vapor i el maquillatge a la zona." },
      { q: "Fa mal?", a: "No. És un tractament tranquil: estaràs amb els ulls tancats i relaxada." },
    ],
  },
  {
    id: "maderoterapia", label: "Maderoteràpia",
    qa: [
      { q: "Què és la maderoteràpia?", a: "És una tècnica de massatge d'origen colombià que fa servir estris de fusta. Hi ha versió facial ({p:madero-facial}) i corporal ({p:madero-corporal}), de {m:madero-corporal} min cadascuna." },
      { q: "Fa mal?", a: "És un massatge intens i en algunes zones pot resultar una mica molest, però la pressió s'adapta a tu. Digues-ho a la Sonia en qualsevol moment." },
      { q: "Quantes sessions necessito?", a: "Depèn de cada persona i del que vulguis aconseguir. A la primera visita la Sonia et recomanarà un pla a la teva mida." },
      { q: "Qui no l'hauria de fer?", a: "No es recomana durant l'embaràs ni amb varices, problemes de circulació o de coagulació, ferides o una cirurgia recent. Si és el teu cas, consulta-ho amb el teu metge i amb la Sonia abans de reservar.", w: true },
      { q: "Poden sortir blaus?", a: "Pot quedar una mica d'envermelliment. Si et surten blaus amb facilitat, digues-ho a la Sonia per ajustar la pressió." },
    ],
  },
  {
    id: "facial", label: "Higiene facial",
    qa: [
      { q: "Quin tractament facial trio?", a: "Higiene facial ({p:facial}) per a una neteja completa; dermaplaning ({p:facial-dermaplaning}) per a una pell més llisa i lluminosa; microdermoabrasió ({p:facial-profunda}) per a una neteja profunda; i Dermapen ({p:facial-dermapen}) per nodrir. Si dubtes, explica-li a la Sonia com és la teva pell." },
      { q: "Tinc acne", a: "Amb acne lleu, una higiene facial ajuda. Si està molt inflamat o segueixes un tractament mèdic (per exemple, isotretinoïna), consulta-ho abans: el dermaplaning o la microdermoabrasió poden no estar indicats.", w: true },
      { q: "Tinc la pell sensible o rosàcia", a: "Explica-li a la Sonia per WhatsApp abans de reservar per triar el tractament més suau i adaptar els productes.", w: true },
      { q: "El Dermapen fa mal?", a: "Es nota una lleu punxada o pessigolleig, i la pell pot quedar una mica vermella unes hores." },
      { q: "Amb el dermaplaning el pèl surt més fort?", a: "No, és un mite: el pèl torna a créixer igual." },
      { q: "Cada quant em faig una neteja?", a: "El més habitual és cada 4 a 6 setmanes, tot i que depèn de la teva pell." },
      { q: "Puc maquillar-me després?", a: "L'ideal és deixar respirar la pell la resta del dia i fer servir protector solar." },
    ],
  },
  {
    id: "spa", label: "Spa de mans i peus",
    qa: [
      { q: "Què inclou l'spa?", a: "Exfoliació, massatge i hidratació profunda. L'spa de mans costa {p:spa-manos} i el de peus {p:spa-pies}; cadascun dura {m:spa-pies} min." },
      { q: "Puc fer mans i peus el mateix dia?", a: "Cada spa dura {m:spa-manos} min. Si vols els dos, pregunta-li a la Sonia per WhatsApp com combinar-los." },
      { q: "El puc regalar?", a: "Sí, pots reservar-lo a nom d'aquesta persona: posa el seu nom i les seves dades en fer la reserva." },
      { q: "Tinc al·lèrgia a algun producte o aroma", a: "Digues-ho a la Sonia per WhatsApp abans de la cita perquè adapti els productes.", w: true },
    ],
  },
];

const gl: Topic[] = [
  {
    id: "general", label: "Dúbidas xerais",
    qa: [
      { q: "Como reservo?", a: "Preme «Reservar cita», escolle o servizo, o día e a hora, e recibirás a confirmación ao momento. Podes reservar ata 1 hora antes se queda unha hora libre." },
      { q: "Que horario tedes?", a: "{hours}" },
      { q: "Onde estades?", a: "Na Plaza Mayor, 3, Mondéjar (Guadalajara). En «Visítanos» tes o botón «Como chegar». Se queres saber onde aparcar, pregúntalle a Sonia por WhatsApp." },
      { q: "Como podo pagar?", a: "No estudio, en efectivo, con tarxeta ou por Bizum. Non se cobra nada por adiantado." },
      { q: "Canto custa?", a: "Tes todos os prezos na carta de «Servizos», co IVE incluído. Por exemplo: manicura semipermanente {p:mani-semi}, pedicura completa desde {p:pedi-comp-trad} e cellas con fío {p:dep-cejas}. Toca unha categoría para vela enteira." },
      { q: "Podo cancelar ou cambiar a cita?", a: "Si, avisa con polo menos 1 hora de antelación, desde a ligazón da confirmación ou por WhatsApp." },
      { q: "E se chego tarde?", a: "Avisa a Sonia por WhatsApp en canto o saibas. As citas van seguidas, así que pode que haxa que acurtar o servizo ou buscar outra hora." },
      { q: "Non sei que servizo escoller", a: "Cóntalle a Sonia por WhatsApp que che gustaría conseguir e recomendarache o que mellor che vai. Aquí cada experiencia é personalizada.", w: true },
      { q: "Teño alerxias ou a pel sensible", a: "Indícao en «Algo que debamos saber?» ao reservar ou, mellor, cóntallo antes a Sonia por WhatsApp (tamén se tomas medicación). Así poderá adaptar o tratamento ou dicirche se é mellor non facelo.", w: true },
      { q: "Estou embarazada, podo vir?", a: "Moitos servizos pódense facer, pero algúns convén evitalos ou adaptalos durante o embarazo ou a lactación, como a maderoterapia ou certos tratamentos faciais. Cóntallo a Sonia por WhatsApp antes de reservar.", w: true },
      { q: "Atendedes homes?", a: "Si, hai manicura e pedicura de cabaleiro. Para outros servizos, pregúntalle a Sonia por WhatsApp." },
      { q: "Tedes tarxeta de fidelidade?", a: "Si: cada 5 visitas, un tratamento de parafina de agasallo. Pide a túa tarxeta no estudio e selámoscha en cada visita." },
      { q: "Podo reservar para outra persoa?", a: "Si. Ao reservar, pon o seu nome e os seus datos de contacto para que lle cheguen a confirmación e os recordatorios." },
      { q: "Lembrarédesme a cita?", a: "Si, 24 h e 3 h antes, por correo e por WhatsApp." },
    ],
  },
  {
    id: "manicura", label: "Manicura",
    qa: [
      { q: "Que diferenza hai entre tradicional, semipermanente e dipping gel?", a: "A tradicional usa esmalte normal: queda bonita, pero dura menos ({p:mani-trad}, {m:mani-trad} min). O semipermanente sécase con lámpada e aguanta moito máis con brillo ({p:mani-semi}). O dipping gel aplícase en po e é aínda máis resistente ({p:mani-dip})." },
      { q: "Canto dura o semipermanente?", a: "Adoita durar entre 2 e 3 semanas, segundo o rápido que che medre a uña e como a coides na casa." },
      { q: "Estraga as uñas?", a: "Ben aplicado e ben retirado, non. O que máis as estraga é arrincalo na casa. Para quitalo podes reservar «Retirar esmalte semipermanente» ({p:mani-retirar}, {m:mani-retirar} min)." },
      { q: "Doe?", a: "Non, a manicura non doe. Co xel pode notarse un pouco de calor baixo a lámpada durante uns segundos." },
      { q: "Teño alerxia ao xel ou ao acrílico", a: "Algunhas persoas teñen sensibilidade aos xeles ou acrílicos (proído, vermellidade ou inchazo arredor da uña). Se che pasou algunha vez, cóntallo a Sonia por WhatsApp antes de reservar para valorar outra opción, como o esmaltado tradicional.", w: true },
      { q: "Teño fungos ou a uña danada", a: "Se hai fungos ou outra infección non convén aplicar produto: primeiro debe tratalo un profesional sanitario. Se só está débil ou roída, cóntallo a Sonia e dirache a mellor opción.", w: true },
      { q: "Cada canto se rechean as extensións?", a: "O habitual é facer un recheo cada 3 ou 4 semanas ({p:mani-relleno}, {m:mani-relleno} min). A extensión completa custa {p:mani-ext} e dura {m:mani-ext} min." },
      { q: "Podo levar un deseño?", a: "Si, trae unha foto da túa idea. Sonia dirache se se pode facer e se cambia o tempo ou o prezo." },
    ],
  },
  {
    id: "pedicura", label: "Pedicura",
    qa: [
      { q: "Que diferenza hai entre express e completa?", a: "A express céntrase nas uñas e no esmalte (desde {p:pedi-exp-trad}). A completa engade cutículas, durezas, exfoliación e hidratación (desde {p:pedi-comp-trad}, {m:pedi-comp-trad} min)." },
      { q: "Teño diabetes ou mala circulación", a: "Avísalle a Sonia por WhatsApp antes de reservar. Algúns coidados do pé diabético debe facelos un podólogo, e ela dirache que se pode facer no estudio con total seguridade.", w: true },
      { q: "Teño unha uña encravada, fungos ou unha ferida", a: "Iso debe velo primeiro un podólogo. A pedicura encárgase de durezas leves, cutículas e esmalte, non de tratar problemas médicos do pé.", w: true },
      { q: "Doe?", a: "Non. É un tratamento cómodo e relaxante." },
      { q: "Rompeuseme unha uña do pé", a: "Pódese reconstruír ou alongar ({p:pedi-reconst}, {m:pedi-reconst} min). Se a uña está moi danada ou hai ferida, mellor consultalo antes por WhatsApp." },
      { q: "Que calzado levo?", a: "Se escolles esmaltado tradicional, trae calzado aberto para que non se estrague mentres seca. Con semipermanente saes co esmalte seco." },
    ],
  },
  {
    id: "depilacion", label: "Depilación",
    qa: [
      { q: "Doe?", a: "Nótase un tirón rápido, sobre todo as primeiras veces. Con sesións regulares o pelo sae máis fino e molesta menos." },
      { q: "Que lonxitude debe ter o pelo?", a: "Para a cera, o ideal é que mida uns 0,5 cm: máis ou menos 2 ou 3 semanas sen depilar nin rapar." },
      { q: "Teño a pel sensible", a: "É normal que a zona quede algo vermella unhas horas. Se a túa pel é moi sensible ou tiveches reaccións, dillo a Sonia por WhatsApp antes da cita.", w: true },
      { q: "Uso retinol ou tomo medicación para o acne", a: "Os retinoides, algúns ácidos e a medicación para o acne (como a isotretinoína) fan a pel máis fráxil e non se recomenda a cera nesas zonas. Cóntallo a Sonia por WhatsApp antes de reservar.", w: true },
      { q: "Que coidados teño despois?", a: "Durante as 24 horas seguintes evita o sol, a sauna, a piscina e as cremas con perfume." },
      { q: "Fío ou cera para a cara?", a: "Na cara trabállase con fío, que é máis preciso. Cellas {p:dep-cejas}, beizo superior {p:dep-labios} e cara completa {p:dep-cara}." },
      { q: "Teño varices", a: "A cera non se aplica sobre varices, feridas nin pel queimada polo sol. Coméntallo a Sonia e valorará a mellor opción.", w: true },
    ],
  },
  {
    id: "cejas-pestanas", label: "Cellas e pestanas",
    qa: [
      { q: "Que é o laminado e o lifting?", a: "O laminado peitea e fixa as cellas para que se vexan máis poboadas e ordenadas ({p:laminado}). O lifting eleva e curva as túas pestanas naturais ({p:lifting}). Cada un dura uns {m:lifting} min." },
      { q: "Canto dura o resultado?", a: "Normalmente o lifting dura de 6 a 8 semanas e o laminado de 4 a 6, segundo o teu pelo e os teus coidados." },
      { q: "Teño os ollos sensibles ou alerxias", a: "Úsanse produtos preto dos ollos. Se tes alerxias, ollos sensibles, conxuntivite ou algunha irritación, cóntallo antes a Sonia por WhatsApp: pode que haxa que facer unha proba previa ou agardar.", w: true },
      { q: "Podo ir con lentes de contacto?", a: "Mellor quítaas antes do tratamento e trae as lentes ou o estoxo." },
      { q: "Que coidados teño despois?", a: "Durante as primeiras 24 horas non as molles e evita o vapor e a maquillaxe na zona." },
      { q: "Doe?", a: "Non. É un tratamento tranquilo: estarás cos ollos pechados e relaxada." },
    ],
  },
  {
    id: "maderoterapia", label: "Maderoterapia",
    qa: [
      { q: "Que é a maderoterapia?", a: "É unha técnica de masaxe de orixe colombiana que usa utensilios de madeira. Hai versión facial ({p:madero-facial}) e corporal ({p:madero-corporal}), de {m:madero-corporal} min cada unha." },
      { q: "Doe?", a: "É unha masaxe intensa e nalgunhas zonas pode resultar algo molesta, pero a presión adáptase a ti. Dillo a Sonia en calquera momento." },
      { q: "Cantas sesións necesito?", a: "Depende de cada persoa e do que queiras conseguir. Na primeira visita Sonia recomendarache un plan á túa medida." },
      { q: "Quen non debería facela?", a: "Non se recomenda durante o embarazo nin con varices, problemas de circulación ou de coagulación, feridas ou unha cirurxía recente. Se é o teu caso, consúltao co teu médico e con Sonia antes de reservar.", w: true },
      { q: "Poden saír negróns?", a: "Pode quedar algo de vermellidade. Se che saen negróns con facilidade, dillo a Sonia para axustar a presión." },
    ],
  },
  {
    id: "facial", label: "Hixiene facial",
    qa: [
      { q: "Que tratamento facial escollo?", a: "Hixiene facial ({p:facial}) para unha limpeza completa; dermaplaning ({p:facial-dermaplaning}) para unha pel máis lisa e luminosa; microdermoabrasión ({p:facial-profunda}) para unha limpeza profunda; e Dermapen ({p:facial-dermapen}) para nutrir. Se dubidas, cóntalle a Sonia como é a túa pel." },
      { q: "Teño acne", a: "Con acne leve, unha hixiene facial axuda. Se está moi inflamado ou segues un tratamento médico (por exemplo, isotretinoína), consúltao antes: o dermaplaning ou a microdermoabrasión poden non estar indicados.", w: true },
      { q: "Teño a pel sensible ou rosácea", a: "Cóntallo a Sonia por WhatsApp antes de reservar para escoller o tratamento máis suave e adaptar os produtos.", w: true },
      { q: "O Dermapen doe?", a: "Nótase un leve pinchazo ou cóxegas, e a pel pode quedar algo vermella unhas horas." },
      { q: "Co dermaplaning o pelo sae máis forte?", a: "Non, é un mito: o pelo volve medrar igual." },
      { q: "Cada canto me fago unha limpeza?", a: "O máis habitual é cada 4 a 6 semanas, aínda que depende da túa pel." },
      { q: "Podo maquillarme despois?", a: "O ideal é deixar respirar a pel o resto do día e usar protector solar." },
    ],
  },
  {
    id: "spa", label: "Spa de mans e pés",
    qa: [
      { q: "Que inclúe o spa?", a: "Exfoliación, masaxe e hidratación profunda. O spa de mans custa {p:spa-manos} e o de pés {p:spa-pies}; cada un dura {m:spa-pies} min." },
      { q: "Podo facer mans e pés o mesmo día?", a: "Cada spa dura {m:spa-manos} min. Se queres os dous, pregúntalle a Sonia por WhatsApp como combinalos." },
      { q: "Podo agasallalo?", a: "Si, podes reservalo a nome desa persoa: pon o seu nome e os seus datos ao facer a reserva." },
      { q: "Teño alerxia a algún produto ou aroma", a: "Dillo a Sonia por WhatsApp antes da cita para que adapte os produtos.", w: true },
    ],
  },
];

export const assistantTopics: Record<Locale, Topic[]> = { es, en, ca, gl };

// Sustituye {p:id} y {m:id} por el precio y la duración reales del servicio, y {hours} por el horario.
// Usa lo que Sonia tenga en su hoja (content); si un servicio no está, el de la web.
export const fillAnswer = (text: string, locale: Locale, content: SiteContent = defaultContent) =>
  fillHours(text, content.hours, locale).replace(/\{([pm]):([\w-]+)\}/g, (_, kind: string, id: string) => {
    const s = content.services.find((x) => x.id === id) || defaultContent.services.find((x) => x.id === id);
    if (!s) return "";
    return kind === "p" ? euro(s.price, locale) : String(s.minutes);
  });
