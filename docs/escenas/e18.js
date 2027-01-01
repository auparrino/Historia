/*
 * Paisaje 18, Europa entre 1914 y 1945: un pueblo que vuelve a empezar.  La
 * iglesia con la torre rota, una fila de mujeres que pasa baldes de escombros,
 * alguien que arregla un techo, una familia que llega con su carro; adelante,
 * los pozos, el alambre de púa y las amapolas.  El camino son los tablones de
 * las trincheras y cada paso, una chapa de identificación.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[18] = {
    borde: "M0 0H430V330q-46 8-104 2t-118 3-112-5T0 334z",
    desde: 0.56,
    franja: 190,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1918), i, j, o, x, y, luz = "#ffcf7a",
        c = function (d, n) { return N ? n : d; },
        f1 = function (v) { return v.toFixed(1); },
        L = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "")); },
        leno = c("#4a423c", "#14161d"), osc = c("#3d3632", "#12141b");
      o = K.sky(N ? [[0, "#0c1119"], [0.45, "#1b2433"], [0.7, "#373a4b"], [0.82, "#5b4b50"], [1, "#5b4b50"]] : [[0, "#c2cbd0"], [0.4, "#dadbd6"], [0.66, "#efe3cd"], [0.8, "#eec9a0"], [1, "#eec9a0"]]);
      if (N) o += K.estrellas(rnd);
      else o += C(232, 232, 15, "#fff3da", 'opacity=".9"') + C(232, 232, 27, "#fff3da", 'opacity=".35"');
      // los reflectores, que buscan en el cielo
      o += '<defs><linearGradient id="e18-haz" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff6dc" stop-opacity="' + c(0.5, 0.62) + '"/><stop offset="1" stop-color="#fff6dc" stop-opacity="' + c(0, 0.05) + '"/></linearGradient></defs>';
      o += p("M296 250L322 0H356L299 251z", "url(#e18-haz)") + p("M420 246L352 0H318L417 247z", "url(#e18-haz)") + p("M418 246L412 0H442L421 247z", "url(#e18-haz)", 'opacity=".7"');
      // nubes bajas y humo de las chimeneas
      [[18, 190, 92, 7], [60, 198, 120, 6], [150, 184, 74, 6], [-10, 214, 76, 6], [236, 204, 60, 5]].forEach(function (n) { o += R(n[0], n[1], n[2], n[3], c("#a9afb2", "#3b4152"), 'rx="3.5" opacity="' + c(0.4, 0.5) + '"'); });
      // las lomas
      o += p("M0 246q46-14 104-9t110 3 104-8 112 6v40H0z", c("#a7aba4", "#2c313f")) + p("M0 256q70-12 150-6t280-6v40H0z", c("#8f9587", "#262b36"));
      // un árbol pelado: cada rama se parte en dos
      var arbol = function (x0, y0, h, a, w, n, col) {
        var x1 = x0 + Math.cos(a) * h, y1 = y0 + Math.sin(a) * h, q = L("M" + f1(x0) + " " + f1(y0) + "Q" + f1((x0 + x1) / 2 + (rnd() - 0.5) * h * 0.2) + " " + f1((y0 + y1) / 2) + " " + f1(x1) + " " + f1(y1), col, f1(w));
        if (n) { q += arbol(x1, y1, h * (0.55 + rnd() * 0.2), a - 0.3 - rnd() * 0.4, w * 0.62, n - 1, col) + arbol(x1, y1, h * (0.5 + rnd() * 0.25), a + 0.25 + rnd() * 0.45, w * 0.6, n - 1, col); if (n > 1) q += arbol((x0 + x1 * 2) / 3, (y0 + y1 * 2) / 3, h * 0.45, a + (rnd() > 0.5 ? 0.9 : -0.9), w * 0.4, n - 2, col); }
        return q;
      };
      // la arboleda del fondo, tronchada
      for (i = 0; i < 13; i++) { x = 4 + i * 15 + rnd() * 7; y = 247 + rnd() * 3; o += rnd() > 0.45 ? arbol(x, y, 9 + rnd() * 6, -1.57 + (rnd() - 0.5) * 0.3, 1.7, 2, c("#6f716b", "#1b1f29")) : p("M" + f1(x - 1) + " " + f1(y) + "l.4-" + f1(9 + rnd() * 12) + " 1 3 .8-2 .6 " + f1(9) + "v2z", c("#6f716b", "#1b1f29")); }
      // las casas: con techo, con los tirantes a la vista o sin nada
      var casa = function (a, b, w, h, f, e) {
        var s = c("#000", "#05070c"), t = c(e === 2 ? "#8e5a48" : "#7c4a40", "#31262e"), v = w * 0.55, q = R(a, b - h, w, h, f) + R(a + w * 0.74, b - h, w * 0.26, h, s, 'opacity=".16"'), k;
        if (e) q += p("M" + (a - 2) + " " + (b - h + 1) + "l5-" + f1(v * 0.7) + "h" + (w - 6) + "l5 " + f1(v * 0.7) + "z", t) + R(a + w * 0.7, b - h - v * 0.7 - 5, 3.4, 8, c("#8b5b4b", "#2c232b"));
        else {
          q += p("M" + a + " " + (b - h + 1) + "v-5l3 2 2-6 4 5 3-3 2 7z", f);
          for (k = 0; k < 5; k++) q += L("M" + f1(a + w * 0.3 + k * w * 0.15) + " " + (b - h) + "l3-" + f1(v * 0.72), c("#5c4c42", "#191b23"), 1.1);
          q += L("M" + f1(a + w * 0.34) + " " + f1(b - h - v * 0.7) + "h" + f1(w * 0.5), c("#5c4c42", "#191b23"), 1.1);
        }
        for (k = 0; k < (w > 20 ? 3 : 2); k++) q += R(f1(a + 3 + k * 7), b - h + 4, 3, 4.5, N && e && k % 2 ? luz : c("#40383a", "#14161d"));
        return q + R(f1(a + w * 0.42), b - 6.5, 3.4, 6.5, c("#40383a", "#14161d"));
      };
      var hum = function (a, b) { return L("M" + a + " " + b + "q-4-7 3-12t4-13 9-12", c("#8d8f90", "#7a7f90"), 2.6, 'opacity=".34"'); };
      var la = [c("#b98a72", "#453a42"), c("#cdbda5", "#504b56"), c("#a5735f", "#3c323b"), c("#d8cbb6", "#5a5560")];
      o += casa(246, 260, 18, 15, la[1], 0) + casa(268, 259, 20, 17, la[0], 2) + hum(283, 230) + casa(292, 260, 22, 15, la[3], 0) + casa(396, 262, 19, 17, la[0], 1) + casa(416, 263, 20, 14, la[1], 0);
      // la iglesia: la nave sin la mitad del techo y la torre partida
      var pi = c("#c6baa6", "#57545f"), ps = c("#9a8f80", "#3a3a46"), pl = c("#ddd3c0", "#6d6973");
      o += '<g transform="translate(366 265) scale(1.2) translate(-364 -264)">' + R(352, 234, 46, 30, pi) + p("M352 235l6-20h13l2 7 4-3 3 9 4-1 2 8z", c("#6b5a56", "#2a2730"));
      for (i = 0; i < 5; i++) o += L("M" + (379 + i * 4.5) + " 235l-4-19", c("#54463e", "#191b23"), 1.3);
      o += L("M366 215.5H394", c("#54463e", "#191b23"), 1.5) + p("M390 264V226l4-9 4 9 2 5v33z", ps);
      for (i = 0; i < 3; i++) o += p("M" + (358 + i * 11) + " 257v-11q2.8-6 5.6 0v11z", N ? (i === 1 ? luz : "#1a1c25") : "#4a4344") + R(368 + i * 11 - 3, 240, 2, 24, ps);
      o += p("M328 264V181l2-5 3 5 2-9 4 4 3-3 1 13 4 3 1 10 4 2V264z", pi) + p("M343 264V187l4 2 1 10 4 2V264z", ps) + p("M328 264V181l2-5 2 3V264z", pl);
      o += p("M334.5 205v-9q3-6 6 0v9z", c("#efd9b8", "#39394a")) + R(326.5, 210, 27, 2, pl) + R(326.5, 236, 27, 2, pl) + C(337.5, 221, 4.6, c("#ece5d6", "#8a8690")) + L("M337.5 221v-3.3M337.5 221l2.2 1.2", osc, 0.9) + p("M334 264v-13q4-7 8 0v13z", c("#4a3a34", "#16171f")) + L("M347 196l3-5M345 222l3 6-2 5M331 244l3 6", c("#7b7064", "#25262f"), 0.9) + (N ? C(371.5, 251, 15, luz, 'opacity=".16"') : "") + "</g>";
      // el techo que alguien arregla
      o += L("M290 261l5-19M294 261l5-19M291.3 256h4M292.6 251h4M294 246h4", c("#6a5138", "#22222b"), 1);
      // la gente: abrigo largo, pañuelo o gorra
      var piel = c("#c99a7c", "#7d6560"), per = function (a, b, s, f, g, t, m) {
        return '<g transform="translate(' + a + " " + b + ") scale(" + s + ')"><ellipse cx="1" cy="0" rx="6" ry="1.3" fill="#1a1410" opacity=".25"/>' + R(-2.6, -6, 2, 6, leno) + R(0.7, -6, 2, 6, leno) + p(t ? "M-3.5-4L-3-15Q0-18 3-15L3.5-4z" : "M-4.6-4L-2.8-15Q0-18 2.8-15L4.6-4z", f) + L(m, f, 2) + C(0, -18.5, 2.5, piel) +
          p(t ? "M-3-19q0-3 3-3t3.3 2.6l1.4.6z" : "M-2.9-17.5q-.6-4.3 2.9-4.3t2.7 3l-2.6-.6-1 3.5z", g) + "</g>";
      };
      o += per(297, 246, 0.72, c("#3f5f7a", "#4a5f7d"), osc, 1, "M1-13l6-2");
      // el campo: barro, pasto que vuelve y pozos con agua
      o += p("M0 268q90-9 190-3t240 1v76H0z", c("#8d8467", "#2c2f38")) + p("M0 281q110-10 220-4t210-4v70H0z", c("#7c7a55", "#252c34")) + p("M0 306q120-10 240-5t190-6v50H0z", c("#68704a", "#1d272b"));
      o += p("M318 270q-4 11-30 17t-62 22-40 36h60q4-18 30-32t54-20 20-23z", c("#b3a27e", "#3b3a3c")) + L("M314 271q-5 12-34 20t-56 22-28 28M320 272q-2 14-28 21t-52 20-34 28", c("#8f7f60", "#2a292c"), 1.3);
      [[160, 285, 26, 5], [352, 292, 22, 4.5], [110, 276, 17, 3], [388, 281, 19, 3.5], [126, 304, 32, 6.5]].forEach(function (q) {
        o += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + (q[2] + 5) + '" ry="' + (q[3] + 2.6) + '" fill="' + c("#6e6446", "#1c1e22") + '" opacity=".75"/><ellipse cx="' + q[0] + '" cy="' + (q[1] + 1) + '" rx="' + q[2] + '" ry="' + q[3] + '" fill="' + c("#bfc2ba", "#434860") + '"/>' + R(q[0] - q[2] * 0.5, q[1], q[2] * 0.7, 1, "#fff", 'rx=".5" opacity="' + c(0.6, 0.25) + '"');
      });
      // los escombros y la fila de baldes
      for (i = 0; i < 34; i++) { x = 346 + rnd() * 56; y = 270 - Math.max(0, 1 - Math.abs(x - 374) / 28) * rnd() * 13; o += '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(2 + rnd() * 3) + '" height="2.4" fill="' + [pi, la[0], ps, la[2]][i % 4] + '" transform="rotate(' + f1(rnd() * 70 - 35) + " " + f1(x) + " " + f1(y) + ')"/>'; }
      [[312, 0, "M2-13l5 2"], [322, 1, "M-2-13l-4 3M2-13l4 3"], [332, 2, "M-2-13l-4 3M2-13l4 2"], [342, 3, "M-2-13l-5 4"]].forEach(function (q) { o += per(q[0], 275 + q[1] * 0.5, 0.8, [c("#6f7f78", "#3b454d"), c("#7a5a55", "#473a42"), c("#56657a", "#323b4e"), c("#8a7a5c", "#4c463f")][q[1]], [c("#e9dfcc", "#8f8a90"), c("#a04a3f", "#5f3a3c"), c("#d9c48c", "#857a62"), c("#c3ccd0", "#6f7683")][q[1]], 0, q[2]) + (q[1] < 3 ? p("M" + (q[0] + 3.6) + " " + (265 + q[1] * 0.5) + "h3.4l-.6 3.4h-2.2z", c("#4f585c", "#20242d")) : ""); });
      // las cruces de madera
      [[196, 276, 1], [208, 274, 0.9], [219, 277, 1], [184, 273, 0.85], [230, 273, 0.85]].forEach(function (q) { o += L("M" + q[0] + " " + q[1] + "v-" + 12 * q[2] + "M" + (q[0] - 3.4 * q[2]) + " " + (q[1] - 8.5 * q[2]) + "h" + 6.8 * q[2], c("#574a3d", "#15171d"), 1.7); });
      // la familia que vuelve, con el carro de mano
      o += per(296, 303, 1.06, c("#5b5148", "#33313a"), c("#3f3a36", "#1a1b22"), 1, "M-2-13l-9 5") + '<g transform="translate(274 303)">' + L("M12-9L-12-6", leno, 1.4) + p("M-15-12H6l-2 7h-16z", c("#8a6a46", "#3a3236")) + R(-13, -17, 9, 6, c("#b9a78a", "#565260"), 'rx="2"') + R(-5, -18, 8, 7, c("#7a4b44", "#43323a"), 'rx="2"') + R(-10, -21, 10, 4, c("#d5cdbd", "#6d6a77"), 'rx="2"') + C(-5, -3.5, 4, "none", 'stroke="' + leno + '" stroke-width="1.4"') + L("M-5-7.5v8M-9-3.5h8", leno, 0.7) + "</g>" + per(254, 305, 1, c("#7c4a45", "#4b3339"), c("#d8ccb6", "#8d8790"), 0, "M2-13l4 5") + per(245, 306, 0.66, c("#57697a", "#333e50"), c("#a5543f", "#5c3a3c"), 0, "M2-13l6-1");
      if (N) o += C(290, 290, 11, luz, 'opacity=".22"') + C(290, 290, 1.8, "#fff0c4");
      // el árbol grande, a la derecha
      rnd = K.azar(77); o += arbol(419, 318, 60, -1.56, 7, 4, leno) + p("M408 320q5-6 5-18h8q0 12 6 18z", leno);
      // el alambre: estacas de hierro con rulo, dos hilos y el rollo suelto
      var est = [[132, 316, 24], [180, 322, 26], [232, 326, 28], [286, 328, 30], [340, 327, 31], [392, 325, 30], [440, 320, 30]], hi = c("#4d4a48", "#8b8a95"), d = "", u = "";
      for (i = 0; i < est.length - 1; i++) {
        var a = est[i], b = est[i + 1];
        [1, 0.56, 0.16].forEach(function (h, k) {
          var x0 = a[0], y0 = a[1] - a[2] * h, x1 = b[0], y1 = b[1] - b[2] * (k === 1 && i % 2 ? 0.8 : h), xm = (x0 + x1) / 2, ym = (y0 + y1) / 2 + 7 + rnd() * 3, t;
          d += "M" + x0 + " " + f1(y0) + "Q" + xm + " " + f1(ym) + " " + x1 + " " + f1(y1);
          for (j = 1; j < 6; j++) { t = j / 6; x = (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * xm + t * t * x1; y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * ym + t * t * y1; u += "M" + f1(x - 1.8) + " " + f1(y - 2) + "l3.6 4M" + f1(x + 1.8) + " " + f1(y - 2) + "l-3.6 4"; }
        });
      }
      o += L(d, hi, 1) + L(u, hi, 0.9);
      est.forEach(function (e) { o += L("M" + e[0] + " " + e[1] + "V" + (e[1] - e[2]) + "q0-4 2.6-4t2.4 2.8-2.8 2.2M" + e[0] + " " + f1(e[1] - e[2] * 0.56) + "q4-3 4 0t-4 1", c("#4a3f38", "#0f1116"), 2); });
      // las amapolas, que crecen en la tierra removida
      var ro = [c("#c8322b", "#93323a"), c("#db4a38", "#a83f42"), c("#a8241f", "#762832")];
      for (i = 0; i < 50; i++) {
        y = 308 + (i / 50) * 28 + rnd() * 2; x = 150 + rnd() * 282; if (x > 232 && x < 306 && i < 34) x += x > 268 ? 62 : -64; var s = 0.36 + (y - 306) / 52, g = f1(8 + rnd() * 7);
        if (i % 2) o += L("M" + f1(x - 6) + " " + f1(y + 2) + "l-2-8M" + f1(x - 4) + " " + f1(y + 2) + "l1-9", c(i % 3 ? "#56683f" : "#7f8a55", i % 3 ? "#26332f" : "#323f38"), 1.2);
        o += '<g transform="translate(' + f1(x) + " " + f1(y) + ") scale(" + s.toFixed(2) + ')">' + L("M0 4q1-5 0-" + g, c("#4a5c38", "#22302b"), 1.3) + '<g transform="translate(0 -' + g + ')">' + p("M0 1Q-7 2-6.5-3-4.5-6-1-4.5 3-7 6-4 7 2 0 1z", ro[i % 3]) + p("M-5-2.5Q0 2.5 5.5-3 5 3.8 0 3.8T-5-2.5z", ro[(i + 1) % 3]) + C(0, -0.8, 1.3, "#1d1414") + "</g></g>";
      }
      return o;
    },
    nodo: function (K, k, st) {
      // las chapas: la redonda, colorada, y la de ocho lados, de fibra
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, r = s / 2 - 5, f = ya ? "#7a3b34" : ac ? "#f4efe2" : "#dcddd2", b = ya ? "#55251f" : ac ? "#c4302a" : "#56684e", y = 2.5, o;
      var ocho = function (q) { return "M" + K.rueda(q / 0.95, 8, function (a) { return (Math.cos(a + 0.3927) * q / 0.95).toFixed(1) + " " + (Math.sin(a + 0.3927) * q / 0.95 + y).toFixed(1) + "L"; }).slice(0, -1) + "z"; };
      var forma = function (q, c, e) { return st ? K.C(0, y, q, c, e) : K.p(ocho(q), c, e); };
      o = '<g transform="translate(0 3)" opacity=".28">' + forma(r, "#14100c") + "</g>" + forma(r, f, 'stroke="' + b + '" stroke-width="' + (ac ? 5 : 2.6) + '"') +
        forma(r - (ac ? 7 : 5), "none", 'stroke="' + (ya ? "#d9a99a" : b) + '" stroke-width="' + (ac ? 2.6 : 2) + '" stroke-dasharray="1.3 2 2.6 2" opacity="' + (ac ? 0.55 : 0.6) + '"');
      // el agujero y el cordón
      o += K.p("M0 " + (y - r + 5) + "Q-3-" + (s / 2 - 4) + "-11-" + (s / 2 - 1) + "M0 " + (y - r + 5) + "Q4-" + (s / 2 - 5) + " 12-" + (s / 2 - 1), "none", 'stroke="#8a7456" stroke-width="2.4" stroke-linecap="round"') + K.C(0, y - r + 6, ac ? 3.6 : 2.8, "#2a201a");
      return { s: s, svg: o, color: ya ? "#fbeade" : ac ? "#a3241f" : "#3d4d37", ico: ac ? 38 : 27, dy: ac ? 5 : 4 };
    },
    via: function (K, V, N) {
      var at = V.at, J = V.linea, rnd = K.azar(1916), s, q, k = 0, d = "", m, t = N ? ["#6d5f50", "#5c5044", "#786a59", "#655849"] : ["#b79b78", "#a68a68", "#c6ab88", "#9c8263"],
        o = V.trazo(N ? "#1d1815" : "#5b4b3b", V.hw * 2 + 9) + V.trazo(N ? "#2e2621" : "#7a6650", V.hw * 2 + 3, 'stroke-dasharray="23 5 41 3"');
      // los dos largueros y los tablones, con sus clavos; alguno falta y abajo hay agua
      [-11, 11].forEach(function (u) { for (m = [], s = 0; s <= V.len; s += 7) m.push(at(s, u)); o += '<path d="M' + J(m) + '" fill="none" stroke="' + (N ? "#42382f" : "#8a7050") + '" stroke-width="5"/>'; });
      for (s = 1; s < V.len - 8; s += 9.5, k++) {
        if (k % 13 === 9) { q = at(s + 3, 0); o += '<ellipse cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" rx="7" ry="3" fill="' + (N ? "#4a4c5c" : "#c9cbc3") + '"/>'; continue; }
        var a = rnd() * 3 - 1.5, b = rnd() * 1.6 - 0.8;
        o += '<path d="M' + J([at(s, -17 + a), at(s + b, 17 + a), at(s + 7.2 + b, 17 + a), at(s + 7.2, -17 + a)]) + 'z" fill="' + t[k % 4] + '"/>';
        d += "M" + J([at(s + 7, -16 + a), at(s + 7 + b, 16 + a)]);
        [-11, 11].forEach(function (u) { q = at(s + 3.6, u); o += K.C(q[0].toFixed(1), q[1].toFixed(1), 1.1, N ? "#1d1815" : "#4a3a2c"); });
      }
      o += '<path d="' + d + '" stroke="' + (N ? "#2a231e" : "#6b563f") + '" stroke-width="1.1" fill="none"/>';
      // una amapola, cada tanto, al borde
      for (s = 46; s < V.len; s += 84 + rnd() * 40) {
        q = at(s, rnd() > 0.5 ? 24 : -24);
        o += '<g transform="translate(' + q[0].toFixed(1) + " " + q[1].toFixed(1) + ')"><path d="M0 8V0M0 7l-4-4M0 7l4-3" stroke="' + (N ? "#3f5245" : "#56684e") + '" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M0 2Q-7 2-6-3-4-6-.5-4.5 3-7 6-4 7 2 0 2z" fill="' + (N ? "#a83f42" : "#cf3a30") + '"/><circle cy="-1.5" r="1.4" fill="#1d1414"/></g>';
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
