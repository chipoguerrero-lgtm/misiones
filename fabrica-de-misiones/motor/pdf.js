/* Documento académico en PDF (formato APA 7, trabajo de estudiante) · Fábrica de misiones · Designed and built by Chipo
   Carta, márgenes de 2.54 cm, Arial/Helvetica 12, interlineado doble, sangría de 1.27 cm,
   número de página arriba a la derecha, portada, encabezados APA, figura con nota y
   referencias con sangría francesa. Las *palabras entre asteriscos* salen en cursiva. */
(function () {
  'use strict';
  var TX = {
    es: { f1: 'Exploración inicial', f2: 'Planteamiento del problema', lit: 'Revisión de la literatura', ent: 'Entrevista', f3: 'Propuesta y conclusiones', ia: 'Declaración de uso de inteligencia artificial', refs: 'Referencias',
      fig: 'Figura', figT: 'Evidencia de campo: {tema}', nota: 'Nota.', foto: 'Fotografía tomada por el equipo.', vacio: '[Sin respuesta]', borrador: 'BORRADOR', grupo: 'Grupo', docente: 'Docente', entQ: 'Se entrevistó a {q}.',
      iaTxt: 'En la elaboración de este trabajo se utilizó {ia} como asistente de inteligencia artificial.', iaLink: 'La conversación puede consultarse en {u}.', iaResp: 'El equipo revisó el contenido y es responsable del texto final.', y: ' y ', meses: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'] },
    en: { f1: 'Initial Exploration', f2: 'Problem Statement', lit: 'Literature Review', ent: 'Interview', f3: 'Proposal and Conclusions', ia: 'Artificial Intelligence Use Statement', refs: 'References',
      fig: 'Figure', figT: 'Field Evidence: {tema}', nota: 'Note.', foto: 'Photograph taken by the team.', vacio: '[No answer]', borrador: 'DRAFT', grupo: 'Group', docente: 'Instructor', entQ: 'We interviewed {q}.',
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

    // ---------- número de página y marca de borrador ----------
    var n = doc.getNumberOfPages();
    for (var pg = 1; pg <= n; pg++) {
      doc.setPage(pg); doc.setFont('helvetica', 'normal'); doc.setFontSize(FS); doc.setTextColor(0, 0, 0);
      doc.text(String(pg), W - MG, 36 + FS, { align: 'right' });
      if (o.borrador) { doc.setFont('helvetica', 'bold'); doc.setTextColor(150, 150, 150); doc.text(L.borrador, MG, 36 + FS); }
    }
    doc.setProperties({ title: limpia(titulo), subject: limpia(M.asignatura || ''), author: limpia(autores), creator: 'Fábrica de misiones' });
    return doc;
  }
  window.MisionPDF = { crear: crear, limpia: limpia };
})();
