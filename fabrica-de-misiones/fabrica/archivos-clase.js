/* Lectura de archivos de la clase (PDF, PowerPoint, Word) en el navegador · Fábrica de misiones · Designed and built by Chipo
   leerArchivoClase(file) → Promise<{ texto, conceptos: [..] }>
   El archivo no sale de la computadora del profesor: se lee aquí mismo. */
(function () {
  'use strict';
  var GENERICOS = /^(introducci[oó]n|referencias?|bibliograf[ií]a|gracias|agenda|[ií]ndice|contenidos?|objetivos?|conclusi[oó]n(es)?|preguntas|resumen|presentaci[oó]n|actividad(es)?|tarea|portada|t[ií]tulo|instrucciones|evaluaci[oó]n|r[uú]brica|sesi[oó]n \d+|unidad \d+|tema \d+)$/i;
  function limpiarConcepto(s) {
    s = String(s || '').replace(/\s+/g, ' ').replace(/^[\d.)\-–•\s]+/, '').replace(/[:.\s]+$/, '').trim();
    if (s.length < 3 || s.length > 80 || GENERICOS.test(s) || /^https?:/.test(s) || !/[a-záéíóúñ]/i.test(s)) return '';
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function unicos(lista) { var v = {}, o = []; lista.forEach(function (c) { c = limpiarConcepto(c); var k = c.toLowerCase(); if (c && !v[k]) { v[k] = 1; o.push(c); } }); return o.slice(0, 12); }
  function xml(t) { return new DOMParser().parseFromString(t, 'application/xml'); }
  function porEtiqueta(n, local) { return Array.prototype.slice.call(n.getElementsByTagNameNS('*', local)); }

  function cargarPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    var base = (document.querySelector('script[src$="archivos-clase.js"]') || {}).src || '';
    base = base.replace(/fabrica\/archivos-clase\.js.*$/, 'motor/vendor/');
    return new Promise(function (ok, mal) {
      var s = document.createElement('script'); s.src = base + 'pdf.min.js';
      s.onload = function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.js'; ok(window.pdfjsLib); };
      s.onerror = function () { mal(new Error('No se pudo cargar el lector de PDF.')); };
      document.head.appendChild(s);
    });
  }
  function leerPdf(buf) {
    return cargarPdfJs().then(function (lib) { return lib.getDocument({ data: buf }).promise; }).then(function (pdf) {
      var paginas = [], n = Math.min(pdf.numPages, 80), cadena = Promise.resolve();
      for (var i = 1; i <= n; i++) (function (i) { cadena = cadena.then(function () { return pdf.getPage(i).then(function (p) { return p.getTextContent(); }).then(function (tc) { paginas.push(tc.items); }); }); })(i);
      return cadena.then(function () { return pdf.getOutline().catch(function () { return null; }); }).then(function (outline) {
        var tamanos = [], lineas = [];
        paginas.forEach(function (items) {
          var linea = '', tam = 0;
          items.forEach(function (it) {
            var t = Math.abs(it.transform[0]) || Math.abs(it.transform[3]) || 0;
            if (it.str.trim()) tamanos.push(t);
            linea += it.str; tam = Math.max(tam, t);
            if (it.hasEOL) { lineas.push({ t: linea.trim(), s: tam }); linea = ''; tam = 0; }
          });
          if (linea.trim()) lineas.push({ t: linea.trim(), s: tam });
          lineas.push({ t: '', s: 0 });
        });
        tamanos.sort(function (a, b) { return a - b; });
        var mediana = tamanos[Math.floor(tamanos.length / 2)] || 10;
        var conceptos = (outline || []).map(function (o) { return o.title; });
        if (conceptos.length < 3) conceptos = conceptos.concat(lineas.filter(function (l) { return l.s >= mediana * 1.25 && l.t.length <= 80; }).map(function (l) { return l.t; }));
        return { texto: lineas.map(function (l) { return l.t; }).join('\n').replace(/\n{3,}/g, '\n\n'), conceptos: unicos(conceptos) };
      });
    });
  }
  function leerDocx(buf) {
    return window.JSZip.loadAsync(buf).then(function (z) { var f = z.file('word/document.xml'); if (!f) throw new Error('El archivo no parece un documento de Word (.docx).'); return f.async('string'); }).then(function (t) {
      var d = xml(t), parrafos = [], conceptos = [];
      porEtiqueta(d, 'p').forEach(function (p) {
        var txt = porEtiqueta(p, 't').map(function (x) { return x.textContent; }).join('').trim(); if (!txt) return;
        parrafos.push(txt);
        var st = porEtiqueta(p, 'pStyle')[0], val = st ? (st.getAttribute('w:val') || st.getAttributeNS(st.namespaceURI, 'val') || '') : '';
        if (/heading|t[ií]tulo|titulo|ttulo|title/i.test(val)) conceptos.push(txt);
      });
      if (conceptos.length < 3) conceptos = conceptos.concat(parrafos.filter(function (x) { return x.length <= 60 && !/[.;,]$/.test(x); }));
      return { texto: parrafos.join('\n'), conceptos: unicos(conceptos) };
    });
  }
  function leerPptx(buf) {
    return window.JSZip.loadAsync(buf).then(function (z) {
      var nombres = Object.keys(z.files).filter(function (n) { return /^ppt\/slides\/slide\d+\.xml$/.test(n); })
        .sort(function (a, b) { return +a.match(/(\d+)\.xml$/)[1] - +b.match(/(\d+)\.xml$/)[1]; });
      if (!nombres.length) throw new Error('El archivo no parece una presentación de PowerPoint (.pptx).');
      return Promise.all(nombres.map(function (n) { return z.file(n).async('string'); }));
    }).then(function (xs) {
      var texto = [], conceptos = [];
      xs.forEach(function (t, i) {
        var d = xml(t), titulo = '', resto = [];
        porEtiqueta(d, 'sp').forEach(function (sp) {
          var ph = porEtiqueta(sp, 'ph')[0], tipo = ph ? ph.getAttribute('type') : '';
          var ps = porEtiqueta(sp, 'p').map(function (p) { return porEtiqueta(p, 't').map(function (x) { return x.textContent; }).join('').trim(); }).filter(Boolean);
          if (!ps.length) return;
          if (/title|ctrTitle/i.test(tipo || '') && !titulo) titulo = ps.join(' '); else resto = resto.concat(ps);
        });
        if (!titulo && resto.length) titulo = resto.shift();
        if (titulo) conceptos.push(titulo);
        texto.push('Diapositiva ' + (i + 1) + (titulo ? ': ' + titulo : '') + (resto.length ? '\n' + resto.join('\n') : ''));
      });
      return { texto: texto.join('\n\n'), conceptos: unicos(conceptos) };
    });
  }
  window.leerArchivoClase = function (file) {
    var n = (file.name || '').toLowerCase();
    return file.arrayBuffer().then(function (buf) {
      if (/\.pdf$/.test(n)) return leerPdf(buf);
      if (/\.docx$/.test(n)) return leerDocx(buf);
      if (/\.pptx$/.test(n)) return leerPptx(buf);
      throw new Error(/\.(doc|ppt)$/.test(n) ? 'Ese es un formato antiguo de Office. Guárdalo como .docx o .pptx y vuelve a subirlo.' : 'Formato no compatible. Sube un PDF, un PowerPoint (.pptx) o un Word (.docx).');
    });
  };
})();
