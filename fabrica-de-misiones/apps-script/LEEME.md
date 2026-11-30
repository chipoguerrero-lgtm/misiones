# Conectar las entregas a tu hoja de Google (opcional, 10 minutos)

Sin este paso las misiones funcionan en **modo de prueba**: el estudiante trabaja y su avance se guarda en su navegador, pero a ti no te llega nada. Con este paso, cada envío llega como una fila a una hoja de cálculo de tu Drive.

1. Entra a <https://script.google.com> con tu cuenta institucional y pulsa **Proyecto nuevo**. Ponle de nombre *Misiones por equipos*.
2. Borra lo que trae el editor y pega todo el contenido de `Codigo.gs`. Guarda (icono del disco).
3. En la lista de funciones de arriba elige **instalar** y pulsa **Ejecutar**. Acepta los permisos (Google avisa que la aplicación no está verificada porque la creaste tú: **Configuración avanzada → Ir a Misiones por equipos**). Se crea en tu Drive la hoja *Misiones por equipos – Envíos*.
4. Pulsa **Implementar → Nueva implementación**. En el engrane elige **Aplicación web**. Ejecutar como: **Yo**. Quién tiene acceso: **Cualquier usuario**. Pulsa **Implementar**.
5. Copia la URL que termina en `/exec` y pégala en `config.js` de tu repositorio, en `API_URL: ''` (entre las comillas). Guarda con **Commit changes**.
6. Para comprobar: abre una misión, elige grupo y equipo, escribe un integrante, completa la fase 1 y envía la fase 1. Debe aparecer una pestaña con el `id` de la misión en tu hoja.

**Pasos opcionales.** Si una misión declara `opcionales` (por ejemplo, un examen con IA que quieres encender solo algunos días), abre el script, edita los tres valores de la función `activarOpcional` y ejecútala.

**Si cambias el código** después de implementarlo: **Implementar → Gestionar implementaciones → lápiz → Versión: nueva**. La URL no cambia.
