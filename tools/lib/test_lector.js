/* El núcleo del lector (docs/js/nucleo.js) y los datos, sin navegador:
 * la agenda del repaso, el orden de las semanas, el buscador, la copia del
 * progreso y que cada semana tenga lo que la pantalla necesita.
 *   node tools/lib/test_lector.js */
"use strict";
var fs = require("fs"), path = require("path");
var DOCS = path.join(__dirname, "..", "..", "docs"), DATA = path.join(DOCS, "lang/es/data");
var N = require(path.join(DOCS, "js/nucleo.js"));
var T = require("./testkit.js")("lib"), ok = T.ok, eq = T.eq;

// ---------------------------------------------------------------- el repaso
var s = N.nuevo();
N.marcarLeida(s, 51, ["Mita", "Minga"], 100);
eq(Object.keys(s.tarjetas).sort(), ["c51:Minga", "c51:Mita", "s51"], "al terminar una semana se agenda el resumen y cada concepto");
eq(N.paraHoy(s, 100).length, 0, "el mismo día no vence nada");
eq(N.paraHoy(s, 101).length, 3, "al día siguiente vencen todas");
var hoy = 101, saltos = [];
for (var i = 0; i < 6; i++) { N.releida(s, "s51", hoy); saltos.push(s.tarjetas.s51.vence - hoy); hoy = s.tarjetas.s51.vence; }
eq(saltos, [7, 30, 90, 180, 180, 180], "los intervalos: 7, 30, 90 y después cada 180");
N.otraVez(s, "c51:Mita", 101);
eq(s.tarjetas["c51:Mita"].vence, 102, "«Mañana otra vez» vuelve mañana");
var m = N.nuevo();
for (i = 0; i < 30; i++) N.marcarLeida(m, i + 1, ["x" + i], 10);
eq(N.paraHoy(m, 11).length, N.TOPE, "por día, el tope");
for (i = 0; i < N.TOPE; i++) N.releida(m, N.paraHoy(m, 11)[0].id, 11);
eq(N.paraHoy(m, 11).length, 0, "pasado el tope, nada más por hoy");
N.marcarLeida(m, 99, [], 10, true);
ok(m.leidas[99] === 10 && !m.tarjetas.s99, "un repaso de estación se marca sin tarjetas");
N.limpiar(s, function (id) { return id !== "c51:Minga"; });
ok(!s.tarjetas["c51:Minga"], "la tarjeta de un concepto que ya no está se va");

// ---------------------------------------------------------------- el orden lo dice la lista, no el número
var orden = [26, 27, 141, 28, 29];      // 141 se muestra como «27 bis»
eq(N.vecinas(orden, 27, orden), [26, 141], "la semana agregada va después de la 27");
eq(N.vecinas(orden, 28, orden), [141, 29], "y antes de la 28");
eq(N.vecinas([27, 29], 141, orden), [27, 28], "fuera del recorrido, las vecinas son las del curso");
eq(N.siguiente(orden, { 26: 1, 27: 1 }, 27), 141, "lo que sigue, por la lista");
eq(N.siguiente(orden, { 27: 1, 141: 1, 28: 1, 29: 1 }, 29), 26, "al final vuelve a lo que quedó sin leer");
eq(N.siguiente(orden, { 26: 1, 27: 1, 141: 1, 28: 1, 29: 1 }, 29), null, "todo leído");

// ---------------------------------------------------------------- guardar, copiar, reiniciar
function caja(x) { var d = x || {}; return { d: d, getItem: function (k) { return k in d ? d[k] : null; }, setItem: function (k, v) { d[k] = String(v); }, removeItem: function (k) { delete d[k]; } }; }
var c = caja({ "agora.lector.v1": "{\"de\":\"otra app\"}", "viac1": "x" });
N.anotar(s, "w51", "una nota", 101);
s.posturas["51-dec"] = { k: 1, d: 101 };
N.guardar(c, s);
eq(Object.keys(c.d).sort(), ["agora.lector.v1", "clio.lector.v1", "viac1"], "se guarda en una sola clave propia");
eq(N.cargar(c).notas.w51.t, "una nota", "se vuelve a cargar");
var copia = JSON.stringify(N.exportar(s, 0));
eq(N.importar(copia), N.sano(s), "exportar e importar da lo mismo");
["{", "{}", "{\"app\":\"agora\",\"tipo\":\"lector\",\"estado\":{}}", "{\"app\":\"clio\",\"tipo\":\"otra\"}"].forEach(function (x) {
  var fallo = false;
  try { N.importar(x); } catch (e) { fallo = true; }
  ok(fallo, "no importa una copia ajena o rota: " + x);
});
var r = N.reiniciar(s, true);
ok(!Object.keys(r.leidas).length && !Object.keys(r.tarjetas).length && r.notas.w51 && r.posturas["51-dec"], "reiniciar conservando el cuaderno");
r = N.reiniciar(s, false);
ok(!Object.keys(r.notas).length && !Object.keys(r.posturas).length, "reiniciar todo");
N.borrar(c);
eq(Object.keys(c.d).sort(), ["agora.lector.v1", "viac1"], "borrar no toca las claves de otras apps");
eq(N.sano({ ajustes: { tema: "x", letra: 9 }, era: 500 }).ajustes, { tema: "auto", letra: 1, recorrido: "todo" }, "un guardado raro se sanea");
var fuente = ["nucleo", "lector", "pasos", "explorar", "arranque", "partes"].map(function (f) { return fs.readFileSync(path.join(DOCS, "js", f + ".js"), "utf8"); }).join("\n");
(fuente.match(/(?:getItem|setItem|removeItem)\("([^"]+)"/g) || []).forEach(function (x) { ok(/\("clio\./.test(x), "una clave que no es de Clío: " + x); });
ok(!/localStorage\.clear|deleteDatabase/.test(fuente), "nunca se vacía el almacenamiento entero");

// ---------------------------------------------------------------- el buscador y el tiempo
eq(N.norm("  Túpac  AMARU "), "tupac amaru", "sin tildes ni mayúsculas");
eq(N.buscar([{ term: "Feudo", def: "tierra" }, { term: "Enfiteusis", def: "un feudo largo" }], "feu").map(function (e) { return e.term; }), ["Feudo", "Enfiteusis"], "primero los que empiezan así");
eq(N.trozo("Hola Túpac y Túpac", N.llano("Hola Túpac y Túpac"), "tupac").n, 2, "cuántas veces aparece");
var anios = [-3e6, -60000, -20000, -9000, -3300, -1177, -500, -44, 1, 541, 1492, 1810.4, 2001], ant = -99;
anios.forEach(function (a) { var x = N.cajon(a)[0]; ok(x >= ant, "los cajones del tiempo van en orden: " + a); ant = x; });

// ---------------------------------------------------------------- los datos
function leer(f) { return JSON.parse(fs.readFileSync(path.join(DATA, f), "utf8")); }
var ix = leer("course.json"), todas = {};
ok(ix.app === "clio" && ix.weeks.length === ix.nweeks, "el índice");
ix.seasons.forEach(function (st) { leer(st.file).weeks.forEach(function (w) { todas[w.week] = w; }); });
eq(Object.keys(todas).length, ix.nweeks, "cada semana del índice está en su estación");
var eras = ix.eras.map(function (e) { return e.n; });
ix.weeks.forEach(function (x) {
  var w = todas[x.week], t = "semana " + x.week;
  ok(w && w.title === x.title && eras.indexOf(x.era) >= 0, t + ": el índice y la estación coinciden");
  if (w.repaso) return ok(w.semanas.length > 0 && w.linea.length > 0, t + ": el repaso tiene semanas y fechas");
  ok(w.focus && w.keys.length >= 4 && w.lesson.parts.length === 3, t + ": lo esencial y la lección");
  ok(w.fuente.tramos.length && w.fuente.quien && w.fuente.para_quien && w.fuente.no_dice && w.fuente.compara, t + ": la fuente y sus preguntas");
  ok(w.debate.voces.length >= 2 && w.debate.voces.every(function (v) { return v.tesis && v.razones && v.objecion && v.obra; }), t + ": el debate");
  ok(w.decision.opciones.length >= 2 && w.decision.que_paso, t + ": la decisión");
  ok(w.vocab.length >= 8 && w.vocab.every(function (v) { return v.length === 4; }), t + ": los conceptos");
  ok(w.mapas.length && w.mapas.every(function (m) { return m.tierra.length > 30 && m.alto > 100 && !/NaN/.test(JSON.stringify(m)); }), t + ": el mapa"); // tierra adentro, el mapa es un rectángulo entero
  ok(w.linea.every(function (h, i) { return !i || w.linea[i - 1].a <= h.a; }), t + ": la línea de tiempo, en orden");
  ok(w.seguir.length >= 4 && w.fuentes.length >= 5, t + ": para seguir y de dónde sale");
  ok(w.min >= 10 && w.min <= 50, t + ": los minutos (" + w.min + ")");
});
ix.recorridos.forEach(function (rc) { ok(rc.semanas.length && rc.semanas.every(function (n) { return todas[n]; }), "recorrido " + rc.id + ": sus semanas existen"); });
leer("linea.json").hitos.forEach(function (h) { ok(todas[h.w] && h.t && h.r.length, "línea de tiempo: " + h.c); });
leer("hilos.json").hilos.forEach(function (h) { h.pasos.forEach(function (p) { ok(p.semanas.every(function (n) { return todas[n]; }), "hilo " + h.id); }); });
leer("historias.json").historias.forEach(function (h) { h.episodios.forEach(function (e) { ok(e.r && e.idea && e.t, "historia " + h.id); }); });
ix.imagenes.forEach(function (f) { ok(fs.existsSync(path.join(DOCS, f)), "falta " + f); });
ok(fs.statSync(path.join(DATA, "course.json")).size < 160000, "el índice es chico: es lo primero que se baja");

// ---------------------------------------------------------------- lo que guarda el service worker existe
var sw = fs.readFileSync(path.join(DOCS, "sw.js"), "utf8");
(sw.match(/var SHELL = \[([\s\S]*?)\];/)[1].match(/"([^"]+)"/g) || []).forEach(function (x) {
  x = x.slice(1, -1);
  if (x !== "./" && x !== "course.json") ok(fs.existsSync(path.join(DOCS, x)) || x === "lang/es/data/", "sw.js guarda algo que no está: " + x);
});
(fs.readFileSync(path.join(DOCS, "index.html"), "utf8").match(/src="(js\/[^"]+)"/g) || []).forEach(function (x) { ok(sw.indexOf(x.slice(5, -1)) >= 0, "sw.js no guarda " + x); });
T.done("lector: " + ix.nweeks + " semanas   ");
