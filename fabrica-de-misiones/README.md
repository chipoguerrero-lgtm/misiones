# Motor de misiones por equipos

**Fábrica de misiones · Designed and built by Chipo** (Lic. Cristóbal Guerrero Hernández, Universidad Politécnica de Santa Rosa JáuregUn motor web para que cualquier docente publique **misiones por equipos** sin programar, con el modelo de *Sustainability Mission UPSRJ*. La estructura de tres fases, los apoyos de inclusión y el documento académico ya están dentro del motor; tú solo aportas el contenido técnico de tu asignatura, y una IA (la que prefieras) arma la misión.

## Cómo funciona una misión

Cada equipo recibe un tema distinto (un lugar del campus, un caso, un proceso, un problema) y recorre tres fases. Cada fase se abre cuando el equipo completa la anterior.

| Fase | Qué hace el equipo | Qué aporta al documento |
|---|---|---|
| **1 · Introducción** | Ve su tema y la pista para empezar, toma una foto de evidencia con su descripción, describe lo que observa, formula una primera hipótesis y sus preguntas de investigación. | Exploración inicial y Figura 1. |
| **2 · Investigación** | Busca artículos (enlaces directos a Google Académico y SciELO con sus palabras clave), llena las fichas y escribe sus referencias APA 7 (el motor sugiere el formato), responde las preguntas guía, redacta la introducción, entrevista a un responsable y, si el docente lo activa, somete su investigación a un asistente de IA que actúa como árbitro. | Introducción, planteamiento del problema, revisión de la literatura, entrevista, declaración de uso de IA y referencias. |
| **3 · Presentación** | Escribe hallazgos, propuesta, conclusiones y reflexión; entrega el enlace a su infografía o presentación. | Hallazgos, propuesta y conclusiones. |

**Documento académico en PDF.** Con un botón, el equipo descarga todo en un documento con formato APA 7 de trabajo de estudiante: tamaño carta, márgenes de 2.54 cm, letra Arial/Helvetica de 12 puntos, interlineado doble, portada con integrantes, grupo, institución, asignatura, docente y fecha, encabezados APA, figura con nota, citas Autor (año), referencias en orden alfabético con sangría francesa y declaración de uso de IA. Si falta algo, se descarga marcado como BORRADOR.

**Inclusión.** Botón de versión simplificada, modo de baja visión con letra grande y alto contraste, compatibilidad con lector de pantalla, descripción obligatoria de la foto, respuestas opcionales en video (por ejemplo, en Lengua de Señas Mexicana).

**Cualquier IA.** Para diseñar la misión, el docente usa la IA que quiera. En la revisión de la fase 2, el equipo elige ChatGPT, Claude, Gemini, Copilot u otro.

**Cinco paletas de color.** UPSRJ, Montaña, Océano, Terracota y Ciruela. Se eligen en el Taller del docente y se fijan con una línea en `config.js`.

**Trabajo en varios dispositivos.** El avance se guarda en el navegador. Con *Guardar copia de nuestro avance* el equipo descarga un archivo que puede cargar en otro celular o computadora.

ra.

## Ponerlo en tu GitHub (15 minutos, una sola vez)

1. Crea una cuenta gratuita en <https://github.com> si no tienes.
2. Abre este repositorio y pulsa **Use this template → Create a new repository**. Ponle un nombre corto, por ejemplo `misiones`, déjalo **Public** y pulsa **Create repository**.
   *Si recibiste el motor como archivo .zip:* crea un repositorio vacío, pulsa **uploading an existing file** y arrastra todo el contenido de la carpeta descomprimida (no la carpeta misma).
3. En tu repositorio: **Settings → Pages → Branch: main / (root) → Save**. En uno o dos minutos tu sitio queda en `https://TU-USUARIO.github.io/misiones/`.
4. Abre `config.js`, pulsa el lápiz y escribe tu nombre, tu institución y los asistentes de IA que verán tus estudiantes. Guarda con **Commit changes**.
5. Abre `taller/`, pestaña **Apariencia**, elige tu paleta y pega la línea en `config.js`.
6. (Opcional) Conecta las entregas a tu hoja de Google: sigue `apps-script/LEEME.md`.

## Crear una misión con la Fábrica (sin programar)

Abre `https://TU-USUARIO.github.io/misiones/fabrica/`. La **Fábrica de misiones** te guía en cinco pasos:

1. **Clase y objetivo.** Asignatura, programa, profesión del grupo, contexto local, grupos, producto final y objetivo. Si el objetivo usa verbos que no se pueden observar («conocer», «comprender»), la fábrica te propone otros.
2. **Temas.** Una fila por equipo: nombre, pista, problema de partida y palabras de búsqueda.
3. **Fases y preguntas.** En cada fase marcas con casillas las preguntas del banco (agrupadas por tipo: observación, hipótesis, contexto local, causas y efectos, contraste, ética, propuesta, metacognición…), editas su texto, su versión simplificada y su encabezado en el PDF, y agregas las tuyas. Activas o no la foto, la entrevista, la revisión con IA y el número de artículos.
4. **Colores y estilo.** Cinco paletas y tres estilos de página (Cuaderno, Académico, Moderno).
5. **Tres propuestas.** La fábrica arma tres versiones con tus temas y preguntas —**Guiada**, **Equilibrada** y **Autónoma**— cada una con un diseño distinto que puedes cambiar. Las pruebas como estudiante, eliges una y descargas tu sitio completo en .zip (o solo la carpeta de la misión, si ya tienes un sitio).

**Afinar con IA.** En los pasos 2 y 3, el botón *Copiar instrucciones* prepara un mensaje con tu objetivo, tus temas y tu contenido técnico para pegarlo en cualquier asistente (ChatGPT, Claude, Gemini, Copilot…). Pegas su respuesta de vuelta y sus temas o preguntas aparecen como casillas nuevas. No hace falta ninguna llave ni cuenta de pago.

**Guardar el proyecto.** El avance se guarda en el navegador; con *Guardar proyecto* descargas un archivo para continuar en otra computadora.

## Crear una misión con el Taller (avanzado)

Abre `https://TU-USUARIO.github.io/misiones/taller/`. El **Taller del docente** te guía en cuatro pasos:

1. **Diseña con IA.** Copia el prompt diseñador y pégalo en tu asistente de IA junto con tu contenido técnico. La IA te hace preguntas, te propone temas y preguntas, y escribe el archivo `mision.json`.
2. **Revisa y prueba.** Pega el archivo. El taller revisa que funcione, que conserve las tres fases y que tenga los apoyos de inclusión, y te muestra la misión como la verá el equipo (incluido el PDF).
3. **Apariencia.** Elige una de las cinco paletas.
4. **Publica.** Descarga el archivo y súbelo a tu repositorio en una carpeta con el nombre de la misión, y agrégala a `catalogo.json`.

## Qué hay en cada carpeta

| Carpeta o archivo | Qué es | ¿Lo editas? |
|---|---|---|
| `config.js` | Tus datos, logos, asistentes de IA y la URL de entregas | Una vez |
| `catalogo.json` | Lista de misiones que aparecen en la portada | Cada misión nueva |
| `ejemplo-buenas-practicas/` | Sustainability Mission completa, como ejemplo | Puedes borrarla |
| `plantilla/` | Misión en blanco con la estructura y marcas `[…]` | Se copia |
| `fabrica/` | Fábrica de misiones: el asistente de cinco pasos | No |
| `taller/` | Taller del docente: pegar un mision.json hecho con IA, revisarlo y publicarlo | No |
| `ia/PROMPT-DISENADOR.md` | Instrucciones para que cualquier IA diseñe misiones | No (salvo que quieras ajustar los principios) |
| `motor/` | El motor (JavaScript, estilos, PDF y jsPDF en `vendor/`) | No |
| `apps-script/` | Receptor de entregas para Google Sheets | Se copia a script.google.com |
| `assets/` | Logos, firma y tipografía | Puedes cambiar los logos |

## Para quien sí programa

- `motor/mision.js` lee `mision.json` desde la carpeta de cada misión y la pinta; `motor/pdf.js` arma el documento APA con jsPDF (incluido en `motor/vendor/`, licencia MIT). Sin compilación ni dependencias externas.
- Las paletas están en `motor/mision.css` como variables CSS sobre `html[data-paleta]`.
- La especificación completa del archivo está en `ia/PROMPT-DISENADOR.md`.
- La foto se reduce a 1280 px y se guarda en el navegador; no se envía a la hoja de cálculo (va dentro del PDF).
- `taller/validar.js` funciona en el navegador y en Node.
- La fábrica empaqueta los archivos que lista `fabrica/archivos.json`. Si agregas archivos al motor, actualiza esa lista. El banco de preguntas está en `fabrica/banco.js`; se pueden agregar preguntas sin tocar nada más.
- Estilos de página: `html[data-estilo]` en `motor/mision.css` (`config.js › estilo`).

## Crédito

Basado en la Fábrica de misiones de la UPSRJ y en Sustainability Mission. Si lo reutilizas o lo adaptas, conserva el crédito del pie de página.
