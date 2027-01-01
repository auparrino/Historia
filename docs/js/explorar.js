/*
 * Clío — las pantallas para andar por el curso de otras maneras:
 *   #explorar          la biblioteca: el buscador de todo y la puerta a lo demás
 *   #hilos, #hilo/ID   los temas que cruzan todas las épocas
 *   #linea             la línea de tiempo general, con filtro por región
 *   #voces             los historiadores de los debates, y dónde discuten
 *   #recorridos        los recorridos; #recorrido/ID, uno con sus semanas
 *   #cuaderno          lo que escribió el lector, para releer y descargar
 *
 * js/lector.js le pasa lo que comparten (el estado, los datos, el texto) y
 * recibe {pantalla: función(ruta, turno)}.
 */
window.Explorar = function (L) {
  "use strict";
  var N = L.N, esc = L.esc, md = L.md;
  function S() { return L.estado(); }

  // ------------------------------------------------------------------ datos
  var datos = L.datos;
  function linea() { return datos("linea.json"); }
  function voces() { return datos("voces.json").then(function (x) { return x.voces; }); }
  function hilos() { return datos("hilos.json").then(function (x) { return x.hilos; }); }

  /* The links to some weeks, as chips with their number and title. */
  function semanasHTML(ix, ns) {
    return '<ul class="chips">' + ns.map(function (n) {
      var w = L.infoSemana(ix, n);
      return w ? '<li><a class="chip semana-chip" href="#semana/' + n + '"><span class="num">' + L.rot(n) + "</span> " + md(w.title) +
        (S().leidas[n] != null ? ' <span class="ok" role="img" aria-label="leída">✓</span>' : "") + "</a></li>" : "";
    }).join("") + "</ul>";
  }
  function noEsta(t, que, href) {
    L.mostrar(t, '<section class="card"><h1 tabindex="-1">Eso no está</h1><p><a class="btn" href="' + href + '">' + que + "</a></p></section>", S().era);
    L.enfocar();
  }

  // ------------------------------------------------------------------ el buscador
  /* All the text of each week, to search inside (built once, when asked). */
  var textos = null;
  function plano(x, out) {
    if (typeof x === "string") out.push(x);
    else if (Array.isArray(x)) x.forEach(function (v) { plano(v, out); });
    else if (x && typeof x === "object") Object.keys(x).forEach(function (k) {
      if (k !== "tierra" && k !== "rios" && k !== "agua" && k !== "d" && k !== "derechos" && k !== "traduccion" && k !== "tipo" && k !== "archivo") plano(x[k], out);
    });
    return out;
  }
  function textoSemanas() {
    if (!textos) {
      textos = L.todas().then(function (sts) {
        var out = [];
        sts.forEach(function (st) {
          st.weeks.forEach(function (w) {
            if (w.repaso) return;
            var x = plano([w.focus, w.keys, w.lesson, w.fuente, w.debate, w.decision, w.vocab, w.mapas, w.linea, w.seguir], [])
              .join(" · ").replace(/\*/g, "").normalize("NFC");
            out.push({ week: w.week, title: w.title, t: x, k: N.llano(x) });
          });
        });
        return out;
      }).catch(function (e) { textos = null; throw e; });
    }
    return textos;
  }

  function verExplorar(r, t) {
    return Promise.all([L.cargarIndice(), voces(), hilos(), L.entradas(), linea()]).then(function (d) {
      var ix = d[0], vs = d[1], hs = d[2], conc = d[3];
      var out = '<h1 tabindex="-1">Biblioteca</h1>' +
        '<div class="buscador"><label for="buscar-todo">Buscar en todo el curso</label>' +
        '<input type="search" id="buscar-todo" autocomplete="off" spellcheck="false" placeholder="Por ejemplo: Haití, trigo, Túpac Amaru"></div>' +
        '<div id="hallado" role="status" aria-live="polite"></div><div id="puertas" class="puertas">' +
        puerta("#indice", "camino", "El curso entero", ix.nweeks + " semanas en " + ix.seasons.length + " estaciones") +
        puerta("#recorridos", "alrededor", "Recorridos", ix.recorridos.length + " maneras de andar: por región, por tema, en poco tiempo") +
        puerta("#hilos", "hilo", "Los hilos", hs.length + " temas que cruzan todas las épocas") +
        puerta("#historias", "historia", "Historias", "Verdaderas y por entregas, de tres minutos") +
        puerta("#laminas", "lamina", "Láminas", "Una por semana: toman color al leerla") +
        puerta("#linea", "linea", "Línea de tiempo", d[4].hitos.length + " fechas de todo el mundo") +
        puerta("#voces", "voces", "Las voces", vs.length + " historiadores y corrientes, y qué discuten") +
        puerta("#glosario", "conceptos", "Glosario", conc.length + " conceptos, y con qué no confundirlos") + "</div>";
      if (!L.mostrar(t, out, S().era)) return;
      L.enfocar();
      var input = document.getElementById("buscar-todo"), res = document.getElementById("hallado"), puertas = document.getElementById("puertas");
      var ws = ix.weeks.filter(function (w) { return !w.repaso; }).map(function (w) {
        return { w: w, k: N.norm(w.title.replace(/\*/g, "")), kd: N.norm(w.tema.replace(/\*/g, "")) };
      });
      var ps = vs.map(function (p) { return { p: p, k: N.norm(p.quien.replace(/\*/g, "")), kd: N.norm(p.obra.replace(/\*/g, "")) }; });
      var hk = hs.map(function (h) { return { h: h, k: N.norm(h.titulo), kd: N.norm(h.bajada) }; });
      function lista(titulo, items) {
        return items.length ? "<section><h2>" + titulo + "</h2><ul class=\"resultados\">" + items.join("") + "</ul></section>" : "";
      }
      var vez = 0;
      function buscar() {
        var q = N.norm(input.value), yo = ++vez;
        puertas.hidden = !!q;
        if (q.length < 2) { res.innerHTML = q ? '<p class="muted">Escribí un poco más.</p>' : ""; return; }
        var html = lista("Semanas", N.buscar(ws, q).slice(0, 12).map(function (x) {
          return '<li><a href="#semana/' + x.w.week + '"><strong>' + L.rot(x.w.week) + ". " + md(x.w.title) + '</strong></a><p class="muted">' + md(x.w.tema) + "</p></li>";
        })) + lista("Historiadores", N.buscar(ps, q).slice(0, 12).map(function (x) { return "<li>" + vozHTML(x.p) + "</li>"; })) +
          lista("Hilos", N.buscar(hk, q).slice(0, 6).map(function (x) {
            return '<li><a href="#hilo/' + esc(x.h.id) + '"><strong>' + md(x.h.titulo) + '</strong></a><p class="muted">' + md(x.h.bajada) + "</p></li>";
          })) + lista("Conceptos", N.buscar(conc, q).slice(0, 12).map(function (e) {
            return '<li><a href="#corrido/' + e.w + "/c-" + e.w + "-" + e.i + '"><strong>' + md(e.term) + "</strong></a><p>" + md(e.def) + "</p></li>";
          }));
        res.innerHTML = html + '<section id="en-texto"><h2>En el texto</h2><p class="muted">Buscando…</p></section>';
        textoSemanas().then(function (tx) {
          var box = document.getElementById("en-texto");
          if (yo !== vez || !box) return;
          var hits = tx.map(function (x) { var h = N.trozo(x.t, x.k, q); return h ? { x: x, h: h } : null; }).filter(Boolean);
          hits.sort(function (a, b) { return b.h.n - a.h.n || a.x.week - b.x.week; });
          box.innerHTML = "<h2>En el texto</h2>" + (hits.length ? '<p class="muted">Aparece en ' + L.plural(hits.length, "semana", "semanas") +
            (hits.length > 25 ? "; van las 25 que más lo nombran" : "") + '.</p><ul class="resultados">' + hits.slice(0, 25).map(function (y) {
              return '<li><a href="#semana/' + y.x.week + '"><strong>' + L.rot(y.x.week) + ". " + md(y.x.title) + '</strong></a> <span class="muted">' + L.plural(y.h.n, "vez", "veces") +
                "</span><p>" + esc(y.h.antes) + "<mark>" + esc(y.h.hit) + "</mark>" + esc(y.h.despues) + "</p></li>";
            }).join("") + "</ul>" : '<p class="muted">' + (html ? "No está escrito así en ninguna semana." : "No aparece en ningún lado. Probá con menos letras o con otra grafía.") + "</p>");
        });
      }
      var tm = null;
      input.addEventListener("input", function () {
        clearTimeout(tm);
        tm = setTimeout(function () { ultima = input.value; buscar(); }, 200);
      });
      if (ultima) { input.value = ultima; buscar(); }
    });
  }
  var ultima = "";           // the last search, to come back to it
  function puerta(href, ico, titulo, texto) {
    return '<a class="card puerta" href="' + href + '">' + window.Iconos.svg(ico) + "<strong>" + titulo + "</strong><span>" + texto + "</span></a>";
  }

  // ------------------------------------------------------------------ los hilos
  function verHilos(r, t) {
    return hilos().then(function (hs) {
      var out = '<h1 tabindex="-1">Los hilos</h1><p class="lead">Un tema por vez, de punta a punta: qué pasó con él en Uruk, en Chang\'an, en Tombuctú, ' +
        "en Potosí y en Buenos Aires, qué cambió y qué sigue igual.</p>" +
        '<ol class="hilos">' + hs.map(function (h) {
          return '<li><a class="card puerta" href="#hilo/' + esc(h.id) + '"><strong>' + md(h.titulo) + "</strong><span>" + md(h.bajada) + "</span>" +
            (S().notas["h-" + h.id] ? '<span class="muted">Escribiste sobre esto.</span>' : "") + "</a></li>";
        }).join("") + "</ol>";
      if (L.mostrar(t, out, S().era)) L.enfocar();
    });
  }
  function verHilo(r, t) {
    return Promise.all([L.cargarIndice(), hilos()]).then(function (d) {
      var ix = d[0], hs = d[1], i = hs.findIndex(function (h) { return h.id === r.id; }), h = hs[i];
      if (!h) return noEsta(t, "Ver los hilos", "#hilos");
      var out = '<article class="hilo"><header class="sem-cab"><p class="sobre">Hilo ' + (i + 1) + " de " + hs.length + "</p>" +
        '<h1 tabindex="-1">' + md(h.titulo) + '</h1><p class="lead">' + md(h.bajada) + "</p></header>" + L.parrafos(h.intro) +
        '<ol class="pasos">' + h.pasos.map(function (p) {
          return "<li><h2>" + md(p.h) + "</h2>" + L.parrafos(p.r) + semanasHTML(ix, p.semanas) + "</li>";
        }).join("") + "</ol>" +
        '<section class="sec"><h2>Lo que cambia y lo que sigue</h2><div class="tabla" role="region" tabindex="0" aria-label="Tabla de lo que cambia y lo que sigue"><table><thead><tr>' +
        h.tabla.head.map(function (c) { return '<th scope="col">' + md(c) + "</th>"; }).join("") + "</tr></thead><tbody>" + h.tabla.rows.map(function (row) {
          return "<tr>" + row.map(function (c) { return "<td>" + md(c) + "</td>"; }).join("") + "</tr>";
        }).join("") + "</tbody></table></div></section>" +
        '<section class="sec"><h2>Dónde discuten los historiadores</h2>' + L.parrafos(h.discusion) + "</section>" +
        '<section class="sec"><h2>Para seguir pensando</h2><div class="modelo">' + L.parrafos(h.pensar) + "</div></section>" +
        '<section class="sec"><h2>Tu cuaderno</h2>' + L.notaHTML("h-" + h.id) + "</section>" +
        '<nav class="vecinas" aria-label="Otros hilos">' +
        (hs[i - 1] ? '<a rel="prev" href="#hilo/' + esc(hs[i - 1].id) + '">← ' + md(hs[i - 1].titulo) + "</a>" : "<span></span>") +
        (hs[i + 1] ? '<a rel="next" href="#hilo/' + esc(hs[i + 1].id) + '">' + md(hs[i + 1].titulo) + " →</a>" : "<span></span>") + "</nav></article>";
      if (!L.mostrar(t, out, S().era)) return;
      L.conectarNotas(L.app);
      L.enfocar();
    });
  }

  // ------------------------------------------------------------------ la línea de tiempo
  var filtro = "";           // the region shown; empty: all of them
  function verLinea(r, t) {
    return Promise.all([L.cargarIndice(), linea()]).then(function (x) {
      var d = x[1];
      var out = '<h1 tabindex="-1">La línea de tiempo</h1>' +
        '<p class="lead">Las fechas clave de todas las semanas, juntas. Mirá qué pasaba al mismo tiempo en lugares que no sabían uno del otro.</p>' +
        '<div class="buscador"><label for="trad">Mostrar</label><select id="trad"><option value="">Todo el mundo</option>' +
        d.regiones.map(function (x) { return "<option" + (x === filtro ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + "</select></div>" +
        '<p class="muted" id="cuantos" role="status"></p><div id="siglos"></div>';
      if (!L.mostrar(t, out, S().era)) return;
      var sel = document.getElementById("trad");
      function pintar() {
        var xs = d.hitos.filter(function (h) { return !filtro || h.r.indexOf(filtro) >= 0; }), por = {}, orden = [];
        xs.forEach(function (h) {
          var c = N.cajon(h.a);
          if (!por[c[1]]) { por[c[1]] = []; orden.push(c[1]); }
          por[c[1]].push(h);
        });
        document.getElementById("cuantos").textContent = L.plural(xs.length, "fecha", "fechas") + ".";
        document.getElementById("siglos").innerHTML = orden.map(function (s) {
          return '<section class="siglo"><h2>' + s + '</h2><ol class="tiempo">' + por[s].map(function (h) {
            return '<li class="clave"><span class="cuando">' + md(h.c) + '</span><span class="donde-t">' + esc(h.r.join(", ")) + "</span><p>" + md(h.t) + '</p><p class="en-semanas"><a href="#semana/' + h.w + '">Semana ' + L.rot(h.w) + "</a></p></li>";
          }).join("") + "</ol></section>";
        }).join("");
      }
      sel.addEventListener("change", function () { filtro = sel.selectedIndex ? sel.value : ""; pintar(); });
      pintar();
      L.enfocar();
    });
  }

  // ------------------------------------------------------------------ las voces: quién lo cuenta
  function vozHTML(v) {
    return '<p class="ficha"><strong>' + md(v.quien) + '</strong></p><p class="muted">' + md(v.obra) + "</p>" + v.en.map(function (e) {
      return '<p class="en-semanas">' + (e[2] ? "<em>" + md(e[2]) + "</em>, en " : "") + '<a href="#paso/' + e[0] + '/debate">' + md(e[1]) + "</a> (semana " + L.rot(e[0]) + ")</p>";
    }).join("");
  }
  function verVoces(r, t) {
    return Promise.all([L.cargarIndice(), voces()]).then(function (d) {
      var out = '<h1 tabindex="-1">Las voces</h1><p class="lead">La historia la cuenta alguien. Acá están los historiadores y las corrientes que discuten en cada semana, con la pregunta que los enfrenta.</p>' +
        '<ul class="resultados">' + d[1].map(function (v) { return "<li>" + vozHTML(v) + "</li>"; }).join("") + "</ul>";
      if (L.mostrar(t, out, S().era)) L.enfocar();
    });
  }

  // ------------------------------------------------------------------ los recorridos
  function verRecorridos(r, t) {
    return L.cargarIndice().then(function (ix) {
      var actual = L.recorrido(ix).id;
      var out = '<h1 tabindex="-1">Los recorridos</h1><p class="lead">Las mismas semanas, en distinto orden o recortadas por tema. ' +
        "Lo que leíste cuenta en todos, y podés cambiar cuando quieras.</p>" +
        '<ul class="recorridos">' + ix.recorridos.map(function (x) {
          var n = L.leidasDe(x.semanas), on = x.id === actual;
          return '<li><a class="card puerta' + (on ? " destacada" : "") + '" href="#recorrido/' + x.id + '">' + (on ? '<span class="sobre">El tuyo</span>' : "") +
            "<strong>" + esc(x.nombre) + "</strong><span>" + esc(x.bajada) + '</span><span class="muted">' + L.plural(x.semanas.length, "semana", "semanas") +
            (n ? " · leídas " + n : "") + "</span></a></li>";
        }).join("") + "</ul>";
      if (L.mostrar(t, out, S().era)) L.enfocar();
    });
  }
  function verRecorrido(r, t) {
    return L.cargarIndice().then(function (ix) {
      var x = ix.recorridos.filter(function (y) { return y.id === r.id; })[0];
      if (!x) return noEsta(t, "Ver los recorridos", "#recorridos");
      var on = L.recorrido(ix).id === x.id, n = L.leidasDe(x.semanas), sig = N.siguiente(x.semanas, S().leidas, null);
      var out = '<h1 tabindex="-1">' + esc(x.nombre) + '</h1><p class="lead">' + esc(x.bajada) + "</p>" +
        L.barra(n, x.semanas.length, "Semanas leídas del recorrido") + "<p>Leíste " + n + " de " + x.semanas.length + ".</p>" +
        '<p class="acciones">' + (on ? '<span class="hecho" role="status">✓ Es tu recorrido.</span>' : '<button type="button" class="btn principal" id="seguir">Seguir este recorrido</button>') +
        (sig ? '<a class="btn' + (on ? " principal" : " sec") + '" href="#semana/' + sig + '">' + (n ? "Seguir por" : "Empezar por") + " la semana " + L.rot(sig) + "</a>" : "") + "</p>" +
        '<ol class="semanas">' + x.semanas.map(function (w) { return L.filaSemana(L.infoSemana(ix, w)); }).join("") + "</ol>";
      if (!L.mostrar(t, out, S().era)) return;
      var b = document.getElementById("seguir");
      if (b) b.addEventListener("click", function () {
        S().ajustes.recorrido = x.id;
        L.save();
        verRecorrido(r, t);
      });
      L.enfocar();
    });
  }

  // ------------------------------------------------------------------ el cuaderno
  function verCuaderno(r, t) {
    // the decisions and the debates one took a side on: their weeks, to say which
    var pos = Object.keys(S().posturas).map(function (id) { var p = id.split("-"); return { w: +p[0], t: p[1], k: S().posturas[id].k }; });
    return Promise.all([L.cargarIndice(), hilos(), Promise.all(pos.map(function (p) { return L.semana(p.w); }))]).then(function (d) {
      var ix = d[0], hs = d[1], notas = S().notas, orden = ix.weeks.map(function (w) { return w.week; });
      var lados = pos.map(function (p, j) { p.sem = d[2][j]; return p; }).filter(function (p) { return p.sem && !p.sem.repaso; })
        .sort(function (a, b) { return orden.indexOf(a.w) - orden.indexOf(b.w) || (a.t < b.t ? -1 : 1); }).map(function (p) {
          var w = p.sem, deb = p.t === "deb", o = deb ? w.debate.voces[p.k] : w.decision.opciones[p.k];
          if (!o) return "";
          return '<li><a href="#paso/' + p.w + (deb ? "/debate" : "/decision") + '"><strong>' + md(deb ? o.postura || o.quien : o.texto) + '</strong></a><p class="muted">' + (deb ? "El debate" : "La decisión") +
            " · semana " + L.rot(p.w) + ", " + md(w.title) + "</p><p>" + md(o.objecion) + "</p></li>";
        }).join("");
      function titulo(id) {
        if (id.charAt(0) === "w") {
          var w = L.infoSemana(ix, +id.slice(1));
          return w && { t: "Semana " + L.rot(w.week) + ": " + w.title.replace(/\*/g, ""), href: "#semana/" + w.week, o: orden.indexOf(w.week) };
        }
        var i = hs.findIndex(function (h) { return "h-" + h.id === id; });
        return i >= 0 ? { t: "Hilo: " + hs[i].titulo.replace(/\*/g, ""), href: "#hilo/" + hs[i].id, o: 1000 + i } : null;
      }
      var lista = Object.keys(notas).filter(function (id) { return id !== "suelta"; }).map(function (id) {
        return { id: id, x: titulo(id) || { t: id, href: "#indice", o: 5000 } };
      }).sort(function (a, b) { return a.x.o - b.x.o; });
      var out = '<h1 tabindex="-1">Tu cuaderno</h1><p class="lead">Lo que vas pensando mientras leés. Cada semana y cada hilo tienen su página; acá están todas juntas.</p>' +
        '<section class="card"><h2>Notas sueltas</h2>' + L.notaHTML("suelta") + "</section>" +
        (lados ? '<section class="card"><h2>Tus posiciones</h2><p class="muted">Lo que elegiste en las decisiones y en los debates, y la objeción que cada una tiene que contestar. Miralas juntas: ¿pensás igual que hace unos meses?</p>' +
          '<ul class="resultados">' + lados + "</ul></section>" : "") +
        lista.map(function (n) {
          return '<section class="card"><h2><a href="' + n.x.href + '">' + esc(n.x.t) + "</a></h2>" + L.notaHTML(n.id) + "</section>";
        }).join("") +
        (Object.keys(notas).length ? '<p class="acciones"><button type="button" class="btn sec" id="bajar-cuaderno">Descargar el cuaderno</button></p>'
          : '<p class="muted">Todavía no escribiste nada. En el camino de cada semana, el último paso es una página para vos.</p>');
      if (!L.mostrar(t, out, S().era)) return;
      L.conectarNotas(L.app);
      var b = document.getElementById("bajar-cuaderno");
      if (b) b.addEventListener("click", function () {
        var partes = (notas.suelta ? [{ t: "Notas sueltas", n: notas.suelta }] : []).concat(lista.map(function (n) { return { t: n.x.t, n: S().notas[n.id] }; }));
        L.bajar("clio-cuaderno", ".txt", "text/plain;charset=utf-8", "Cuaderno de Clío\n\n" + partes.filter(function (p) { return p.n; }).map(function (p) {
          return p.t + "\n" + N.fecha(p.n.d) + "\n\n" + p.n.t.trim() + "\n";
        }).join("\n----------------------------------------\n\n"));
      });
      L.enfocar();
    });
  }

  return { explorar: verExplorar, hilos: verHilos, hilo: verHilo, linea: verLinea, voces: verVoces, recorridos: verRecorridos, recorrido: verRecorrido,
           cuaderno: verCuaderno };
};
