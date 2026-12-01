/* Banco de preguntas de la Fábrica de misiones · Designed and built by Chipo
   Cada pregunta tiene: tipo (para agrupar), label, labelSimple (versión simplificada),
   titulo (encabezado en el PDF), hint opcional, campo (textarea | lista) y rec (marcada por defecto).
   Marcadores: {asunto} = tema general de la misión · {campo} = profesión o programa del grupo. */
window.BANCO_PREGUNTAS = {
  tipos: {
    observacion: 'Observación', previos: 'Conocimientos previos', hipotesis: 'Hipótesis', preguntas: 'Preguntas de investigación', actores: 'Actores',
    problema: 'Problema', contexto: 'Contexto local', causas: 'Causas y efectos', evidencia: 'Datos y evidencia', contraste: 'Contraste', disciplina: 'Mirada disciplinar', etica: 'Ética y sostenibilidad',
    documento: 'Del documento de tu clase', hallazgos: 'Hallazgos', propuesta: 'Propuesta', conclusion: 'Conclusiones', transferencia: 'Transferencia profesional', limites: 'Limitaciones', metacognicion: 'Metacognición'
  },
  introduccion: [
    { id: 'i-obs', tipo: 'observacion', rec: true, titulo: 'Observación', label: '¿Qué observaron? Describan solo lo que una cámara podría registrar.', labelSimple: '¿Qué vieron? Solo lo que se puede ver.', hint: 'Materiales, personas, estado, tamaño, ruidos, olores. Sin explicar todavía.' },
    { id: 'i-det', tipo: 'observacion', titulo: 'Detalles que llaman la atención', label: '¿Qué detalle les llamó la atención y por qué?', labelSimple: '¿Qué les llamó la atención?' },
    { id: 'i-pre', tipo: 'previos', titulo: 'Conocimientos previos', label: '¿Qué sabían de {asunto} antes de esta misión y de dónde lo sabían?', labelSimple: '¿Qué sabían antes? ¿Dónde lo aprendieron?' },
    { id: 'i-hip', tipo: 'hipotesis', rec: true, titulo: 'Primera hipótesis', label: '¿Para qué creen que sirve su tema y qué problema atiende?', labelSimple: '¿Para qué sirve? ¿Qué problema ayuda a resolver?', hint: 'Es una suposición; en la fase 2 la contrastarán con la investigación.' },
    { id: 'i-sup', tipo: 'hipotesis', titulo: 'Supuestos', label: '¿Qué están suponiendo que todavía no pueden comprobar?', labelSimple: '¿Qué creen que no pueden comprobar todavía?' },
    { id: 'i-pi', tipo: 'preguntas', rec: true, campo: 'lista', n: 3, min: 2, titulo: 'Preguntas de investigación', label: 'Tres preguntas que quieren responder con la investigación', labelSimple: 'Tres preguntas que quieren contestar', item: 'Pregunta' },
    { id: 'i-act', tipo: 'actores', titulo: 'Personas involucradas', label: '¿Quiénes participan, usan o se benefician de su tema? ¿Quién podría verse afectado?', labelSimple: '¿Quién lo usa? ¿A quién ayuda? ¿A quién afecta?' }
  ],
  investigacion: [
    { id: 'v-pro', tipo: 'problema', rec: true, titulo: 'El problema', label: '¿Qué problema atiende su tema? Defínanlo con sus palabras y con apoyo de los artículos.', labelSimple: '¿Qué problema atiende? Explíquenlo con sus palabras.' },
    { id: 'v-loc', tipo: 'contexto', rec: true, titulo: 'Relevancia en {lugar}', label: '¿Por qué este problema es importante en {lugar}? Den datos o ejemplos.', labelSimple: '¿Por qué importa aquí? Den un ejemplo o un dato.' },
    { id: 'v-cau', tipo: 'causas', rec: true, titulo: 'Causas y efectos', label: '¿Qué causa el problema y qué efectos produce? ¿A quién o a qué afecta?', labelSimple: '¿Qué lo causa? ¿Qué pasa por ese problema? ¿A quién afecta?' },
    { id: 'v-dat', tipo: 'evidencia', titulo: 'Datos y evidencia', label: '¿Qué dato de sus fuentes es el más contundente y qué tan confiable es?', labelSimple: '¿Cuál es el dato más importante que encontraron? ¿Es confiable?' },
    { id: 'v-con', tipo: 'contraste', rec: true, titulo: 'Contraste con la primera hipótesis', label: '¿Qué se confirmó y qué cambió respecto de lo que suponían en la fase 1?', labelSimple: '¿Qué cambió de lo que pensaban al inicio?' },
    { id: 'v-dis', tipo: 'contraste', titulo: 'Fuentes en desacuerdo', label: '¿En qué coinciden y en qué difieren sus fuentes?', labelSimple: '¿En qué están de acuerdo los artículos? ¿En qué no?' },
    { id: 'v-pro2', tipo: 'disciplina', titulo: 'Mirada desde {campo}', label: '¿Qué puede aportar alguien de {campo} para atender este problema?', labelSimple: '¿Cómo puede ayudar su carrera ({campo})?' },
    { id: 'v-eti', tipo: 'etica', titulo: 'Dimensión ética', label: '¿Qué responsabilidad tienen la universidad, las empresas y las personas frente a este problema?', labelSimple: '¿Quién es responsable de este problema?' },
    { id: 'v-sos', tipo: 'etica', titulo: 'Sostenibilidad', label: '¿Qué pasaría con este problema en diez años si nadie actúa? ¿Y si se amplía su tema?', labelSimple: '¿Qué pasa en 10 años si nadie hace nada?' }
  ],
  presentacion: [
    { id: 'p-hal', tipo: 'hallazgos', rec: true, campo: 'lista', n: 3, titulo: 'Hallazgos principales', label: 'Tres hallazgos que su producto final debe comunicar', labelSimple: 'Tres ideas importantes que encontraron', item: 'Hallazgo' },
    { id: 'p-pro', tipo: 'propuesta', rec: true, titulo: 'Propuesta', label: '¿Qué proponen para mejorar, ampliar o difundir su tema? Expliquen por qué es viable.', labelSimple: '¿Qué proponen? ¿Por qué se puede hacer?' },
    { id: 'p-con', tipo: 'conclusion', rec: true, titulo: 'Conclusiones', label: 'Respondan sus preguntas de investigación de la fase 1 con lo que encontraron.', labelSimple: 'Contesten sus preguntas del inicio.' },
    { id: 'p-rec', tipo: 'propuesta', titulo: 'Recomendaciones', label: '¿Qué recomendarían a la universidad y a otros estudiantes?', labelSimple: '¿Qué recomiendan?' },
    { id: 'p-tra', tipo: 'transferencia', titulo: 'Relación con {campo}', label: '¿Cómo usarían lo aprendido en su ejercicio profesional en {campo}?', labelSimple: '¿Cómo les sirve esto en su carrera?' },
    { id: 'p-lim', tipo: 'limites', titulo: 'Limitaciones', label: '¿Qué no pudieron investigar o comprobar y cómo lo harían en otra ocasión?', labelSimple: '¿Qué les faltó investigar?' },
    { id: 'p-ref', tipo: 'metacognicion', rec: true, titulo: 'Reflexión del equipo', label: '¿Qué aprendieron, cómo lo aprendieron y qué harían distinto?', labelSimple: '¿Qué aprendieron? ¿Qué harían diferente?' },
    { id: 'p-col', tipo: 'metacognicion', titulo: 'Trabajo en equipo', label: '¿Cómo se organizaron, qué aportó cada integrante y qué mejorarían?', labelSimple: '¿Cómo trabajaron en equipo?' }
  ],
  entrevista: [
    { id: 'e-1', rec: true, texto: '¿Cómo empezó esta iniciativa y quién es responsable?' },
    { id: 'e-2', rec: true, texto: '¿Qué problema resuelve y qué resultados han observado?' },
    { id: 'e-3', rec: true, texto: '¿Qué se necesita para que funcione (personas, recursos, materiales) y cuáles son sus retos?' },
    { id: 'e-4', rec: true, texto: '¿Cómo pueden participar los estudiantes?' },
    { id: 'e-5', texto: '¿Qué datos o registros tienen sobre sus resultados?' },
    { id: 'e-6', texto: '¿Qué cambiaría si tuvieran el doble de recursos?' },
    { id: 'e-7', texto: '¿Qué relación tiene con lo que se estudia en {campo}?' }
  ],
  verbosVagos: [['conocer', 'conoc|conozc'], ['comprender', 'comprend'], ['entender', 'entend|entiend'], ['aprender', 'aprend'], ['saber', 'saber|sepa|sabr'], ['apreciar', 'aprecia'], ['familiarizarse', 'familiariz'], ['identificarse con', 'identificarse']],
  verbosObservables: ['describir', 'distinguir', 'explicar', 'contrastar', 'argumentar', 'citar', 'proponer', 'justificar', 'evaluar', 'diseñar', 'comunicar']
};
