/* Documento académico en PDF (formato APA 7, trabajo de estudiante) · Fábrica de misiones · Designed and built by Chipo
   Carta, márgenes de 2.54 cm, Arial/Helvetica 12, interlineado doble, sangría de 1.27 cm,
   número de página arriba a la derecha, portada, encabezados APA, figura con nota y
   referencias con sangría francesa. Las *palabras entre asteriscos* salen en cursiva. */
(function () {
  'use strict';
  var TX = {
    es: { f1: 'Exploración inicial', f2: 'Planteamiento del problema', lit: 'Revisión de la literatura', ent: 'Entrevista', f3: 'Propuesta y conclusiones', ia: 'Declaración de uso de inteligencia artificial', refs: 'Referencias',
      fig: 'Figura', figT: 'Evidencia de campo: {tema}', apx: 'Apéndice', apxTxt: 'El producto final del equipo ({p}) se presenta en el Apéndice.', resumen: 'Resumen', pc: 'Palabras clave:', hall: 'Hallazgos', fuentes: 'Fuentes', problema: 'El problema', equipo: 'Equipo', guion: 'Guion del video', escena: 'Escena', imagen: 'Lo que se ve', narr: 'Lo que se dice o se lee', enlaceV: 'Enlace al video:', accV: 'Accesibilidad: agreguen subtítulos y, si es posible, interpretación en Lengua de Señas Mexicana.', apertura: 'Apertura', cierre: 'Cierre', imgTit: 'Título de la investigación y nombres del equipo', imgFoto: 'Figura 1: fotografía del lugar', imgTxt: 'Texto en pantalla: «{t}»', imgRefs: 'Lista de referencias en pantalla', prods: { 'infografía': 'Infografía', 'cartel': 'Cartel', 'presentación': 'Presentación', 'video': 'Video', 'reporte técnico': 'Reporte técnico' }, nota: 'Nota.', foto: 'Fotografía tomada por el equipo.', vacio: '[Sin respuesta]', borrador: 'BORRADOR', grupo: 'Grupo', docente: 'Docente', entQ: 'Se entrevistó a {q}.',
      iaTxt: 'En la elaboración de este trabajo se utilizó {ia} como asistente de inteligencia artificial.', iaLink: 'La conversación puede consultarse en {u}.', iaResp: 'El equipo revisó el contenido y es responsable del texto final.', y: ' y ', meses: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'] },
    en: { f1: 'Initial Exploration', f2: 'Problem Statement', lit: 'Literature Review', ent: 'Interview', f3: 'Proposal and Conclusions', ia: 'Artificial Intelligence Use Statement', refs: 'References',
      fig: 'Figure', figT: 'Field Evidence: {tema}', apx: 'Appendix', apxTxt: 'The team’s final product ({p}) is presented in the Appendix.', resumen: 'Abstract', pc: 'Keywords:', hall: 'Findings', fuentes: 'Sources', problema: 'The Problem', equipo: 'Team', guion: 'Video Script', escena: 'Scene', imagen: 'What is shown', narr: 'What is said or read', enlaceV: 'Video link:', accV: 'Accessibility: add captions and, if possible, sign language interpretation.', apertura: 'Opening', cierre: 'Closing', imgTit: 'Research title and team names', imgFoto: 'Figure 1: photograph of the place', imgTxt: 'On-screen text: “{t}”', imgRefs: 'Reference list on screen', prods: { 'infografía': 'Infographic', 'cartel': 'Poster', 'presentación': 'Presentation', 'video': 'Video', 'reporte técnico': 'Technical report' }, nota: 'Note.', foto: 'Photograph taken by the team.', vacio: '[No answer]', borrador: 'DRAFT', grupo: 'Group', docente: 'Instructor', entQ: 'We interviewed {q}.',
      iaTxt: 'In preparing this paper, the team used {ia} as an artificial intelligence assistant.', iaLink: 'The conversation is available at {u}.', iaResp: 'The team reviewed the content and is responsible for the final text.', y: ' and ', meses: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] }
  };

  function limpia(s) {
    return String(s == null ? '' : s).replace(/<[^>]+>/g, '').replace(/[“”„]/g, '"').replace(/[‘’‚]/g, "'").replace(/[–—]/g, '-').replace(/…/g, '...')
      .replace(/[   ]/g, ' ').replace(/[^\x09\x0a\x0d\x20-\x7e¡-ÿ]/g, '');
  }

  function crear(o) {
    var M = o.M, d = o.data, t = o.tema || {}, L = TX[o.lang] || TX.es;
    var jsPDF = window.jspdf.jsPDF, doc = new jsPDF({ unit: 'pt', format: 'letter' });
    var W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), MG = 72, AN = W - 2 * MG, LH = 24, FS = 12, IND = 36;
    var y = MG;
    doc.setFontSize(FS);
    function val(k) { return String(d[k] == null ? '' : d[k]).trim(); }
    function F(n) { return (M.fases || {})[['introduccion', 'investigacion', 'presentacion'][n - 1]] || {}; }
    function sust(s) { return String(s || '').replace(/\{tema\}/g, t.nombre || '').replace(/\{titulo\}/g, M.titulo || ''); }

    // ---- texto con cursivas (*…*) y saltos de página ----
    function runs(text, base) {
      var out = [], parts = limpia(text).split(/(\*[^*]+\*)/);
      parts.forEach(function (p) { if (!p) return; var it = /^\*[^*]+\*$/.test(p); out.push({ t: it ? p.slice(1, -1) : p, st: it ? (base === 'bold' ? 'bolditalic' : 'italic') : base }); });
      return out;
    }
    function ancho(s, st) { doc.setFont('helvetica', st); return doc.getTextWidth(s); }
    function salto(h) { if (y + h > H - MG) { doc.addPage(); y = MG; } }
    function linea() { salto(LH); }
    // opts: st (normal|bold|italic|bolditalic), primera (sangría 1.ª línea), francesa, centro
    function parrafo(text, opts) {
      opts = opts || {};
      doc.setFontSize(FS);
      var base = opts.st || 'normal', words = [];
      runs(text, base).forEach(function (r) { r.t.split(/(\s+)/).forEach(function (w) { if (w === '') return; words.push({ t: w, st: r.st, sp: /^\s+$/.test(w) }); }); });
      var lines = [], cur = [], wcur = 0, first = true;
      function maxW() { return AN - (first ? (opts.primera || 0) : (opts.francesa || 0)); }
      words.forEach(function (w) {
        if (w.t.indexOf('\n') > -1) { lines.push({ ws: cur, first: first }); cur = []; wcur = 0; first = false; return; }
        var ww = w.sp ? ancho(' ', 'normal') : ancho(w.t, w.st);
        if (!w.sp && wcur + ww > maxW() && cur.length) {
          while (cur.length && cur[cur.length - 1].sp) cur.pop();
          lines.push({ ws: cur, first: first }); cur = []; wcur = 0; first = false;
        }
        if (w.sp && !cur.length) return;
        cur.push({ t: w.sp ? ' ' : w.t, st: w.st, sp: w.sp, w: ww }); wcur += ww;
      });
      if (cur.length) lines.push({ ws: cur, first: first });
      doc.setFontSize(FS); doc.setTextColor(0, 0, 0);
      lines.forEach(function (ln) {
        linea();
        var tot = ln.ws.reduce(function (a, w) { return a + w.w; }, 0);
        var x = MG + (opts.centro ? (AN - tot) / 2 : ln.first ? (opts.primera || 0) : (opts.francesa || 0));
        ln.ws.forEach(function (w) { if (!w.sp) { doc.setFont('helvetica', w.st); doc.text(w.t, x, y + FS); } x += w.w; });
        y += LH;
      });
    }
    function cuerpo(text) {
      var s = String(text || '').trim();
      if (!s) { parrafo(L.vacio, { primera: IND, st: 'italic' }); return; }
      s.split(/\n+/).forEach(function (p) { if (p.trim()) parrafo(p.trim(), { primera: IND }); });
    }
    function h1(s) { salto(LH * 3); parrafo(s, { st: 'bold', centro: true }); }
    function h2(s) { salto(LH * 3); parrafo(s, { st: 'bold' }); }
    function h3(s) { salto(LH * 3); parrafo(s, { st: 'bolditalic' }); }

    function campos(lista) {
      (lista || []).forEach(function walk(c) {
        if (c.tipo === 'columnas') { c.campos.forEach(walk); return; }
        if (c.pdf === false) return;
        h2(c.titulo || limpia(c.label).replace(/[:…]+$/, ''));
        if (c.tipo === 'lista') {
          var any = false;
          for (var i = 1; i <= c.n; i++) if (val(c.k + '_' + i)) { any = true; parrafo(i + '. ' + val(c.k + '_' + i), { primera: IND }); }
          if (!any) cuerpo('');
        } else cuerpo(val(c.k));
      });
    }

    // ---------- portada ----------
    var titulo = sust((M.documento && M.documento.titulo) || '{tema}') || M.titulo;
    var ints = o.integrantes || [];
    var autores = ints.length <= 1 ? (ints[0] || '') : ints.slice(0, -1).join(', ') + L.y + ints[ints.length - 1];
    var hoy = new Date(), fecha = o.lang === 'en' ? L.meses[hoy.getMonth()] + ' ' + hoy.getDate() + ', ' + hoy.getFullYear() : hoy.getDate() + ' de ' + L.meses[hoy.getMonth()] + ' de ' + hoy.getFullYear();
    y = MG + LH * 3;
    parrafo(titulo, { st: 'bold', centro: true });
    if (M.documento && M.documento.subtitulo) parrafo(sust(M.documento.subtitulo), { st: 'bold', centro: true });
    y += LH;
    [autores, val('_grupo') ? (/grupo|group/i.test(val('_grupo')) ? val('_grupo') : L.grupo + ' ' + val('_grupo')) : '', [M.programa, o.cfg.institucion].filter(Boolean).join(', '), M.asignatura,
      (M.docente || o.cfg.docente) ? L.docente + ': ' + (M.docente || o.cfg.docente) : '', fecha]
      .filter(Boolean).forEach(function (l) { parrafo(l, { centro: true }); });

    // ---------- contenido de la fase 3 para los productos ----------
    var PROD = o.producto || '', NOMP = (L.prods[PROD] || PROD);
    var bloques = [];
    (F(3).campos || []).forEach(function walk(c) {
      if (c.tipo === 'columnas') { c.campos.forEach(walk); return; }
      if (c.pdf === false) return;
      var b = { titulo: c.titulo || limpia(c.label).replace(/[:…]+$/, ''), items: null, texto: '' };
      if (c.tipo === 'lista') { b.items = []; for (var i = 1; i <= c.n; i++) if (val(c.k + '_' + i)) b.items.push(val(c.k + '_' + i)); if (!b.items.length) return; }
      else { b.texto = val(c.k); if (!b.texto) return; }
      bloques.push(b);
    });
    function oraciones(tx, n) { var m = String(tx || '').replace(/\s+/g, ' ').replace(/\bet al\./g, 'et al\u00b7').match(/[^.!?]+[.!?]+(\s|$)/g); return (m ? m.slice(0, n).join('').trim() : String(tx || '').trim()).replace(/et al\u00b7/g, 'et al.'); }
    function palabras(tx, n) { var w = String(tx || '').split(/\s+/); return w.length > n ? w.slice(0, n).join(' ') + '…' : tx; }
    var nA0 = (F(2).articulos || {}).n || 0, citas = [];
    for (var ci = 1; ci <= nA0; ci++) if (val('art' + ci + '_autor')) citas.push(o.apellidoCita(val('art' + ci + '_autor')) + ' (' + (val('art' + ci + '_anio') || 's. f.') + ')');

    // ---------- resumen (reporte técnico) ----------
    if (PROD === 'reporte técnico') {
      doc.addPage(); y = MG;
      parrafo(L.resumen, { st: 'bold', centro: true });
      var hl = bloques.filter(function (b) { return b.items; })[0], pr = bloques.filter(function (b) { return !b.items && /propuesta|proposal/i.test(b.titulo); })[0] || bloques.filter(function (b) { return !b.items; })[0];
      var res = [oraciones(val('intro_texto'), 2), t.problema ? (o.lang === 'en' ? 'The problem addressed is ' : 'El problema que se atiende es: ') + t.problema.charAt(0).toLowerCase() + t.problema.slice(1).replace(/\.?$/, '.') : '', hl ? (o.lang === 'en' ? 'Main findings: ' : 'Los hallazgos principales son: ') + hl.items.map(function (x) { return x.replace(/[.;\s]+$/, ''); }).join('; ') + '.' : '', pr ? oraciones(pr.texto, 2) : ''].filter(Boolean).join(' ');
      parrafo(palabras(res, 250));
      if (t.buscar) parrafo('*' + L.pc + '* ' + t.buscar, { primera: IND });
    }

    // ---------- cuerpo ----------
    doc.addPage(); y = MG;
    parrafo(titulo, { st: 'bold', centro: true });
    cuerpo(val('intro_texto'));

    var f1 = F(1);
    if ((f1.campos || []).length || d._foto) {
      h1(f1.pdfTitulo || L.f1);
      campos(f1.campos);
      if (d._foto) {
        var iw = d._foto_w || 4, ih = d._foto_h || 3, fw = Math.min(AN, 400), fh = fw * ih / iw;
        if (fh > 320) { fh = 320; fw = fh * iw / ih; }
        salto(LH * 2 + fh + LH * 2);
        parrafo(L.fig + ' 1', { st: 'bold' });
        parrafo(sust((f1.foto && f1.foto.tituloFigura) || L.figT), { st: 'italic' });
        try { doc.addImage(d._foto, 'JPEG', MG, y + 4, fw, fh); } catch (e) {}
        y += fh + 12;
        parrafo('*' + L.nota + '* ' + (val('_foto_alt') ? val('_foto_alt').replace(/\.?$/, '. ') : '') + L.foto);
      }
    }

    var f2 = F(2);
    if ((f2.campos || []).length) { h1(f2.pdfTitulo || L.f2); campos(f2.campos); }
    var nA = (f2.articulos || {}).n || 0, hayA = false;
    for (var i = 1; i <= nA; i++) if (val('art' + i + '_aporte')) hayA = true;
    if (hayA) {
      h1(L.lit);
      for (var j = 1; j <= nA; j++) { var p = 'art' + j + '_'; if (val(p + 'aporte')) parrafo(o.apellidoCita(val(p + 'autor')) + ' (' + (val(p + 'anio') || 's. f.') + ') ' + val(p + 'aporte'), { primera: IND }); }
    }
    var e = f2.entrevista;
    if (e && (val('ent_quien') || val('ent_g1'))) {
      h1(e.pdfTitulo || L.ent);
      if (val('ent_quien')) parrafo(L.entQ.replace('{q}', val('ent_quien')), { primera: IND });
      (e.guia || []).forEach(function (q, k) { h3((typeof q === 'string' ? q : q.texto)); cuerpo(val('ent_g' + (k + 1))); });
      for (var m = 1; m <= (e.propias || 0); m++) if (val('ent_p' + m + '_q')) { h3(val('ent_p' + m + '_q')); cuerpo(val('ent_p' + m + '_r')); }
    }

    var f3 = F(3);
    if ((f3.campos || []).length) { h1(f3.pdfTitulo || L.f3); campos(f3.campos); }
    if (PROD && PROD !== 'reporte técnico') parrafo(L.apxTxt.replace('{p}', NOMP.toLowerCase()), { primera: IND });

    if (f2.ia && (val('ia_uso') || val('ia_enlace') || val('ia_conversacion'))) {
      h1(L.ia);
      parrafo(L.iaTxt.replace('{ia}', o.ia || 'IA') + (val('ia_uso') ? ' ' + val('ia_uso') : '') + (val('ia_enlace') ? ' ' + L.iaLink.replace('{u}', val('ia_enlace')) : '') + ' ' + L.iaResp, { primera: IND });
    }

    // ---------- referencias ----------
    var refs = [];
    for (var r = 1; r <= nA; r++) if (val('art' + r + '_apa')) refs.push(val('art' + r + '_apa'));
    if (refs.length) {
      doc.addPage(); y = MG;
      parrafo(L.refs, { st: 'bold', centro: true });
      refs.sort(function (a, b) { return a.replace(/\*/g, '').localeCompare(b.replace(/\*/g, ''), o.lang); })
        .forEach(function (x) { parrafo(x, { francesa: IND }); });
    }

    // ---------- apéndice: el producto elegido ----------
    var pgApx = doc.getNumberOfPages() + 1;
    var C = o.colores || {};
    function rgb(hx, def) { hx = String(hx || def || '#000000').replace('#', ''); if (hx.length === 3) hx = hx.replace(/(.)/g, '$1$1'); var n = parseInt(hx, 16); return isNaN(n) ? [0, 0, 0] : [n >> 16 & 255, n >> 8 & 255, n & 255]; }
    var cInk = rgb(C.ink, '#1C2321'), cBlue = rgb(C.blue, '#2D6A8E'), cTeal = rgb(C.teal, '#3F7272'), cSoft = rgb(C.hatch, '#EAF4E4'), cAcc = rgb(C.yellow, '#FEC700'), cBg = rgb(C.ground, '#F3F5F1');
    function fill(c) { doc.setFillColor(c[0], c[1], c[2]); }
    function color(c) { doc.setTextColor(c[0], c[1], c[2]); }
    // texto envuelto sin saltos de página; devuelve la nueva y. max: líneas máximas (agrega «…»)
    function txt(text, x, yy, w, size, st, c, max, lh) {
      doc.setFont('helvetica', st || 'normal'); doc.setFontSize(size); color(c || cInk);
      var ls = doc.splitTextToSize(limpia(String(text || '').replace(/\*([^*]+)\*/g, '$1')), w);
      if (max && ls.length > max) { ls = ls.slice(0, max); ls[max - 1] = ls[max - 1].replace(/\s*\S*$/, '') + '…'; }
      lh = lh || size * 1.32;
      ls.forEach(function (l, i) { doc.text(l, x, yy + size + i * lh); });
      return yy + ls.length * lh + (ls.length ? size * 0.35 : 0);
    }
    function alto(text, w, size, st, max, lh) { doc.setFont('helvetica', st || 'normal'); doc.setFontSize(size); var n = doc.splitTextToSize(limpia(text), w).length; if (max) n = Math.min(n, max); return n * (lh || size * 1.32) + size * 0.35; }
    function etiquetaApx(pw) { doc.setFont('helvetica', 'bold'); doc.setFontSize(10); color([110, 110, 110]); doc.text(L.apx + ' · ' + NOMP, 36, 30); }
    function bloqueTexto(b) { return b.items ? b.items.map(function (x) { return '· ' + x; }).join('\n') : b.texto; }
    function tarjeta(b, x, yy, w, h, tsize, bsize) {
      fill(cSoft); doc.roundedRect(x, yy, w, h, 10, 10, 'F');
      fill(cTeal); doc.rect(x, yy + 12, 4, 22, 'F');
      var y2 = txt(b.titulo, x + 14, yy + 10, w - 28, tsize, 'bold', cTeal, 2);
      var necesita = function (bs) { return (b.items ? b.items.reduce(function (acc, it) { return acc + alto('· ' + it, w - 28, bs, 'normal', 0, bs * 1.32); }, 0) : alto(b.texto, w - 28, bs, 'normal', 0, bs * 1.32)); };
      while (bsize > 7.5 && y2 + necesita(bsize) > yy + h - 8) bsize -= 0.5;
      var lh = bsize * 1.32, max = Math.max(1, Math.floor((yy + h - 8 - y2) / lh));
      if (b.items) { b.items.forEach(function (it) { if (max <= 0) return; var used = Math.min(max, doc.splitTextToSize(limpia('· ' + it), w - 28).length); y2 = txt('· ' + it, x + 14, y2, w - 28, bsize, 'normal', cInk, used); max -= used; }); }
      else txt(b.texto, x + 14, y2, w - 28, bsize, 'normal', cInk, max);
    }
    function foto(x, yy, w, h) {
      if (!d._foto) return false;
      var iw = d._foto_w || 4, ih = d._foto_h || 3, s = Math.min(w / iw, h / ih), fw = iw * s, fh = ih * s;
      try { doc.addImage(d._foto, 'JPEG', x + (w - fw) / 2, yy + (h - fh) / 2, fw, fh); return true; } catch (e) { return false; }
    }
    function pieProducto(x, yy, w, size) {
      var eq = (o.integrantes || []).join(', ');
      txt((citas.length ? L.fuentes + ': ' + citas.join('; ') + '. ' : '') + L.equipo + ': ' + eq + '. ' + [val('_grupo'), o.cfg.institucion].filter(Boolean).join(' · '), x, yy, w, size, 'normal', [255, 255, 255], 3);
    }
    var refsTodas = []; for (var rr = 1; rr <= nA0; rr++) if (val('art' + rr + '_apa')) refsTodas.push(val('art' + rr + '_apa'));
    refsTodas.sort(function (a, b) { return a.replace(/\*/g, '').localeCompare(b.replace(/\*/g, ''), o.lang); });
    var problemaTxt = t.problema || oraciones(val('intro_texto'), 1), introCorta = oraciones(val('intro_texto'), 2);

    if (PROD === 'infografía') {
      doc.addPage('letter', 'portrait');
      var PW = 612, PH = 792, X = 36, AW = PW - 72;
      fill(cBg); doc.rect(0, 0, PW, PH, 'F'); etiquetaApx();
      fill(cBlue); doc.roundedRect(X, 40, AW, 104, 14, 14, 'F');
      var yy = txt(titulo, X + 18, 52, AW - 36, 21, 'bold', [255, 255, 255], 2);
      txt(t.nombre ? (o.lang === 'en' ? 'Topic: ' : 'Tema: ') + t.nombre : M.asignatura, X + 18, yy - 2, AW - 36, 11.5, 'normal', [255, 255, 255], 1);
      var top = 158, hasF = !!d._foto, colW = hasF ? AW * 0.55 : AW;
      fill([255, 255, 255]); doc.roundedRect(X, top, AW, 176, 12, 12, 'F');
      var y3 = txt(L.problema, X + 16, top + 10, colW - 24, 14, 'bold', cBlue, 1);
      y3 = txt(problemaTxt, X + 16, y3 + 2, colW - 24, 11, 'normal', cInk, 4);
      txt(introCorta, X + 16, y3 + 4, colW - 24, 10, 'italic', cInk, Math.max(1, Math.floor((top + 168 - y3) / 13.2)));
      if (hasF) foto(X + colW, top + 10, AW - colW - 12, 156);
      var gy = top + 190, footH = 64, gH = PH - 40 - footH - gy, n = bloques.length || 1, cols = n > 1 ? 2 : 1, rows = Math.ceil(n / cols), gap = 12;
      var cw = (AW - gap * (cols - 1)) / cols, chh = (gH - gap * (rows - 1)) / rows;
      bloques.forEach(function (b, i) { tarjeta(b, X + (i % cols) * (cw + gap), gy + Math.floor(i / cols) * (chh + gap), (i === n - 1 && n % 2 && cols === 2) ? AW : cw, chh, 12.5, 10.5); });
      fill(cInk); doc.roundedRect(X, PH - 40 - footH + 6, AW, footH - 6, 10, 10, 'F');
      pieProducto(X + 14, PH - 40 - footH + 12, AW - 28, 9);
    } else if (PROD === 'cartel') {
      doc.addPage('letter', 'landscape');
      var LW = 792, LHh = 612, X2 = 32, AW2 = LW - 64;
      fill(cBg); doc.rect(0, 0, LW, LHh, 'F'); etiquetaApx();
      fill(cBlue); doc.roundedRect(X2, 40, AW2, 100, 14, 14, 'F');
      var yt = txt(titulo, X2 + 20, 50, AW2 - 40, 24, 'bold', [255, 255, 255], 2);
      txt([t.nombre, M.asignatura].filter(Boolean).join(' · '), X2 + 20, yt - 4, AW2 - 40, 11, 'normal', [255, 255, 255], 1);
      var cy = 154, foot = 50, ch = LHh - 36 - foot - cy, g = 14, cw3 = (AW2 - 2 * g) / 3;
      fill([255, 255, 255]); doc.roundedRect(X2, cy, cw3, ch, 12, 12, 'F');
      var y4 = txt(L.problema, X2 + 14, cy + 10, cw3 - 28, 15, 'bold', cBlue, 1);
      y4 = txt(problemaTxt, X2 + 14, y4, cw3 - 28, 11, 'normal', cInk, 5);
      if (d._foto) { foto(X2 + 12, y4 + 6, cw3 - 24, Math.min(170, cy + ch - y4 - 70)); y4 = y4 + Math.min(170, cy + ch - y4 - 70) + 12; }
      txt(introCorta, X2 + 14, y4, cw3 - 28, 10, 'italic', cInk, Math.max(1, Math.floor((cy + ch - 10 - y4) / 13.2)));
      var mitad = Math.ceil(bloques.length / 2), colB = [bloques.slice(0, mitad), bloques.slice(mitad)];
      colB.forEach(function (lst, k) {
        var x = X2 + (k + 1) * (cw3 + g), hh = lst.length ? (ch - g * (lst.length - 1)) / lst.length : ch;
        lst.forEach(function (b, i) { tarjeta(b, x, cy + i * (hh + g), cw3, hh, 13, 10.5); });
      });
      fill(cInk); doc.roundedRect(X2, LHh - 36 - foot + 6, AW2, foot - 6, 10, 10, 'F');
      pieProducto(X2 + 14, LHh - 36 - foot + 11, AW2 - 28, 9);
    } else if (PROD === 'presentación') {
      var SW = 792, SH = 612;
      function diapo(tituloD, fondo) {
        doc.addPage('letter', 'landscape'); fill(fondo || [255, 255, 255]); doc.rect(0, 0, SW, SH, 'F'); etiquetaApx();
        if (tituloD) { fill(cBlue); doc.rect(0, 44, SW, 70, 'F'); fill(cAcc); doc.rect(0, 114, SW, 6, 'F'); txt(tituloD, 48, 58, SW - 96, 26, 'bold', [255, 255, 255], 1); }
      }
      diapo('', cBlue);
      fill(cAcc); doc.rect(48, 170, 90, 8, 'F');
      var ys = txt(titulo, 48, 196, SW - 96, 34, 'bold', [255, 255, 255], 3);
      ys = txt((o.integrantes || []).join(' · '), 48, ys + 14, SW - 96, 15, 'normal', [255, 255, 255], 2);
      txt([val('_grupo'), M.asignatura, o.cfg.institucion].filter(Boolean).join(' · '), 48, ys + 6, SW - 96, 13, 'normal', [255, 255, 255], 2);
      diapo(L.problema);
      var wP = d._foto ? SW * 0.5 : SW - 96;
      var yp = txt(problemaTxt, 48, 150, wP, 19, 'bold', cInk, 4);
      txt(introCorta, 48, yp + 8, wP, 15, 'normal', cInk, 9);
      if (d._foto) foto(SW * 0.5 + 72, 150, SW * 0.5 - 120, 380);
      bloques.forEach(function (b) {
        diapo(b.titulo);
        if (b.items) { var yb = 160; b.items.forEach(function (it, i) { fill(cTeal); doc.circle(62, yb + 13, 9, 'F'); txt(String(i + 1), 58.5, yb + 3, 20, 12, 'bold', [255, 255, 255], 1); yb = txt(it, 84, yb, SW - 140, 20, 'normal', cInk, 3) + 16; }); }
        else txt(palabras(b.texto, 90), 48, 160, SW - 96, 20, 'normal', cInk, 12);
      });
      if (refsTodas.length) {
        diapo(L.refs);
        var yr = 150; refsTodas.forEach(function (r) { yr = txt(r, 48, yr, SW - 96, 12.5, 'normal', cInk, 4) + 8; });
      }
    } else if (PROD === 'video') {
      doc.addPage('letter', 'portrait'); y = MG;
      parrafo(L.apx, { st: 'bold', centro: true });
      parrafo(L.guion, { st: 'bold', centro: true });
      if (val('producto')) parrafo('*' + L.enlaceV + '* ' + val('producto'));
      var escenas = [[L.apertura, L.imgTit, titulo + '. ' + (o.integrantes || []).join(', ') + '.'], [L.problema, d._foto ? L.imgFoto : L.problema, problemaTxt]]
        .concat(bloques.map(function (b) { return [b.titulo, L.imgTxt.replace('{t}', b.titulo), palabras(bloqueTexto(b).replace(/\n/g, ' '), 70)]; }))
        .concat([[L.cierre, L.imgRefs, citas.length ? L.fuentes + ': ' + citas.join('; ') + '.' : L.fuentes]]);
      var cwT = [36, 118, 160, 154], xT = [MG, MG + 36, MG + 154, MG + 314], fsT = 10, lhT = 13.5;
      function filaT(cel, head) {
        var hts = cel.map(function (c, i) { return alto(c, cwT[i] - 12, fsT, head ? 'bold' : 'normal', 0, lhT); }), hh = Math.max.apply(null, hts) + 12;
        if (y + hh > H - MG) { doc.addPage('letter', 'portrait'); y = MG; }
        if (head) { fill(cSoft); doc.rect(MG, y, AN, hh, 'F'); }
        doc.setDrawColor(150, 150, 150); doc.setLineWidth(0.5); doc.rect(MG, y, AN, hh);
        cel.forEach(function (c, i) { if (i) doc.line(xT[i], y, xT[i], y + hh); txt(c, xT[i] + 6, y + 4, cwT[i] - 12, fsT, head ? 'bold' : 'normal', [0, 0, 0], 0, lhT); });
        y += hh;
      }
      filaT(['#', L.escena, L.imagen, L.narr], true);
      escenas.forEach(function (e, i) { filaT([String(i + 1), e[0], e[1], e[2]]); });
      y += 12; doc.setTextColor(0, 0, 0);
      parrafo('*' + L.nota + '* ' + L.accV);
    }

    // ---------- número de página y marca de borrador ----------
    var n = doc.getNumberOfPages();
    for (var pg = 1; pg <= n; pg++) {
      doc.setPage(pg); doc.setFont('helvetica', 'normal'); doc.setFontSize(FS); doc.setTextColor(0, 0, 0);
      var PWn = doc.internal.pageSize.getWidth();
      if (pg >= pgApx && o.producto && o.producto !== 'video' && o.producto !== 'reporte técnico') { doc.setFontSize(10); doc.setTextColor(110, 110, 110); doc.text(String(pg), PWn - 36, 30, { align: 'right' }); doc.setFontSize(FS); doc.setTextColor(0, 0, 0); }
      else doc.text(String(pg), PWn - MG, 36 + FS, { align: 'right' });
      if (o.borrador) { doc.setFont('helvetica', 'bold'); doc.setTextColor(150, 150, 150); doc.text(L.borrador, MG, 36 + FS); }
    }
    doc.setProperties({ title: limpia(titulo), subject: limpia(M.asignatura || ''), author: limpia(autores), creator: 'Fábrica de misiones' });
    return doc;
  }
  window.MisionPDF = { crear: crear, limpia: limpia };
})();
