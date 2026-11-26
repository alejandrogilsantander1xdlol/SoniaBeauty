/**
 * Crea el formulario "Sonia Beauty Studio – Datos para tu web" en Google Forms.
 * Todas las preguntas son obligatorias.
 * Uso: script.google.com > Nuevo proyecto > pegar este código > Ejecutar "crearFormulario".
 * El enlace para la clienta aparece en el registro de ejecución (Ver > Registros).
 */
function crearFormulario() {
  var form = FormApp.create('Sonia Beauty Studio – Datos para tu web');
  form.setDescription(
    'Hola Sonia 👋 Con este formulario reunimos TODO lo que necesitamos para construir tu web, ' +
    'tu agenda de citas y tu asistente con IA. No hace falta que nos devuelvas el documento de la propuesta: ' +
    'basta con responder aquí. Todas las preguntas son obligatorias. Si algo no aplica, escribe "No aplica". ' +
    'Tiempo estimado: 25–35 minutos. Puedes guardar y seguir más tarde desde el mismo dispositivo.');
  form.setCollectEmail(true);
  form.setProgressBar(true);
  form.setConfirmationMessage('¡Gracias, Sonia! Ya tenemos todo para empezar. El plazo de entrega de menos de 15 días comienza ahora. Te escribiremos por WhatsApp.');

  function texto(t, ayuda) { form.addTextItem().setTitle(t).setHelpText(ayuda || '').setRequired(true); }
  function parrafo(t, ayuda) { form.addParagraphTextItem().setTitle(t).setHelpText(ayuda || '').setRequired(true); }
  function opcion(t, ops, ayuda) {
    var it = form.addMultipleChoiceItem().setTitle(t).setHelpText(ayuda || '').setRequired(true);
    it.setChoiceValues(ops); it.showOtherOption(true);
  }
  function seccion(t, d) { form.addPageBreakItem().setTitle(t).setHelpText(d || ''); }

  // A. Negocio y marca
  form.addSectionHeaderItem().setTitle('A. Tu negocio y tu marca');
  opcion('Plan elegido', ['Esencial', 'Profesional']);
  texto('Nombre comercial exacto del salón', 'Tal como quieres que aparezca en la web.');
  texto('Dominio preferido', 'Ej.: soniabeautystudio.es. Danos 2 o 3 opciones por si el primero no está disponible.');
  texto('Teléfono y WhatsApp de contacto');
  texto('Correo electrónico donde quieres recibir las reservas');
  parrafo('Redes sociales (Instagram, Facebook, TikTok…)', 'Pega los enlaces o usuarios. Si no tienes, escribe "No tengo".');
  opcion('¿Tienes logo?', ['Sí, en buena calidad', 'Sí, pero en baja calidad', 'No, necesito uno']);
  parrafo('Colores y estilo que te gustan para la web', 'Ej.: elegante en rosa y dorado, natural en verdes, moderno en blanco y negro…');
  parrafo('Tu historia y experiencia', 'Años de experiencia, formación, especialidades y qué te diferencia. Lo usaremos en "Sobre mí".');
  opcion('¿Trabajas sola o con más profesionales?', ['Sola', 'Con 1 profesional más', 'Con 2 o más profesionales']);
  opcion('¿Se pueden atender dos clientas a la vez?', ['Sí', 'No', 'Solo en algunos servicios']);
  texto('Idioma adicional para la web (además de español e inglés)', 'Solo plan Profesional. Si elegiste Esencial escribe "No aplica".');

  // B. Agenda
  seccion('B. Agenda y citas', 'Con esto configuramos tu calendario de reservas.');
  texto('Número de WhatsApp desde el que se enviarán confirmaciones y recordatorios', 'Debe ser el número del salón. Lo conectaremos a WhatsApp Business de forma oficial.');
  opcion('¿Ese número ya usa la app WhatsApp Business?', ['Sí, WhatsApp Business', 'No, WhatsApp normal', 'No lo sé']);
  opcion('¿Cuándo quieres que se envíe el recordatorio de la cita?', ['24 horas antes', '12 horas antes', '3 horas antes', '24 horas y 3 horas antes']);
  opcion('¿Tienes una página de Facebook o cuenta de Meta Business para el salón?', ['Sí', 'No', 'No lo sé'], 'Meta la pide para activar los mensajes automáticos. Si no la tienes, la creamos contigo.');
  opcion('Antelación mínima para reservar online', ['1 hora', '2 horas', '12 horas', '24 horas']);
  opcion('Tiempo de preparación entre una cita y otra', ['Sin descanso', '5 minutos', '10 minutos', '15 minutos']);
  parrafo('Política de cancelación', '¿Con cuánta antelación se puede cancelar o cambiar una cita sin problema?');
  parrafo('¿Qué ocurre si una clienta no se presenta?', 'Ej.: se le avisa, no puede volver a reservar online, etc.');
  parrafo('Vacaciones, festivos o pausas', '¿Cierras al mediodía? ¿Qué días festivos o vacaciones debemos bloquear?');
  opcion('¿Dónde atiendes?', ['Solo en el salón', 'En el salón y a domicilio']);
  texto('¿Hay aparcamiento cerca? Indica cómo llegar', 'Lo mostraremos en la web y lo responderá el asistente.');
  form.addCheckboxItem().setTitle('Formas de pago que aceptas en el salón').setChoiceValues(['Efectivo', 'Tarjeta', 'Bizum', 'Transferencia']).setRequired(true);

  // C. Fichas del catálogo
  seccion('C. Fichas del catálogo – servicios sin procedimiento',
    'Para cada servicio indica: duración, qué se hace paso a paso y cuidados o contraindicaciones. Si ya no lo ofreces, escribe "No lo ofrezco".');
  var sinFicha = ['Cejas con hilo', 'Labios con hilo', 'Cara completa con hilo', 'Axilas con cera', 'Medio brazo con cera',
    'Brazos enteros con cera', 'Medias piernas con cera', 'Piernas enteras con cera', 'Ingles con cera (bikini)',
    'Ingles con cera (integral)', 'Lifting de pestañas', 'Laminado y diseño de cejas', 'Manicura caballero tradicional',
    'Manicura caballero semipermanente', 'Pedicura caballero clásica', 'Pedicura caballero semipermanente',
    'Manicura tradicional', 'Manicura semipermanente', 'Extensión de uñas (acrygel, gel, acrílico)',
    'Relleno acrílico / gel', 'Reconstruir o alargar uña rota (pie)'];
  sinFicha.forEach(function (s) {
    parrafo(s, 'Duración: ___ min · Pasos: ___ · Cuidados/contraindicaciones: ___');
  });

  seccion('C2. Duración de los demás servicios', 'Indica la duración aproximada y si quieres corregir algo de la descripción actual.');
  ['Spa de manos', 'Spa de pies', 'Maderoterapia facial', 'Maderoterapia corporal', 'Higiene facial',
   'Limpieza facial con dermaplaning', 'Higiene facial profunda (microdermoabrasión)', 'Higiene facial nutritiva (Dermapen)',
   'Manicura semipermanente dipping gel', 'Pedicuras express y completas', 'Retirada de esmalte y de acrílico/gel'
  ].forEach(function (s) { texto(s, 'Ej.: 45 min. Sin cambios / corregir: ___'); });
  texto('¿En qué categoría va la "Limpieza facial con dermaplaning"?', 'Ej.: Higiene facial');
  parrafo('¿Falta algún servicio en el catálogo o sobra alguno?', 'Si no, escribe "Está completo".');

  // D. Precios y extras
  seccion('D. Precios y extras');
  parrafo('Precio de decoraciones', 'Francesa, mano alzada, pedrería, efectos… ¿por uña o por mano?');
  parrafo('¿Las uñas acrílicas cambian de precio según el largo?', 'Corto / medio / largo y precio de cada uno.');
  parrafo('¿Cada cuánto recomiendas el relleno y la maderoterapia? ¿Ofreces bonos de sesiones?');
  opcion('¿Vendes productos o tarjetas regalo?', ['No', 'Productos', 'Tarjetas regalo', 'Ambos']);
  opcion('¿Quieres incluir el programa de fidelización?', ['Sí, con las reglas actuales (cada 5 manicuras parafina gratis, cada 5 pedicuras pedi spa gratis)', 'Sí, pero con otras reglas', 'No, por ahora no'], 'Es opcional. Si eliges otras reglas, escríbelas en "Otro".');
  parrafo('Promociones que quieres en la web al lanzarla', 'Incluye fecha de inicio y fin de cada una.');

  // E. Asistente IA
  seccion('E. Para tu asistente con IA', 'Esto es lo que hará que el asistente responda como tú.');
  parrafo('Las 10 preguntas que más te hacen tus clientas y cómo las respondes');
  parrafo('Servicios no recomendados en embarazo, diabetes, piel sensible, medicación u otros casos');
  parrafo('Recomendaciones antes y después de los tratamientos', 'Ej.: no maquillaje 24 h, evitar sol, no mojar, etc.');
  parrafo('Valida estas respuestas de ejemplo del asistente (corrige lo que no sea correcto)',
    '1) Relleno de acrílico cada 2–3 semanas. 2) El Dermapen se siente como un leve pinchazo, se adapta la profundidad. ' +
    '3) Maderoterapia: resultados progresivos tras varias sesiones. 4) El dermaplaning no hace crecer el vello más grueso.');
  opcion('Tono del asistente', ['Cercano y con emojis', 'Cercano sin emojis', 'Formal']);

  // F. Material y legal
  seccion('F. Material y datos legales');
  opcion('¿Cómo nos enviarás las fotos y vídeos?', ['Por WhatsApp', 'Por Google Drive', 'Por correo']);
  form.addCheckboxItem().setTitle('Material que ya tienes').setChoiceValues(
    ['Fotos del salón (interior y fachada)', 'Fotos de mis trabajos (antes/después)', 'Foto mía para "Sobre mí"',
     'Vídeos cortos (Reels/TikTok)', 'Reseñas o testimonios de clientas', 'Ninguno todavía']).setRequired(true);
  texto('Nombre o razón social del titular', 'Para el aviso legal de la web.');
  texto('NIF / NIE del titular', 'Obligatorio por ley (LSSI) para el aviso legal.');
  texto('Dirección fiscal (si es distinta a Plaza Mayor 3, Mondéjar)', 'Si es la misma escribe "La misma".');
  form.addCheckboxItem().setTitle('Confirmación').setChoiceValues(
    ['Confirmo que la información es correcta y autorizo su uso para crear mi web']).setRequired(true);

  Logger.log('Enlace para la clienta: ' + form.getPublishedUrl());
  Logger.log('Enlace corto: ' + form.shortenFormUrl(form.getPublishedUrl()));
  Logger.log('Editar formulario: ' + form.getEditUrl());
}
