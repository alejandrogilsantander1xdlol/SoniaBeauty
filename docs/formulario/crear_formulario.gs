/**
 * Crea el formulario "Sonia Beauty Studio – Datos para tu web" (versión simple).
 * Todas las preguntas son obligatorias. No exige cuenta de Google.
 * Uso: script.google.com > Nuevo proyecto > pegar este código > Ejecutar "crearFormulario".
 * Los enlaces aparecen en el Registro de ejecución.
 */
function crearFormulario() {
  var form = FormApp.create('Sonia Beauty Studio – Datos para tu web');
  form.setDescription(
    'Hola Sonia 👋 Con estas respuestas construimos tu web y tu agenda de citas. ' +
    'No hace falta devolver el documento de la propuesta: todo se responde aquí. ' +
    'Todas las preguntas son obligatorias; si algo no aplica, escribe "No aplica". Tiempo: unos 15–20 minutos.');
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setAllowResponseEdits(true);
  form.setProgressBar(true);
  try { form.setRequireLogin(false); } catch (e) { /* solo existe en cuentas de empresa */ }
  form.setConfirmationMessage('¡Gracias, Sonia! Ya tenemos todo para empezar. El plazo de entrega comienza ahora.');

  function texto(t, ayuda) { form.addTextItem().setTitle(t).setHelpText(ayuda || '').setRequired(true); }
  function parrafo(t, ayuda) { form.addParagraphTextItem().setTitle(t).setHelpText(ayuda || '').setRequired(true); }
  function opcion(t, ops, ayuda) {
    form.addMultipleChoiceItem().setTitle(t).setHelpText(ayuda || '').setChoiceValues(ops).showOtherOption(true).setRequired(true);
  }
  function seccion(t, d) { form.addPageBreakItem().setTitle(t).setHelpText(d || ''); }

  // 1. Datos básicos
  form.addSectionHeaderItem().setTitle('1. Datos básicos');
  opcion('Plan elegido', ['Esencial', 'Profesional']);
  texto('Nombre del salón tal como quieres que aparezca en la web');
  texto('Dominio preferido (2 o 3 opciones)', 'Ej.: soniabeautystudio.es / soniabeauty.es');
  texto('Teléfono / WhatsApp de contacto');
  texto('Correo donde quieres recibir los avisos de reservas');
  texto('Tu cuenta de Gmail para conectar Google Calendar', 'Cada cita reservada en la web aparecerá sola en este calendario.');
  parrafo('Redes sociales', 'Enlaces o usuarios de Instagram, Facebook, TikTok… Si no tienes, escribe "No tengo".');
  opcion('¿Tienes logo?', ['Sí', 'No, necesito uno']);
  parrafo('Cuéntanos sobre ti y el estilo que te gusta', 'Tu experiencia y qué te diferencia (para "Sobre mí"), y los colores o estilo que te gustan.');

  // 2. Agenda
  seccion('2. Agenda y citas');
  opcion('Antelación mínima para reservar online', ['1 hora', '2 horas', '24 horas']);
  opcion('Tiempo entre una cita y otra', ['Sin descanso', '10 minutos', '15 minutos']);
  opcion('¿Cuándo enviamos el recordatorio de la cita?', ['24 horas antes', '3 horas antes', '24 h y 3 h antes']);
  parrafo('Cancelaciones y ausencias', '¿Con cuánta antelación se puede cancelar? ¿Qué pasa si una clienta no se presenta?');
  parrafo('Pausas, festivos y vacaciones', '¿Cierras al mediodía? ¿Qué días debemos bloquear?');
  form.addCheckboxItem().setTitle('Formas de pago en el salón').setChoiceValues(['Efectivo', 'Tarjeta', 'Bizum']).setRequired(true);

  // 3. Servicios
  seccion('3. Tus servicios');
  parrafo('Duración de cada servicio',
    'Escríbelo en una lista, por ejemplo: Manicura semipermanente 45 min · Pedicura completa 60 min · Cejas con hilo 15 min…');
  parrafo('Explica brevemente estos servicios (pasos y cuidados)',
    'Depilaciones con cera e hilo, lifting de pestañas, laminado de cejas, manicura/pedicura caballero, manicura tradicional y semipermanente, ' +
    'extensión y relleno de uñas, reconstrucción de uña. Puedes responder en bloque, por ejemplo: "Depilación con cera: limpieza, cera tibia, retirada y aceite calmante; evitar sol 24 h".');
  parrafo('Precios extra', 'Decoraciones (francesa, mano alzada, pedrería…) y si las uñas cambian de precio según el largo.');
  parrafo('Promociones para el lanzamiento de la web', 'Con fecha de inicio y fin. Si no quieres ninguna, escribe "Ninguna".');
  opcion('¿Quieres el programa de fidelización? (ej.: cada 5 manicuras, parafina gratis)', ['Sí, con esas reglas', 'Sí, con otras reglas', 'No']);
  parrafo('¿Falta o sobra algún servicio en tu catálogo?', 'Si está todo bien, escribe "Está completo".');

  // 4. Preguntas de tus clientas
  seccion('4. Preguntas de tus clientas', 'Las usamos en la sección de preguntas frecuentes y, en el plan Profesional, en el asistente con IA.');
  parrafo('Las preguntas que más te hacen y cómo las respondes');
  parrafo('Contraindicaciones y cuidados', '¿Qué servicios no recomiendas en embarazo, diabetes, piel sensible…? ¿Qué cuidados das antes y después?');

  // 5. WhatsApp Business (solo Profesional)
  seccion('5. WhatsApp Business (solo plan Profesional)', 'Si elegiste el plan Esencial, responde "No aplica".');
  texto('Número del salón para enviar recordatorios por WhatsApp');
  opcion('¿Tienes página de Facebook o cuenta de Meta Business?', ['Sí', 'No', 'No lo sé', 'No aplica (plan Esencial)'],
    'Meta la pide para activar los mensajes. Si no la tienes, la creamos contigo.');

  // 6. Material y datos legales
  seccion('6. Fotos y datos legales');
  opcion('¿Cómo nos enviarás fotos y vídeos de tu salón y tus trabajos?', ['Por WhatsApp', 'Por Google Drive', 'Por correo']);
  parrafo('Titular del negocio para el aviso legal', 'Nombre completo o razón social, NIF/NIE y dirección fiscal.');
  form.addCheckboxItem().setTitle('Confirmación')
    .setChoiceValues(['Confirmo que la información es correcta y autorizo su uso para crear mi web']).setRequired(true);

  Logger.log('Enlace para la clienta: ' + form.getPublishedUrl());
  Logger.log('Enlace corto: ' + form.shortenFormUrl(form.getPublishedUrl()));
  Logger.log('Editar formulario: ' + form.getEditUrl());
}
