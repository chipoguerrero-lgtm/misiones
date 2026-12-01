/* Fábrica de misiones · v1.0 · Designed and built by Chipo (Lic. Cristóbal Guerrero Hernández, UPSRJ)
   Asistente de cinco pasos que arma el mision.json de una misión por equipos de tres fases,
   muestra tres propuestas (enfoque pedagógico × diseño) y entrega el sitio en un .zip. */
(function () {
  'use strict';
  var B = window.BANCO_PREGUNTAS, CFG = window.MISIONES_CONFIG || {};
  var $ = function (id) { return document.getElementById(id); };
  var KEY = 'fabrica-proyecto';
  var FASES = [['introduccion', '1 · Introducción'], ['investigacion', '2 · Investigación'], ['presentacion', '3 · Presentación']];
  var PALETAS = [
    ['upsrj', 'UPSRJ', 'Verde, teal y amarillo institucionales', ['#F3F5F1', '#1C2321', '#2D6A8E', '#3F7272', '#FEC700']],
    ['montana', 'Montaña', 'Pino, olivo y salvia', ['#E6ECE9', '#2A3A34', '#3A4E46', '#556B58', '#E2B93B']],
    ['oceano', 'Océano', 'Azul marino, turquesa y coral', ['#EEF3F7', '#10263B', '#0B5A8C', '#0E7C86', '#FF8A5C']],
    ['terracota', 'Terracota', 'Barro, olivo y ocre', ['#F7F1EA', '#3A2418', '#A0442A', '#63712A', '#E3A33B']],
    ['ciruela', 'Ciruela', 'Ciruela, frambuesa y oro', ['#F6F2F7', '#2B1D33', '#6A2C70', '#B23A6E', '#E8B04A']]
  ];
  var ESTILOS = [
    ['cuaderno', 'Cuaderno', 'Títulos manuscritos, esquinas redondas.', "'Kalam',cursive"],
    ['academico', 'Académico', 'Títulos con serifa, aspecto de documento.', "Georgia,'Times New Roman',serif"],
    ['moderno', 'Moderno', 'Títulos en negrita, bloques con borde de color.', "inherit;font-weight:800"]
  ];
  var PRODUCTOS = ['infografía', 'cartel', 'presentación', 'video', 'reporte técnico'];
  var ENFOQUES = {
    guiada: { nombre: 'Guiada', desc: 'Más apoyos: pistas en cada pregunta, dos artículos, textos más cortos y menos preguntas propias en la entrevista.', puntos: ['Pistas visibles en cada pregunta', '{a} artículos académicos', 'Introducción de 100 a 300 palabras', 'Entrevista con 2 preguntas propias'] },
    equilibrada: { nombre: 'Equilibrada', desc: 'La estructura tal como la diseñaste.', puntos: ['Pistas visibles en cada pregunta', '{a} artículos académicos', 'Introducción de 150 a 400 palabras', 'Entrevista con 4 preguntas propias'] },
    autonoma: { nombre: 'Autónoma', desc: 'Menos andamiaje: sin pistas, una fuente más, textos más extensos y una pregunta de limitaciones.', puntos: ['Sin pistas: los equipos deciden cómo responder', '{a} artículos académicos', 'Introducción de 250 a 600 palabras', 'Entrevista con 4 preguntas propias'] }
  };

  // ---------- estado ----------
  function nuevo() {
    var sel = {};
    FASES.forEach(function (f) { sel[f[0]] = {}; B[f[0]].forEach(function (q) { if (q.rec) sel[f[0]][q.id] = true; }); });
    var ent = {}; B.entrevista.forEach(function (q) { if (q.rec) ent[q.id] = true; });
    return {
      paso: 1,
      d: { titulo: '', asunto: '', asignatura: '', programa: '', campo: '', lugar: 'Querétaro y la universidad', docente: CFG.docente && CFG.docente !== 'Nombre del docente' ? CFG.docente : '', institucion: CFG.institucion || '', grupos: '', emin: 2, emax: 5, idioma: 'es', productos: PRODUCTOS.slice(), objetivo: '', contenido: '' },
      archivos: [],
      temas: [{ nombre: '', pista: '', problema: '', buscar: '' }, { nombre: '', pista: '', problema: '', buscar: '' }, { nombre: '', pista: '', problema: '', buscar: '' }],
      sel: sel, edit: {}, extra: { introduccion: [], investigacion: [], presentacion: [] },
      ent: ent, entExtra: [], foto: true, entrevista: true, ia: true, articulos: 3,
      paleta: CFG.paleta || 'upsrj', estilo: CFG.estilo || 'cuaderno',
      opciones: null, elegida: null, faseTab: 'introduccion'
    };
  }
  var S = cargar() || nuevo();
  if (!S.d.productos) S.d.productos = PRODUCTOS.slice();
  if (!S.archivos) S.archivos = [];
  function cargar() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function guardar() { try { localStorage.setItem(KEY, JSON.stringify(S)); $('guardado').textContent = 'Guardado en este navegador.'; } catch (e) { $('guardado').textContent = 'No se pudo guardar en este navegador.'; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function slug(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'mision'; }
  function rellenar(t) {
    return String(t || '').replace(/\{asunto\}/g, S.d.asunto || 'el tema').replace(/\{campo\}/g, S.d.campo || 'su profesión').replace(/\{lugar\}/g, S.d.lugar || 'su contexto');
  }
  function copiar(texto, btn) {
    var t = btn.textContent, ok = function () { btn.textContent = '¡Copiado!'; setTimeout(function () { btn.textContent = t; }, 2200); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texto).then(ok, function () { manual(texto); ok(); }); else { manual(texto); ok(); }
  }
  function manual(texto) { var ta = document.createElement('textarea'); ta.value = texto; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); }

  // ---------- navegación ----------
  var NOMBRES = ['Clase y objetivo', 'Temas', 'Fases y preguntas', 'Colores y estilo', 'Tres propuestas'];
  function irA(n) {
    S.paso = Math.max(1, Math.min(5, n)); guardar();
    document.querySelectorAll('[data-paso]').forEach(function (s) { s.hidden = +s.dataset.paso !== S.paso; });
    $('pasosFab').innerHTML = NOMBRES.map(function (x, i) { return '<li><button type="button" data-ir="' + (i + 1) + '"' + (i + 1 === S.paso ? ' aria-current="step"' : '') + (i + 1 < S.paso ? ' class="hecho"' : '') + '>' + (i + 1) + ' · ' + x + '</button></li>'; }).join('');
    $('atras').disabled = S.paso === 1; $('adelante').hidden = S.paso === 5;
    if (S.paso === 2) pintarTemas();
    if (S.paso === 3) pintarFases();
    if (S.paso === 4) pintarApariencia();
    if (S.paso === 5) pintarOpciones();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  $('pasosFab').addEventListener('click', function (e) { var b = e.target.closest('[data-ir]'); if (b) irA(+b.dataset.ir); });
  $('atras').addEventListener('click', function () { irA(S.paso - 1); });
  $('adelante').addEventListener('click', function () { irA(S.paso + 1); });

  // ---------- 1 · datos ----------
  document.querySelectorAll('[data-d]').forEach(function (el) {
    var k = el.dataset.d; if (S.d[k] != null) el.value = S.d[k];
    el.addEventListener('input', function () { S.d[k] = el.type === 'number' ? +el.value : el.value; guardar(); if (k === 'objetivo') revisarVerbos(); });
    el.addEventListener('change', function () { S.d[k] = el.type === 'number' ? +el.value : el.value; guardar(); });
  });
  function revisarVerbos() {
    var o = ' ' + (S.d.objetivo || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), vagos = B.verbosVagos.filter(function (v) { return new RegExp('[^a-z](' + v[1] + ')').test(o); }).map(function (v) { return v[0]; });
    $('verbos').className = 'status' + (vagos.length ? ' err' : '');
    $('verbos').textContent = vagos.length ? 'El objetivo usa «' + vagos.join('», «') + '», que no se puede observar. Prueba con: ' + B.verbosObservables.join(', ') + '.' : '';
  }
  revisarVerbos();
  function pintarProductos() {
    $('productos').innerHTML = PRODUCTOS.map(function (p) { return '<label><input type="checkbox" data-prod="' + p + '"' + (S.d.productos.indexOf(p) > -1 ? ' checked' : '') + '>' + p.charAt(0).toUpperCase() + p.slice(1) + '</label>'; }).join('');
  }
  pintarProductos();
  if (S.d.logos == null) S.d.logos = true;
  $('d-logos').checked = S.d.logos !== false;
  $('d-logos').addEventListener('change', function () { S.d.logos = this.checked; S.opciones = null; guardar(); });
  $('productos').addEventListener('change', function (e) {
    var p = e.target.dataset.prod; if (!p) return;
    S.d.productos = PRODUCTOS.filter(function (x) { var el = document.querySelector('[data-prod="' + x + '"]'); return el && el.checked; });
    if (!S.d.productos.length) { S.d.productos = [p]; e.target.checked = true; }
    guardar();
  });

  // archivos de la clase (PDF, PowerPoint, Word)
  function pintarArchivos() {
    $('archivosLista').innerHTML = S.archivos.map(function (a, i) {
      return '<div class="archivo"><b>📄 ' + esc(a.nombre) + '</b><span class="fict">' + a.palabras + ' palabras · ' + a.conceptos.length + ' conceptos clave</span><button class="btn alt mini" type="button" data-quitar-arch="' + i + '">Quitar</button>' +
        (a.conceptos.length ? '<div class="conceptos">' + a.conceptos.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div>' : '') + '</div>';
    }).join('');
  }
  pintarArchivos();
  $('d-archivo').addEventListener('change', function () {
    var files = Array.prototype.slice.call(this.files || []), st = $('archivoSt'); this.value = '';
    if (!files.length) return;
    st.className = 'status'; st.textContent = 'Leyendo ' + files.map(function (f) { return f.name; }).join(', ') + '…';
    var hechos = 0, errores = [];
    files.reduce(function (cad, f) {
      return cad.then(function () { return window.leerArchivoClase(f); }).then(function (r) {
        var txt = r.texto.trim(), pal = txt ? txt.split(/\s+/).length : 0;
        if (!pal) { errores.push(f.name + ': no tiene texto que se pueda leer (¿es un escaneo?)'); return; }
        S.d.contenido = (S.d.contenido ? S.d.contenido.trim() + '\n\n' : '') + '=== ' + f.name + ' ===\n' + txt;
        S.archivos = S.archivos.filter(function (a) { return a.nombre !== f.name; });
        S.archivos.push({ nombre: f.name, palabras: pal, conceptos: r.conceptos });
        r.conceptos.slice(0, 2).forEach(function (c) { S.sel.investigacion['c-' + slug(c)] = true; });
        hechos++;
      }).catch(function (e) { errores.push(f.name + ': ' + e.message); });
    }, Promise.resolve()).then(function () {
      $('d-contenido').value = S.d.contenido; guardar(); pintarArchivos();
      var n = conceptos().length;
      st.className = 'status' + (errores.length ? ' err' : ' ok');
      st.textContent = (hechos ? '✓ Leído' + (hechos > 1 ? 's ' + hechos + ' archivos' : '') + '. Encontré ' + n + ' conceptos clave: en el paso 3 verás preguntas con ellos, en el grupo «Del documento de tu clase».' : '') + (errores.length ? ' No se pudo leer: ' + errores.join(' · ') : '');
    });
  });
  $('archivosLista').addEventListener('click', function (e) {
    var b = e.target.closest('[data-quitar-arch]'); if (!b) return;
    var a = S.archivos.splice(+b.dataset.quitarArch, 1)[0];
    if (a) S.d.contenido = String(S.d.contenido || '').replace(new RegExp('(\\n\\n)?=== ' + a.nombre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ' ===\\n[\\s\\S]*?(?=\\n\\n=== |$)'), '').trim();
    $('d-contenido').value = S.d.contenido; guardar(); pintarArchivos();
  });
  function conceptos() { var v = {}, o = []; S.archivos.forEach(function (a) { a.conceptos.forEach(function (c) { if (!v[c.toLowerCase()]) { v[c.toLowerCase()] = 1; o.push(c); } }); }); return o; }

  // ---------- 2 · temas ----------
  function pintarTemas() {
    $('temas').innerHTML = S.temas.map(function (t, i) {
      return '<div class="tema-fila"><h3>Equipo ' + (i + 1) + '</h3>' + (S.temas.length > 1 ? '<button class="btn alt mini quitar" type="button" data-quitar="' + i + '" aria-label="Quitar el tema ' + (i + 1) + '">Quitar</button>' : '') +
        '<div class="cols"><div><label class="q" for="t' + i + 'n">Nombre del tema</label><input type="text" id="t' + i + 'n" data-t="' + i + '" data-c="nombre" value="' + esc(t.nombre) + '"></div>' +
        '<div><label class="q" for="t' + i + 'p">Pista: dónde o por dónde empezar</label><input type="text" id="t' + i + 'p" data-t="' + i + '" data-c="pista" value="' + esc(t.pista) + '"></div></div>' +
        '<div class="cols"><div><label class="q" for="t' + i + 'r">Problema de partida</label><input type="text" id="t' + i + 'r" data-t="' + i + '" data-c="problema" value="' + esc(t.problema) + '"></div>' +
        '<div><label class="q" for="t' + i + 'b">Palabras de búsqueda</label><input type="text" id="t' + i + 'b" data-t="' + i + '" data-c="buscar" value="' + esc(t.buscar) + '" placeholder="palabra 1, palabra 2"></div></div></div>';
    }).join('');
  }
  $('temas').addEventListener('input', function (e) { var el = e.target; if (el.dataset.t == null) return; S.temas[+el.dataset.t][el.dataset.c] = el.value; guardar(); });
  $('temas').addEventListener('click', function (e) { var b = e.target.closest('[data-quitar]'); if (!b) return; S.temas.splice(+b.dataset.quitar, 1); guardar(); pintarTemas(); });
  $('addTema').addEventListener('click', function () { S.temas.push({ nombre: '', pista: '', problema: '', buscar: '' }); guardar(); pintarTemas(); var x = document.querySelectorAll('.tema-fila input'); if (x.length) x[x.length - 4].focus(); });

  // ---------- 3 · fases ----------
  function qsDoc(fase) {
    if (fase === 'presentacion') return [];
    return conceptos().map(function (c) {
      return fase === 'investigacion'
        ? { id: 'c-' + slug(c), tipo: 'documento', titulo: c, label: '¿Qué relación tiene «' + c + '» con su tema? Explíquenlo con apoyo de sus artículos.', labelSimple: '¿Cómo se relaciona «' + c + '» con su tema?' }
        : { id: 'ci-' + slug(c), tipo: 'documento', titulo: c + ' en lo observado', label: '¿Qué observaron en su tema que se relacione con «' + c + '»?', labelSimple: '¿Qué vieron que tenga que ver con «' + c + '»?' };
    }).map(function (q) { var e = S.edit[q.id] || {}; return Object.assign({}, q, { label: e.label || q.label, labelSimple: e.labelSimple != null ? e.labelSimple : q.labelSimple, titulo: e.titulo || q.titulo }); });
  }
  function qsDe(fase) {
    return qsDoc(fase).concat(B[fase].map(function (q) { var e = S.edit[q.id] || {}; return Object.assign({}, q, { label: e.label || rellenar(q.label), labelSimple: e.labelSimple != null ? e.labelSimple : rellenar(q.labelSimple), titulo: e.titulo || rellenar(q.titulo) }); })
      .concat(S.extra[fase].map(function (x) { return Object.assign({ tipo: 'propia' }, x); })));
  }
  function pintarFases() {
    $('faseTabs').innerHTML = FASES.map(function (f) { var n = Object.keys(S.sel[f[0]]).filter(function (k) { return S.sel[f[0]][k]; }).length; return '<button type="button" role="tab" aria-selected="' + (S.faseTab === f[0]) + '" data-fase="' + f[0] + '">' + f[1] + ' · ' + n + '</button>'; }).join('');
    var f = S.faseTab, html = '';
    if (f === 'introduccion') html += '<div class="opciones-fase"><label><input type="checkbox" data-op="foto"' + (S.foto ? ' checked' : '') + '> Pedir foto de evidencia en el lugar (con su descripción para quien no puede verla)</label></div>';
    if (f === 'investigacion') html += '<div class="opciones-fase"><label>Artículos académicos por equipo <input type="number" min="1" max="6" data-op="articulos" value="' + S.articulos + '"></label>' +
      '<label><input type="checkbox" data-op="entrevista"' + (S.entrevista ? ' checked' : '') + '> Incluir entrevista</label>' +
      '<label><input type="checkbox" data-op="ia"' + (S.ia ? ' checked' : '') + '> Incluir revisión con un asistente de IA (actúa como árbitro: pregunta y pide verificar; no redacta)</label>' +
      '<p class="fict" style="margin:0">La introducción con mínimo y máximo de palabras y las fichas de artículos con referencia APA 7 se incluyen siempre.</p></div>';
    var grupos = {}, orden = [];
    qsDe(f).forEach(function (q) { var g = q.tipo === 'propia' ? 'Tus preguntas' : q.tipo === 'documento' ? '📄 Del documento de tu clase' : B.tipos[q.tipo]; if (!grupos[g]) { grupos[g] = []; orden.push(g); } grupos[g].push(q); });
    orden.forEach(function (g) { html += '<div class="grupo-q"><h4>' + esc(g) + '</h4>' + grupos[g].map(function (q) { return preg(f, q); }).join('') + '</div>'; });
    if (f === 'investigacion' && S.entrevista) {
      html += '<div class="grupo-q"><h4>Preguntas guía de la entrevista</h4>' + B.entrevista.map(function (q) { var e = S.edit[q.id] || {}; return preg('entrevista', { id: q.id, label: e.label || rellenar(q.texto), soloTexto: true }); }).join('') +
        S.entExtra.map(function (x) { return preg('entrevista', Object.assign({ soloTexto: true, propia: true }, x)); }).join('') + '</div>';
    }
    html += '<div class="agregar"><h3>Agregar una pregunta propia</h3><label class="q" for="np-l">Pregunta</label><input type="text" id="np-l">' +
      '<div class="cols"><div><label class="q" for="np-s">Versión simplificada (recomendada)</label><input type="text" id="np-s"></div><div><label class="q" for="np-t">Encabezado en el PDF</label><input type="text" id="np-t" placeholder="Ej.: Impacto económico"></div></div>' +
      '<label class="q" for="np-c">Tipo de respuesta</label><select id="np-c"><option value="textarea">Párrafo</option><option value="lista">Lista de 3 puntos</option>' + (f === 'investigacion' && S.entrevista ? '<option value="entrevista">Pregunta guía de la entrevista</option>' : '') + '</select>' +
      '<div class="row"><button class="btn teal" type="button" id="np-add">Agregar a esta fase</button></div></div>';
    $('fasePanel').innerHTML = html;
  }
  function preg(fase, q) {
    var on = fase === 'entrevista' ? (q.propia ? true : !!S.ent[q.id]) : !!S.sel[fase][q.id];
    return '<div class="preg' + (on ? ' on' : '') + '"><input type="checkbox" aria-label="Incluir: ' + esc(q.label) + '" data-sel="' + fase + '|' + q.id + '"' + (on ? ' checked' : '') + '>' +
      '<span class="txt">' + esc(q.label) + '</span>' + (q.campo === 'lista' ? '<span class="tag">lista</span>' : '<span></span>') +
      (q.soloTexto ? '' : '<span class="sub">' + (q.labelSimple ? 'Simple: ' + esc(q.labelSimple) + ' · ' : '') + 'PDF: ' + esc(q.titulo || '') + '</span>') +
      '<details class="sub"><summary>Editar</summary><div class="edit">' +
      '<input type="text" data-ed="' + fase + '|' + q.id + '|label" value="' + esc(q.label) + '" aria-label="Pregunta">' +
      (q.soloTexto ? '' : '<input type="text" data-ed="' + fase + '|' + q.id + '|labelSimple" value="' + esc(q.labelSimple || '') + '" aria-label="Versión simplificada" placeholder="Versión simplificada">' +
        '<input type="text" data-ed="' + fase + '|' + q.id + '|titulo" value="' + esc(q.titulo || '') + '" aria-label="Encabezado en el PDF" placeholder="Encabezado en el PDF">') +
      ((q.tipo === 'propia' || q.propia) ? '<button class="btn alt mini" type="button" data-borrar="' + fase + '|' + q.id + '">Borrar esta pregunta</button>' : '') + '</div></details></div>';
  }
  $('faseTabs').addEventListener('click', function (e) { var b = e.target.closest('[data-fase]'); if (!b) return; S.faseTab = b.dataset.fase; guardar(); pintarFases(); });
  $('fasePanel').addEventListener('change', function (e) {
    var el = e.target;
    if (el.dataset.sel) { var p = el.dataset.sel.split('|'); if (p[0] === 'entrevista') { if (S.entExtra.some(function (x) { return x.id === p[1]; })) { if (!el.checked) S.entExtra = S.entExtra.filter(function (x) { return x.id !== p[1]; }); } else S.ent[p[1]] = el.checked; } else S.sel[p[0]][p[1]] = el.checked; guardar(); el.closest('.preg').classList.toggle('on', el.checked); actualizarTabs(); }
    if (el.dataset.op) { S[el.dataset.op] = el.type === 'checkbox' ? el.checked : Math.max(1, Math.min(6, +el.value || 3)); guardar(); if (el.dataset.op === 'entrevista') pintarFases(); }
  });
  $('fasePanel').addEventListener('input', function (e) {
    var el = e.target; if (!el.dataset.ed) return;
    var p = el.dataset.ed.split('|'), lista = p[0] === 'entrevista' ? S.entExtra : S.extra[p[0]], x = (lista || []).filter(function (y) { return y.id === p[1]; })[0];
    if (x) x[p[2]] = el.value; else { S.edit[p[1]] = S.edit[p[1]] || {}; S.edit[p[1]][p[2]] = el.value; }
    guardar(); var t = el.closest('.preg').querySelector('.txt'); if (p[2] === 'label') t.textContent = el.value;
  });
  $('fasePanel').addEventListener('click', function (e) {
    var b = e.target.closest('[data-borrar]');
    if (b) { var p = b.dataset.borrar.split('|'); if (p[0] === 'entrevista') S.entExtra = S.entExtra.filter(function (x) { return x.id !== p[1]; }); else { S.extra[p[0]] = S.extra[p[0]].filter(function (x) { return x.id !== p[1]; }); delete S.sel[p[0]][p[1]]; } guardar(); pintarFases(); return; }
    if (e.target.id === 'np-add') {
      var l = $('np-l').value.trim(); if (!l) { $('np-l').focus(); return; }
      var c = $('np-c').value, id = 'x' + Date.now().toString(36);
      if (c === 'entrevista') S.entExtra.push({ id: id, label: l });
      else { S.extra[S.faseTab].push({ id: id, label: l, labelSimple: $('np-s').value.trim(), titulo: $('np-t').value.trim() || l.replace(/[¿?]/g, '').slice(0, 60), campo: c, n: c === 'lista' ? 3 : undefined }); S.sel[S.faseTab][id] = true; }
      guardar(); pintarFases();
    }
  });
  function actualizarTabs() { document.querySelectorAll('#faseTabs [data-fase]').forEach(function (b) { var f = b.dataset.fase, n = Object.keys(S.sel[f]).filter(function (k) { return S.sel[f][k]; }).length; b.textContent = FASES.filter(function (x) { return x[0] === f; })[0][1] + ' · ' + n; }); }

  // ---------- afinar con IA (cualquier asistente) ----------
  var IAS = [['ChatGPT', 'https://chatgpt.com/'], ['Claude', 'https://claude.ai/new'], ['Gemini', 'https://gemini.google.com/app'], ['Copilot', 'https://copilot.microsoft.com/']];
  function promptIA(tipo) {
    var temas = S.temas.filter(function (t) { return t.nombre; }).map(function (t) { return '- ' + t.nombre + (t.problema ? ' (problema: ' + t.problema + ')' : ''); }).join('\n') || '(todavía no hay temas)';
    var base = ['Eres un diseñador instruccional universitario. Ayúdame a diseñar una misión por equipos de tres fases (1 introducción: observar y formular hipótesis; 2 investigación: artículos académicos, contexto, entrevista; 3 presentación: hallazgos, propuesta, conclusiones, reflexión).', '',
      'Asignatura: ' + (S.d.asignatura || '—') + ' · Programa: ' + (S.d.programa || '—') + ' · Profesión: ' + (S.d.campo || '—'),
      'Tema general: ' + (S.d.asunto || '—') + ' · Contexto local: ' + (S.d.lugar || '—'),
      'Objetivo de aprendizaje: ' + (S.d.objetivo || '—'), 'Productos finales que pueden elegir los equipos: ' + S.d.productos.join(', '), '', 'Temas de los equipos:', temas, ''];
    if (S.d.contenido) base.push('Contenido técnico de la clase' + (S.archivos.length ? ' (extraído de: ' + S.archivos.map(function (a) { return a.nombre; }).join(', ') + ')' : '') + ':', S.d.contenido.length > 20000 ? S.d.contenido.slice(0, 20000) + '\n[…texto recortado]' : S.d.contenido, '');
    if (conceptos().length) base.push('Conceptos clave de la clase: ' + conceptos().join('; '), 'Usa estos conceptos en las preguntas.', '');
    if (tipo === 'temas') base.push('Propón entre 6 y 9 temas, uno por equipo, adecuados al objetivo y al contexto local. No inventes ubicaciones, cifras ni nombres de personas: si no los sabes, escribe [completar].',
      '', 'RESPONDE SOLO con líneas en este formato exacto, una por tema, sin numerar y sin texto adicional:', 'TEMA | nombre del tema | pista: dónde o por dónde empezar | problema de partida | palabras de búsqueda separadas por comas');
    else base.push('Propón preguntas específicas para este contenido: 3 para la fase 1, 4 para la fase 2, 3 para la fase 3 y 3 preguntas guía para una entrevista. Usa verbos observables; evita preguntas que se respondan con sí o no o que solo pidan memorizar. Cada pregunta debe tener una versión simplificada: frases cortas y palabras comunes, para estudiantes Sordos que leen español como segunda lengua.',
      '', 'RESPONDE SOLO con líneas en este formato exacto, sin numerar y sin texto adicional:', 'F1 | pregunta | versión simplificada | encabezado corto para el documento', 'F2 | pregunta | versión simplificada | encabezado corto para el documento', 'F3 | pregunta | versión simplificada | encabezado corto para el documento', 'ENT | pregunta guía de la entrevista');
    return base.join('\n');
  }
  function cajaIA(el) {
    var tipo = el.dataset.ia;
    el.innerHTML = '<ol><li>Pulsa <b>Copiar instrucciones</b>. Incluyen tu objetivo, tus temas y tu contenido técnico.</li><li>Pégalas en el asistente que prefieras.</li><li>Copia su respuesta completa, pégala abajo y pulsa <b>Agregar sugerencias</b>. Aparecerán como casillas marcadas que puedes revisar.</li></ol>' +
      '<div class="row"><button class="btn teal" type="button" data-cp>Copiar instrucciones</button>' + IAS.map(function (a) { return '<a class="btn alt" target="_blank" rel="noopener" href="' + a[1] + '">' + a[0] + ' ↗</a>'; }).join('') + '</div>' +
      '<label class="q" for="ia-' + tipo + '">Respuesta de la IA</label><textarea id="ia-' + tipo + '"></textarea><div class="row"><button class="btn alt" type="button" data-pg>Agregar sugerencias</button></div><p class="status" aria-live="polite"></p>';
    el.querySelector('[data-cp]').addEventListener('click', function () { copiar(promptIA(tipo), this); });
    el.querySelector('[data-pg]').addEventListener('click', function () {
      var r = importarIA(el.querySelector('textarea').value), st = el.querySelector('.status');
      st.className = 'status' + (r.total ? ' ok' : ' err');
      st.textContent = r.total ? 'Agregado: ' + [r.temas && r.temas + ' temas', r.preg && r.preg + ' preguntas', r.ent && r.ent + ' preguntas de entrevista'].filter(Boolean).join(', ') + '.' : 'No encontré líneas con el formato esperado (por ejemplo, «F1 | pregunta | simple | encabezado»). Pídele a la IA que respete el formato.';
      if (r.total) { el.querySelector('textarea').value = ''; guardar(); if (S.paso === 2) pintarTemas(); if (S.paso === 3) pintarFases(); }
    });
  }
  function importarIA(txt) {
    var r = { temas: 0, preg: 0, ent: 0, total: 0 }, mapa = { F1: 'introduccion', F2: 'investigacion', F3: 'presentacion' };
    String(txt || '').split(/\r?\n/).forEach(function (ln) {
      var p = ln.replace(/^[\s*\-•\d.)]+/, '').split('|').map(function (x) { return x.trim().replace(/^\*+|\*+$/g, ''); });
      if (p.length < 2) return;
      var tag = p[0].toUpperCase();
      if (tag === 'TEMA' && p[1]) {
        var vacio = S.temas.filter(function (t) { return !t.nombre && !t.problema; })[0], t = { nombre: p[1], pista: p[2] || '', problema: p[3] || '', buscar: p[4] || '' };
        if (vacio) Object.assign(vacio, t); else S.temas.push(t); r.temas++;
      } else if (mapa[tag] && p[1]) {
        var id = 'x' + Date.now().toString(36) + r.preg; S.extra[mapa[tag]].push({ id: id, label: p[1], labelSimple: p[2] || '', titulo: p[3] || p[1].replace(/[¿?]/g, '').slice(0, 60), campo: 'textarea' }); S.sel[mapa[tag]][id] = true; r.preg++;
      } else if (tag === 'ENT' && p[1]) { S.entExtra.push({ id: 'x' + Date.now().toString(36) + 'e' + r.ent, label: p[1] }); r.ent++; }
    });
    r.total = r.temas + r.preg + r.ent; return r;
  }
  document.querySelectorAll('[data-ia]').forEach(cajaIA);

  // ---------- 4 · apariencia ----------
  function pintarApariencia() {
    $('paletas').innerHTML = PALETAS.map(function (p) { return '<button type="button" class="paleta" role="radio" aria-checked="' + (p[0] === S.paleta) + '" data-p="' + p[0] + '"><div class="sw">' + p[3].map(function (c) { return '<span style="background:' + c + '"></span>'; }).join('') + '</div><b>' + p[1] + '</b><br><small>' + p[2] + '</small></button>'; }).join('');
    var pal = PALETAS.filter(function (p) { return p[0] === S.paleta; })[0][3];
    $('estilos').innerHTML = ESTILOS.map(function (e) { return '<button type="button" class="estilo" role="radio" aria-checked="' + (e[0] === S.estilo) + '" data-e="' + e[0] + '"><div class="muestra" style="font-family:' + e[3] + ';color:' + pal[2] + '">Fase 2</div><b>' + e[1] + '</b><br><small>' + e[2] + '</small></button>'; }).join('');
    document.documentElement.setAttribute('data-paleta', S.paleta); document.documentElement.setAttribute('data-estilo', S.estilo);
  }
  $('paletas').addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (!b) return; S.paleta = b.dataset.p; S.opciones = null; guardar(); pintarApariencia(); });
  $('estilos').addEventListener('click', function (e) { var b = e.target.closest('[data-e]'); if (!b) return; S.estilo = b.dataset.e; S.opciones = null; guardar(); pintarApariencia(); });

  // ---------- construir mision.json ----------
  function clave(id) { return 'q_' + id.replace(/[^a-z0-9]/gi, '_').toLowerCase(); }
  function campoDe(q, enfoque) {
    var c = { tipo: q.campo === 'lista' ? 'lista' : 'textarea', k: clave(q.id), titulo: q.titulo || q.label.replace(/[¿?]/g, '').slice(0, 60), label: q.label };
    if (q.labelSimple) c.labelSimple = q.labelSimple;
    if (q.hint && enfoque !== 'autonoma') c.hint = rellenar(q.hint);
    if (c.tipo === 'lista') { c.n = q.n || 3; c.min = enfoque === 'guiada' ? Math.max(1, (q.min || c.n) - 1) : (q.min || c.n); c.item = q.item || 'Punto'; }
    return c;
  }
  function elegidas(fase) { return qsDe(fase).filter(function (q) { return S.sel[fase][q.id]; }); }
  function construir(enfoque) {
    var d = S.d, en = d.idioma === 'en', nA = enfoque === 'guiada' ? Math.max(1, Math.min(2, S.articulos)) : enfoque === 'autonoma' ? Math.min(6, S.articulos + 1) : S.articulos;
    var temas = S.temas.filter(function (t) { return t.nombre.trim(); }).map(function (t, i) { var o = { id: slug(t.nombre) || 'tema-' + (i + 1), nombre: t.nombre.trim() }; if (t.pista) o.pista = t.pista; if (t.problema) o.problema = t.problema; if (t.buscar) o.buscar = t.buscar; return o; });
    var vistos = {}; temas.forEach(function (t, i) { if (vistos[t.id]) t.id += '-' + (i + 1); vistos[t.id] = 1; });
    var f1 = elegidas('introduccion').map(function (q) { return campoDe(q, enfoque); });
    var f2 = elegidas('investigacion').map(function (q) { return campoDe(q, enfoque); });
    var f3 = elegidas('presentacion').map(function (q) { return campoDe(q, enfoque); });
    if (enfoque === 'autonoma' && !S.sel.presentacion['p-lim']) { var l = B.presentacion.filter(function (q) { return q.id === 'p-lim'; })[0]; f3.push(campoDe(Object.assign({}, l, { label: rellenar(l.label), labelSimple: rellenar(l.labelSimple), titulo: rellenar(l.titulo) }), enfoque)); }
    f1.push({ tipo: 'text', k: 'vid1', label: 'Enlace a un video del equipo (opcional; puede ser en Lengua de Señas Mexicana)', placeholder: 'https://drive.google.com/…', pdf: false });
    var prods = (d.productos && d.productos.length ? d.productos : PRODUCTOS);
    f3.push({ tipo: 'text', k: 'producto', label: 'Enlace a su producto en línea (obligatorio si eligen video; opcional en los demás)', placeholder: 'https://…', pdf: false });
    f3.push({ tipo: 'text', k: 'vid3', label: 'Enlace a un video de presentación (opcional; puede ser en Lengua de Señas Mexicana)', placeholder: 'https://…', pdf: false });
    var req = function (lista, extra) { return extra.concat(lista.filter(function (c) { return c.pdf !== false; }).map(function (c) { return c.k; })); };
    var guia = B.entrevista.filter(function (q) { return S.ent[q.id]; }).map(function (q) { return (S.edit[q.id] || {}).label || rellenar(q.texto); }).concat(S.entExtra.map(function (x) { return x.label; }));
    var propias = enfoque === 'guiada' ? 2 : 4;
    var m = {
      id: slug(d.titulo || d.asunto),
      titulo: d.titulo || 'Misión por equipos', asignatura: d.asignatura || '', programa: d.programa || '',
      descripcion: (d.asunto ? d.asunto.charAt(0).toUpperCase() + d.asunto.slice(1) : 'Misión por equipos') + ': ' + temas.length + ' equipos, tres fases.',
      formato: 'Misión por equipos · ' + ENFOQUES[enfoque].nombre.toLowerCase(),
      idioma: d.idioma || 'es'
    };
    if (en) m.botonSimpleLang = 'es';
    if (d.docente && d.docente !== CFG.docente) m.docente = d.docente;
    var gr = String(d.grupos || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean); if (gr.length) m.grupos = gr;
    m.equipo = { min: +d.emin || 1, max: Math.max(+d.emax || 5, +d.emin || 1) };
    m.lead = (d.objetivo ? '<b>Objetivo:</b> ' + esc(d.objetivo) + ' ' : '') + 'Cada equipo trabaja un tema distinto en tres fases: lo conoce y lo observa, investiga el problema que atiende y presenta sus hallazgos en un documento académico con formato APA que incluye el producto que elijan' + (prods.length > 1 ? ': ' + prods.join(', ').replace(/, ([^,]*)$/, ' o $1') : ': ' + prods[0]) + '.';
    m.leadSimple = 'Su equipo tiene un tema. 1. Lo conocen y lo observan. 2. Lo investigan. 3. Presentan lo que aprendieron.';
    m.temas = temas;
    m.documento = { titulo: '{tema}' + (d.asunto ? ': ' + d.asunto : '') };
    var intro1 = enfoque === 'guiada' ? 'Lean la pista, lleguen a su tema y respondan con calma. Cada pregunta trae una ayuda debajo. Todavía no expliquen: describan.' : 'Lleguen a su tema, registren lo que observan y formulen sus preguntas. Todavía no expliquen: describan.';
    m.fases = {
      introduccion: { titulo: 'Conozcan su tema', nav: 'Introducción', intro: intro1, introSimple: 'Vayan a su tema. Escriban lo que ven. Escriban sus preguntas.',
        objetivo: '<b>Propósito de esta fase:</b> distinguir lo que se observa de lo que se supone antes de investigar.', objetivoSimple: '<b>Meta:</b> separar lo que ven de lo que creen.', campos: f1, requeridos: req(f1, S.foto ? ['_foto'] : []) },
      investigacion: { titulo: 'Investiguen el problema', nav: 'Investigación', intro: 'Busquen ' + nA + ' artículo' + (nA > 1 ? 's' : '') + ' académico' + (nA > 1 ? 's' : '') + ' sobre el problema de su tema, respondan las preguntas, redacten la introducción' + (S.entrevista ? ' y hagan la entrevista' : '') + '.',
        introSimple: 'Busquen ' + nA + ' artículo' + (nA > 1 ? 's' : '') + '. Contesten las preguntas. Escriban la introducción.' + (S.entrevista ? ' Hagan la entrevista.' : ''),
        articulos: { n: nA, min: nA, intro: 'Usen Google Académico, SciELO, Redalyc o la biblioteca. Prefieran artículos con DOI de los últimos diez años.' },
        pdfTitulo: 'Planteamiento del problema', campos: f2,
        introduccion: { min: enfoque === 'guiada' ? 100 : enfoque === 'autonoma' ? 250 : 150, max: enfoque === 'guiada' ? 300 : enfoque === 'autonoma' ? 600 : 400, label: 'Introducción y contextualización', labelSimple: 'Introducción: expliquen su tema y por qué importa', hint: enfoque === 'autonoma' ? undefined : 'Presenten su tema, el problema que atiende y por qué importa. Citen al menos dos de sus artículos con el formato Autor (año).' },
        requeridos: ['articulos'].concat(req(f2, [])).concat(['intro_texto']).concat(S.entrevista ? ['entrevista'] : []) },
      presentacion: { titulo: 'Presenten sus hallazgos', nav: 'Presentación', intro: 'Cierren la investigación, elijan su producto final y descarguen su documento académico en PDF con formato APA: el producto va incluido como apéndice.', introSimple: 'Escriban sus conclusiones. Elijan su producto. Descarguen el PDF.',
        pdfTitulo: 'Hallazgos, propuesta y conclusiones', productos: prods, campos: f3, requeridos: req(f3, []).concat(['producto_final']) }
    };
    if (S.foto) m.fases.introduccion.foto = { requerida: true, tituloFigura: 'Evidencia de campo: {tema}', instruccion: 'Tomen una foto del lugar o de los materiales. Si aparecen personas, pidan permiso; nunca fotografíen rostros de menores. La foto se queda en este navegador y aparece como figura en su documento.' };
    if (S.entrevista && guia.length) m.fases.investigacion.entrevista = { titulo: 'Entrevista', intro: 'Lleven las preguntas guía y ' + propias + ' preguntas propias. Pidan permiso para tomar notas.', introSimple: 'Hagan las preguntas guía y ' + propias + ' preguntas suyas.', guia: guia, propias: propias, propiasMin: propias };
    if (S.ia) m.fases.investigacion.ia = { titulo: 'Revisión con un asistente de IA (opcional)', intro: 'Cuando tengan su investigación, pídanle a un asistente de IA que la revise como un <b>árbitro académico</b>. No escribe por ustedes: pregunta, señala huecos y les pide verificar.', introSimple: 'Una IA revisa su trabajo y les hace preguntas. No escribe por ustedes.',
      voces: [{ nombre: 'Árbitro de fuentes', texto: 'Pregunta si verificaron cada DOI y si el artículo dice lo que ustedes afirman.' }, { nombre: 'Árbitro de argumento', texto: 'Señala afirmaciones sin evidencia y saltos entre el problema general y su contexto.' }],
      prompt: ['Vas a actuar como un ÁRBITRO ACADÉMICO que revisa la investigación de un equipo de estudiantes universitarios de ' + (d.programa || 'licenciatura') + '. El trabajo es sobre {tema} y el problema que atiende: {problema}.', '',
        'FORMATO: escribe en texto claro y en párrafos cortos, sin audio. Si escribimos con errores, entiéndenos y no corrijas la redacción.', '',
        'RONDAS: máximo 5. Haz una sola pregunta por ronda y espera nuestra respuesta.', '- Ronda 1: pregúntanos cómo verificamos que cada artículo existe y que su DOI es correcto.', '- Ronda 2: elige una afirmación de nuestra introducción y pregúntanos qué artículo la sostiene.', '- Ronda 3: revisa nuestras referencias APA 7 y dinos qué elemento falta en una, sin escribirla por nosotros.', '- Rondas 4 y 5: señala un hueco entre el problema general y lo que ocurre en ' + (d.lugar || 'nuestro contexto') + ', y pregúntanos cómo lo cubriríamos.', '',
        'PROHIBIDO: redactar párrafos por nosotros; inventar artículos, autores, DOI o datos; decir que una fuente existe si no puedes comprobarlo.', '',
        'CIERRE: tres líneas con lo más sólido de nuestra investigación, lo más débil y una sola pregunta para que reflexionemos.', '', '{investigacion}'] };
    m.rubrica = { titulo: 'Cómo se evalúa · 4 dimensiones', encabezados: ['Dimensión', 'Nivel avanzado'], filas: [
      ['Observación e hipótesis', 'Distinguen lo observado de lo supuesto y formulan preguntas que la investigación puede responder.'],
      ['Fuentes y APA 7', nA + ' artículo' + (nA > 1 ? 's' : '') + ' verificable' + (nA > 1 ? 's' : '') + ', citado' + (nA > 1 ? 's' : '') + ' en el texto con Autor (año) y referenciado' + (nA > 1 ? 's' : '') + ' sin errores de formato.'],
      ['Contextualización', 'Relacionan el problema general con datos de ' + (d.lugar || 'su contexto') + (S.entrevista ? ' e integran la entrevista' : '') + '.'],
      ['Propuesta y reflexión', 'Proponen una acción viable sustentada en los hallazgos y explican qué aprendieron y cómo.']], nota: 'La conversión a calificación corresponde al programa institucional.' };
    return m;
  }

  // ---------- 5 · tres propuestas ----------
  function lista(cls, t, xs) { return '<div class="' + cls + '"><b>' + t + '</b><ul>' + xs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; }
  function otraPaleta(n) { var i = PALETAS.findIndex(function (p) { return p[0] === S.paleta; }); return PALETAS[(i + n) % PALETAS.length][0]; }
  function pintarOpciones() {
    var r = window.validarMision(JSON.stringify(construir('equilibrada'))), avisos = r.avisos.filter(function (a) { return !/labelSimple/.test(a) || /propia|q_x/.test(a); });
    var faltan = [];
    if (!S.d.titulo) faltan.push('Escribe el título de la misión (paso 1).');
    if (!S.temas.some(function (t) { return t.nombre.trim(); })) faltan.push('Agrega al menos un tema (paso 2).');
    $('revision').innerHTML = (faltan.length || r.errores.length ? lista('box-err', 'Antes de elegir:', faltan.concat(r.errores)) : '') + (avisos.length ? lista('box-warn', 'Sugerencias:', avisos) : '');
    if (faltan.length || r.errores.length) { $('opciones').innerHTML = ''; $('final').hidden = true; return; }
    if (!S.opciones) S.opciones = [{ enfoque: 'guiada', paleta: S.paleta, estilo: S.estilo }, { enfoque: 'equilibrada', paleta: otraPaleta(1), estilo: ESTILOS[(ESTILOS.findIndex(function (e) { return e[0] === S.estilo; }) + 1) % 3][0] }, { enfoque: 'autonoma', paleta: otraPaleta(2), estilo: ESTILOS[(ESTILOS.findIndex(function (e) { return e[0] === S.estilo; }) + 2) % 3][0] }];
    guardar();
    $('opciones').innerHTML = S.opciones.map(function (o, i) {
      var E = ENFOQUES[o.enfoque], v = 'abc'.charAt(i), nA = construir(o.enfoque).fases.investigacion.articulos.n;
      return '<div class="opcion' + (S.elegida === i ? ' elegida' : '') + '" data-op="' + i + '"><h3>Propuesta ' + 'ABC'.charAt(i) + ' · ' + E.nombre + '</h3><p class="enf">' + E.desc + '</p><ul>' + E.puntos.map(function (p) { return '<li>' + p.replace('{a}', nA) + '</li>'; }).join('') + '</ul>' +
        '<div class="sel"><label>Paleta<select data-cambia="paleta">' + PALETAS.map(function (p) { return '<option value="' + p[0] + '"' + (p[0] === o.paleta ? ' selected' : '') + '>' + p[1] + '</option>'; }).join('') + '</select></label>' +
        '<label>Estilo<select data-cambia="estilo">' + ESTILOS.map(function (e) { return '<option value="' + e[0] + '"' + (e[0] === o.estilo ? ' selected' : '') + '>' + e[1] + '</option>'; }).join('') + '</select></label></div>' +
        '<div class="mini-previa"><iframe title="Vista previa de la propuesta ' + 'ABC'.charAt(i) + '" tabindex="-1" loading="lazy" src="about:blank" data-v="' + v + '"></iframe></div>' +
        '<div class="row"><a class="btn alt mini" href="../taller/previa.html?v=' + v + '" target="_blank" rel="noopener">Probar en grande ↗</a><button class="btn teal mini" type="button" data-elegir="' + i + '">' + (S.elegida === i ? '✓ Elegida' : 'Elegir esta') + '</button></div></div>';
    }).join('');
    S.opciones.forEach(function (o, i) { prepararPrevia(i); });
    mostrarFinal();
  }
  function prepararPrevia(i) {
    var o = S.opciones[i], v = 'abc'.charAt(i);
    try { localStorage.setItem('taller-mision-' + v, JSON.stringify(construir(o.enfoque))); localStorage.setItem('taller-paleta-' + v, JSON.stringify(o.paleta)); localStorage.setItem('taller-estilo-' + v, JSON.stringify(o.estilo)); var ov = {}; if (S.d.institucion) ov.institucion = S.d.institucion; if (S.d.docente) ov.docente = S.d.docente; if (S.d.logos === false) ov.logos = []; localStorage.setItem('taller-cfg-' + v, JSON.stringify(ov)); localStorage.removeItem('previa-' + v + '-' + slug(S.d.titulo || S.d.asunto)); } catch (e) {}
    var fr = document.querySelector('iframe[data-v="' + v + '"]'); if (fr) fr.src = '../taller/previa.html?v=' + v + '&t=' + Date.now();
  }
  $('opciones').addEventListener('change', function (e) { var s = e.target.closest('[data-cambia]'); if (!s) return; var i = +s.closest('.opcion').dataset.op; S.opciones[i][s.dataset.cambia] = s.value; guardar(); prepararPrevia(i); mostrarFinal(); });
  $('opciones').addEventListener('click', function (e) { var b = e.target.closest('[data-elegir]'); if (!b) return; S.elegida = +b.dataset.elegir; guardar(); pintarOpciones(); $('final').scrollIntoView({ behavior: 'smooth' }); });
  function mostrarFinal() {
    if (S.elegida == null) { $('final').hidden = true; return; }
    var o = S.opciones[S.elegida], m = construir(o.enfoque);
    $('final').hidden = false;
    $('finalTxt').innerHTML = 'Propuesta ' + 'ABC'.charAt(S.elegida) + ' · ' + ENFOQUES[o.enfoque].nombre + ', paleta ' + PALETAS.filter(function (p) { return p[0] === o.paleta; })[0][1] + ' y estilo ' + ESTILOS.filter(function (e) { return e[0] === o.estilo; })[0][1] + '. La misión quedará en la carpeta <code>' + m.id + '/</code>.';
    $('urlFinal').textContent = 'https://TU-USUARIO.github.io/misiones/' + m.id + '/';
  }

  // ---------- .zip ----------
  function traer(ruta, bin) { return fetch(ruta, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(ruta); return bin ? r.arrayBuffer() : r.text(); }); }
  function configNueva(txt, o) {
    var rep = function (k, val) { txt = txt.replace(new RegExp('(\\n\\s*' + k + ":\\s*)'[^']*'"), "$1'" + String(val).replace(/'/g, "\\'") + "'"); };
    if (S.d.docente) rep('docente', S.d.docente);
    if (S.d.institucion) rep('institucion', S.d.institucion);
    rep('paleta', o.paleta); rep('estilo', o.estilo);
    if (S.d.logos === false) txt = txt.replace(/logos:\s*\[[\s\S]*?\n\s*\],/, 'logos: [],');
    return txt;
  }
  function entrada(m) { return { id: m.id, titulo: m.titulo, asignatura: m.asignatura, programa: m.programa, grupos: (m.grupos || []).join(', '), caso: m.descripcion }; }
  function descargar(blob, nombre) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }
  function zip(completo) {
    var o = S.opciones[S.elegida], m = construir(o.enfoque), st = $('zipSt'), z = new window.JSZip(), raiz = completo ? 'misiones/' : '';
    st.className = 'status'; st.textContent = 'Preparando el archivo…';
    var mjson = JSON.stringify(m, null, 1) + '\n';
    var trabajo = traer('../plantilla/index.html').then(function (ix) {
      z.file(raiz + m.id + '/index.html', ix.replace('<title>Misión por equipos</title>', '<title>' + esc(m.titulo) + '</title>'));
      z.file(raiz + m.id + '/mision.json', mjson);
    });
    if (completo) {
      z.file(raiz + '.nojekyll', '');
      trabajo = trabajo.then(function () { return traer('archivos.json'); }).then(function (t) {
        var lista = JSON.parse(t);
        return Promise.all(lista.map(function (f) {
          if (f === 'config.js') return traer('../config.js').then(function (c) { z.file(raiz + f, configNueva(c, o)); });
          if (f === 'catalogo.json') { z.file(raiz + f, JSON.stringify([entrada(m)], null, 1) + '\n'); return null; }
          if (f === 'fabrica/archivos.json') return traer('archivos.json').then(function (c) { z.file(raiz + f, c); });
          var bin = /\.(png|jpe?g|woff2?|mp3|mp4|pdf)$/i.test(f);
          return traer('../' + f, bin).then(function (c) { z.file(raiz + f, c, bin ? { binary: true } : undefined); });
        }));
      });
    } else {
      z.file('LEEME.txt', 'Misión «' + m.titulo + '» para agregar a un sitio de misiones que ya tienes.\n\n1. Sube la carpeta ' + m.id + '/ a tu repositorio.\n2. Agrega esta entrada a catalogo.json, separada de la anterior con una coma:\n\n' + JSON.stringify(entrada(m), null, 1) + '\n\n3. Para usar la paleta y el estilo de esta propuesta, en config.js escribe:\n  paleta: \'' + o.paleta + '\',\n  estilo: \'' + o.estilo + '\',\n');
    }
    trabajo.then(function () { return z.generateAsync({ type: 'blob' }); })
      .then(function (b) { descargar(b, completo ? 'misiones-' + m.id + '.zip' : 'mision-' + m.id + '.zip'); st.className = 'status ok'; st.textContent = '✓ Listo. Revisa tu carpeta de descargas.'; })
      .catch(function (e) { st.className = 'status err'; st.textContent = 'No se pudo crear el archivo (' + e.message + '). Si abriste la fábrica desde tu computadora sin servidor, ábrela desde tu sitio en GitHub Pages.'; });
  }
  $('zipSitio').addEventListener('click', function () { zip(true); });
  $('zipMision').addEventListener('click', function () { zip(false); });

  // ---------- proyecto ----------
  $('guardarProy').addEventListener('click', function () { descargar(new Blob([JSON.stringify({ fabrica: 1, proyecto: S })], { type: 'application/json' }), 'proyecto-' + slug(S.d.titulo || 'mision') + '.json'); });
  $('abrirProy').addEventListener('change', function () { var f = this.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { try { var j = JSON.parse(rd.result); if (!j.fabrica) throw 0; S = Object.assign(nuevo(), j.proyecto); guardar(); location.reload(); } catch (e) { alert('Ese archivo no es un proyecto de la fábrica.'); } }; rd.readAsText(f); });
  $('nuevoProy').addEventListener('click', function () { if (confirm('¿Empezar una misión nueva? Se borra el avance de este navegador (guárdalo antes si lo necesitas).')) { localStorage.removeItem(KEY); location.reload(); } });
  $('ejemploProy').addEventListener('click', function () {
    var n = nuevo();
    Object.assign(n.d, { titulo: 'Misión Agua UPSRJ', asunto: 'el cuidado del agua en el campus', asignatura: 'Sustentabilidad', programa: 'Ingeniería en Sistemas Automotrices', campo: 'la ingeniería automotriz', lugar: 'Querétaro y la UPSRJ', grupos: 'ISA 01, ISA 02', objetivo: 'Contrastar una práctica de cuidado del agua del campus con la evidencia académica y proponer una mejora viable.' });
    n.temas = [{ nombre: 'Captura de agua de lluvia', pista: 'Nave de techo blanco del norte', problema: 'Escasez de agua y sobreexplotación del acuífero', buscar: 'captación de agua de lluvia, acuífero, Querétaro' },
      { nombre: 'Planta tratadora', pista: 'Al sureste del Learning Center', problema: 'Aguas residuales sin reúso', buscar: 'tratamiento de aguas residuales, reúso, campus' },
      { nombre: 'Humedal artificial', pista: 'Frente al huerto universitario', problema: 'Tratamiento de agua con poca energía', buscar: 'humedal artificial, fitorremediación' }];
    S = n; guardar(); location.reload();
  });

  // ---------- accesibilidad ----------
  var bvb = document.querySelector('[data-a="bv"]'), a11y = {}; try { a11y = JSON.parse(localStorage.getItem('misiones-a11y') || '{}') || {}; } catch (e) {}
  if (a11y.bv) { document.body.classList.add('bv'); bvb.setAttribute('aria-pressed', 'true'); }
  bvb.addEventListener('click', function () { var on = !document.body.classList.contains('bv'); document.body.classList.toggle('bv', on); bvb.setAttribute('aria-pressed', on); a11y.bv = on; try { localStorage.setItem('misiones-a11y', JSON.stringify(a11y)); } catch (e) {} });

  document.documentElement.setAttribute('data-paleta', S.paleta); document.documentElement.setAttribute('data-estilo', S.estilo);
  irA(S.paso || 1);
})();
