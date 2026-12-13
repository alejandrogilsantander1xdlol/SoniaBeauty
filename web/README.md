# Web de Sonia Beauty Studio · maqueta navegable (fase 1)

Web en Next.js, exportada como estática, en español e inglés (`/es/` y `/en/`).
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

- Portada, pilares, 7 categorías con foto, carta de precios por pestañas (37 servicios), Sobre mí, tarjeta de fidelidad, **testimonios** (de ejemplo), cómo reservar, visítanos, preguntas frecuentes, cierre y pie con avisos legales.
- Reserva en 4 pasos (`/es/reservar/`): servicio → día y hora → datos → confirmación. **Simulada**: respeta lunes–sábado 10:00–20:00, antelación mínima de 1 h, sin descanso entre citas y festivos cerrados, pero no envía nada.
- Asistente flotante (ES/EN) con respuestas fijas. En la versión final responde con IA.
- SEO/GEO: metadatos por idioma, `hreflang`, datos estructurados `BeautySalon` y `FAQPage`.

## Dónde se cambia cada cosa

- Datos del negocio, servicios, precios, duraciones y testimonios: `lib/data.ts`
- Textos en ES/EN: `lib/i18n.ts`
- Estilos y colores: `app/globals.css`
- Imágenes: `public/img/` (generadas con IA; se sustituyen por fotos reales del salón)

## Pendiente para la fase 2

Reservas reales con Google Calendar, panel de control, asistente con IA, recordatorios por correo y WhatsApp Business, reseñas reales de Google y fotos reales.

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
