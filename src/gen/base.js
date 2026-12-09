// =====================================================================
// Ruta 1250 · preguntas de matemática generadas por plantilla (9 dic 2026)
// Cada plantilla arma la misma pregunta con otros números y calcula la respuesta y la resolución.
// Las variantes salen de una semilla fija: el id "G<unidad>-<plantilla><n>" da siempre la misma
// pregunta en todos los dispositivos (así funcionan el repaso FSRS y la sincronización).
// Archivos: gen/base.js (esto) · gen/ari.js · gen/alg.js · gen/geo.js · gen/tri.js · gen/armar.js
// Cada curso hace GENT.push(function(H){ H.add(unidad, nivel 1-4, etiqueta, plantilla) }).
// Una plantilla recibe R (azar con semilla) y devuelve {q, n|c, w, e, s?, f?}:
//   q enunciado · n respuesta numérica o c respuesta en texto · w alternativas incorrectas (errores típicos)
//   e resolución · s unidad que se agrega a todas las alternativas · f formato de los números (por defecto H.N)
// =====================================================================
const GENT=[];
