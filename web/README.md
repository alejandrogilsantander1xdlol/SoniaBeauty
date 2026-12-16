# Web de Sonia Beauty Studio · maqueta navegable (fase 1)

Web en Next.js, exportada como estática, en español, inglés, catalán y gallego (`/es/`, `/en/`, `/ca/`, `/gl/`). Las traducciones al catalán y al gallego conviene que las revise una persona nativa.
Sigue la identidad de los mockups: logo vectorizado, paleta *Golden Sandstone / Amber Tresses / Silken Dune / Champagne Veil / Ivory Whisper* + marrón del logo `#362412`, tipografías Cormorant Garamond (titulares), Jost (texto y etiquetas espaciadas) y Pinyon Script (acentos).

## Ver la web

```bash
cd web
npm install
npm run dev        # http://localhost:3000/es/
```

Versión publicable (carpeta `out/`, se sube a cualquier hosting):

```bash
npm run build
```

## Qué incluye

- Portada, pilares, 7 categorías con foto, carta de precios por pestañas (37 servicios), Sobre mí, tarjeta de fidelidad, cómo reservar, visítanos, preguntas frecuentes, cierre y pie con avisos legales.
- Reserva en 4 pasos (`/es/reservar/`): servicios → día y hora → datos → confirmación. Se pueden marcar **varios servicios**: se suman duración y precio, solo se ofrecen horas en las que cabe la duración total y, al elegir una, se marcan las siguientes que ocupa la cita. **Simulada**: respeta lunes–sábado 10:00–20:00, antelación mínima de 1 h, sin descanso entre citas y festivos cerrados, pero no envía nada.
- **Opiniones**: la sección está oculta mientras `testimonials` (en `lib/data.ts`) esté vacío. Se añaden ahí las reseñas reales de Google y la sección y el enlace del menú aparecen solos.
- «Resuelve tus dudas» (botón flotante, 4 idiomas), solo con botones: la clienta elige un servicio, toca su duda (dolor, alergias, embarazo, diabetes, cuidados, duración…) y tras la respuesta elige «Entendido» o «Necesito más información», que abre WhatsApp con la duda ya escrita. En los casos delicados (`w: true`) el botón de WhatsApp sale directamente. Preguntas y respuestas en `lib/assistant.ts`; `{p:id}` y `{m:id}` se sustituyen por el precio y la duración del servicio.
- SEO/GEO: metadatos por idioma, `hreflang`, datos estructurados `BeautySalon` y `FAQPage`.

## Dónde se cambia cada cosa

- Datos del negocio, servicios, precios, duraciones y opiniones: `lib/data.ts`
- Textos en ES/EN/CA/GL: `lib/i18n.ts`
- Preguntas del asistente: `lib/assistant.ts`
- Estilos y colores: `app/globals.css`
- Imágenes: `public/img/` (generadas con IA; se sustituyen por fotos reales del salón)

## Reservas reales (Google Calendar)

La reserva se conecta al Google Calendar de Sonia mediante un script de Google (Apps Script) que vive en su cuenta:

- El programa está en `docs/google-calendar/Codigo.gs`. Se genera desde `lib/data.ts` con `node herramientas/google-calendar/generar.mjs`, para que servicios, duraciones, precios, horario y festivos coincidan siempre con la web.
- Los pasos para instalarlo en la cuenta de Sonia están en `docs/google-calendar/INSTRUCCIONES.md`.
- La URL del script (termina en `/exec`) se pone en `site.booking.calendarUrl` de `lib/data.ts`.
  - Si está vacía, la reserva funciona como maqueta: no envía nada y todas las horas salen libres.
  - Con la URL, la web lee las horas ocupadas y el script vuelve a comprobar el hueco antes de crear el evento. El evento invita a la clienta por correo.
- Recordatorios por correo a la clienta 24 h y 3 h antes, en su idioma: función `enviarRecordatorios`, programada cada 15 minutos al ejecutar `configurar` una vez en la cuenta de Sonia. Los de WhatsApp los envía Sonia a mano.
- Aviso a Sonia por correo en cada reserva. La invitación a la clienta incluye la hora de España.

## Panel de Sonia (hoja de Google)

Sonia edita servicios (precio, duración, visible, nuevos), horario por día, días cerrados y un aviso de portada en una hoja de Google de su cuenta. La crea la función `crearPanel` del script (`herramientas/google-calendar/panel.js`, que se añade a `Codigo.gs` al generarlo).

- El script sirve el contenido en `GET ?action=content` (caché de 30 s) y traduce solo, con Google Translate, lo que falte en inglés, catalán y gallego, escribiéndolo en la hoja para que Sonia pueda corregirlo.
- La web se publica con los valores de `lib/data.ts` (lo que ve Google y lo que se muestra si la hoja falla) y, al abrirse, aplica el contenido de la hoja (`components/SiteContent.tsx`). Lo que llega se valida; un dato raro se descarta.
- La reserva y el script usan los mismos datos: servicios ocultos no se pueden reservar y el horario se comprueba por día.

## Pendiente para la fase 2

Panel de control, recordatorios automáticos por WhatsApp Business (hoy los envía Sonia a mano), reseñas reales de Google y fotos reales.

## Publicación (Vercel)

- Enlace provisional: https://sonia-beauty-studio.vercel.app (proyecto `sonia-beauty-studio`).
- Se publica la carpeta `out/` ya compilada (web estática):
  ```bash
  npx next build
  mkdir -p /tmp/sonia-beauty-studio && cp -r out/. /tmp/sonia-beauty-studio/
  cd /tmp/sonia-beauty-studio && npx vercel deploy --prod --yes
  ```
  La carpeta debe llamarse `sonia-beauty-studio` para que actualice el mismo proyecto.
- Mientras sea versión de revisión, `hideFromSearch = true` en `lib/data.ts` (Google no la indexa).
  Al publicar la versión final: ponerlo en `false`, conectar el dominio el dominio en Vercel (si se compra), cambiar `domain` en `lib/data.ts` y volver a publicar.
