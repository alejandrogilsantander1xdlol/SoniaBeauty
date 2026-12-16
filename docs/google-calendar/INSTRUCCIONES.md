# Conectar la web con el Google Calendar de Sonia

Tiempo: unos 10 minutos. Hazlo desde un **ordenador** (no desde el móvil).

Necesitas los dos archivos de esta carpeta:

- `Codigo.gs`: el programa.
- `appsscript.json`: la configuración (zona horaria de Madrid y permisos).

Qué conseguimos:

- Cada reserva de la web se apunta en el calendario de Sonia, con el nombre, el teléfono, el correo, los servicios, el precio total y las notas de la clienta.
- La clienta recibe una invitación por correo, enviada desde el Gmail de Sonia.
- La web solo ofrece horas libres según el calendario de Sonia. Cuenta también lo que ella apunte a mano.
- La clienta recibe un **correo de recordatorio 24 h antes y otro 3 h antes** de la cita, en su idioma, desde el Gmail de Sonia. Los recordatorios por WhatsApp los sigue enviando Sonia a mano.

> Si Google te muestra los botones en inglés, el nombre en inglés va entre paréntesis.

---

## 1. Entrar en la cuenta de Google de Sonia

1. Abre el navegador e inicia sesión con la cuenta de Google **en la que Sonia usa su calendario**.
2. Comprueba en **calendar.google.com** que ves su calendario.
3. Si en ese navegador hay más cuentas de Google abiertas, usa mejor una **ventana de incógnito** con solo la de Sonia. Así no se mezclan las cuentas.

## 2. Crear el proyecto

1. Entra en **script.google.com**.
2. Pulsa **«Nuevo proyecto»** (*New project*).
3. Arriba a la izquierda pone «Proyecto sin título». Pulsa encima y escribe: **Reservas web Sonia**.

## 3. Pegar el programa

1. A la izquierda está abierto el archivo **Código.gs** con unas líneas de ejemplo. **Bórralas todas**.
2. Abre el archivo `Codigo.gs` que te envié, copia **todo** su contenido y pégalo ahí.
3. Pulsa el icono del disquete (**Guardar**) o Ctrl + S.

## 4. Pegar la configuración

1. A la izquierda, pulsa la rueda dentada: **«Configuración del proyecto»** (*Project Settings*).
2. Marca la casilla **«Mostrar el archivo de manifiesto "appsscript.json" en el editor»**.
3. Vuelve al **Editor**: es el icono `< >` de la izquierda.
4. Abre el archivo **appsscript.json**, borra lo que tiene y pega el contenido del `appsscript.json` que te envié.
5. **Guardar**.

## 5. Dar permiso (solo la primera vez)

1. Arriba, en el desplegable de funciones, elige **configurar** y pulsa **«Ejecutar»** (*Run*).
2. Sale «Se necesita autorización». Pulsa **«Revisar permisos»** y elige la cuenta de Sonia.
3. Puede salir **«Google no ha verificado esta aplicación»**. Es normal, porque el programa es de la propia Sonia y no está publicado para nadie más:
   - pulsa **«Configuración avanzada»** (*Advanced*);
   - después, **«Ir a Reservas web Sonia (no seguro)»**;
   - después, **«Permitir»** (*Allow*).
   Google pide tres permisos: ver y editar su calendario, **enviar correos en su nombre** (para los recordatorios) y **ejecutarse solo** cada 15 minutos (para revisar qué recordatorios tocan).
4. Abajo, en el «Registro de ejecución», deben aparecer dos líneas:
   - «Recordatorios programados cada 15 minutos.»
   - una que empieza por `{"ok":true`, que significa que ya lee el calendario.
5. Para comprobar que quedó programado: a la izquierda, pulsa el reloj **«Activadores»** (*Triggers*). Debe haber uno de **enviarRecordatorios**, «Basado en tiempo», cada 15 minutos.

## 6. Publicarlo como aplicación web

1. Arriba a la derecha pulsa **«Implementar»** (*Deploy*) y luego **«Nueva implementación»** (*New deployment*).
2. Junto a «Seleccionar tipo», pulsa la rueda dentada y elige **«Aplicación web»** (*Web app*).
3. Rellena:
   - **Descripción:** Web.
   - **Ejecutar como** (*Execute as*): **Yo** (aparece el correo de Sonia).
   - **Quién tiene acceso** (*Who has access*): **Cualquier usuario** (*Anyone*).
     ⚠️ No elijas «Cualquier usuario con cuenta de Google». Si no, las clientas no podrán reservar.
4. Pulsa **«Implementar»** (*Deploy*). Si vuelve a pedir permisos, repite lo del paso 5.
5. Copia la **«URL de la aplicación web»** (*Web app URL*). Es larga y termina en **`/exec`**.

## 7. Enviarme la URL

Pégame la URL en el chat. No es una contraseña: solo sirve para pedir horas libres y crear citas, y el programa revisa cada reserva antes de apuntarla.

Con la URL, yo hago esto:

1. La conecto a la web y la vuelvo a publicar.
2. Compruebo que la web lee bien las horas ocupadas.
3. Te pido que hagas **una reserva de prueba con tu propio correo**. Después la borras del calendario de Sonia.

---

## Aviso a Sonia por correo en cada reserva

Con cada reserva, Sonia recibe un correo en su Gmail con la clienta, el teléfono, el correo, los servicios, la fecha y hora, el total y las notas. La invitación a la clienta incluye la fecha y la hora con «(hora de España)».

Para probarlo: en el editor, elegir la función **probarAviso** → **Ejecutar**. Le llega a Sonia un correo de ejemplo.

---

## Sonia y su compañera: dos agendas

Sonia trabaja con una compañera. Cada una tiene su propio calendario, así una cita de una **no ocupa** la agenda de la otra.

| Servicio | Lo hace |
|---|---|
| Manicura, spa de manos | la compañera |
| Pedicura, spa de pies | la que esté libre (primero la compañera) |
| Depilación, cejas y pestañas, maderoterapia, facial | Sonia |

Ejemplo: si a las 14:00 hay una manicura, a las 14:00 se puede reservar un facial con Sonia.

- El calendario de la compañera se llama **«Compañera · Sonia Beauty Studio»** y está **dentro de la cuenta de Google de Sonia**. Sonia ve los dos calendarios a la vez, cada uno de un color.
- Si una clienta reserva servicios de las dos (por ejemplo pedicura + facial), van seguidos y se crea una cita en cada calendario. La clienta recibe una invitación por cada parte; los recordatorios le llegan una sola vez.
- El correo «Nueva reserva» a Sonia dice quién hace cada servicio.
- Mientras no exista el calendario de la compañera, todo funciona como antes (todo va al calendario de Sonia).

**Activarlo (una sola vez, unos 5 minutos):**

1. En script.google.com, abrir **Reservas web Sonia**, pegar el `Codigo.gs` nuevo (borrar todo y pegar) y pulsar **Guardar**. El `appsscript.json` no cambia.
2. En el desplegable de funciones elegir **configurar** → **Ejecutar**. En el registro sale «Calendario de la compañera creado: «Compañera · Sonia Beauty Studio»».
3. **Implementar → Gestionar implementaciones → lápiz → Nueva versión → Implementar.**
4. **Compartir el calendario con la compañera** (en el ordenador): en **calendar.google.com**, a la izquierda, pasar el ratón por «Compañera · Sonia Beauty Studio» → **⋮** → **«Configuración y uso compartido»** → **«Compartir con determinadas personas»** → **«Añadir personas»** → escribir el Gmail de la compañera → permiso **«Hacer cambios en eventos»** → **Enviar**. Ella lo verá en la app de Google Calendar de su móvil.

**En el día a día:**

- **Vacaciones o médico de Sonia:** evento en el calendario de **Sonia**. Solo bloquea sus servicios.
- **Vacaciones o médico de la compañera:** evento en el calendario **«Compañera»** (lo puede crear ella desde su móvil). Solo bloquea manos (y pies, si Sonia también está ocupada).
- **El estudio cierra** (festivo): en el panel, pestaña **Días cerrados**. Cierra para las dos.
- **No borrar ni dejar de compartir el calendario «Compañera»** sin avisarnos. Se puede cambiar su nombre o su color sin problema.

---

## Panel de Sonia (hoja de Google para editar la web)

Con el panel, Sonia cambia ella sola, desde el móvil o el ordenador:

- **Servicios:** precio, duración, ocultar o añadir servicios (se traducen solos al inglés, catalán y gallego).
- **Horario** de cada día de la semana.
- **Días cerrados:** festivos y vacaciones.
- **Aviso:** una franja arriba de la web («Cerrado del 24 al 26», «−20 % en pedicura»…).

Los cambios se ven en la web en menos de un minuto. La reserva, los correos y los recordatorios usan los mismos datos.

**Crear el panel (una sola vez):**

1. Pegar el `Codigo.gs` y el `appsscript.json` nuevos y **Guardar**.
2. En el desplegable de funciones elegir **crearPanel** → **Ejecutar**. Google pide un permiso nuevo («Ver, editar, crear y eliminar tus hojas de cálculo»): aceptar igual que antes.
3. En el registro sale «Panel creado. Ábrelo aquí: https://docs.google.com/…». Ese enlace es el panel (también aparece en Google Drive de Sonia como «Sonia Beauty Studio · Panel de la web»).
4. **Implementar → Gestionar implementaciones → lápiz → Nueva versión → Implementar.**

**Comprobar:** función **probarPanel** → Ejecutar. El registro resume lo que la web está leyendo y avisa si alguna fila tiene un error.

La primera pestaña de la hoja («Cómo usar») explica cada parte a Sonia.

---

## Para Sonia, en el día a día

- **Bloquear un día** (vacaciones, médico…): crea en su calendario un evento de **todo el día**. La web no ofrecerá sus servicios ese día (los de la compañera, sí). Para cerrar el estudio entero, usa el panel (Días cerrados).
- **Bloquear unas horas:** crea un evento normal a esas horas.
- **Cancelar una cita:** borra el evento del calendario. Google avisa a la clienta por correo. Si la reserva tenía servicios de las dos, borra la cita en los dos calendarios.
- **Cambiar una cita de hora:** mueve el evento. Google avisa a la clienta del cambio.
- Si Sonia **rechaza** una invitación en su calendario, ese hueco vuelve a quedar libre.
- Los **recordatorios por correo** solo se envían para las citas reservadas desde la web. Si la clienta rechaza la invitación, no se le envían. Si Sonia borra la cita, tampoco.
- Gmail permite unos 100 correos automáticos al día en una cuenta normal: de sobra para los recordatorios.

## Si se cambia algo que no está en el panel (textos, fotos, categorías)

1. Se cambian en la web (`web/lib/data.ts`).
2. Se vuelve a generar el programa con `node herramientas/google-calendar/generar.mjs`.
3. En script.google.com, se pega el nuevo `Codigo.gs` y se pulsa **Guardar**. Si el `appsscript.json` también cambió, se pega igual.
4. Se pulsa **«Implementar» → «Gestionar implementaciones»**, luego el **lápiz** (Editar), y en **«Versión»** se elige **«Nueva versión»** antes de pulsar **«Implementar»**.

La URL no cambia, así que en la web no hay que tocar nada más.
