/* La prueba de humo: la app entera en Chromium, en un celular.
 *
 * Sirve docs/ bajo /Historia/ (como GitHub Pages) y, en paralelo:
 *   lector       hace la primera semana paso por paso, deja uno a medias, toma
 *                posición, escribe en el cuaderno, repasa con el reloj
 *                adelantado, cambia los ajustes, exporta, borra, importa y lee
 *                sin red;
 *   biblioteca   el buscador y cada puerta: índice, recorridos, hilos,
 *                historias, láminas, línea de tiempo, voces y glosario;
 *   semanas      cada semana: el camino, todas las pantallas de todos los
 *                pasos y la página de corrido, a 360 px;
 *   paisajes     todos, de día y de noche, y en una computadora.
 *
 * Falla con cualquier error de la página o de la consola, con una respuesta
 * 404 (o peor), con «undefined» o «NaN» en pantalla, con scroll horizontal o
 * si se toca una clave que no empieza con «clio».
 *
 * Necesita Playwright (no lo instala):  npm run smoke [-- lector|biblioteca|semanas|paisajes …]
 * Con SMOKE_CAPTURAS=dir guarda capturas.
 */
"use strict";
var http = require("http"), fs = require("fs"), path = require("path");
var pw = require("playwright");
var DOCS = path.join(__dirname, "..", "..", "docs");
var VERSION = require("../../package.json").version.replace(/\.0$/, "");
var SHOTS = process.env.SMOKE_CAPTURAS || "", QUE = process.argv.slice(2);

var TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
              ".json": "application/json; charset=utf-8", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml",
              ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8" };
function serve(prefix) {
  return new Promise(function (resolve) {
    var srv = http.createServer(function (req, res) {
      var u = decodeURIComponent(req.url.split("?")[0]);
      if (u.indexOf(prefix) !== 0) { res.writeHead(404); return res.end("fuera de la app"); }
      var rel = u.slice(prefix.length) || "index.html", f = path.join(DOCS, rel);
      if (f.indexOf(DOCS) !== 0 || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end("no está"); }
      res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-cache" });
      fs.createReadStream(f).pipe(res);
    });
    srv.listen(0, "127.0.0.1", function () { resolve(srv); });
  });
}
var checks = 0, fails = 0;
function ok(cond, what) { checks++; if (!cond) { fails++; console.log("FAIL " + what); } return !!cond; }
function step(what) { console.log("· " + what); }

var T0 = new Date("2026-10-21T12:00:00").getTime(), DAY = 86400000;
function data(f) { return JSON.parse(fs.readFileSync(path.join(DOCS, "lang/es/data", f), "utf8")); }
var IX = data("course.json"), NW = IX.nweeks;
var W0 = IX.weeks[0], W1 = IX.weeks.filter(function (w) { return !w.repaso; })[1] || W0;
var S0 = data("estacion-" + W0.season + ".json").weeks[0];
function limpio(t) { return t.replace(/\*/g, ""); }

function watch(page, label) {
  page.on("pageerror", function (e) { ok(false, label + ": error en la página: " + e.message); });
  page.on("console", function (m) { if ((m.type() === "error" || m.type() === "warning") && !/Service Worker registration blocked/.test(m.text())) ok(false, label + ": consola (" + m.type() + "): " + m.text()); });
  page.on("response", function (r) { if (r.status() >= 400) ok(false, label + ": " + r.status() + " en " + r.url()); });
  page.on("requestfailed", function (r) { ok(false, label + ": falló el pedido " + r.url() + " (" + (r.failure() || {}).errorText + ")"); });
}
async function clean(page, where) {
  var i = await page.evaluate(function () { return { text: document.body.innerText, sw: document.documentElement.scrollWidth, w: window.innerWidth }; });
  ok(!/\bundefined\b|\bNaN\b|\[object /.test(i.text), where + ": no dice undefined, NaN ni [object …]");
  ok(!/No se pudo abrir|Eso no está|Esa semana no está/.test(i.text), where + ": se abre");
  ok(i.sw <= i.w, where + ": sin scroll horizontal (" + i.sw + " > " + i.w + ")");
}
async function txt(page, sel) { return (await page.locator(sel).first().textContent()).replace(/\s+/g, " "); }
async function waitH1(page, t, where) {
  await page.waitForFunction(function (x) { var h = document.querySelector("h1"); return h && h.textContent.indexOf(x) >= 0; }, t, { timeout: 8000 }).catch(function () { });
  var got = (await page.locator("h1").first().textContent()).trim();
  ok(got.indexOf(t) >= 0, where + ": el título es «" + got + "», se esperaba «" + t + "»");
}
async function go(page, hash) { await page.evaluate(function (h) { location.hash = h; }, hash); await page.waitForTimeout(150); }
async function shot(page, name, full) {
  if (!SHOTS) return;
  fs.mkdirSync(SHOTS, { recursive: true });
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(SHOTS, name + ".png"), fullPage: !!full });
}
async function soloClio(page, where) {
  var r = await page.evaluate(function () { return caches.keys().then(function (c) { return { k: Object.keys(localStorage), c: c, otra: localStorage.getItem("agora.lector.v1") }; }); });
  ok(r.k.every(function (k) { return /^clio/.test(k) || k === "agora.lector.v1"; }), where + ": solo claves clio: " + r.k);
  ok(r.otra === "{\"de\":\"otra app\"}", where + ": la clave de Ágora sigue intacta");
  ok(r.c.indexOf("agora-v1.0") >= 0 && r.c.every(function (k) { return /^clio-/.test(k) || k === "agora-v1.0"; }), where + ": las cachés: " + r.c);
}
var PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, acceptDownloads: true, locale: "es-AR", colorScheme: "light" };

async function lector(browser, base) {
  var ctx = await browser.newContext(Object.assign({}, PHONE, { serviceWorkers: "allow" })), page = await ctx.newPage(), i;
  watch(page, "lector");
  await page.clock.install({ time: T0 });
  // another app lives on the same origin: its data must survive
  await page.goto(base + "manifest.webmanifest");
  await page.evaluate(function () {
    localStorage.setItem("agora.lector.v1", "{\"de\":\"otra app\"}");
    return caches.open("agora-v1.0").then(function (c) { return c.put("/x", new Response("x")); });
  });
  step("el camino y los pasos");
  await page.goto(base);
  await waitH1(page, limpio(W0.title), "inicio");
  ok(await page.locator(".hero svg").count() >= 1 && await page.locator(".cam-aviso .lamina").count() === 1, "inicio: el paisaje y la lámina");
  var pasos = await page.locator(".paso .eti").evaluateAll(function (as) { return as.map(function (a) { return a.getAttribute("href").split("/").pop(); }); });
  var OBL = ["esencial", "l1", "l2", "l3", "fuente", "debate", "decision", "conceptos", "mapa"];
  ok(pasos.slice(0, 9).join() === OBL.join() && pasos.indexOf("seguir") === 9 && pasos[pasos.length - 1] === "cuaderno", "los pasos de la semana: " + pasos);
  await clean(page, "inicio");
  await shot(page, "inicio", true);
  for (i = 0; i < 9; i++) {
    await page.locator(".paso.ac .eti").click();
    await page.waitForSelector(".lectura");
    for (var k = 0; k < 60 && await page.locator("#lec-sigue").count(); k++) {
      if (await page.locator(".postura button").count()) {
        await page.locator(".postura button").nth(1).click();
        ok(await page.locator(".postura.mia").count() === 1, OBL[i] + ": se elige una posición");
        if (OBL[i] === "decision") { ok(/Lo que tenés que contestar/.test(await txt(page, ".postura.mia")), "decisión: dice qué hay que contestar"); await shot(page, "decision", true); }
      }
      if (OBL[i] === "mapa" && await page.locator("[data-mapa]").count()) {
        await page.locator(".m-lugares .m-b").first().click();
        ok(await page.locator(".m-punto.esta").count() === 1 && await page.locator(".m-lugares li.esta").count() === 1, "mapa: el lugar se enciende en la lista y en el mapa");
        await shot(page, "mapa", true);
      }
      await page.locator("#lec-sigue").click();
    }
    var fin = await txt(page, ".fin");
    if (i < 8) {
      ok(/¿Cómo seguís\?|Buen lugar para cortar/.test(fin), OBL[i] + ": dice cómo seguir: " + fin.slice(0, 80));
      await page.locator('.fin a[href="#semana/' + W0.week + '"]').first().click();
      await page.waitForSelector(".sendero");
      ok(await page.locator(".paso.ya").count() === i + 1, OBL[i] + ": queda hecho en el camino");
    } else ok(/Terminaste la semana/.test(fin), "al hacer el último, la semana queda leída");
  }
  await shot(page, "fin", true);
  step("a medias, el cuaderno y el repaso");
  await go(page, "#paso/" + W1.week + "/l1");
  await page.waitForSelector("#lec-sigue");
  await page.locator("#lec-sigue").click();
  await page.locator(".lec-x").click();
  await page.waitForSelector(".sendero");
  if (W1 !== W0) ok(/1 de \d+ pantallas/.test(await txt(page, ".paso .eti[href='#paso/" + W1.week + "/l1']")), "el paso a medias dice por dónde iba");
  await go(page, "#paso/" + W0.week + "/cuaderno");
  await page.locator("[data-anotar]").click();
  await page.locator(".nota textarea").fill("Una nota con <b>.");
  await page.locator("[data-listo]").click();
  await go(page, "#cuaderno");
  await waitH1(page, "Tu cuaderno", "cuaderno");
  await page.waitForTimeout(200);
  var cu = await txt(page, "main");
  ok(/Una nota con <b>/.test(cu) && /Tus posiciones/.test(cu) && /El debate/.test(cu) && /La decisión/.test(cu), "cuaderno: la nota tal cual y las dos posiciones");
  await clean(page, "cuaderno");
  await page.clock.setSystemTime(T0 + DAY + 3600000);
  await go(page, "#repaso");
  await page.reload();
  await waitH1(page, "Repaso", "repaso");
  var nt = Math.min(20, S0.vocab.length + 1);
  ok((await txt(page, "#quedan")).indexOf("1 de " + nt) >= 0, "repaso: " + nt + " tarjetas al otro día: " + await txt(page, "#quedan"));
  await page.locator("[data-releido]").click();
  ok(await page.locator(".dorso").isHidden(), "repaso: el concepto, primero de frente");
  for (i = 1; i < nt; i++) { await page.locator("[data-vuelta]").click(); await page.locator(i === 1 ? "[data-otra]" : "[data-releido]").click(); }
  ok(/Nada más para hoy/.test(await txt(page, "#mazo")), "repaso: nada más para hoy");
  await page.clock.setSystemTime(T0 + 2 * DAY + 3600000);
  await page.reload();
  await waitH1(page, "Repaso", "repaso, al otro día");
  ok(/1 de 1 /.test(await txt(page, "#quedan")), "repaso: la de «Mañana otra vez» vuelve");

  step("ajustes");
  await go(page, "#ajustes");
  await waitH1(page, "Ajustes", "ajustes");
  await page.getByLabel("Oscuro").check();
  await page.getByLabel("Muy grande").check();
  await page.reload();
  await waitH1(page, "Ajustes", "ajustes recargados");
  ok(await page.evaluate(function () { return document.documentElement.getAttribute("data-theme") + " " + getComputedStyle(document.documentElement).fontSize; }) === "dark 22px", "el tema y la letra quedan");
  await clean(page, "ajustes, oscuro y muy grande");
  await shot(page, "ajustes", true);
  await go(page, "#semana/" + W0.week);
  await page.waitForSelector(".sendero");
  await clean(page, "el camino, oscuro y muy grande");
  await go(page, "#ajustes");
  await waitH1(page, "Ajustes", "ajustes");
  await page.getByLabel("Automático").check();
  await page.getByLabel("Normal").check();
  var dl = page.waitForEvent("download");
  await page.locator("#exportar").click();
  var file = await (await dl).path(), copy = JSON.parse(fs.readFileSync(file, "utf8"));
  ok(copy.app === "clio" && copy.estado.leidas[W0.week] != null && copy.estado.notas["w" + W0.week], "exportar: un JSON {app: clio} con lo leído y la nota");
  function guardado() { return page.evaluate(function () { return JSON.parse(localStorage.getItem("clio.lector.v1")); }); }
  await page.locator("#reset").click();
  await page.locator("#reset-no").click();
  ok(await page.locator("#confirmar").isHidden(), "reiniciar: se puede cancelar");
  await page.locator("#reset").click();
  await page.locator("#reset-camino").click();
  await page.waitForTimeout(200);
  var g = await guardado();
  ok(!Object.keys(g.leidas).length && g.notas["w" + W0.week], "reiniciar: el progreso a cero y la nota sigue");
  await page.locator("#reset").click();
  await page.locator("#reset-todo").click();
  await page.waitForTimeout(200);
  g = await guardado();
  ok(!Object.keys(g.notas).length && !Object.keys(g.posturas).length, "reiniciar todo");
  await soloClio(page, "después de borrar");
  await page.locator("#archivo").setInputFiles(file);
  await page.waitForTimeout(400);
  ok(/se cargó la copia \(1 semana leída\)/.test(await txt(page, "main")), "importar: vuelve lo leído");
  var bad = path.join(path.dirname(file), "otra.json");
  fs.writeFileSync(bad, JSON.stringify({ app: "agora", tipo: "lector", estado: {} }));
  await page.locator("#archivo").setInputFiles(bad);
  await page.waitForTimeout(400);
  ok(/No se pudo importar: No es una copia de Clío/.test(await txt(page, "main")), "importar: rechaza la copia de Ágora");

  step("sin red");
  var piezas = IX.seasons.length * 2 + IX.eras.length + IX.extra.length + IX.imagenes.length + 20;
  await page.waitForFunction(function (x) { return caches.open(x[0]).then(function (c) { return c.keys(); }).then(function (k) { return k.length >= x[1]; }); },
    ["clio-v" + VERSION, piezas], { timeout: 60000 }).catch(function () { ok(false, "el service worker no guardó las " + piezas + " piezas"); });
  await soloClio(page, "con el service worker");
  await ctx.setOffline(true);
  var ult = IX.weeks.filter(function (w) { return !w.repaso; }).slice(-1)[0];
  for (var h of ["#inicio", "#semana/" + ult.week, "#paso/" + ult.week + "/mapa", "#corrido/" + ult.week, "#glosario", "#linea", "#voces", "#hilos", "#historias", "#laminas"]) {
    await page.goto(base + h);
    await page.waitForSelector("h1", { timeout: 8000 });
    await page.waitForTimeout(150);
    await clean(page, "sin red " + h);
  }
  await ctx.setOffline(false);
  await ctx.close();
}

async function biblioteca(browser, base) {
  var ctx = await browser.newContext(Object.assign({}, PHONE, { serviceWorkers: "block" })), page = await ctx.newPage(), i;
  watch(page, "biblioteca");
  step("la biblioteca");
  await page.goto(base + "#explorar");
  await waitH1(page, "Biblioteca", "biblioteca");
  ok(await page.locator(".puerta").count() === 8, "biblioteca: ocho puertas");
  await clean(page, "biblioteca");
  await shot(page, "biblioteca", true);
  var pal = limpio(S0.vocab[0][0]).slice(0, 7);
  await page.locator("#buscar-todo").fill(pal.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase());
  await page.waitForSelector("#en-texto mark", { timeout: 20000 }).catch(function () { ok(false, "el buscador no encuentra «" + pal + "» en el texto"); });
  ok(/Conceptos/.test(await txt(page, "#hallado")), "el buscador encuentra conceptos, sin tildes y en mayúsculas");
  await shot(page, "buscador");
  await page.locator("#buscar-todo").fill("zzzzqx");
  await page.waitForTimeout(700);
  ok(/No aparece en ningún lado/.test(await txt(page, "#hallado")), "el buscador dice cuando no hay nada");
  for (var x of [["#indice", "Índice"], ["#recorridos", "Los recorridos"], ["#hilos", "Los hilos"], ["#historias", "Historias por entregas"], ["#laminas", "láminas"], ["#linea", "línea de tiempo"], ["#voces", "Las voces"], ["#glosario", "Glosario"]]) {
    await go(page, x[0]);
    await waitH1(page, x[1], x[0]);
    await page.waitForTimeout(200);
    await clean(page, x[0]);
    await shot(page, x[0].slice(1), x[0] !== "#glosario" && x[0] !== "#linea" && x[0] !== "#voces");
  }
  await go(page, "#linea");
  await page.waitForSelector("#trad");
  var total = await page.locator("#siglos li").count();
  for (i = 1; i < await page.locator("#trad option").count(); i++) {
    await page.locator("#trad").selectOption({ index: i });
    var n = await page.locator("#siglos li").count();
    ok(n > 0 && n <= total, "línea de tiempo: el filtro " + i + " muestra " + n + " de " + total);
  }
  for (var r of IX.recorridos) {
    await go(page, "#recorrido/" + r.id);
    await waitH1(page, r.nombre, "recorrido " + r.id);
    ok(await page.locator("ol.semanas > li").count() === r.semanas.length, "recorrido " + r.id + ": sus semanas");
  }
  await clean(page, "recorrido");
  if (IX.recorridos[1]) {
    await page.locator("#seguir").click();
    await page.waitForTimeout(150);
    ok(/Es tu recorrido/.test(await txt(page, "main")), "se puede seguir otro recorrido");
  }
  for (var h of data("hilos.json").hilos) { await go(page, "#hilo/" + h.id); await waitH1(page, limpio(h.titulo), "hilo " + h.id); await clean(page, "hilo " + h.id); }
  for (h of data("historias.json").historias) {
    await go(page, "#historia/" + h.id);
    await page.waitForSelector("#lec-sigue");
    for (i = 0; i < h.episodios.length; i++) { await waitH1(page, limpio(h.episodios[i].t), "historia " + h.id); await clean(page, "historia " + h.id + " " + (i + 1)); await page.locator("#lec-sigue").click(); }
    ok(/Fin/.test(await txt(page, ".fin")), "historia " + h.id + ": termina");
  }
  await ctx.close();
}

/* Every screen of every step of some weeks, inside the page: fast. */
async function semanas(browser, base, parte, de) {
  var ctx = await browser.newContext(Object.assign({}, PHONE, { viewport: { width: 360, height: 740 }, serviceWorkers: "block", colorScheme: parte % 2 ? "dark" : "light" })), page = await ctx.newPage();
  watch(page, "semanas");
  await page.goto(base);
  await page.waitForSelector(".sendero");
  var pant = 0;
  for (var w of IX.weeks.filter(function (x, i) { return i % de === parte; })) {
    await go(page, "#semana/" + w.week);
    await waitH1(page, limpio(w.title), "semana " + w.week);
    await page.waitForSelector(".sendero", { timeout: 8000 }).catch(function () { ok(false, "semana " + w.week + ": sin camino"); });
    ok(await page.locator(".hero svg").count() > 0, "semana " + w.week + ": tiene paisaje");
    ok(w.repaso || await page.locator(".cam-aviso .lamina").count() === 1, "semana " + w.week + ": tiene lámina");
    await clean(page, "semana " + w.week + ", el camino");
    var r = await page.evaluate(async function () {
      var hs = [].map.call(document.querySelectorAll(".paso .eti"), function (a) { return a.getAttribute("href"); }), mal = [], n = 0;
      function espera(f) { return new Promise(function (si) { var t = 0; (function v() { if (f() || t++ > 300) si(); else setTimeout(v, 10); })(); }); }
      function ver(d) {
        n++;
        var t = document.getElementById("app").innerText;
        if (/\bundefined\b|\bNaN\b|\[object |No se pudo abrir/.test(t)) mal.push(d + ": undefined, NaN o no abre");
        if (/\*\*|(^|\s)\*\w/.test(t)) mal.push(d + ": asteriscos a la vista: " + (/.{0,30}\*.{0,30}/.exec(t) || [""])[0]);
        if (document.documentElement.scrollWidth > window.innerWidth) mal.push(d + ": se desborda a lo ancho (" + document.documentElement.scrollWidth + ")");
        if (!document.querySelector("#app h1")) mal.push(d + ": sin título");
      }
      for (var h of hs) {
        location.hash = h;
        await espera(function () { return document.getElementById("lec-sigue") && location.hash === h; });
        for (var k = 0; k < 90; k++) {
          var b = document.getElementById("lec-sigue");
          if (!b) break;
          ver(h + " pantalla " + document.getElementById("lec-n").textContent);
          b.click();
        }
        if (!document.querySelector(".fin")) mal.push(h + ": no llega al final");
      }
      return { mal: mal, n: n };
    });
    pant += r.n;
    checks += r.n;
    r.mal.forEach(function (m) { ok(false, m); });
    await go(page, "#corrido/" + w.week);
    await page.waitForSelector(".sem-cab", { timeout: 8000 });
    await clean(page, "semana " + w.week + ", de corrido");
    ok(await page.evaluate(function () { return [].every.call(document.images, function (i) { return !i.complete || i.naturalWidth > 0; }); }), "semana " + w.week + ": las imágenes cargan");
  }
  step("semanas, parte " + (parte + 1) + " de " + de + ": " + pant + " pantallas");
  await ctx.close();
}

async function paisajes(browser, base) {
  var vistos = {}, n = 0;
  for (var m of [["light", 390, 844], ["dark", 390, 844], ["light", 1280, 900]]) {
    var ctx = await browser.newContext({ viewport: { width: m[1], height: m[2] }, colorScheme: m[0], serviceWorkers: "block", locale: "es-AR" }), page = await ctx.newPage();
    watch(page, "paisajes " + m.join(" "));
    await page.goto(base);
    await page.waitForSelector(".sendero");
    for (var e of IX.eras) {
      var w = IX.weeks.filter(function (x) { return x.era === e.n && !x.repaso; })[0] || IX.weeks.filter(function (x) { return x.era === e.n; })[0];
      await go(page, "#semana/" + w.week);
      await page.waitForFunction(function (x) { return document.documentElement.getAttribute("data-era") === String(x) && document.querySelector(".hero svg"); }, e.n, { timeout: 8000 }).catch(function () { ok(false, "el paisaje " + e.n + " no aparece"); });
      await clean(page, "paisaje " + e.n + " " + m.join(" "));
      var c = await page.evaluate(function () { var s = getComputedStyle(document.documentElement); return s.getPropertyValue("--coral") + s.getPropertyValue("--areia"); });
      vistos[m[0] + c] = 1;
      n++;
      await shot(page, "paisaje-" + e.n + "-" + m[0] + (m[1] > 700 ? "-pc" : ""));
    }
    await ctx.close();
  }
  ok(Object.keys(vistos).length === IX.eras.length * 2, "cada paisaje tiene sus colores, de día y de noche: " + Object.keys(vistos).length);
  step("paisajes: " + n);
}

(async function () {
  var t0 = Date.now(), srv = await serve("/Historia/"), base = "http://127.0.0.1:" + srv.address().port + "/Historia/";
  var browser = await pw.chromium.launch(), P = 3, tareas = [];
  function va(k) { return !QUE.length || QUE.indexOf(k) >= 0; }
  if (va("lector")) tareas.push(["lector", lector(browser, base)]);
  if (va("biblioteca")) tareas.push(["biblioteca", biblioteca(browser, base)]);
  if (va("paisajes")) tareas.push(["paisajes", paisajes(browser, base)]);
  if (va("semanas")) for (var i = 0; i < P; i++) tareas.push(["semanas " + i, semanas(browser, base, i, P)]);
  await Promise.all(tareas.map(function (t) { return t[1].catch(function (e) { ok(false, t[0] + ": se cortó: " + e.message.split("\n")[0]); }); }));
  await browser.close();
  srv.close();
  console.log("humo: " + NW + " semanas   controles: " + checks + "   errores: " + fails + "   (" + Math.round((Date.now() - t0) / 1000) + " s)");
  process.exit(fails ? 1 : 0);
})();
