/* Para mirar una semana como la ve el lector, en un celular (o en la
 * computadora): una imagen por pantalla de cada paso.
 *   NODE_PATH=$(npm root -g) node tools/lib/ver_semana.js <carpeta> <semana> [--oscuro] [--ancho=390] [--pasos=esencial,mapa] [--completa]
 * Cada imagen junta varias pantallas, una al lado de la otra. */
"use strict";
var fs = require("fs"), path = require("path"), http = require("http"), pw = require("playwright");
var DOCS = path.join(__dirname, "..", "..", "docs"), out = process.argv[2], n = process.argv[3];
var op = {};
process.argv.slice(4).forEach(function (a) { var m = /^--(\w+)(?:=(.*))?$/.exec(a); if (m) op[m[1]] = m[2] || true; });
var TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".woff2": "font/woff2", ".webmanifest": "application/json" };
var srv = http.createServer(function (q, r) {
  var f = path.join(DOCS, decodeURIComponent(q.url.split("?")[0]));
  if (f.endsWith(path.sep)) f += "index.html";
  fs.readFile(f, function (e, b) { r.writeHead(e ? 404 : 200, { "Content-Type": TIPOS[path.extname(f)] || "text/plain" }); r.end(b); });
});
srv.listen(0, async function () {
  fs.mkdirSync(out, { recursive: true });
  var base = "http://localhost:" + srv.address().port + "/", ancho = +(op.ancho || 390), b = await pw.chromium.launch();
  var c = await b.newContext({ viewport: { width: ancho, height: ancho > 700 ? 900 : 844 }, colorScheme: op.oscuro ? "dark" : "light", serviceWorkers: "block" });
  var p = await c.newPage();
  p.on("pageerror", function (x) { console.log("ERROR " + x.message); process.exitCode = 1; });
  p.on("console", function (m) { if (m.type() === "error") { console.log("CONSOLA " + m.text()); process.exitCode = 1; } });
  await p.goto(base + "#semana/" + n);
  await p.waitForSelector(".sendero, .card");
  await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(out, "w" + n + "-camino.png"), fullPage: true });
  var pasos = await p.$$eval(".paso .eti", function (x) { return x.map(function (a) { return a.getAttribute("href"); }); });
  for (var h of pasos) {
    var k = h.split("/").pop();
    if (op.pasos && String(op.pasos).split(",").indexOf(k) < 0) continue;
    await p.goto(base + h);
    await p.waitForSelector("#lec-sigue");
    for (var i = 1; i < 40; i++) {
      await p.evaluate(function () { [].forEach.call(document.querySelectorAll(".dorso"), function (x) { x.hidden = false; }); });
      await p.waitForTimeout(320);
      var alto = await p.evaluate(function () { return document.documentElement.scrollWidth - window.innerWidth; });
      if (alto > 0) { console.log("SE DESBORDA a lo ancho: " + k + " " + i + " (" + alto + "px)"); process.exitCode = 1; }
      await p.screenshot({ path: path.join(out, "w" + n + "-" + k + "-" + i + ".png"), fullPage: true });
      var ultima = await p.$eval("#lec-sigue", function (x) { return x.textContent === "Listo"; });
      if (ultima) break;
      await p.evaluate(function () { document.getElementById("lec-sigue").click(); });
      if (await p.$("[data-vuelta]")) { /* la ficha ya está dada vuelta */ }
    }
  }
  await b.close();
  srv.close();
});
