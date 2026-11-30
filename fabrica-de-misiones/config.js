/* ============================================================
   CONFIGURACIÓN DE TU SITIO DE MISIONES
   Es el único archivo técnico que editas una vez. Después solo agregas misiones.
   ============================================================ */
window.MISIONES_CONFIG = {

  // Título y presentación de la portada
  tituloSitio: 'Misiones por equipos',
  presentacion: 'Misiones por equipos en tres fases: introducción, investigación y presentación. Elige la misión que te indicó tu docente.',

  // Tus datos (aparecen al pie de cada misión)
  docente: 'Lic. Cristóbal Guerrero Hernández',
  institucion: 'Universidad Politécnica de Santa Rosa Jáuregui',

  // Logotipos (rutas dentro de la carpeta assets/). Deja [] si no quieres logos.
  logos: [
    { src: 'assets/logo_upsrj.png', alt: 'Universidad Politécnica de Santa Rosa Jáuregui' },
    { src: 'assets/logo_iehl.png', alt: 'IEHL · Integral Education for Higher Learning' }
  ],
  firma: { src: 'assets/firma_designed_by_chipo.png', alt: 'Motor diseñado por Chipo' },

  // Paleta de colores: 'upsrj', 'montana', 'oceano', 'terracota' o 'ciruela'.
  // Puedes verlas todas en el Taller del docente (pestaña «Apariencia»).
  paleta: 'upsrj',

  // Estilo de página: 'cuaderno' (títulos manuscritos), 'academico' (serifa, sobrio) o 'moderno'.
  estilo: 'cuaderno',

  // Idioma de la interfaz: 'es' o 'en' (cada misión puede cambiarlo con "idioma")
  idioma: 'es',

  // Asistentes de IA que verá el alumno, en este orden.
  // Disponibles: 'chatgpt', 'claude', 'gemini', 'copilot', 'deepseek', 'meta'.
  // También puedes agregar uno propio: { nombre: 'Mi IA', url: 'https://…', compartir: 'menú … → Copiar enlace' }
  plataformasIA: ['chatgpt', 'claude', 'gemini', 'copilot'],
  permitirOtraIA: true,   // agrega la opción «Otro asistente»

  // URL de tu aplicación web de Apps Script (termina en /exec). Ver apps-script/LEEME.md.
  // Mientras esté vacía, las misiones funcionan en MODO DE PRUEBA: nada se envía.
  API_URL: ''
};
