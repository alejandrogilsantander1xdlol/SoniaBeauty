# Videos explicativos

Videos verticales (1080×1920, 30 fps) hechos con HTML animado, capturados con Playwright y montados con ffmpeg.

- `docs/videos/Video_1_Clientes.mp4`: cómo reserva una clienta (44 s). Incluye que cada profesional tiene su agenda: una hora ocupada por otra clienta puede seguir libre para tu servicio.
- `docs/videos/Video_2_Sonia.mp4`: cómo maneja Sonia su web, sus dos agendas (la suya y la de su compañera), correos y panel (unos 3 min).

## Piezas
- `audio/lines.json`: guion de la voz por frases. `audio/tts.py` genera la voz (ElevenLabs en FAL, voz «Charlotte», español) con marcas de tiempo por palabra.
- `build_tl.py`: `python3 build_tl.py v1 [recorte_pausas]` rehace `stage/tl_v1.js` (tiempos de cada frase y palabra) desde las voces de `audio/voz`, manteniendo las pausas del montaje anterior. Hay que ejecutarlo después de cambiar o añadir frases.
- `audio_gen.py`: música de fondo y efectos (FAL). Los audios ya generados están en `audio/voz`, `audio/musica` y `audio/efectos`.
- `capture.js` y `capture2.js`: capturas de la web real en un iPhone simulado (con `npx serve out -l 4329` en `web/`). El calendario se simula: no se crean citas reales.
- `stage/`: escenas (`v1.html`, `v2.html`), motor de animación (`engine.js`) y estilos con los colores y fuentes de la web.
- `render.js`: `node render.js stage/v1.html frames1 30 6` saca los fotogramas.
- `mix.py`: `python3 mix.py v1 frames1 salida.mp4 audio/musica/m1.mp3 0.13` mezcla voz, efectos y música (la música baja sola cuando habla la voz) y crea el MP4.
