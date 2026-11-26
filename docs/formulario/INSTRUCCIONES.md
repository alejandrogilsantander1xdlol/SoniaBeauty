# Crear el formulario de Google (2 minutos)

1. Entra en https://script.google.com con la cuenta de Google del equipo y pulsa **Nuevo proyecto**.
2. Borra el contenido y pega todo el archivo `crear_formulario.gs`.
3. Pulsa **Guardar** y luego **Ejecutar** (función `crearFormulario`). Acepta los permisos que pide Google.
4. Abre **Registro de ejecución**: verás el *Enlace para la clienta*, el *Enlace corto* y el enlace para *Editar*.
5. Comprueba el formulario (todas las preguntas son obligatorias) y pásale el enlace corto a Claude para insertarlo en el Word.

Las respuestas se ven en la pestaña **Respuestas** del formulario (se pueden pasar a una hoja de cálculo).

Para regenerar el Word con el enlace:

```bash
FORM_URL="https://forms.gle/XXXX" node docs/generador/generar_propuesta.js
```
