/* Validador de misiones por equipos · Fábrica de misiones · Designed and built by Chipo
   validarMision(texto) → { mision, errores: [], avisos: [] }
   Errores: impiden que la misión funcione. Avisos: falta algo de la estructura o de la inclusión. */
(function (raiz) {
  'use strict';
  var TIPOS = ['text', 'textarea', 'radio', 'select', 'columnas', 'palabras', 'lista'];
  var FASES = [['introduccion', 'Fase 1 · introducción'], ['investigacion', 'Fase 2 · investigación'], ['presentacion', 'Fase 3 · presentación']];
  var ESPECIALES = ['_equipo', '_foto', 'articulos', 'entrevista', 'intro_texto', 'producto_final'];
  var PRODUCTOS = ['infografía', 'cartel', 'presentación', 'video', 'reporte técnico'];
  var PALETAS = ['upsrj', 'montana', 'oceano', 'terracota', 'ciruela'];

  function validarMision(texto) {
    var E = [], A = [], m;
    try { m = JSON.parse(texto); }
    catch (e) {
      var msg = String(e.message || e), pos = (msg.match(/position (\d+)/) || [])[1];
      var lin = pos ? ' (cerca de la línea ' + texto.slice(0, +pos).split('\n').length + ')' : '';
      E.push('El texto no es un JSON válido' + lin + '. Revisa comas, comillas y llaves. Detalle técnico: ' + msg);
      return { mision: null, errores: E, avisos: A };
    }
    if (!m || typeof m !== 'object' || Array.isArray(m)) { E.push('El archivo debe empezar con { y terminar con }.'); return { mision: null, errores: E, avisos: A }; }

    if (!m.id) E.push('Falta «id» (el nombre corto de la carpeta).');
    else if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(m.id)) E.push('«id» debe ir en minúsculas, sin acentos ni espacios, con guiones: «' + m.id + '».');
    ['titulo', 'asignatura', 'lead'].forEach(function (k) { if (!m[k]) E.push('Falta «' + k + '».'); });
    if (!m.programa) A.push('Falta «programa».');
    if (!m.descripcion) A.push('Falta «descripcion» (la línea de la tarjeta en la portada).');
    if (m.lead && !m.leadSimple) A.push('Inclusión: falta «leadSimple».');
    if (m.idioma && ['es', 'en'].indexOf(m.idioma) < 0) E.push('«idioma» debe ser "es" o "en".');
    if (m.grupos && !Array.isArray(m.grupos)) E.push('«grupos» debe ser una lista: ["GRUPO 1", "GRUPO 2"].');
    if (m.paleta && PALETAS.indexOf(m.paleta) < 0) A.push('«paleta» no se usa en mision.json; la paleta se elige en config.js.');
    if (m.equipo && !(m.equipo.max >= (m.equipo.min || 1))) E.push('«equipo» necesita «max» mayor o igual que «min».');

    // temas
    if (!Array.isArray(m.temas) || !m.temas.length) E.push('Falta «temas»: la lista de temas, uno por equipo.');
    else {
      var ids = {};
      m.temas.forEach(function (t, i) {
        var d = 'Tema ' + (i + 1);
        if (!t.id) E.push(d + ': falta «id».'); else if (!/^[a-z0-9-]+$/.test(t.id)) E.push(d + ': el «id» «' + t.id + '» debe ir en minúsculas, sin acentos, con guiones.'); else if (ids[t.id]) E.push('El tema «' + t.id + '» se repite.'); ids[t.id] = 1;
        if (!t.nombre) E.push(d + ': falta «nombre».');
        if (!t.problema) A.push(d + (t.nombre ? ' («' + t.nombre + '»)' : '') + ': falta «problema», el punto de partida de la investigación.');
        if (!t.buscar) A.push(d + (t.nombre ? ' («' + t.nombre + '»)' : '') + ': falta «buscar», las palabras para los buscadores académicos.');
      });
    }

    if (!m.fases || typeof m.fases !== 'object') { E.push('Falta «fases» con introduccion, investigacion y presentacion.'); return { mision: m, errores: E, avisos: A }; }
    Object.keys(m.fases).forEach(function (k) { if (!FASES.some(function (f) { return f[0] === k; })) E.push('«fases» tiene una fase desconocida: «' + k + '». Solo existen introduccion, investigacion y presentacion.'); });

    var claves = {}, dup = {};
    function reg(k) { if (claves[k]) dup[k] = 1; claves[k] = 1; }
    function campo(c, d) {
      if (!c || TIPOS.indexOf(c.tipo) < 0) { E.push(d + ': el campo «' + ((c && (c.k || c.label)) || '?') + '» tiene un tipo desconocido «' + (c && c.tipo) + '». Usa: ' + TIPOS.join(', ') + '.'); return; }
      if (c.tipo === 'columnas') { (c.campos || []).forEach(function (x) { campo(x, d); }); return; }
      if (!c.k) { E.push(d + ': un campo «' + c.tipo + '» no tiene clave «k».'); return; }
      if (!/^[a-z0-9_]+$/.test(c.k)) E.push(d + ': la clave «' + c.k + '» solo puede tener minúsculas sin acento, números y guion bajo.');
      if (c.k.charAt(0) === '_' || /^(art\d|ent_|ia_|intro_texto$|producto_tipo$)/.test(c.k)) E.push(d + ': la clave «' + c.k + '» está reservada por el motor; usa otra.');
      if (!c.label) E.push(d + ': el campo «' + c.k + '» no tiene «label».');
      if ((c.tipo === 'radio' || c.tipo === 'select') && !(c.opciones || []).length) E.push(d + ': el campo «' + c.k + '» necesita «opciones».');
      if (c.tipo === 'palabras' && !(c.max >= c.min)) E.push(d + ': el campo «' + c.k + '» necesita «min» y «max».');
      if (c.tipo === 'lista' && !(c.n > 0)) E.push(d + ': la lista «' + c.k + '» necesita «n».');
      if (c.label && !c.labelSimple && c.pdf !== false && c.tipo !== 'text') A.push('Inclusión · ' + d + ': el campo «' + c.k + '» no tiene «labelSimple».');
      reg(c.k);
    }
    FASES.forEach(function (fa) {
      var f = m.fases[fa[0]], d = fa[1];
      if (!f) { E.push('Falta la ' + d + ' en «fases».'); return; }
      if (!f.titulo) E.push(d + ': falta «titulo».');
      if (f.intro && !f.introSimple) A.push('Inclusión · ' + d + ': falta «introSimple».');
      if (f.campos && !Array.isArray(f.campos)) E.push(d + ': «campos» debe ser una lista.');
      (f.campos || []).forEach(function (c) { campo(c, d); });
      if (!(f.requeridos || []).length) A.push(d + ': sin «requeridos», la fase siguiente se abre aunque no hayan trabajado.');
    });
    var f1 = m.fases.introduccion || {}, f2 = m.fases.investigacion || {}, f3 = m.fases.presentacion || {};
    if (f1.objetivo && !f1.objetivoSimple) A.push('Inclusión · Fase 1: falta «objetivoSimple».');
    if (!f1.foto) A.push('Fase 1: no pide foto de evidencia («foto»); el documento no tendrá figura.');
    if ((f1.requeridos || []).indexOf('_foto') > -1 && !f1.foto) E.push('Fase 1: «requeridos» pide "_foto", pero la fase no tiene «foto».');
    if (!f2.articulos || !(f2.articulos.n > 0)) A.push('Fase 2: no pide artículos académicos («articulos»: { "n": 3 }); el documento no tendrá referencias.');
    else if (f2.articulos.min > f2.articulos.n) E.push('Fase 2: «articulos.min» no puede ser mayor que «n».');
    if (!f2.introduccion) A.push('Fase 2: no pide «introduccion»; el documento empezará sin introducción.');
    if (f2.entrevista && !(f2.entrevista.guia || []).length && !f2.entrevista.propias) E.push('Fase 2: «entrevista» necesita «guia» o «propias».');
    if (f2.ia) {
      var pr = (f2.ia.prompt || []).join(' ');
      if (!pr) E.push('Fase 2: «ia» necesita «prompt» (lista de líneas).');
      if (/chatgpt|gemini|copilot|claude/i.test(pr)) A.push('Fase 2: el «prompt» de la IA menciona un asistente concreto; el equipo puede usar cualquiera.');
      if (pr && !/prohibid|forbidden|do not|nunca/i.test(pr)) A.push('Fase 2: el «prompt» de la IA no tiene prohibiciones (no redactar por el equipo, no inventar fuentes).');
    }
    if (!(f3.campos || []).length) A.push('Fase 3: no tiene campos; el documento no tendrá conclusiones.');
    if (f3.productos) { if (!Array.isArray(f3.productos) || !f3.productos.length) E.push('Fase 3: «productos» debe ser una lista, por ejemplo ["infografía", "cartel"].'); else f3.productos.forEach(function (x) { if (PRODUCTOS.indexOf(x) < 0) E.push('Fase 3: producto desconocido «' + x + '». Usa: ' + PRODUCTOS.join(', ') + '.'); }); }
    else A.push('Fase 3: no tiene «productos»; los equipos no elegirán producto final y el PDF no tendrá apéndice.');
    if (!m.rubrica) A.push('Falta «rubrica».');

    Object.keys(dup).forEach(function (k) { E.push('La clave «' + k + '» se repite; cada campo necesita una clave única.'); });
    FASES.forEach(function (fa) {
      ((m.fases[fa[0]] || {}).requeridos || []).forEach(function (r) {
        [].concat(r).forEach(function (k) {
          if (ESPECIALES.indexOf(k) > -1) {
            if (k === 'articulos' && !(f2.articulos || {}).n) E.push(fa[1] + ': «requeridos» pide "articulos", pero la fase 2 no los tiene.');
            if (k === 'entrevista' && !f2.entrevista) E.push(fa[1] + ': «requeridos» pide "entrevista", pero la fase 2 no la tiene.');
            if (k === 'producto_final' && !f3.productos) E.push(fa[1] + ': «requeridos» pide "producto_final", pero la fase 3 no tiene «productos».');
            if (k === 'intro_texto' && !f2.introduccion) E.push(fa[1] + ': «requeridos» pide "intro_texto", pero la fase 2 no tiene «introduccion».');
            return;
          }
          if (!claves[k]) E.push(fa[1] + ': «requeridos» menciona «' + k + '», pero ningún campo tiene esa clave.');
        });
      });
    });

    var restos = (texto.match(/\[[^\[\]"]{3,}\]/g) || []);
    if (restos.length) A.push('Quedan ' + restos.length + ' textos de la plantilla entre corchetes sin reemplazar, por ejemplo ' + restos.slice(0, 3).join(', ') + '.');
    return { mision: m, errores: E, avisos: A };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = validarMision; else raiz.validarMision = validarMision;
})(this);
