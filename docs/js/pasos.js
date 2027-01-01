/*
 * Clío — la semana en pasos: el camino con su paisaje y cada paso de a una
 * pantalla.  La misma semana, entera y de corrido, está en #corrido/N.
 *
 *   #inicio            el camino de la semana que toca
 *   #semana/N          el camino de la semana N
 *   #paso/N/clave      un paso, de a una pantalla
 *   #historias, #historia/ID   las historias por entregas
 *   #laminas           las láminas de las semanas: las leídas, en color
 *
 * Los pasos obligatorios son lo que se lee; al hacer el último, la semana
 * queda leída.  Los opcionales (para seguir, la historia por entregas y
 * el cuaderno) están en el camino y lo dicen.  Nada tiene puntaje.
 *
 * js/lector.js le pasa lo que comparten y recibe {pantalla: función}.
 */
window.Pasos = function (L) {
  "use strict";
  var N = L.N, esc = L.esc, md = L.md, C = window.Camino, Ic = window.Iconos, P = L.partes;
  function S() { return L.estado(); }

  // ------------------------------------------------------------------ los pasos de una semana
  function cab(sobre, titulo) { return '<p class="sobre">' + sobre + '</p><h1 tabindex="-1">' + md(titulo) + "</h1>"; }

  /* [{key, ico, title, uno, varios, opt, pant: [html | {html, on}]}]: every
     step of the week with its screens.  on(box, i): wires a screen. */
  function deSemana(w, hist) {
    var out = [];
    function paso(key, ico, title, uno, varios, pant, opt, baj) {
      if (pant.length) out.push({ key: key, ico: ico, title: title, uno: uno, varios: varios, pant: pant, opt: !!opt, baj: baj || "" });
    }
    if (w.repaso) {
      (w.fichas || []).forEach(function (x) {
        paso("r" + x.week, "esencial", md(x.title), "pantalla", "pantallas", [
          cab("Semana " + L.rot(x.week), x.title) + '<p class="lead">' + md(x.focus) + "</p>" + claves(x) +
          '<p><a class="btn sec" href="#semana/' + x.week + '">Volver a la semana ' + L.rot(x.week) + "</a></p>"]);
      });
      if (w.linea && w.linea.length) paso("tiempo", "calendario", "La estación en el tiempo", "pantalla", "pantallas", [cab("Repaso", "La estación en el tiempo") + P.linea(w.linea)]);
      return out;
    }
    paso("esencial", "esencial", "Lo esencial", "pantalla", "pantallas", [
      '<div class="con-lamina">' + C.lamina(w.week, { night: noche() }) + (w.lamina ? '<p class="pie-l">' + md(w.lamina) + "</p>" : "") + "</div>" +
        cab(esc(w.cuando) + " · " + esc(w.region[0]), w.title) + '<p class="lead">' + md(w.focus) + "</p>" + L.parrafos(w.lesson.intro),
      cab("Lo esencial", "Para llevarte") + claves(w)]);
    var ROL = ["Qué pasó", "Por qué", "Qué cambió y qué siguió igual"], CORTO = ["Qué pasó", "Por qué", "Qué cambió"];
    w.lesson.parts.forEach(function (x, i) {
      paso("l" + (i + 1), ["leccion", "porque", "cambio"][i], CORTO[i], "pantalla", "pantallas", x.blocks.map(function (b) {
        return '<p class="sobre">' + ROL[i] + "</p>" + L.bloque(b, "h1");
      }), false, md(x.h));
    });
    var f = w.fuente, d = w.debate, de = w.decision;
    paso("fuente", "texto", "La fuente", "pantalla", "pantallas", [cab("La fuente", f.titulo) + P.fuenteFicha(f)].concat(f.tramos.map(function (t, i) {
      return '<p class="sobre">' + md(f.titulo) + (f.tramos.length > 1 ? " · parte " + (i + 1) + " de " + f.tramos.length : "") + '</p><h1 tabindex="-1" class="oculto">Parte ' + (i + 1) + "</h1>" + P.tramo(t);
    }), [cab("La fuente", "Cuatro preguntas para hacerle") + P.fuentePreguntas(f)]), false, md(f.titulo));
    paso("debate", "debate", "El debate", "pantalla", "pantallas", [cab("El debate", d.pregunta) + L.parrafos(d.contexto)].concat(d.voces.map(function (v, i) {
      return '<p class="sobre">Voz ' + (i + 1) + " de " + d.voces.length + "</p>" + P.voz(v, "h1");
    }), [{ html: cab("El debate", "Dónde quedamos") + P.debateCierre(d) + elegirVoz(d), on: function (box) { conectarPostura(box, w.week + "-deb"); } }]), false, md(d.pregunta));
    paso("decision", "caso", "La decisión", "pantalla", "pantallas", [
      cab("La decisión · " + md(de.cuando) + ", " + md(de.lugar), "Nadie sabe cómo termina") + L.parrafos(de.situacion) + P.sabian(de),
      { html: decisionHTML(de), on: function (box) { conectarPostura(box, w.week + "-dec"); } },
      cab("La decisión", "Lo que pasó") + L.parrafos(de.que_paso) + '<p class="muted">Que haya pasado así no quiere decir que fuera lo único que podía pasar.</p>']);
    paso("conceptos", "conceptos", "Los conceptos", "ficha", "fichas", w.vocab.map(function (v) {
      return { html: '<div class="ficha-c"><p class="sobre">Un concepto</p><h1 tabindex="-1">' + md(v[0]) + '</h1><p class="ej">' + md(v[2]) + "</p>" +
        '<div class="dorso" hidden><p class="lead">' + md(v[1]) + '</p><p class="nc"><span class="etq">No confundir</span> ' + md(v[3]) + "</p></div>" +
        '<p><button type="button" class="btn sec" data-vuelta>Dar vuelta</button></p></div>', on: darVuelta };
    }));
    paso("mapa", "alrededor", "El mapa y el tiempo", "pantalla", "pantallas", [].concat(w.mapas.map(function (m) {
      return { html: cab("El mapa", m.titulo) + P.mapa(m), on: function (box) { P.conectarMapa(box); } };
    }), [cab("La línea de tiempo", "Qué vino antes y qué vino después") + P.linea(w.linea)]));
    paso("seguir", "leer", "Para seguir", "pantalla", "pantallas", [cab("Para seguir", "Libros, novelas y películas") + P.seguir(w) + P.hilos(w),
      cab("Para seguir", "De dónde sale esta semana") + P.sale(w)], true);
    if (w.historia && hist) {
      var h = hist.filter(function (x) { return x.id === w.historia[0]; })[0], e = h && h.episodios[w.historia[1]];
      if (e) paso("historia", "historia", "La historia", "episodio", "episodios", [episodioHTML(h, w.historia[1])], true, md(h.titulo));
    }
    paso("cuaderno", "cuaderno", "Tu cuaderno", "página", "páginas", [
      { html: cab("Tu cuaderno", "¿Y vos qué pensás?") + L.notaHTML("w" + w.week), on: function (box) { L.conectarNotas(box); } }], true);
    return out;
  }
  function claves(x) { return '<ul class="claves">' + x.keys.map(function (k) { return "<li>" + md(k) + "</li>"; }).join("") + "</ul>"; }

  function darVuelta(box) {
    var d = box.querySelector(".dorso"), b = box.querySelector("[data-vuelta]");
    function ver() { if (!d.hidden) return false; d.hidden = false; b.parentNode.remove(); return true; }
    b.addEventListener("click", ver);
    return ver;
  }

  // ------------------------------------------------------------------ tomar posición: la decisión y el debate
  function decisionHTML(d) {
    return cab("La decisión", "¿Qué harías?") + '<p class="muted">No hay una respuesta correcta. Elegí la que defenderías con lo que se sabía entonces.</p>' +
      '<div class="posturas">' + d.opciones.map(function (o, k) {
        return '<div class="postura" data-k="' + k + '"><button type="button" aria-expanded="false">' + md(o.texto) + '</button><div class="con-quien" hidden>' +
          '<p><span class="etq">Con vos</span> ' + md(o.quien) + '</p><p><span class="etq">Por qué</span> ' + md(o.porque) + "</p>" +
          '<p class="contra"><span class="etq">Lo que tenés que contestar</span> ' + md(o.objecion) + "</p></div></div>";
      }).join("") + "</div>";
  }
  function elegirVoz(d) {
    return '<h3>¿Cuál te convence más, hoy?</h3><p class="muted">Podés cambiar de idea: queda en tu cuaderno.</p><div class="posturas chicas">' + d.voces.map(function (v, k) {
      return '<div class="postura" data-k="' + k + '"><button type="button" aria-pressed="false">' + md(v.postura || v.quien) + ' <span class="muted">' + md(v.quien) + "</span></button></div>";
    }).join("") + "</div>";
  }
  function conectarPostura(box, id) {
    var ps = [].slice.call(box.querySelectorAll(".postura"));
    function pintar(abrir) {
      var mia = (S().posturas[id] || {}).k;
      ps.forEach(function (x, k) {
        var on = k === mia, ver = on || k === abrir, cq = x.querySelector(".con-quien"), b = x.querySelector("button");
        x.classList.toggle("mia", on);
        if (cq) { cq.hidden = !ver; b.setAttribute("aria-expanded", String(ver)); } else b.setAttribute("aria-pressed", String(on));
      });
    }
    ps.forEach(function (x, k) {
      x.querySelector("button").addEventListener("click", function () {
        S().posturas[id] = { k: k, d: L.hoy() };
        L.save();
        pintar(k);
      });
    });
    pintar();
  }

  // ------------------------------------------------------------------ las historias
  function historias() { return L.datos("historias.json").then(function (x) { return x.historias; }); }
  function episodioHTML(h, k) {
    var e = h.episodios[k], ult = k === h.episodios.length - 1;
    return cab(esc(h.titulo.replace(/\*/g, "")) + " · episodio " + (k + 1) + " de " + h.episodios.length, e.t) + '<div class="relato">' + L.parrafos(e.r) + "</div>" +
      '<aside class="dato"><p><strong>Para pensar.</strong> ' + md(e.idea) + "</p></aside>" +
      (ult ? '<p class="muted"><strong>De dónde sale.</strong> ' + h.fuentes.map(function (f) { return Array.isArray(f) ? '<a href="' + esc(f[1]) + '" target="_blank" rel="noopener">' + md(f[0]) + "</a>" : md(f); }).join("; ") + ".</p>" : "");
  }
  function verHistorias(r, t) {
    return Promise.all([L.cargarIndice(), historias()]).then(function (d) {
      var out = '<h1 tabindex="-1">Historias por entregas</h1><p class="lead">Una por estación, en episodios de tres minutos. Son verdaderas; lo que es leyenda, lo dice.</p>' +
        '<ul class="recorridos">' + d[1].map(function (h) {
          var n = (S().episodios[h.id] || 0);
          return '<li><a class="card puerta" href="#historia/' + esc(h.id) + '"><span class="sobre">Estación ' + h.estacion + "</span><strong>" + md(h.titulo) + "</strong><span>" + md(h.bajada) +
            '</span><span class="muted">' + (n >= h.episodios.length ? "✓ Leída" : n ? "Vas por el episodio " + (n + 1) + " de " + h.episodios.length : h.episodios.length + " episodios") + "</span></a></li>";
        }).join("") + "</ul>";
      if (L.mostrar(t, out, S().era)) L.enfocar();
    });
  }
  function verHistoria(r, t) {
    return Promise.all([L.cargarIndice(), historias()]).then(function (d) {
      var h = d[1].filter(function (x) { return x.id === r.id; })[0];
      if (!h) return verHistorias(r, t);
      var desde = Math.min(S().episodios[h.id] || 0, h.episodios.length) % h.episodios.length;
      lector(t, { era: d[0].weeks.filter(function (x) { return x.season === h.estacion; })[0].era, salir: "#historias", desde: desde,
                  paso: { title: md(h.titulo), uno: "episodio", varios: "episodios", pant: h.episodios.map(function (e, k) { return episodioHTML(h, k); }) },
                  avanza: function (k) { S().episodios[h.id] = Math.max(S().episodios[h.id] || 0, k); L.save(); },
                  fin: function () {
                    return '<h1 tabindex="-1">Fin</h1><p class="lead">Terminaste «' + md(h.titulo) + '».</p><p class="acciones"><a class="btn principal" href="#historias">Otra historia</a>' +
                      '<a class="btn sec" href="#inicio">Volver al camino</a></p>';
                  } });
    });
  }

  // ------------------------------------------------------------------ las láminas
  function verLaminas(r, t) {
    return L.cargarIndice().then(function (ix) {
      return Promise.all(ix.seasons.map(function (s) { return C.laminas(s.n); })).then(function () {
        var tengo = 0, total = 0;
        var cuerpo = ix.seasons.map(function (s) {
          var ws = ix.weeks.filter(function (w) { return w.season === s.n && !w.repaso; });
          return '<section class="sec"><h2><span class="sobre">Estación ' + s.n + "</span> " + md(s.name) + '</h2><ul class="laminas">' + ws.map(function (w) {
            var La = C.deLamina(w.week), ya = S().leidas[w.week] != null;
            total++;
            if (ya) tengo++;
            return '<li class="' + (ya ? "ya" : "") + '"><a href="#semana/' + w.week + '">' + C.lamina(w.week, { muda: true, night: noche() }) +
              "<span>" + (ya && La ? esc(La.que) : "Semana " + L.rot(w.week)) + "</span></a></li>";
          }).join("") + "</ul></section>";
        }).join("");
        var out = '<h1 tabindex="-1">Tus láminas</h1><p class="lead">Cada semana tiene la suya: una imagen del autor o de la idea. Al terminarla, toma color.</p>' +
          '<p class="muted">Tenés ' + tengo + " de " + total + ".</p>" + cuerpo;
        if (L.mostrar(t, out, S().era)) L.enfocar();
      });
    });
  }

  // ------------------------------------------------------------------ de a una pantalla
  /* o: {era, salir (the address of ✕), desde, paso, avanza(k), fin() → html,
     mitad: html to offer a stop, turno: {arma, juega}} */
  function lector(t, o) {
    var pant = o.paso.pant, n = pant.length, k = Math.min(o.desde || 0, n - 1), antes = null;
    if (!L.mostrar(t, '<div class="lectura"><header class="lec-cab"><a class="lec-x" href="' + o.salir + '" aria-label="Cerrar">' + Ic.svg("x") + "</a>" +
      '<div class="lec-barra" role="progressbar" aria-label="' + esc(o.paso.title.replace(/<[^>]+>/g, "")) + '" aria-valuemin="0" aria-valuemax="' + n + '">' +
      (n <= 24 ? new Array(n + 1).join("<i></i>") : '<i class="una"></i>') + '</div><span class="lec-n" id="lec-n"></span></header>' +
      '<article class="lec-cuerpo" id="lec"></article><footer class="lec-pie"><button type="button" class="btn sec" id="lec-atras">Atrás</button>' +
      '<button type="button" class="btn principal" id="lec-sigue">Seguir</button></footer></div>', o.era)) return;
    document.body.classList.add("leyendo");
    var box = document.getElementById("lec"), at = document.getElementById("lec-atras"), sg = document.getElementById("lec-sigue");
    var barra = L.app.querySelector(".lec-barra"), cuenta = document.getElementById("lec-n");
    function progreso(hechas) {
      barra.setAttribute("aria-valuenow", hechas);
      [].forEach.call(barra.children, function (i, j) {
        if (i.className === "una") i.style.width = 100 * hechas / n + "%";
        else i.classList.toggle("on", j < hechas);
      });
    }
    function pintar(sentido) {
      var x = pant[k];
      box.innerHTML = '<div class="pantalla ' + (sentido < 0 ? "viene-atras" : "viene") + '">' + (x.html || x) + "</div>";
      antes = x.on ? x.on(box) || null : null;
      cuenta.textContent = (k + 1) + " de " + n;
      progreso(k + 1);
      at.disabled = k === 0;
      sg.textContent = k === n - 1 ? "Listo" : "Seguir";
      window.scrollTo(0, 0);
      var h = box.querySelector("h1");
      if (h) h.focus({ preventScroll: true });
    }
    function seguir() {
      if (antes && antes()) return;           // there was something covered: it shows it first
      if (o.avanza) o.avanza(k + 1);
      if (k < n - 1) { k++; pintar(1); } else terminar();
    }
    function atras() { if (k > 0) { k--; pintar(-1); } }
    function terminar() {
      progreso(n);
      cuenta.textContent = "";
      L.app.querySelector(".lec-pie").remove();
      L.app.querySelector(".lectura").classList.add("terminada");
      box.innerHTML = '<div class="pantalla viene fin">' + o.fin() + "</div>";
      window.scrollTo(0, 0);
      var h = box.querySelector("h1");
      if (h) h.focus({ preventScroll: true });
      desconectar();
    }
    function tecla(e) {
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") seguir();
      else if (e.key === "ArrowLeft") atras();
    }
    var x0 = null, y0 = 0;
    function baja(e) {
      var el = e.target.closest(".tabla, textarea");
      x0 = el && (el.tagName === "TEXTAREA" || el.scrollWidth > el.clientWidth) ? null : e.touches[0].clientX;
      y0 = e.touches[0].clientY;
    }
    function sube(e) {
      if (x0 == null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > 2.5 * Math.abs(dy)) { if (dx < 0) seguir(); else atras(); }
    }
    function desconectar() {
      document.removeEventListener("keydown", tecla);
      box.removeEventListener("touchstart", baja);
      box.removeEventListener("touchend", sube);
    }
    document.addEventListener("keydown", tecla);
    box.addEventListener("touchstart", baja, { passive: true });
    box.addEventListener("touchend", sube, { passive: true });
    at.addEventListener("click", atras);
    sg.addEventListener("click", seguir);
    L.alSalir(function () { desconectar(); document.body.classList.remove("leyendo"); });
    pintar(1);
  }

  // ------------------------------------------------------------------ hacer un paso
  function hecho(w, key) { return S().leidas[w] != null && !/^(historia|seguir|cuaderno)$/.test(key) || !!(S().hechos[w] || {})[key]; }
  function minutos(paso) {
    var n = 0;
    paso.pant.forEach(function (x) { n += (x.html || x || "").replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<[^>]+>/g, " ").split(/\s+/).length; });
    return Math.max(1, Math.round(n / 210));
  }
  function cuanto(paso) {
    var n = paso.pant.length;
    return paso.key === "cuaderno" ? "" : L.plural(n, paso.uno, paso.varios) + " · " + minutos(paso) + " min";
  }
  function cargar(n) {
    return Promise.all([L.cargarIndice(), L.semana(n), historias()]).then(function (d) {
      var ix = d[0], w = d[1];
      if (!w) return { ix: ix, w: null };
      return (w.repaso ? L.estacion(w.season) : Promise.resolve(null)).then(function (st) {
        if (st) w.fichas = w.semanas.map(function (k) { return st.weeks.filter(function (x) { return x.week === k; })[0]; }).filter(Boolean);
        return C.trae(w.era, w.season).then(function () {
          tono(w.week); return { ix: ix, w: w, pasos: deSemana(w, d[2]) }; });
      });
    });
  }
  /* The colour of the week, for the reading bar and the path. */
  function tono(n) {
    var La = C.deLamina(n), st = document.documentElement.style;
    if (La) st.setProperty("--tono", La.tono); else st.removeProperty("--tono");
  }
  /* How far into its era a week is, 0 to 1: the light goes with it. */
  function avance(ix, w) {
    var xs = ix.weeks.filter(function (x) { return x.era === w.era; }).map(function (x) { return x.week; });
    return xs.length < 2 ? 0.5 : xs.indexOf(w.week) / (xs.length - 1);
  }
  function noche() {
    var t = document.documentElement.getAttribute("data-theme");
    return t === "dark" || (t !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }

  var seguidas = 0;          // screens read in a row since the last stop
  function verPaso(r, t) {
    return cargar(r.n).then(function (d) {
      if (!d.w) return L.noHay(d.ix, t);
      var w = d.w, i = d.pasos.findIndex(function (x) { return x.key === r.sec; }), paso = d.pasos[i];
      if (!paso) { location.replace("#semana/" + w.week); return; }
      var s = S(), en = s.en[w.week] = s.en[w.week] || {};
      s.donde = { semana: w.week, sec: paso.key, y: 0 };
      L.save();
      lector(t, {
        era: w.era, salir: "#semana/" + w.week, paso: paso, desde: hecho(w.week, paso.key) ? 0 : en[paso.key] || 0,
        avanza: function (k) { seguidas++; if (k < paso.pant.length) en[paso.key] = k; L.save(); },
        fin: function () {
          (s.hechos[w.week] = s.hechos[w.week] || {})[paso.key] = L.hoy();
          delete en[paso.key];
          if (!Object.keys(en).length) delete s.en[w.week];
          if (w.historia && paso.key === "historia") s.episodios[w.historia[0]] = Math.max(s.episodios[w.historia[0]] || 0, w.historia[1] + 1);
          var falta = d.pasos.filter(function (x) { return !x.opt && !hecho(w.week, x.key); });
          var recien = !falta.length && s.leidas[w.week] == null;
          if (recien) L.terminar(w);
          L.save();
          return finHTML(d, i, falta, recien);
        }
      });
    });
  }

  /* «¿Cómo seguís?»: what comes next, how long it takes, and the way back. */
  function finHTML(d, i, falta, recien) {
    var w = d.w, ix = d.ix, next = L.vecina(ix, w.week);
    if (recien) {
      seguidas = 0;
      return C.franja({ era: w.era, week: w.week, av: avance(ix, w), night: noche() }) +
        '<div class="con-lamina ganada">' + C.lamina(w.week, { night: noche() }) + "</div>" + '<p class="sobre">Semana ' + L.rot(w.week) + '</p><h1 tabindex="-1">Terminaste la semana</h1><p class="lead">' + md(w.title) + "</p>" +
        (w.repaso ? "" : '<p>Lo esencial y sus conceptos vuelven mañana, a la semana, al mes y a los tres meses, para que no se vayan.</p>') +
        '<p class="acciones">' + (next ? '<a class="btn principal" href="#semana/' + next.week + '">Ver la semana ' + L.rot(next.week) + ": " + md(next.title) + "</a>" : "") +
        '<a class="btn sec" href="#semana/' + w.week + '">Lo que queda de esta</a></p>';
    }
    // the next one to do after this; if it is all read, the optional ones
    var libres = d.pasos.filter(function (x, k) { return k !== i && !hecho(w.week, x.key); });
    var sig = falta.filter(function (x) { return d.pasos.indexOf(x) > i; })[0] || falta[0] || libres[0];
    var corte = seguidas >= 14;
    var out = '<p class="hecho">✓ ' + d.pasos[i].title + '</p><h1 tabindex="-1">' + (corte ? "Buen lugar para cortar" : "¿Cómo seguís?") + "</h1>";
    if (corte) { out += "<p>Leíste " + seguidas + " pantallas seguidas. Queda guardado por dónde vas.</p>"; seguidas = 0; }
    if (sig) {
      out += '<a class="card sigue" href="#paso/' + w.week + "/" + sig.key + '"><span class="ico-c">' + Ic.svg(sig.ico) + '</span><span><span class="sobre">Lo que sigue' + (sig.opt ? " · opcional" : "") +
        "</span><strong>" + sig.title + '</strong><span class="muted">' + cuanto(sig) + "</span></span></a>";
    }
    return out + '<p class="acciones">' + (corte ? '<a class="btn principal" href="#semana/' + w.week + '">Listo por hoy</a>' : "") +
      (sig ? '<a class="btn' + (corte ? " sec" : " principal") + '" href="#paso/' + w.week + "/" + sig.key + '">Seguir</a>' : "") +
      (corte ? "" : '<a class="btn sec" href="#semana/' + w.week + '">Volver al camino</a>') + "</p>";
  }

  // ------------------------------------------------------------------ el camino
  function verCamino(r, t) {
    return L.cargarIndice().then(function (ix) {
      var n = r.n;
      if (r.pantalla !== "semana") {
        var d = S().donde;
        n = d && L.infoSemana(ix, d.semana) && S().leidas[d.semana] == null ? d.semana
          : N.siguiente(L.recorrido(ix).semanas, S().leidas, d ? d.semana : null);
        if (!n) return L.todoLeido(ix, t);
      }
      return cargar(n).then(function (d) {
        if (!d.w) return L.noHay(ix, t);
        dibujar(d, t, r.pantalla !== "semana");
      });
    });
  }
  function dibujar(d, t, deInicio) {
    var w = d.w, ix = d.ix, s = S(), en = s.en[w.week] || {}, W = Math.min(430, L.app.parentNode.clientWidth || 390);
    var req = d.pasos.filter(function (x) { return !x.opt; }), listos = req.filter(function (x) { return hecho(w.week, x.key); }).length;
    var toca = d.pasos.filter(function (x) { return !x.opt && !hecho(w.week, x.key); })[0];
    var nodos = d.pasos.map(function (x) {
      var ya = hecho(w.week, x.key), ac = x === toca, por = en[x.key];
      return { key: x.ico, st: ya ? "ya" : ac ? "ac" : "", title: x.title, href: "#paso/" + w.week + "/" + x.key,
               sub: (x.baj ? '<span class="baj">' + x.baj + "</span>" : "") + (por && !ya ? por + " de " + L.plural(x.pant.length, x.uno, x.varios) : cuanto(x)) + (x.opt ? (cuanto(x) ? " · " : "") + "opcional" : ""),
               btn: ac ? (por ? "Seguir" : listos ? "Leer" : "Empezar") : "" };
    });
    var rec = L.recorrido(ix), donde = rec.semanas.indexOf(w.week), nHoy = N.paraHoy(s, L.hoy()).length;
    var kick = '<a class="kick" href="#indice">Semana ' + L.rot(w.week) + " de " + ix.nweeks + " ▾</a>";
    var prev = L.vecina(ix, w.week, -1), next = L.vecina(ix, w.week);
    var out = '<div class="camino">' + C.hero({ era: w.era, week: w.week, av: avance(ix, w), title: md(w.title), kick: kick, night: noche() }) +
      '<div class="cam-aviso' + (C.deLamina(w.week) ? " con-l" : "") + '">' + C.lamina(w.week, { night: noche() }) + "<div>" +
      (nHoy && deInicio ? '<a class="card tira" href="#repaso"><span class="ico-c">' + Ic.svg("repaso") + '</span><span><strong>Para repasar hoy</strong><span class="muted">' +
        L.plural(nHoy, "tarjeta", "tarjetas") + "</span></span></a>" : "") +
      (s.leidas[w.week] != null ? '<p class="hecho">✓ La leíste el ' + N.fecha(s.leidas[w.week]) + ".</p>"
        : '<p class="muted">' + (listos ? listos + " de " + req.length + " pasos" : req.length + " pasos · " + w.min + " min") + "</p>") + "</div></div>" +
      C.sendero(w.era, nodos, { w: W, night: noche() }) +
      '<div class="cam-pie">' + (s.leidas[w.week] != null && next ? '<p><a class="btn principal" href="#semana/' + next.week + '">Seguir por la semana ' + L.rot(next.week) + "</a></p>" : "") +
      '<ul class="enlaces"><li><a href="#corrido/' + w.week + '">Leer la semana de corrido</a><span class="muted">Todo en una página, para el que prefiere no cortar.</span></li>' +
      '<li><a href="#recorrido/' + rec.id + '">Tu recorrido: ' + esc(rec.nombre) + '</a><span class="muted">' + (donde >= 0 ? "Vas por la " + (donde + 1) + " de " + rec.semanas.length : "Esta semana no está en él") +
      ". Leíste " + L.leidasDe(rec.semanas) + ".</span></li></ul>" +
      '<nav class="vecinas" aria-label="Otras semanas">' + (prev ? '<a rel="prev" href="#semana/' + prev.week + '">← Semana ' + L.rot(prev.week) + "</a>" : "<span></span>") +
      (next ? '<a rel="next" href="#semana/' + next.week + '">Semana ' + L.rot(next.week) + " →</a>" : "<span></span>") + "</nav></div></div>";
    if (!L.mostrar(t, out, w.era)) return;
    document.body.classList.add("con-hero");
    L.alSalir(function () { document.body.classList.remove("con-hero"); });
    seguidas = 0;
    // back from a step: the place on the path where one was
    var ac = L.app.querySelector(".paso.ac");
    if (ac && listos && !deInicio) ac.scrollIntoView({ block: "center" });
    L.enfocar();
  }

  return { inicio: verCamino, semana: verCamino, paso: verPaso, historias: verHistorias, historia: verHistoria, laminas: verLaminas, deSemana: deSemana };
};
