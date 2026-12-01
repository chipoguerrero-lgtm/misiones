/* Motor de misiones por equipos · v2.0 · modelo «Sustainability Mission»
   Fábrica de misiones · Designed and built by Chipo (Lic. Cristóbal Guerrero Hernández, UPSRJ)

   Pinta una misión de tres fases a partir de su archivo mision.json:
     1 · Introducción   — el equipo conoce su tema, llega al lugar o al problema, toma evidencia y explora.
     2 · Investigación  — artículos académicos con referencia APA 7, preguntas guía, introducción y,
                           si la misión lo pide, entrevista y revisión con un asistente de IA (cualquiera).
     3 · Presentación   — conclusiones, propuesta y producto final; documento académico en PDF.
   Cada fase se abre cuando el equipo completa la anterior.
   Inclusión: versión simplificada, baja visión, lector de pantalla, texto alternativo de la foto,
   respuestas en video (p. ej. en Lengua de Señas Mexicana). Cinco paletas de color (config.js). */
(function () {
  'use strict';
  var CFG = window.MISIONES_CONFIG || {};
  var API = CFG.API_URL || '';
  var PREVIA = !!window.MISION_PREVIA;
  var RAIZ = (function () { var s = (document.currentScript && document.currentScript.src) || ''; return s.replace(/motor\/mision\.js(\?.*)?$/, ''); })();
  function ruta(p) { return !p ? '' : /^(https?:|data:|\/)/.test(p) ? p : RAIZ + p; }
  var PALETAS = ['upsrj', 'montana', 'oceano', 'terracota', 'ciruela'];
  var SUF = PREVIA ? (window.MISION_PREVIA_SUFIJO || '') : '';
  if (PREVIA) { try { var ov = JSON.parse(localStorage.getItem('taller-cfg' + SUF) || 'null'); if (ov) { CFG = Object.assign({}, CFG, ov); } } catch (e) {} }
  function paleta() { var p = PREVIA && store('taller-paleta' + SUF) || CFG.paleta; return PALETAS.indexOf(p) > -1 ? p : 'upsrj'; }
  function estilo() { var e = PREVIA && store('taller-estilo' + SUF) || CFG.estilo; return ['cuaderno', 'academico', 'moderno'].indexOf(e) > -1 ? e : 'cuaderno'; }
  var app = document.getElementById('app');
  var M = null, KEY = '', data = {};

  // ---------- textos de la interfaz ----------
  var TXT = {
    es: { simple: 'Español simplificado', bv: 'Baja visión: letra grande y alto contraste', all: '← Todas las misiones', fmt: 'Misión por equipos', a11y: 'Opciones de accesibilidad', steps: 'Fases',
      team: 'Tu equipo', teamHint: 'Se guarda en este navegador. Úsalo siempre en el mismo dispositivo o guarda una copia de tu avance.', group: 'Grupo', topic: 'Equipo y tema', members: 'Integrantes', member: 'Integrante', membersHint: 'Nombre completo y matrícula de cada integrante.', choose: 'Elige…',
      save: 'Guardar copia de nuestro avance', load: 'Cargar una copia', loaded: 'Avance cargado.', badFile: 'Ese archivo no es una copia de esta misión.',
      phase: 'Fase', locked: 'Esta fase se abre cuando completen la fase anterior. Les falta: ', chooseTopic: 'Primero elijan su equipo y tema en la parte de arriba.',
      where: 'Por dónde empezar', what: 'De qué se trata', problem: 'Problema de partida', search: 'Palabras para buscar', scholar: 'Buscar en Google Académico ↗', scielo: 'Buscar en SciELO ↗',
      photo: 'Foto del equipo en el lugar', photoHint: 'Tómenla o súbanla desde el celular. Se queda en este navegador y aparece como figura en su documento.', photoAlt: 'Describan la foto en una frase (para quien no puede verla)', photoDel: 'Quitar foto',
      article: 'Artículo', aTitle: 'Título del artículo', aAuthor: 'Autor o autores', aAuthorHint: 'Apellido, Inicial. Si son varios, sepárenlos con punto y coma: García, L.; Pérez, M.', aYear: 'Año', aPlace: 'Revista o lugar de publicación', aVol: 'Volumen y número (si los tiene)', aVolHint: 'Ejemplo: 12(3)', aPages: 'Páginas', aDoi: 'DOI o enlace', aDoiHint: 'Ejemplo: 10.1016/j.jenvman.2020.110123', aDoiBad: 'Ese DOI no tiene el formato 10.xxxx/… Revísenlo o peguen el enlace del artículo.',
      aAporte: 'Qué aporta a nuestra investigación', aAporteHint: 'Escríbanlo como continuación de la frase «{c}…». Ejemplo: «… muestra que…», «… propone…».', aApa: 'Referencia en formato APA 7', aApaHint: 'Escríbanla ustedes. Las *palabras entre asteriscos* salen en cursiva en el PDF.', useSug: 'Usar el formato sugerido', sug: 'Formato sugerido: ',
      intro: 'Introducción y contextualización', interview: 'Entrevista', who: 'A quién entrevistaron (nombre y cargo)', guide: 'Preguntas guía', own: 'Nuestras preguntas', ownQ: 'Pregunta propia', answer: 'Respuesta',
      iaTitle: 'Revisión con un asistente de IA', whichAI: '¿Qué asistente de IA van a usar?', whichAIHint: 'Cualquiera sirve; las instrucciones son las mismas.', otherAI: 'Otro asistente', otherName: 'Nombre del asistente',
      copyBtn: 'Copiar instrucciones y nuestra investigación', openBtn: 'Abrir {p} ↗', seeText: 'Ver el texto que van a pegar', copied: '¡Copiado!', iaLink: 'Enlace de la conversación', iaPaste: 'Si su asistente no permite compartir, peguen aquí la conversación', iaUse: 'Para qué usaron la IA y qué cambiaron después', iaUseHint: 'Aparece en el documento como declaración de uso de IA.',
      send: 'Enviar esta fase al docente', sendFinal: 'Enviar la entrega final', sending: 'Enviando…', sent: '✓ Enviado el {d}. Si corrigen algo, pueden reenviar: cuenta el último envío.', fail: 'No se pudo enviar. Revisen la conexión; su trabajo sigue guardado en este navegador.',
      test: 'Modo de prueba: esta página todavía no está conectada a la hoja del docente, así que no se envió nada.', preview: 'Vista previa del docente: aquí no se envía nada.', sendFirst: 'Antes de enviar, completen grupo, equipo e integrantes en la parte de arriba.', missing: 'Les falta completar: ', or: ' o ',
      prodTitle: 'Su producto final', prodHint: 'Elijan uno. Se entrega dentro de su PDF, como apéndice con formato APA.', prodLink: 'Si eligen video, el enlace es obligatorio.',
      prod: { 'infografía': 'Infografía: una página vertical con su foto, sus hallazgos y su propuesta.', 'cartel': 'Cartel: una página horizontal en tres columnas, para imprimir o proyectar.', 'presentación': 'Presentación: diapositivas horizontales, una por idea, con sus fuentes al final.', 'video': 'Video: guion por escenas dentro del PDF y el enlace a su video.', 'reporte técnico': 'Reporte técnico: el documento completo, con resumen y palabras clave.' },
      prodReq: 'el producto final (y su enlace, si es video)', prodPdf: ' Incluye su {p} como apéndice.',
      pdfTitle: 'Su documento académico', pdfText: 'Reúne todo lo que escribieron en un documento con formato APA 7: portada, introducción, desarrollo, figura, referencias y declaración de uso de IA.', pdfBtn: 'Descargar documento en PDF', pdfDraft: 'Aún faltan partes ({f}). Se descargará como BORRADOR.', pdfFail: 'No se pudo crear el PDF. Recarguen la página e inténtenlo de nuevo.',
      rubric: 'Cómo se evalúa', saved: 'Guardado en este navegador.', words: 'palabras', wcount: 'Palabras: {n} (de {a} a {b})', extra: ' · sobran {n}', short: ' · faltan {n}', listDone: '{f} de {n}', item: 'Punto',
      loadFail: '<h1>No se pudo cargar la misión</h1><p>Recarguen la página. Si sigue el problema, avisen a su docente.</p>', badJson: '<h1>El archivo mision.json tiene un error</h1><p>Revísenlo en el taller del docente (carpeta <b>taller/</b>).</p>',
      locale: 'es-MX', q: ['«', '»'], motor: 'Motor: Fábrica de misiones', articles: 'artículos completos ({f} de {n})', interviewDone: 'la entrevista completa', photoReq: 'la foto y su descripción', teamReq: 'grupo, equipo e integrantes' },
    en: { simple: 'Simple English', bv: 'Low vision: large text and high contrast', all: '← All missions', fmt: 'Team mission', a11y: 'Accessibility options', steps: 'Phases',
      team: 'Your team', teamHint: 'Saved in this browser. Always use the same device or save a copy of your progress.', group: 'Group', topic: 'Team and topic', members: 'Team members', member: 'Member', membersHint: 'Full name and student ID of each member.', choose: 'Choose…',
      save: 'Save a copy of our progress', load: 'Load a copy', loaded: 'Progress loaded.', badFile: 'That file is not a copy of this mission.',
      phase: 'Phase', locked: 'This phase opens when you complete the previous one. Still missing: ', chooseTopic: 'First choose your team and topic at the top.',
      where: 'Where to start', what: 'What it is about', problem: 'Starting problem', search: 'Search words', scholar: 'Search Google Scholar ↗', scielo: 'Search SciELO ↗',
      photo: 'Team photo at the place', photoHint: 'Take it or upload it from your phone. It stays in this browser and appears as a figure in your paper.', photoAlt: 'Describe the photo in one sentence (for people who cannot see it)', photoDel: 'Remove photo',
      article: 'Article', aTitle: 'Article title', aAuthor: 'Author or authors', aAuthorHint: 'Surname, Initial. Separate several authors with semicolons: Smith, J.; Lee, K.', aYear: 'Year', aPlace: 'Journal or place of publication', aVol: 'Volume and issue (if any)', aVolHint: 'Example: 12(3)', aPages: 'Pages', aDoi: 'DOI or link', aDoiHint: 'Example: 10.1016/j.jenvman.2020.110123', aDoiBad: 'That DOI does not look like 10.xxxx/… Check it or paste the article link.',
      aAporte: 'What it adds to our research', aAporteHint: 'Write it as the end of the sentence “{c}…”. Example: “… shows that…”, “… proposes…”.', aApa: 'APA 7 reference', aApaHint: 'Write it yourselves. *Words between asterisks* appear in italics in the PDF.', useSug: 'Use the suggested format', sug: 'Suggested format: ',
      intro: 'Introduction and context', interview: 'Interview', who: 'Who you interviewed (name and position)', guide: 'Guide questions', own: 'Our questions', ownQ: 'Our question', answer: 'Answer',
      iaTitle: 'Review with an AI assistant', whichAI: 'Which AI assistant will you use?', whichAIHint: 'Any of them works; the instructions are the same.', otherAI: 'Another assistant', otherName: 'Assistant name',
      copyBtn: 'Copy instructions and our research', openBtn: 'Open {p} ↗', seeText: 'See the text you will paste', copied: 'Copied!', iaLink: 'Link to the conversation', iaPaste: 'If your assistant cannot share, paste the conversation here', iaUse: 'What you used the AI for and what you changed afterwards', iaUseHint: 'It appears in your paper as the AI use statement.',
      send: 'Send this phase to your teacher', sendFinal: 'Send the final delivery', sending: 'Sending…', sent: '✓ Sent on {d}. If you correct something, you can send it again: the last one counts.', fail: 'It could not be sent. Check the connection; your work is still saved in this browser.',
      test: 'Test mode: this page is not connected to your teacher’s sheet yet, so nothing was sent.', preview: 'Teacher preview: nothing is sent from here.', sendFirst: 'Before sending, complete group, team and members at the top.', missing: 'You still need: ', or: ' or ',
      prodTitle: 'Your final product', prodHint: 'Choose one. It is delivered inside your PDF as an APA appendix.', prodLink: 'If you choose video, the link is required.',
      prod: { 'infografía': 'Infographic: one portrait page with your photo, findings and proposal.', 'cartel': 'Poster: one landscape page in three columns, to print or project.', 'presentación': 'Presentation: landscape slides, one idea each, with your sources at the end.', 'video': 'Video: a scene-by-scene script in the PDF and the link to your video.', 'reporte técnico': 'Technical report: the full paper, with abstract and keywords.' },
      prodReq: 'the final product (and its link, if it is a video)', prodPdf: ' It includes your {p} as an appendix.',
      pdfTitle: 'Your academic paper', pdfText: 'It puts everything you wrote into an APA 7 paper: title page, introduction, body, figure, references and AI use statement.', pdfBtn: 'Download paper as PDF', pdfDraft: 'Some parts are missing ({f}). It will download as a DRAFT.', pdfFail: 'The PDF could not be created. Reload the page and try again.',
      rubric: 'How it is assessed', saved: 'Saved in this browser.', words: 'words', wcount: 'Words: {n} ({a} to {b})', extra: ' · {n} too many', short: ' · {n} to go', listDone: '{f} of {n}', item: 'Item',
      loadFail: '<h1>The mission could not load</h1><p>Reload the page. If it still fails, tell your teacher.</p>', badJson: '<h1>The file mision.json has an error</h1><p>Check it in the teacher workshop (folder <b>taller/</b>).</p>',
      locale: 'en-US', q: ['“', '”'], motor: 'Engine: Mission factory', articles: 'complete articles ({f} of {n})', interviewDone: 'the complete interview', photoReq: 'the photo and its description', teamReq: 'group, team and members' }
  };
  function lang() { return (M && M.idioma) || CFG.idioma || 'es'; }
  function T(k, v) { var t = (TXT[lang()] || TXT.es)[k]; if (t == null) t = TXT.es[k] || k; if (v) Object.keys(v).forEach(function (x) { t = t.split('{' + x + '}').join(v[x]); }); return t; }

  // ---------- utilidades ----------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sinHtml(s) { return String(s || '').replace(/<[^>]+>/g, ''); }
  function h(tag, attrs, html) { var el = document.createElement(tag); if (attrs) Object.keys(attrs).forEach(function (k) { if (attrs[k] != null) el.setAttribute(k, attrs[k]); }); if (html != null) el.innerHTML = html; return el; }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return v === undefined ? null : false; } }
  function langS() { return M && M.botonSimpleLang ? ' lang="' + M.botonSimpleLang + '"' : ''; }
  function both(full, simple) { if (!simple) return full || ''; return '<div class="full-only">' + (full || '') + '</div><div class="simple-only"' + langS() + '>' + simple + '</div>'; }
  function lab(c) { if (!c.labelSimple) return c.label; return '<span class="full-only">' + c.label + '</span><span class="simple-only"' + langS() + '>' + c.labelSimple + '</span>'; }
  function v(k) { return String(data[k] == null ? '' : data[k]).trim(); }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function cuenta(t) { return String(t || '').trim().split(/\s+/).filter(function (w) { return /[\wÀ-ÿ]/.test(w); }).length; }

  // ---------- estructura de la misión ----------
  function F(n) { return (M.fases || {})[['introduccion', 'investigacion', 'presentacion'][n - 1]] || {}; }
  function tema() { return (M.temas || []).filter(function (t) { return t.id === data._tema; })[0] || null; }
  function tv(t, k) { if (!t) return ''; return t[k] || ''; }
  function nArt() { return ((F(2).articulos) || {}).n || 0; }
  function minArt() { var a = F(2).articulos || {}; return a.min != null ? a.min : a.n || 0; }
  function eqMax() { return (M.equipo && M.equipo.max) || 5; }
  function eqMin() { return (M.equipo && M.equipo.min) || 1; }
  function integrantes() { var o = []; for (var i = 1; i <= eqMax(); i++) if (v('_int_' + i)) o.push(v('_int_' + i)); return o; }
  var DOI_RE = /^(https?:\/\/(dx\.)?doi\.org\/)?10\.\d{4,9}\/\S+$/i;

  // referencias APA sugeridas a partir de los campos del artículo
  function autoresAPA(s) {
    var a = String(s || '').split(/\s*;\s*/).map(function (x) { return x.trim(); }).filter(Boolean);
    if (a.length <= 1) return a[0] || '';
    if (a.length === 2) return a[0] + ', & ' + a[1];
    if (a.length <= 20) return a.slice(0, -1).join(', ') + ', & ' + a[a.length - 1];
    return a.slice(0, 19).join(', ') + ', . . . ' + a[a.length - 1];
  }
  function apellidoCita(s) {
    var a = String(s || '').split(/\s*;\s*/).filter(Boolean), ap = function (x) { return String(x).split(',')[0].trim(); };
    if (!a.length) return lang() === 'en' ? 'Author' : 'Autor';
    if (a.length === 1) return ap(a[0]);
    if (a.length === 2) return ap(a[0]) + (lang() === 'en' ? ' and ' : ' y ') + ap(a[1]);
    return ap(a[0]) + ' et al.';
  }
  function doiUrl(d) { d = String(d || '').trim(); if (!d) return ''; if (/^10\./.test(d)) return 'https://doi.org/' + d; return d; }
  function apaSugerida(i) {
    var p = 'art' + i + '_', fin = function (s) { return /[.?!]$/.test(s) ? s : s + '.'; };
    var au = autoresAPA(v(p + 'autor')), an = v(p + 'anio') || 's. f.', ti = v(p + 'titulo'), lu = v(p + 'lugar'), vol = v(p + 'vol'), pg = v(p + 'pags'), d = doiUrl(v(p + 'doi'));
    if (!au && !ti) return '';
    var r = (au ? fin(au) + ' ' : '') + '(' + an + '). ' + (ti ? fin(ti) + ' ' : '');
    if (lu) { var volp = vol.replace(/^(\d+)\s*(\(.*\))?$/, function (_, a, b) { return '*' + a + '*' + (b || ''); }); r += '*' + lu + '*' + (vol ? ', ' + (volp.indexOf('*') > -1 ? volp : vol) : '') + (pg ? ', ' + pg : '') + '. '; }
    if (d) r += d;
    return r.trim();
  }
  function artCompleto(i) { var p = 'art' + i + '_'; return ['titulo', 'autor', 'anio', 'lugar', 'aporte', 'apa'].every(function (k) { return v(p + k); }) && /^\d{4}[a-z]?$|^s\. ?f\.$/i.test(v(p + 'anio')); }
  function artsCompletos() { var f = 0; for (var i = 1; i <= nArt(); i++) if (artCompleto(i)) f++; return f; }
  function entrevistaCompleta() { var e = F(2).entrevista; if (!e) return true; var ok = !!v('ent_quien'); (e.guia || []).forEach(function (q, i) { if (!v('ent_g' + (i + 1))) ok = false; }); for (var j = 1; j <= (e.propiasMin != null ? e.propiasMin : e.propias || 0); j++) if (!v('ent_p' + j + '_q') || !v('ent_p' + j + '_r')) ok = false; return ok; }

  // ---------- validación de requeridos ----------
  var PAL = {}, LIS = {};
  function valido(k) {
    if (Array.isArray(k)) return k.some(valido);
    if (k === '_equipo') return !!(v('_grupo') && v('_tema') && integrantes().length >= eqMin());
    if (k === '_foto') return !!(data._foto && v('_foto_alt'));
    if (k === 'articulos') return artsCompletos() >= minArt();
    if (k === 'entrevista') return entrevistaCompleta();
    if (k === 'producto_final') return !!v('producto_tipo') && (v('producto_tipo') !== 'video' || !!v('producto'));
    if (PAL[k]) { var c = PAL[k], n = cuenta(data[k]); return n >= c.min && n <= c.max; }
    if (LIS[k]) { var l = LIS[k], f = 0; for (var i = 1; i <= l.n; i++) if (v(k + '_' + i)) f++; return f >= (l.min || l.n); }
    return !!v(k);
  }
  function labelOf(k) {
    if (Array.isArray(k)) return k.map(labelOf).join(T('or'));
    if (k === '_equipo') return T('teamReq');
    if (k === '_foto') return T('photoReq');
    if (k === 'articulos') return T('articles', { f: artsCompletos(), n: minArt() });
    if (k === 'entrevista') return T('interviewDone');
    if (k === 'producto_final') return T('prodReq');
    if (k === 'intro_texto') return T('q')[0] + T('intro') + T('q')[1];
    var l = k; [1, 2, 3].forEach(function (n) { (F(n).campos || []).forEach(function walk(c) { if (c.tipo === 'columnas') c.campos.forEach(walk); else if (c.k === k) l = sinHtml(c.label); }); });
    return T('q')[0] + l + T('q')[1];
  }
  function reqFase(n) { return ['_equipo'].concat(F(n).requeridos || []); }
  function faltan(n) { return reqFase(n).filter(function (k) { return !valido(k); }); }
  function abierta(n) { if (n === 1) return true; return faltan(n - 1).length === 0 && abierta(n - 1); }

  // ---------- campos ----------
  function etiqueta(c, id) { return '<label class="q"' + (id ? ' for="' + id + '"' : '') + '>' + lab(c) + (c.hint ? '<span class="hint">' + c.hint + '</span>' : '') + '</label>'; }
  function campo(c) {
    var w = h('div');
    if (c.tipo === 'columnas') { var g = h('div', { 'class': 'cols' }); c.campos.forEach(function (cc) { g.appendChild(campo(cc)); }); w.appendChild(g); return w; }
    var id = 'f-' + c.k;
    if (c.tipo === 'radio') {
      w.innerHTML = etiqueta(c);
      var rg = h('div', { 'class': 'radios', role: 'radiogroup', 'aria-label': sinHtml(c.label) });
      c.opciones.forEach(function (o) { rg.appendChild(h('label', null, '<input type="radio" name="' + c.k + '" value="' + esc(o) + '" data-k="' + c.k + '">' + esc(o))); });
      w.appendChild(rg); return w;
    }
    if (c.tipo === 'select') { w.innerHTML = etiqueta(c, id) + '<select id="' + id + '" data-k="' + c.k + '"><option value="">' + T('choose') + '</option>' + c.opciones.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select>'; return w; }
    if (c.tipo === 'palabras') { PAL[c.k] = c; w.innerHTML = etiqueta(c, id) + '<textarea id="' + id + '" data-k="' + c.k + '" style="min-height:180px"></textarea><p class="total wc" id="wc-' + c.k + '" aria-live="polite"></p>'; return w; }
    if (c.tipo === 'lista') {
      LIS[c.k] = c; var li = '';
      for (var i = 1; i <= c.n; i++) li += '<li><label class="sr" for="' + id + '_' + i + '">' + (c.item || T('item')) + ' ' + i + '</label><input type="text" id="' + id + '_' + i + '" data-k="' + c.k + '_' + i + '"' + (c.placeholders && c.placeholders[i - 1] ? ' placeholder="' + esc(c.placeholders[i - 1]) + '"' : '') + '></li>';
      w.innerHTML = etiqueta(c) + '<ol class="lista">' + li + '</ol><p class="total" id="lc-' + c.k + '" aria-live="polite"></p>'; return w;
    }
    if (c.tipo === 'textarea') { w.innerHTML = etiqueta(c, id) + '<textarea id="' + id + '" data-k="' + c.k + '"' + (c.placeholder ? ' placeholder="' + esc(c.placeholder) + '"' : '') + '></textarea>'; return w; }
    w.innerHTML = etiqueta(c, id) + '<input type="text" id="' + id + '" data-k="' + c.k + '"' + (c.placeholder ? ' placeholder="' + esc(c.placeholder) + '"' : '') + '>';
    return w;
  }
  function txt(k, label, hint, area, ph) { return campo({ tipo: area ? 'textarea' : 'text', k: k, label: label, hint: hint, placeholder: ph }); }

  // ---------- envío ----------
  function keysTodas() { return Object.keys(data).filter(function (k) { return k.charAt(0) !== '_' || /^_int_|^_grupo$|^_tema$|^_foto_alt$|^_ia$|^_ia_otra$/.test(k); }); }
  function send(tipo, statusEl, btn, req) {
    if (!valido('_equipo')) { statusEl.className = 'status err'; statusEl.textContent = T('sendFirst'); document.getElementById('equipo').scrollIntoView({ behavior: 'smooth' }); return; }
    var f = (req || []).filter(function (k) { return !valido(k); });
    if (f.length) { statusEl.className = 'status err'; statusEl.textContent = T('missing') + f.map(labelOf).join(', ') + '.'; return; }
    if (PREVIA || !API) { statusEl.className = 'status err'; statusEl.textContent = PREVIA ? T('preview') : T('test'); return; }
    var t = tema(), datos = {}; keysTodas().forEach(function (k) { datos[k] = data[k]; });
    var body = { mision: M.id, titulo: M.titulo, tipo: tipo, nombre: (t ? t.nombre : '') + ' · ' + integrantes().join('; '), matricula: '', grupo: v('_grupo'), ia: iaNombre(), datos: datos, enviado: new Date().toISOString() };
    btn.disabled = true; statusEl.className = 'status'; statusEl.textContent = T('sending');
    fetch(API, { method: 'POST', body: JSON.stringify(body) }).then(function (r) { return r.json(); })
      .then(function (j) { if (!j.ok) throw new Error(j.error); statusEl.className = 'status ok'; statusEl.textContent = T('sent', { d: new Date().toLocaleString(T('locale')) }); })
      .catch(function () { statusEl.className = 'status err'; statusEl.textContent = T('fail'); })
      .then(function () { btn.disabled = false; });
  }
  function botonEnvio(s, tipo, label, req) {
    var r = h('div', { 'class': 'row' }), b = h('button', { 'class': 'btn teal', type: 'button' }, label), st = h('p', { 'class': 'status', 'aria-live': 'polite' });
    r.appendChild(b); s.appendChild(r); s.appendChild(st);
    b.addEventListener('click', function () { send(tipo, st, b, req); });
  }

  // ---------- copiar ----------
  function copyText(text, btn) {
    var l = btn.textContent, done = function () { btn.textContent = T('copied'); setTimeout(function () { btn.textContent = l; }, 2200); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { fb(text); done(); }); else { fb(text); done(); }
  }
  function fb(text) { var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); }

  // ---------- asistentes de IA ----------
  var IA_BASE = { chatgpt: ['ChatGPT', 'https://chatgpt.com/'], claude: ['Claude', 'https://claude.ai/new'], gemini: ['Gemini', 'https://gemini.google.com/app'], copilot: ['Microsoft Copilot', 'https://copilot.microsoft.com/'], deepseek: ['DeepSeek', 'https://chat.deepseek.com/'], meta: ['Meta AI', 'https://www.meta.ai/'] };
  var IAS = [];
  function plataformas(b) {
    var out = (b.plataformas || CFG.plataformasIA || ['chatgpt', 'claude', 'gemini', 'copilot']).map(function (x) {
      if (typeof x === 'string') return IA_BASE[x] ? { id: x, nombre: IA_BASE[x][0], url: IA_BASE[x][1] } : null;
      return { id: x.id || norm(x.nombre).replace(/[^a-z0-9]+/g, '-'), nombre: x.nombre, url: x.url };
    }).filter(Boolean);
    if (CFG.permitirOtraIA !== false) out.push({ id: 'otra', nombre: T('otherAI'), url: '' });
    return out;
  }
  function iaElegida() { var id = data._ia || (IAS[0] && IAS[0].id); return IAS.filter(function (x) { return x.id === id; })[0] || IAS[0]; }
  function iaNombre() { var a = iaElegida(); if (!a || !F(2).ia) return ''; return a.id === 'otra' ? (v('_ia_otra') || T('otherAI')) : a.nombre; }
  function fill(tpl) {
    var t = tema();
    return tpl.replace(/\{(\w+)\}/g, function (_, k) {
      if (k === 'tema') return tv(t, 'nombre') || '—';
      if (k === 'problema') return tv(t, 'problema') || '—';
      if (k === 'investigacion') return resumenInvestigacion();
      if (k === 'ia') return iaNombre() || '—';
      return v(k) || '—';
    });
  }
  function resumenInvestigacion() {
    var o = ['NUESTRA INVESTIGACIÓN', 'Tema: ' + (tv(tema(), 'nombre') || '—')];
    for (var i = 1; i <= nArt(); i++) { var p = 'art' + i + '_'; if (v(p + 'titulo')) o.push('Artículo ' + i + ': ' + v(p + 'autor') + ' (' + v(p + 'anio') + '). ' + v(p + 'titulo') + '. ' + v(p + 'lugar') + '. ' + v(p + 'doi') + '\n  Lo que dice: ' + apellidoCita(v(p + 'autor')) + ' (' + v(p + 'anio') + ') ' + v(p + 'aporte') + '\n  Nuestra referencia APA: ' + v(p + 'apa')); }
    (F(2).campos || []).forEach(function walk(c) { if (c.tipo === 'columnas') c.campos.forEach(walk); else if (c.k) o.push(sinHtml(c.label) + ': ' + (v(c.k) || '—')); });
    o.push('Introducción: ' + (v('intro_texto') || '—'));
    return o.join('\n');
  }

  // ---------- foto: se reduce y se guarda en el navegador ----------
  function aJpeg(file, max, q, cb) {
    var rd = new FileReader();
    rd.onload = function () { var img = new Image(); img.onload = function () { var s = Math.min(1, max / Math.max(img.width, img.height)), cv = document.createElement('canvas'); cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); cb(cv.toDataURL('image/jpeg', q), cv.width, cv.height); }; img.onerror = function () { cb(null); }; img.src = rd.result; };
    rd.readAsDataURL(file);
  }

  // ---------- fases ----------
  var refreshers = [];
  function cabecera(s, n, f) {
    s.appendChild(h('div', { 'class': 'stephead' }, '<span class="stepnum">' + n + '</span><h2>' + (f.titulo || '') + '</h2>' + (f.tiempo ? '<span class="time">' + f.tiempo + '</span>' : '')));
    var lock = h('div', { 'class': 'fase-lock', role: 'status' }); s.appendChild(lock);
    var cuerpo = h('div', { 'class': 'cuerpo' }); s.appendChild(cuerpo);
    refreshers.push(function () {
      var ok = abierta(n), sinTema = !v('_tema');
      cuerpo.hidden = !ok || sinTema; lock.hidden = ok && !sinTema;
      lock.textContent = sinTema ? T('chooseTopic') : T('locked') + faltan(n - 1).map(labelOf).join(', ') + '.';
    });
    if (f.intro || f.introSimple) cuerpo.appendChild(h('div', null, both(f.intro ? '<p>' + f.intro + '</p>' : '', f.introSimple ? '<p>' + f.introSimple + '</p>' : '')));
    return cuerpo;
  }
  function fase1() {
    var f = F(1), s = h('section', { 'class': 'step', id: 'fase1' }), c = cabecera(s, 1, f);
    var card = h('div', { 'class': 'tema', 'aria-live': 'polite' }); c.appendChild(card);
    refreshers.push(function () {
      var t = tema(); if (!t) { card.innerHTML = ''; return; }
      card.innerHTML = '<div class="nom">' + esc(t.nombre) + '</div><dl>' +
        (t.descripcion ? '<dt>' + T('what') + '</dt><dd>' + both(t.descripcion, t.descripcionSimple) + '</dd>' : '') +
        (t.pista ? '<dt>' + T('where') + '</dt><dd>' + both(t.pista, t.pistaSimple) + '</dd>' : '') + '</dl>';
    });
    if (f.objetivo) c.appendChild(h('div', { 'class': 'prompt' }, both(f.objetivo, f.objetivoSimple)));
    if (f.foto) {
      var fo = h('div', { 'class': 'foto' });
      fo.innerHTML = '<label class="q" for="f-_foto">' + (f.foto.label || T('photo')) + '<span class="hint">' + (f.foto.instruccion || T('photoHint')) + '</span></label>' +
        '<input type="file" id="f-_foto" accept="image/*" capture="environment"><img alt="" hidden><button class="btn alt" type="button" hidden>' + T('photoDel') + '</button>';
      c.appendChild(fo); c.appendChild(txt('_foto_alt', T('photoAlt')));
      var inp = fo.querySelector('input'), img = fo.querySelector('img'), del = fo.querySelector('button');
      inp.addEventListener('change', function () { var fl = inp.files && inp.files[0]; if (!fl) return; aJpeg(fl, 1280, 0.72, function (u, w, hh) { if (!u) return; data._foto = u; data._foto_w = w; data._foto_h = hh; guardar(); }); });
      del.addEventListener('click', function () { delete data._foto; inp.value = ''; guardar(); });
      refreshers.push(function () { img.hidden = !data._foto; del.hidden = !data._foto; if (data._foto) { img.src = data._foto; img.alt = v('_foto_alt'); } });
    }
    (f.campos || []).forEach(function (x) { c.appendChild(campo(x)); });
    botonEnvio(c, 'fase1', T('send'), reqFase(1));
    return s;
  }
  function fase2() {
    var f = F(2), s = h('section', { 'class': 'step', id: 'fase2' }), c = cabecera(s, 2, f);
    var prob = h('div', { 'class': 'tema' }); c.appendChild(prob);
    var bus = h('div', { 'class': 'buscar' }); c.appendChild(bus);
    refreshers.push(function () {
      var t = tema(); if (!t) return;
      prob.innerHTML = '<dl>' + (t.problema ? '<dt>' + T('problem') + '</dt><dd>' + both(t.problema, t.problemaSimple) + '</dd>' : '') + (t.buscar ? '<dt>' + T('search') + '</dt><dd>' + esc(t.buscar) + '</dd>' : '') + '</dl>';
      prob.hidden = !(t.problema || t.buscar);
      var q = encodeURIComponent(t.buscar || t.nombre);
      bus.innerHTML = '<a class="btn alt" target="_blank" rel="noopener" href="https://scholar.google.com/scholar?q=' + q + '">' + T('scholar') + '</a><a class="btn alt" target="_blank" rel="noopener" href="https://search.scielo.org/?q=' + q + '">' + T('scielo') + '</a>';
    });
    if (f.recursos) c.appendChild(h('div', { 'class': 'res' }, f.recursos.map(function (r) { return '<div><b>' + r.titulo + '</b>' + (r.html || '') + (r.url ? ' <a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.enlace || r.url) + '</a>' : '') + '</div>'; }).join('')));
    // artículos
    var a = f.articulos;
    if (a && a.n) {
      c.appendChild(h('h3', null, a.titulo || (lang() === 'en' ? 'Academic articles' : 'Artículos académicos')));
      if (a.intro) c.appendChild(h('p', null, a.intro));
      for (var i = 1; i <= a.n; i++) (function (i) {
        var p = 'art' + i + '_', box = h('div', { 'class': 'art' });
        box.appendChild(h('h3', null, T('article') + ' ' + i));
        box.appendChild(txt(p + 'titulo', T('aTitle')));
        box.appendChild(txt(p + 'autor', T('aAuthor'), T('aAuthorHint')));
        var g = h('div', { 'class': 'cols' }); g.appendChild(txt(p + 'anio', T('aYear'))); g.appendChild(txt(p + 'lugar', T('aPlace'))); box.appendChild(g);
        var g2 = h('div', { 'class': 'cols' }); g2.appendChild(txt(p + 'vol', T('aVol'), T('aVolHint'))); g2.appendChild(txt(p + 'pags', T('aPages'))); g2.appendChild(txt(p + 'doi', T('aDoi'), T('aDoiHint'))); box.appendChild(g2);
        var dm = h('p', { 'class': 'status err', 'aria-live': 'polite' }); box.appendChild(dm);
        var ap = txt(p + 'aporte', T('aAporte'), ' ', true); box.appendChild(ap);
        box.appendChild(txt(p + 'apa', T('aApa'), T('aApaHint'), true));
        var sug = h('div', { 'class': 'sug' }); box.appendChild(sug);
        var ub = h('button', { 'class': 'btn alt', type: 'button', style: 'margin-top:8px' }, T('useSug')); box.appendChild(ub);
        ub.addEventListener('click', function () { var el = document.getElementById('f-' + p + 'apa'); el.value = apaSugerida(i); el.dispatchEvent(new Event('input')); });
        refreshers.push(function () {
          var s0 = apaSugerida(i); sug.hidden = !s0; ub.hidden = !s0;
          sug.innerHTML = '<b>' + T('sug') + '</b>' + esc(s0).replace(/\*([^*]+)\*/g, '<i>$1</i>');
          var d = v(p + 'doi'); dm.textContent = d && /^10\.|doi\.org/i.test(d) && !DOI_RE.test(d) ? T('aDoiBad') : '';
          ap.querySelector('.hint').textContent = T('aAporteHint', { c: apellidoCita(v(p + 'autor')) + ' (' + (v(p + 'anio') || (lang() === 'en' ? 'year' : 'año')) + ')' });
          box.classList.toggle('completo', artCompleto(i));
        });
        c.appendChild(box);
      })(i);
    }
    (f.campos || []).forEach(function (x) { c.appendChild(campo(x)); });
    if (f.introduccion) c.appendChild(campo({ tipo: 'palabras', k: 'intro_texto', label: f.introduccion.label || T('intro'), labelSimple: f.introduccion.labelSimple, hint: f.introduccion.hint, min: f.introduccion.min || 120, max: f.introduccion.max || 400 }));
    // entrevista
    var e = f.entrevista;
    if (e) {
      var b = h('div', { 'class': 'bloque' }); c.appendChild(b);
      b.appendChild(h('h3', null, e.titulo || T('interview')));
      if (e.intro || e.introSimple) b.appendChild(h('div', null, both(e.intro ? '<p>' + e.intro + '</p>' : '', e.introSimple ? '<p>' + e.introSimple + '</p>' : '')));
      b.appendChild(txt('ent_quien', T('who')));
      if (e.guia && e.guia.length) { b.appendChild(h('h3', null, T('guide'))); e.guia.forEach(function (q, i) { var qq = typeof q === 'string' ? { texto: q } : q; b.appendChild(campo({ tipo: 'textarea', k: 'ent_g' + (i + 1), label: (i + 1) + '. ' + qq.texto, labelSimple: qq.textoSimple ? (i + 1) + '. ' + qq.textoSimple : null })); }); }
      if (e.propias) { b.appendChild(h('h3', null, T('own'))); for (var j = 1; j <= e.propias; j++) { var gg = h('div', { 'class': 'cols' }); gg.appendChild(txt('ent_p' + j + '_q', T('ownQ') + ' ' + j)); gg.appendChild(txt('ent_p' + j + '_r', T('answer'), '', true)); b.appendChild(gg); } }
    }
    // revisión con IA (cualquier asistente)
    if (f.ia) iaBloque(c, f.ia);
    botonEnvio(c, 'fase2', T('send'), reqFase(2));
    return s;
  }
  function iaBloque(c, ia) {
    IAS = plataformas(ia);
    var b = h('div', { 'class': 'bloque' }); c.appendChild(b);
    b.appendChild(h('h3', null, ia.titulo || T('iaTitle')));
    if (ia.intro || ia.introSimple) b.appendChild(h('div', null, both(ia.intro ? '<p>' + ia.intro + '</p>' : '', ia.introSimple ? '<p>' + ia.introSimple + '</p>' : '')));
    if (ia.voces) b.appendChild(h('div', { 'class': 'voices' }, ia.voces.map(function (x) { return '<div><b>' + x.nombre + '</b>' + x.texto + '</div>'; }).join('')));
    var el = h('div', { 'class': 'ia-elige' });
    el.innerHTML = '<label class="q">' + T('whichAI') + '<span class="hint">' + T('whichAIHint') + '</span></label><div class="radios" role="radiogroup" aria-label="' + esc(T('whichAI')) + '">' +
      IAS.map(function (a) { return '<label><input type="radio" name="_ia" value="' + esc(a.id) + '" data-k="_ia">' + esc(a.nombre) + '</label>'; }).join('') + '</div>' +
      '<div class="ia-otra" hidden><label class="q" for="f-_ia_otra">' + T('otherName') + '</label><input type="text" id="f-_ia_otra" data-k="_ia_otra"></div>';
    b.appendChild(el);
    var row = h('div', { 'class': 'row' }), cb = h('button', { 'class': 'btn teal', type: 'button' }, T('copyBtn')), ob = h('a', { 'class': 'btn alt', target: '_blank', rel: 'noopener' });
    row.appendChild(cb); row.appendChild(ob); b.appendChild(row);
    var det = h('details', null, '<summary>' + T('seeText') + '</summary>'), out = h('pre', { 'class': 'out' }); det.appendChild(out); b.appendChild(det);
    cb.addEventListener('click', function () { copyText(out.textContent, cb); });
    b.appendChild(txt('ia_enlace', T('iaLink'), '', false, 'https://…'));
    b.appendChild(txt('ia_conversacion', T('iaPaste'), '', true));
    b.appendChild(txt('ia_uso', T('iaUse'), T('iaUseHint'), true));
    refreshers.push(function () {
      if (!data._ia && IAS[0]) { data._ia = IAS[0].id; var r0 = el.querySelector('input[value="' + IAS[0].id + '"]'); if (r0) r0.checked = true; }
      var a = iaElegida(); el.querySelector('.ia-otra').hidden = !(a && a.id === 'otra');
      if (a && a.url) { ob.href = a.url; ob.textContent = T('openBtn', { p: a.nombre }); ob.hidden = false; } else ob.hidden = true;
      out.textContent = fill((ia.prompt || []).join('\n')) + (/\{investigacion\}/.test((ia.prompt || []).join('')) ? '' : '\n\n' + resumenInvestigacion());
    });
  }
  function fase3() {
    var f = F(3), s = h('section', { 'class': 'step', id: 'fase3' }), c = cabecera(s, 3, f);
    if (f.consigna) c.appendChild(h('div', { 'class': 'prompt' }, both(f.consigna, f.consignaSimple)));
    if (f.productos && f.productos.length) {
      var pr = h('div', { 'class': 'productos-al' }), txp = (TXT[lang()] || TXT.es).prod;
      pr.innerHTML = '<label class="q">' + T('prodTitle') + '<span class="hint">' + T('prodHint') + '</span></label><div class="radios prod-radios" role="radiogroup" aria-label="' + esc(T('prodTitle')) + '">' +
        f.productos.map(function (p) { return '<label><input type="radio" name="producto_tipo" value="' + esc(p) + '" data-k="producto_tipo"><span><b>' + esc(p.charAt(0).toUpperCase() + p.slice(1)) + '</b><small>' + esc((txp[p] || '').replace(/^[^:]+:\s*/, '')) + '</small></span></label>'; }).join('') + '</div><p class="hint">' + T('prodLink') + '</p>';
      c.appendChild(pr);
    }
    (f.campos || []).forEach(function (x) { c.appendChild(campo(x)); });
    var pb = h('div', { 'class': 'pdfbox' });
    pb.innerHTML = '<h3>' + T('pdfTitle') + '</h3><p>' + T('pdfText') + '</p><div class="row"><button class="btn teal" type="button">📄 ' + T('pdfBtn') + '</button></div><p class="status" aria-live="polite"></p>';
    c.appendChild(pb);
    var pbtn = pb.querySelector('button'), pst = pb.querySelector('.status');
    refreshers.push(function () { pb.querySelector('p').textContent = T('pdfText') + (v('producto_tipo') && v('producto_tipo') !== 'reporte técnico' ? T('prodPdf', { p: v('producto_tipo') }) : ''); });
    refreshers.push(function () { var fl = faltanDoc(); pst.className = 'status' + (fl.length ? ' err' : ''); pst.textContent = fl.length ? T('pdfDraft', { f: fl.map(labelOf).join(', ') }) : ''; });
    pbtn.addEventListener('click', function () {
      try {
        if (!window.MisionPDF || !window.jspdf) throw new Error('sin jsPDF');
        var cs = getComputedStyle(document.documentElement), col = function (n) { return (cs.getPropertyValue(n) || '').trim(); };
        var t = tema(), doc = window.MisionPDF.crear({ colores: { ink: col('--ink'), blue: col('--blue'), teal: col('--teal'), hatch: col('--hatch'), yellow: col('--yellow'), ground: col('--ground') }, producto: F(3).productos ? v('producto_tipo') : '', M: M, data: data, tema: t, cfg: CFG, integrantes: integrantes(), borrador: faltanDoc().length > 0, apellidoCita: apellidoCita, ia: iaNombre(), lang: lang() });
        doc.save(((t ? t.id : M.id) + '-' + M.id).replace(/[^a-z0-9-]+/gi, '-') + '.pdf');
      } catch (e) { pst.className = 'status err'; pst.textContent = T('pdfFail'); }
    });
    botonEnvio(c, 'entrega', T('sendFinal'), reqFase(3));
    var rb = M.rubrica;
    if (rb) c.appendChild(h('details', null, '<summary>' + (rb.titulo || T('rubric')) + '</summary><div class="tablewrap"><table><tr>' + rb.encabezados.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr>' + rb.filas.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>' + (rb.nota ? '<p class="fict">' + rb.nota + '</p>' : '')));
    return s;
  }
  function faltanDoc() { var o = []; [1, 2, 3].forEach(function (n) { reqFase(n).forEach(function (k) { if (o.indexOf(k) < 0 && !valido(k)) o.push(k); }); }); return o; }
  function logosHtml() { return (CFG.logos || []).length ? '<div class="logos">' + CFG.logos.map(function (l) { return '<img src="' + esc(ruta(l.src)) + '" alt="' + esc(l.alt || '') + '">'; }).join('') + '</div>' : ''; }

  // ---------- página ----------
  var guardar = function () {};
  function render() {
    refreshers = []; PAL = {}; LIS = {};
    document.documentElement.lang = lang();
    document.title = M.titulo + (M.programa ? ' · ' + M.programa : '');
    var a11y = store('misiones-a11y') || {};
    document.body.classList.toggle('bv', !!a11y.bv); document.body.classList.toggle('simple', !!a11y.simple);

    var top = h('div', { 'class': 'wrap' }), hd = h('header', { 'class': 'top' });
    hd.innerHTML = (PREVIA ? '<p class="gate" style="display:block">' + T('preview') + '</p>' : '') +
      '<div class="a11y" role="group" aria-label="' + T('a11y') + '">' +
      '<button type="button" data-a="simple" aria-pressed="' + !!a11y.simple + '"' + langS() + '>' + ((M.botones || {}).simple || T('simple')) + '</button>' +
      '<button type="button" data-a="bv" aria-pressed="' + !!a11y.bv + '">' + T('bv') + '</button>' +
      (PREVIA ? '' : '<a href="' + RAIZ + '" style="align-self:center;font-weight:700">' + T('all') + '</a>') + '</div>' + logosHtml() +
      '<div class="eyebrow">' + [M.asignatura, M.programa, M.formato || T('fmt')].filter(Boolean).map(esc).join(' · ') + '</div>' +
      '<h1>' + M.titulo + '</h1><div class="lead">' + both(M.lead, M.leadSimple) + '</div>' +
      (M.ficticio ? '<p class="fict">' + M.ficticio + '</p>' : '');
    top.appendChild(hd);

    // equipo
    var eq = h('div', { 'class': 'who equipo', id: 'equipo' }), gr = M.grupos && M.grupos.length ? M.grupos : null, ints = '';
    for (var i = 1; i <= eqMax(); i++) ints += '<li><label class="sr" for="f-_int_' + i + '">' + T('member') + ' ' + i + '</label><input type="text" id="f-_int_' + i + '" data-k="_int_' + i + '" autocomplete="off"></li>';
    eq.innerHTML = '<h2>' + T('team') + '</h2><p class="hint">' + T('teamHint') + '</p><div class="cols">' +
      '<div><label class="q" for="f-_grupo">' + T('group') + '</label>' + (gr ? '<select id="f-_grupo" data-k="_grupo"><option value="">' + T('choose') + '</option>' + gr.map(function (g) { return '<option>' + esc(g) + '</option>'; }).join('') + '</select>' : '<input type="text" id="f-_grupo" data-k="_grupo">') + '</div>' +
      '<div><label class="q" for="f-_tema">' + T('topic') + '</label><select id="f-_tema" data-k="_tema"><option value="">' + T('choose') + '</option>' +
      (M.temas || []).map(function (t, i) { return '<option value="' + esc(t.id) + '">' + (lang() === 'en' ? 'Team ' : 'Equipo ') + (i + 1) + ' · ' + esc(t.nombre) + '</option>'; }).join('') + '</select></div></div>' +
      '<label class="q">' + T('members') + '<span class="hint">' + T('membersHint') + '</span></label><ol class="lista">' + ints + '</ol>' +
      '<div class="avance"><button class="btn alt" type="button" data-av="save">💾 ' + T('save') + '</button><label class="btn alt" style="cursor:pointer">📂 ' + T('load') + '<input type="file" accept=".json,application/json" hidden></label></div><p class="status" id="avst" aria-live="polite"></p>';
    top.appendChild(eq);
    app.innerHTML = ''; app.appendChild(top);

    var nav = h('nav', { 'class': 'steps', 'aria-label': T('steps') });
    nav.innerHTML = '<div class="wrap"><ol>' + [1, 2, 3].map(function (n) { return '<li><a href="#fase' + n + '"><span class="n">' + n + '</span>' + (F(n).nav || F(n).titulo || T('phase') + ' ' + n) + '</a></li>'; }).join('') + '</ol></div>';
    app.appendChild(nav);
    var main = h('main', { 'class': 'wrap' }); main.appendChild(fase1()); main.appendChild(fase2()); main.appendChild(fase3()); app.appendChild(main);

    var ft = h('footer', { 'class': 'wrap' }), firma = CFG.firma ? '<img class="firma" src="' + esc(ruta(CFG.firma.src)) + '" alt="' + esc(CFG.firma.alt || '') + '">' : '';
    ft.innerHTML = '<div class="foot">' + logosHtml() + firma + '</div><p>' + [M.docente || CFG.docente, M.asignatura, CFG.institucion, new Date().getFullYear()].filter(Boolean).map(esc).join(' · ') + '</p>' +
      '<p class="credito">' + T('motor') + ' · Designed and built by Chipo (Lic. Cristóbal Guerrero Hernández, UPSRJ)</p>';
    app.appendChild(ft);

    hd.querySelectorAll('.a11y button').forEach(function (b) { b.addEventListener('click', function () { var a = b.dataset.a, on = !document.body.classList.contains(a); document.body.classList.toggle(a, on); b.setAttribute('aria-pressed', on); var st = store('misiones-a11y') || {}; st[a] = on; store('misiones-a11y', st); }); });

    // copia del avance
    eq.querySelector('[data-av=save]').addEventListener('click', function () {
      var a = document.createElement('a'), t = tema();
      a.href = URL.createObjectURL(new Blob([JSON.stringify({ mision: M.id, guardado: new Date().toISOString(), datos: data })], { type: 'application/json' }));
      a.download = 'avance-' + M.id + (t ? '-' + t.id : '') + '.json'; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 500);
    });
    eq.querySelector('input[type=file]').addEventListener('change', function () {
      var fl = this.files && this.files[0], st = document.getElementById('avst'); if (!fl) return;
      var rd = new FileReader(); rd.onload = function () { try { var j = JSON.parse(rd.result); if (j.mision !== M.id || !j.datos) throw 0; data = j.datos; store(KEY, data); render(); document.getElementById('avst').className = 'status ok'; document.getElementById('avst').textContent = T('loaded'); } catch (e) { st.className = 'status err'; st.textContent = T('badFile'); } }; rd.readAsText(fl);
    });

    var fields = Array.prototype.slice.call(document.querySelectorAll('[data-k]'));
    fields.forEach(function (el) { var k = el.dataset.k; if (el.type === 'radio') el.checked = data[k] === el.value; else if (data[k] != null) el.value = data[k]; el.addEventListener('input', save); el.addEventListener('change', save); });
    function save() { fields.forEach(function (el) { var k = el.dataset.k; if (el.type === 'radio') { if (el.checked) data[k] = el.value; } else data[k] = el.value; }); guardar(); }
    guardar = function () { store(KEY, data); refresh(); };
    function refresh() {
      Object.keys(PAL).forEach(function (k) { var c = PAL[k], el = document.getElementById('wc-' + k); if (!el) return; var n = cuenta(data[k]), ok = n >= c.min && n <= c.max; el.textContent = T('wcount', { n: n, a: c.min, b: c.max }) + (ok ? ' ✓' : n > c.max ? T('extra', { n: n - c.max }) : T('short', { n: c.min - n })); el.className = 'total wc ' + (ok ? 'ok' : n ? 'err' : ''); });
      Object.keys(LIS).forEach(function (k) { var l = LIS[k], el = document.getElementById('lc-' + k), f = 0; for (var i = 1; i <= l.n; i++) if (v(k + '_' + i)) f++; if (el) { el.textContent = T('listDone', { f: f, n: l.n }) + (f >= (l.min || l.n) ? ' ✓' : ''); el.className = 'total ' + (f >= (l.min || l.n) ? 'ok' : ''); } });
      refreshers.forEach(function (f) { f(); });
      nav.querySelectorAll('a').forEach(function (a, i) { a.classList.toggle('lock', !abierta(i + 1)); });
    }
    refresh();
    var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var idx = links.findIndex(function (a) { return a.getAttribute('href') === '#' + e.target.id; }); links.forEach(function (a, i) { a.classList.toggle('on', i === idx); a.classList.toggle('done', i < idx); }); }); }, { rootMargin: '-40% 0px -55% 0px' });
      main.querySelectorAll('section.step').forEach(function (s) { io.observe(s); });
    }
  }

  document.documentElement.setAttribute('data-paleta', paleta());
  document.documentElement.setAttribute('data-estilo', estilo());
  function arrancar(j) { M = j; KEY = (PREVIA ? 'previa' + SUF + '-' : 'equipo-') + M.id; data = store(KEY) || {}; render(); }
  if (PREVIA) { var j = store('taller-mision' + SUF); if (j) arrancar(j); else app.innerHTML = '<div class="wrap" style="padding:40px 16px">' + T('loadFail') + '</div>'; return; }
  fetch('mision.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('red'); return r.text(); })
    .then(function (t) { var j; try { j = JSON.parse(t); } catch (e) { app.innerHTML = '<div class="wrap" style="padding:40px 16px">' + T('badJson') + '</div>'; return; } arrancar(j); })
    .catch(function () { app.innerHTML = '<div class="wrap" style="padding:40px 16px">' + T('loadFail') + '</div>'; });
})();
