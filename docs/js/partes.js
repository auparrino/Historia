/*
 * Clío — las partes de una semana, en html: la fuente, el debate, la
 * decisión, el mapa, la línea de tiempo y lo que se recomienda.  Las usan
 * el camino (js/pasos.js), de a una pantalla, y la semana de corrido
 * (js/lector.js), entera.
 *
 * js/lector.js le pasa lo que comparten y recibe las funciones.
 */
window.Partes = function (L) {
  "use strict";
  var esc = L.esc, md = L.md, parrafos = L.parrafos;
  function etq(x) { return '<span class="etq">' + x + "</span> "; }

  // ------------------------------------------------------------------ la fuente
  var TIPOS = { "crónica": "Una crónica", "objeto": "Un objeto", "foto": "Una foto", "ley": "Una ley", "carta": "Una carta" };
  function derechos(f) {
    if (f.derechos !== "dp") return "El texto no es de dominio público: va contado en nuestras palabras, con citas breves entre comillas.";
    return { propia: "Texto de dominio público, en traducción propia, abreviado donde hace falta.",
             original: "Texto de dominio público, en su castellano, con la ortografía de hoy.",
             resumen: "Texto de dominio público, contado en nuestras palabras.",
             descripcion: "Lo describimos nosotros, mirándolo de a partes." }[f.traduccion] || "";
  }
  function imagen(f) {
    var im = f.imagen;
    return im ? '<figure class="imagen"><img src="img/' + esc(im.archivo) + '" width="' + im.ancho + '" height="' + im.alto + '" alt="' + esc(im.alt) + '" loading="lazy">' +
      "<figcaption>" + md(im.pie) + ' <span class="credito">' + esc(im.credito) + "</span></figcaption></figure>" : "";
  }
  function fuenteFicha(f) {
    return '<p class="fuente">' + etq(esc(TIPOS[f.tipo] || "Una fuente: " + f.tipo)) + "<strong>" + md(f.autor) + "</strong>, " + md(f.fecha) + "</p>" + imagen(f) +
      parrafos(f.contexto) + '<p class="aviso">' + esc(derechos(f)) + " " + md(f.donde) + "</p>";
  }
  function tramo(tr) {
    return '<div class="texto-fuente">' + parrafos(tr.texto) + "</div>" +
      (tr.glosas && tr.glosas.length ? '<aside class="glosas" aria-label="Notas"><h4>Notas</h4><dl>' +
        tr.glosas.map(function (g) { return "<div><dt>" + md(g[0]) + "</dt><dd>" + md(g[1]) + "</dd></div>"; }).join("") + "</dl></aside>" : "");
  }
  function fuentePreguntas(f) {
    return '<dl class="preguntas"><div><dt>¿Quién la hizo?</dt><dd>' + parrafos(f.quien) + "</dd></div><div><dt>¿Para quién?</dt><dd>" + parrafos(f.para_quien) +
      '</dd></div><div class="calla"><dt>¿Qué no dice?</dt><dd>' + parrafos(f.no_dice) + "</dd></div><div><dt>¿Con qué compararla?</dt><dd>" + parrafos(f.compara) + "</dd></div></dl>" +
      (f.vista.length ? '<p class="muted">La leímos en: ' + f.vista.map(function (v) {
        return v[1] ? '<a href="' + esc(v[1]) + '" target="_blank" rel="noopener">' + md(v[0]) + "</a>" : md(v[0]);
      }).join("; ") + ".</p>" : "");
  }

  // ------------------------------------------------------------------ el debate
  function voz(v, tag) {
    return '<div class="voz">' + (v.postura ? '<p class="postura-r">' + md(v.postura) + "</p>" : "") + "<" + tag + (tag === "h1" ? ' tabindex="-1"' : "") + ">" + md(v.quien) + "</" + tag + '><p class="muted">' + md(v.obra) + "</p>" +
      '<div class="lead">' + parrafos(v.tesis) + '</div><div class="razones"><h4>Por qué lo dice</h4>' + parrafos(v.razones) +
      '</div><div class="objecion"><h4>La mejor objeción</h4>' + parrafos(v.objecion) + "</div></div>";
  }
  function debateCierre(d) {
    return '<div class="replica"><h3>Lo que nadie discute</h3>' + parrafos(d.acuerdo) + '</div><div class="abierto"><h3>Lo que sigue abierto</h3>' + parrafos(d.abierto) + "</div>";
  }

  // ------------------------------------------------------------------ la decisión
  function sabian(d) {
    return '<div class="sabian"><div><h4>Lo que se sabía</h4>' + parrafos(d.sabian) + "</div><div><h4>Lo que nadie sabía</h4>" + parrafos(d.no_sabian) + "</div></div>";
  }

  // ------------------------------------------------------------------ el mapa
  function dibujoMapa(m, id) {
    var A = 380, r = Math.round, pie = m.alto - 0;
    var s = '<svg class="mapa" viewBox="0 0 ' + A + " " + m.alto + '" role="img" aria-label="' + esc("Mapa: " + m.titulo.replace(/\*/g, "")) + '">' +
      '<defs><clipPath id="' + id + '-c"><rect width="' + A + '" height="' + m.alto + '" rx="10"/></clipPath>' +
      '<marker id="' + id + '-f" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path class="m-punta" d="M0 0L8 4 0 8z"/></marker></defs>' +
      '<g clip-path="url(#' + id + '-c)"><rect class="m-mar" width="' + A + '" height="' + r(pie + 1) + '"/><path class="m-tierra" d="' + m.tierra + '"/>' +
      (m.agua ? '<path class="m-lago" d="' + m.agua + '"/>' : "") + (m.rios ? '<path class="m-rio" d="' + m.rios + '"/>' : "");
    m.zonas.forEach(function (z, i) { s += '<path class="m-zona z' + i % 4 + '" d="' + z.d + '"/>'; });
    m.rutas.forEach(function (x, i) { s += '<path class="m-ruta r' + i % 3 + '" d="' + x.d + '"' + (x.ida ? ' marker-end="url(#' + id + '-f)"' : "") + "/>"; });
    m.zonas.forEach(function (z) { s += '<text class="m-nz" x="' + z.x + '" y="' + z.y + '">' + esc(z.n) + "</text>"; });
    m.puntos.forEach(function (p, i) {
      s += '<g class="m-punto' + (p.t ? " t-" + esc(p.t) : "") + '" data-p="' + i + '"><circle class="m-toca" cx="' + p.x + '" cy="' + p.y + '" r="15"/><circle class="m-disco" cx="' + p.x + '" cy="' + p.y + '" r="7"/><text class="m-num" x="' + p.x + '" y="' + (p.y + 3.2).toFixed(1) + '">' + (i + 1) + "</text>" +
        (p.a ? '<text class="m-n" text-anchor="' + p.a + '" x="' + p.tx + '" y="' + p.ty + '">' + esc(p.n) + "</text>" : "") + "</g>";
    });
    return s + "</g></svg>";
  }
  var cuantos = 0;
  function mapa(m) {
    var id = "m" + (++cuantos);
    var claves = m.zonas.map(function (z, i) { return '<li><i class="c-zona z' + i % 4 + '"></i><span><strong>' + md(z.n) + "</strong>" + (z.nota ? ": " + md(z.nota) : "") + "</span></li>"; })
      .concat(m.rutas.map(function (x, i) { return '<li><i class="c-ruta r' + i % 3 + '"></i><span><strong>' + md(x.n) + "</strong>" + (x.nota ? ": " + md(x.nota) : "") + "</span></li>"; }));
    return '<figure class="fig-mapa" data-mapa>' + dibujoMapa(m, id) + (claves.length ? '<ul class="m-claves">' + claves.join("") + "</ul>" : "") +
      '<ol class="m-lugares">' + m.puntos.map(function (p, i) {
        return '<li data-l="' + i + '"><button type="button" class="m-b" aria-label="Mostrar ' + esc(p.n) + ' en el mapa">' + (i + 1) + "</button><span><strong>" + md(p.n) + "</strong>: " + md(p.nota) + "</span></li>";
      }).join("") + "</ol>" + '<figcaption>' + (m.nota ? md(m.nota) + " " : "") + (m.zonas.length ? "Las áreas son aproximadas. " : "") + "La costa es la de hoy.</figcaption></figure>";
  }
  /* A place lights up on the map and in the list, from either of them. */
  function conectarMapa(box) {
    [].forEach.call(box.querySelectorAll("[data-mapa]"), function (f) {
      function marcar(i, deMapa) {
        [].forEach.call(f.querySelectorAll(".esta"), function (x) { x.classList.remove("esta"); });
        var g = f.querySelector('[data-p="' + i + '"]'), li = f.querySelector('[data-l="' + i + '"]');
        g.classList.add("esta");
        g.parentNode.appendChild(g);
        li.classList.add("esta");
        if (deMapa) li.scrollIntoView({ block: "nearest" }); else f.querySelector("svg").scrollIntoView({ block: "nearest" });
      }
      [].forEach.call(f.querySelectorAll("[data-p]"), function (g) { g.addEventListener("click", function () { marcar(g.getAttribute("data-p"), true); }); });
      [].forEach.call(f.querySelectorAll("[data-l] .m-b"), function (b) { b.addEventListener("click", function () { marcar(b.parentNode.getAttribute("data-l"), false); }); });
    });
  }

  // ------------------------------------------------------------------ la línea de tiempo
  function linea(hs) {
    return '<ol class="tiempo">' + hs.map(function (h) {
      return '<li class="' + (h.mientras ? "mientras" : h.clave ? "clave" : "") + '"><span class="cuando">' + md(h.cuando) + "</span>" + (h.mientras ? '<span class="donde-t">Mientras tanto, ' + esc(h.mientras) + "</span>" : "") +
        "<p>" + md(h.texto) + "</p></li>";
    }).join("") + "</ol>";
  }

  // ------------------------------------------------------------------ para seguir
  var GRUPOS = [["Para leer historia", ["historia", "memorias", "crónica", "ensayo"]], ["Novelas, cuentos, teatro y poesía", ["novela", "cuento", "poesía", "teatro", "historieta"]],
                ["Para ver y escuchar", ["película", "documental", "serie", "música", "museo", "sitio"]]];
  function seguir(w) {
    return GRUPOS.map(function (g) {
      var xs = w.seguir.filter(function (o) { return g[1].indexOf(o.tipo) >= 0; });
      return xs.length ? "<h3>" + g[0] + '</h3><ul class="obras">' + xs.map(function (o) {
        return "<li><p><strong>" + md(o.autor) + "</strong>, <cite>" + md(o.titulo) + '</cite> <span class="muted">(' + (o.anio == null ? "" : esc(L.anio(o.anio)) + ", ") + esc(o.tipo) + ")</span>" +
          (o.dp ? ' <span class="sello">dominio público</span>' : "") + "</p><p>" + md(o.por_que) + "</p></li>";
      }).join("") + "</ul>" : "";
    }).join("");
  }
  function hilos(w) {
    return w.hilos && w.hilos.length ? "<h3>Los hilos que pasan por acá</h3>" + '<ul class="chips">' + w.hilos.map(function (h) {
      return '<li><a class="chip" href="#hilo/' + esc(h[0]) + '">' + md(h[1]) + "</a></li>";
    }).join("") + "</ul>" : "";
  }
  function sale(w) {
    return '<p class="muted">Lo que se consultó para escribir y corregir esta semana. Si querés comprobar un dato, empezá por acá.</p><ul class="sale">' + w.fuentes.map(function (f) {
      return "<li>" + (f[1] ? '<a href="' + esc(f[1]) + '" target="_blank" rel="noopener">' + md(f[0]) + "</a>" : md(f[0])) + "</li>";
    }).join("") + "</ul>" + (w.dudas && w.dudas.length ? "<h3>Lo que no pudimos confirmar</h3><ul>" + w.dudas.map(function (d) { return "<li>" + md(d) + "</li>"; }).join("") + "</ul>" : "");
  }

  return { fuenteFicha: fuenteFicha, tramo: tramo, fuentePreguntas: fuentePreguntas, voz: voz, debateCierre: debateCierre, sabian: sabian,
           mapa: mapa, conectarMapa: conectarMapa, linea: linea, seguir: seguir, hilos: hilos, sale: sale };
};
