/**
 * MISIONES POR EQUIPOS · Receptor de envíos
 * Fábrica de misiones · Designed and built by Chipo (Lic. Cristóbal Guerrero Hernández, UPSRJ)
 *
 * Recibe los envíos de tus misiones publicadas en GitHub Pages y los guarda en una hoja de
 * cálculo de TU cuenta de Google. Cada misión tiene su pestaña; cada envío es una fila.
 * Los datos de tus estudiantes se quedan en tu Drive. Instrucciones: apps-script/LEEME.md
 */

var COLUMNAS_FIJAS = ['Recibido', 'Fase', 'Grupo', 'Equipo e integrantes', 'IA usada'];
var MAX_TEXTO = 45000; // límite de seguridad por celda

/** 1. Ejecuta esta función una sola vez. Crea la hoja «Misiones por equipos – Envíos» en tu Drive. */
function instalar() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('SHEET_ID');
  if (id) { Logger.log('Ya estaba instalado: ' + SpreadsheetApp.openById(id).getUrl()); return; }
  var ss = SpreadsheetApp.create('Misiones por equipos – Envíos');
  var info = ss.getSheets()[0];
  info.setName('Léeme');
  info.getRange(1, 1, 4, 1).setValues([
    ['Envíos de las misiones por equipos. Cada misión crea su propia pestaña con su primer envío.'],
    ['Cada fila es un envío. Si un equipo envía dos veces, cuenta el último (columna «Recibido»).'],
    ['No edites los encabezados de las pestañas: el script los usa para acomodar los datos.'],
    ['Motor: Fábrica de misiones · Designed and built by Chipo']
  ]);
  props.setProperty('SHEET_ID', ss.getId());
  Logger.log('Hoja creada: ' + ss.getUrl());
}

/** Encender o apagar un paso opcional de una misión (ver «opcionales» en su mision.json).
 *  Edita los tres valores de abajo y ejecuta la función. */
function activarOpcional() {
  var MISION = 'id-de-la-mision';   // el «id» de la misión
  var OPCION = 'ia';                // la clave dentro de «opcionales»
  var ENCENDIDO = true;             // true = se muestra · false = se oculta
  var props = PropertiesService.getScriptProperties();
  var todos = JSON.parse(props.getProperty('AJUSTES_MISIONES') || '{}');
  todos[MISION] = todos[MISION] || {};
  todos[MISION][OPCION] = ENCENDIDO;
  props.setProperty('AJUSTES_MISIONES', JSON.stringify(todos));
  Logger.log('Ajustes actuales: ' + JSON.stringify(todos));
}

function doGet(e) {
  if (e && e.parameter && e.parameter.ajustes) {
    var todos = JSON.parse(PropertiesService.getScriptProperties().getProperty('AJUSTES_MISIONES') || '{}');
    return json_({ ok: true, ajustes: todos[String(e.parameter.mision || '')] || {} });
  }
  return json_({ ok: true, app: 'Misiones por equipos', version: 2 });
}

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    var mision = limpio_(body.mision, 60);
    if (!/^[a-z0-9-]+$/.test(mision)) throw new Error('misión inválida');
    var datos = body.datos || {};
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var hoja = hojaDe_(mision);
      var enc = hoja.getRange(1, 1, 1, hoja.getLastColumn()).getValues()[0];
      Object.keys(datos).forEach(function (k) {
        if (enc.indexOf(k) < 0) { enc.push(k); hoja.getRange(1, enc.length).setValue(k).setFontWeight('bold'); }
      });
      var fila = enc.map(function (col) {
        switch (col) {
          case 'Recibido': return new Date();
          case 'Fase': return limpio_(body.tipo, 40);
          case 'Grupo': return limpio_(body.grupo, 60);
          case 'Equipo e integrantes': return limpio_(body.nombre, 600);
          case 'IA usada': return limpio_(body.ia, 60);
          default: return datos.hasOwnProperty(col) ? limpio_(datos[col], MAX_TEXTO) : '';
        }
      });
      hoja.appendRow(fila);
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message || err) });
  }
}

function hojaDe_(mision) {
  var ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'));
  var hoja = ss.getSheetByName(mision);
  if (!hoja) {
    hoja = ss.insertSheet(mision);
    hoja.getRange(1, 1, 1, COLUMNAS_FIJAS.length).setValues([COLUMNAS_FIJAS]).setFontWeight('bold');
    hoja.setFrozenRows(1);
  }
  return hoja;
}

// Evita que un texto se interprete como fórmula en la hoja.
function limpio_(v, max) {
  var s = String(v == null ? '' : v).slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** Prueba rápida desde el editor: crea la pestaña «prueba» con una fila. */
function probarEnvio() {
  var r = doPost({ postData: { contents: JSON.stringify({
    mision: 'prueba', tipo: 'fase1', grupo: 'PRUEBA', nombre: 'Tema de prueba · Docente', ia: 'ChatGPT',
    datos: { obs: 'Esto es una prueba' }
  }) } });
  Logger.log(r.getContent());
}
