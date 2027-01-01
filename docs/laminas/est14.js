/*
 * Estación 14, el oficio de historiar (semanas 131-139).
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  function E(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (e || "") + "/>"; }
  function B(c, w) { return 'stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round"'; }

  L[131] = {
    que: "El queso de Menocchio, con gusanos que son ángeles", tono: "#b5791c",
    dibujo: function (K) {
      var p = K.p, C = K.C, n = "#3a1d12", oro = "#e6b04a", r = K.azar(1584), i, a, d, o = K.R(0, 0, 120, 120, "#172452");
      // las esferas del cielo, como en los libros de la época
      o += C(60, 62, 57, "#1f3270") + C(60, 62, 46, "#2c4689") + C(60, 62, 35, "#3f62a3") + C(60, 62, 57, "none", B(oro, 1.4)) + C(60, 62, 46, "none", B(oro, 1)) + C(60, 62, 35, "none", B(oro, 1));
      for (i = 0; i < 22; i++) { a = Math.PI * (1 + i / 21); d = 50 + r() * 4; o += C((60 + Math.cos(a) * d).toFixed(1), (62 + Math.sin(a) * d).toFixed(1), (0.8 + r() * 0.9).toFixed(1), "#fff0c0"); }
      // la leche revuelta: el caos
      o += p("M-4 96Q10 82 26 92 40 82 60 90 82 82 96 92 110 84 124 96V124H-4z", "#f7f0e0") + S("M8 102Q18 92 28 100T40 108M80 110Q92 98 104 104 108 110 100 112M48 114Q58 106 70 113", "#c5cfe0", 2.6);
      // el queso, con una porción cortada
      o += p("M22 70V92C24 104 44 109 60 109S96 104 98 92V70z", "#d98f2b", B(n, 2.4)) + E(60, 70, 38, 16, "#f4c75a", B(n, 2.4));
      o += p("M60 69L50 85.500V108.500Q66 110 81 105V83z", "#fbe39a", B(n, 2.2)) + p("M60 69L81 83V105L60 90z", "#f2cd6c", B(n, 2.2)) + S("M60 69V90", n, 2.2) + p("M60 90L50 108.500Q66 110 81 105z", "#f7f0e0", B(n, 2));
      o += E(73, 88, 3.6, 4.6, "#a8641c") + E(65, 82, 2, 2.6, "#a8641c") + E(33, 90, 4, 4.6, "#a8641c") + E(90, 89, 3, 4, "#a8641c") + E(40, 66, 5, 2.4, "#c98423") + E(80, 66, 4, 2, "#c98423") + E(56, 59, 3.4, 1.6, "#c98423");
      // los gusanos: cuerpo de anillos, alas y aureola
      function gus(x, y, s, t, alas) {
        var c = "M0 0Q7 7 0 13T2 27", q = "";
        if (alas) q += p("M-2 6C-10-6-20-8-25-3-22 8-14 14-3 13z", "#fffdf4", B(n, 1.8)) + p("M3 6C11-6 21-8 26-3 23 8 15 14 4 13z", "#fffdf4", B(n, 1.8)) + S("M-19-1Q-14 5-7 8M20-1Q15 5 8 8", "#b9c4da", 1.6);
        q += S(c, n, 10.5) + S(c, "#f6c9a4", 7) + S("M0 13L5 12M-1 18L-5 17M-1 23L3 21.500", "#d08a62", 1.5);
        q += C(0, -1, 6.6, "#f6c9a4", B(n, 1.8)) + C(-2.400, -1.400, 1.1, n) + C(2.400, -1.400, 1.1, n) + S("M-1.800 1.800Q0 3.200 1.800 1.800", n, 1.1) + E(0, -9.500, 6, 2.200, "none", B("#ffd75e", 2));
        return g("translate(" + x + " " + y + ") rotate(" + t + ") scale(" + s + ")", q);
      }
      return o + gus(28, 34, 0.85, -14, 1) + gus(92, 34, 0.85, 14, 1) + gus(60, 24, 1.05, 0, 1) + gus(40, 52, 0.62, -12) + gus(80, 52, 0.62, 12);
    }
  };

  L[132] = {
    que: "El mismo camino, sin balas y con balas", tono: "#96603a",
    dibujo: function (K) {
      var p = K.p, C = K.C, R = K.R, o = R(0, 0, 120, 120, "#43283f"), i;
      for (i = 0; i < 9; i++) o += S("M" + (i * 30 - 130) + " 120L" + (i * 30 - 10) + " 0", "#4f3149", 7);
      function copia(id, balas) {
        var q = R(-4, -4, 92, 56, "#1f1119", 'opacity=".45" transform="translate(2.500 3)"') + R(-4, -4, 92, 56, "#fbf3de") + '<clipPath id="' + id + '"><rect width="84" height="48"/></clipPath><g clip-path="url(#' + id + ')">';
        q += R(0, 0, 84, 48, "#ecd7ad") + p("M0 10Q16 8 30 15L44 20 60 13Q74 7 84 9V48H0z", "#b98a5a") + p("M0 15Q20 15 36 24L46 48H0z", "#9a6a42") + p("M84 14Q66 16 52 23L60 48H84z", "#a9784b");
        // el camino y el zanjón
        q += p("M43 20H48Q50 28 62 34T82 50H34Q44 38 43 20z", "#edd5a6") + p("M43 20Q40 32 22 50H35Q45 38 44.500 20z", "#6b432a") + S("M50 27Q54 36 54 48M57 33Q66 40 69 48", "#cfae7c", 1.6);
        function b(x, y, r) { return C(x, y + r * 0.35, r, "#4a2b1c") + C(x, y, r, "#2c1712") + C(x - r * 0.3, y - r * 0.35, r * 0.3, "#b98a5a"); }
        [[40, 29, 1.6], [37, 34, 2], [32, 38, 2.4], [36, 41, 2.6], [27, 44, 3]].forEach(function (m) { q += b(m[0], m[1], m[2]); });
        if (balas) [[47, 24, 1.5], [49, 29, 1.9], [55, 33, 2.2], [48, 36, 2.6], [59, 39, 2.9], [50, 43, 3.3], [68, 43, 3.3], [60, 46, 3.4]].forEach(function (m) { q += b(m[0], m[1], m[2]); });
        return q + "</g>";
      }
      o += g("translate(20 13) rotate(-4)", copia("l132-a", 0)) + g("translate(18 62) rotate(3)", copia("l132-b", 1));
      return o;
    }
  };

  L[133] = {
    que: "Una abuela cuenta y el grabador anda", tono: "#a8506c",
    dibujo: function (K) {
      var p = K.p, C = K.C, R = K.R, n = "#33202a", b = B(n, 2), i, j, o = R(0, 0, 120, 120, "#a9d3c8");
      // los azulejos de la cocina
      for (i = 0; i < 7; i++) o += R(0, i * 18 - 3, 120, 1.6, "#d8eee6") + R(i * 20 - 2, 0, 1.6, 120, "#d8eee6");
      // el rodete y el pelo
      o += C(52, 10, 9, "#eef0f2", b) + S("M47 9Q52 5 57 9", "#b8bfc8", 1.6) + C(52, 32, 21, "#eef0f2", b);
      // la pañoleta y los brazos
      o += p("M12 124C10 84 24 62 42 58H62C80 62 94 80 94 124z", "#a8506c", b) + p("M42 58L52 78 62 58z", "#fff3dc", b);
      for (i = 0; i < 4; i++) o += S("M" + (22 - i * 2) + " " + (76 + i * 9) + "q5-6 10 0t10 0", "#e9a9b6", 2);
      o += R(45, 46, 14, 16, "#dba380");
      o += p("M35 30Q36 20 52 19 68 20 69 30 70 46 62 51 52 56 42 51 34 46 35 30z", "#f0c3a0", b) + S("M36 30Q40 18 54 20 66 22 68 30", "#eef0f2", 5);
      o += C(44, 35, 6.2, "#fffaf0", B(n, 1.8)) + C(60, 35, 6.2, "#fffaf0", B(n, 1.8)) + S("M50 35H54M38 34L35 32M66 34L69 32", n, 1.8) + C(45, 35.5, 1.9, n) + C(61, 35.5, 1.9, n) + S("M52 37Q55 41 51.500 42", "#b9785c", 1.7);
      o += p("M46 46Q52 44 58 46 57 51.500 52 51.500T46 46z", "#8a2f3c") + S("M40 45Q41 48 43 50M64 45Q63 48 61 50", "#c98a6c", 1.5);
      // la mesa con su hule
      o += p("M-4 92H124V124H-4z", "#fff8ea", b);
      for (i = 0; i < 11; i++) for (j = 0; j < 3; j++) if ((i + j) % 2) o += R(i * 11, 93 + j * 10, 11, 10, "#e0785a");
      // el mate entre las manos
      o += S("M37 66L46 76", "#aeb6bf", 3.2) + S("M34.500 63.500L38 67", "#e9c25a", 3.4) + p("M36 76H56Q61 92 46 94 31 92 36 76z", "#7a4a28", b) + R(35, 74, 22, 5, "#cfd6dc", 'rx="2" ' + B(n, 1.6));
      o += S("M18 92Q22 84 32 84", "#a8506c", 12) + S("M31 84L40 83M32 89L41 88", "#f0c3a0", 5.5) + S("M74 90Q70 84 62 85", "#a8506c", 12) + S("M62 84L54 83M62 89L53 88.500", "#f0c3a0", 5.5);
      // el grabador de casete
      o += g("translate(56 84) rotate(3)", R(0, 0, 52, 30, "#3b4450", 'rx="4" ' + b) + R(6, 5, 34, 15, "#f4e3bd", 'rx="2" ' + B("#14181d", 1.8)) + R(8, 6.500, 30, 3, "#e0785a") + C(15, 13.500, 4.400, "#14181d") + C(31, 13.500, 4.400, "#14181d") + C(15, 13.500, 1.700, "#f4e3bd") + C(31, 13.500, 1.700, "#f4e3bd") + C(46, 8, 2.600, "#ff4b3a") + S("M44 14H48M44 17.500H48", "#8f9aa8", 1.4) + [0, 1, 2, 3].map(function (k) { return R(6 + k * 9, 23, 7.500, 4.500, k ? "#cfd6dc" : "#ff4b3a", 'rx="1"'); }).join(""));
      return o;
    }
  };

  L[134] = {
    que: "El libro de Cajamarca, contado de cuatro maneras", tono: "#b8402f",
    dibujo: function (K) {
      var p = K.p, R = K.R, C = K.C, n = "#25131a", b = B(n, 2.2), cu = "#7a3f22", pa = "#fff4d8", i;
      var o = R(0, 0, 60, 60, "#c9402f") + R(60, 0, 60, 60, "#e8ac34") + R(0, 60, 60, 60, "#2f7f86") + R(60, 60, 60, 60, "#4a2b4d");
      function cruz(s) { return S("M0-8V8M-5-3H5", "#f0c050", s || 2.6); }
      // cerrado, en una mano
      o += g("translate(35 31) rotate(-8)", R(-13, -17, 27, 34, pa, b) + R(-15, -18, 26, 36, cu, 'rx="1.500" ' + b) + g("translate(-1 0)", cruz()) + S("M11-10H15M11 10H15", "#f0c050", 2.6));
      o += p("M4 62L14 44Q18 36 24 40L30 45Q34 50 27 51L23 50 26 60z", "#8f5636", b);
      // abierto
      o += g("translate(85 34)", p("M-22-11Q-10-17 0-10 10-17 22-11V14Q10 8 0 15-10 8-22 14z", cu, b) + p("M-20-14Q-9-19 0-12V12Q-10 5-20 11zM20-14Q9-19 0-12V12Q10 5 20 11z", pa, b) + S("M-15-8Q-9-10-5-7M-15-2Q-9-4-5-1M-15 4Q-9 2-5 5M5-7Q9-10 15-8M5-1Q9-4 15-2M5 5Q9 2 15 4", "#b8402f", 1.8));
      // por el aire
      o += S("M10 92Q16 86 20 80M17 101Q23 97 27 91M30 106Q33 103 35 99", "#a8dcd6", 2.6);
      o += g("translate(37 80) rotate(32)", p("M0 10L-20-2-16-14 0 2 14-16 20-5z", cu, b) + p("M0 6L-15-9-9-15 0 0zM0 6L-4-16 3-18 2 0zM0 6L12-13 16-8z", pa, b));
      // en el suelo, boca abajo
      o += p("M60 97H120V120H60z", "#6d4260") + E(84, 98, 20, 4, "#2b1730") + p("M64 96L83 76 104 95 100 98 83 82 67 99z", cu, b) + p("M68 97L83 83 99 96z", pa, b) + S("M74 97L83 87 92 96", "#c9a878", 1.5) + S("M100 72L104 67M90 69L91 62M76 70L73 64", "#d98fa8", 2.4);
      // la faja tejida que separa
      o += R(55, 0, 10, 120, n) + R(0, 55, 120, 10, n);
      for (i = 0; i < 12; i++) { var q = i * 10 + 5, f = ["#e8ac34", "#fff4d8", "#c9402f", "#2f9a94"][i % 4]; if (i !== 5 && i !== 6) o += p("M60 " + (q - 4) + "L64 " + q + " 60 " + (q + 4) + " 56 " + q + "z", f) + p("M" + (q - 4) + " 60L" + q + " 56 " + (q + 4) + " 60 " + q + " 64z", f); }
      return o + R(51, 51, 18, 18, n) + R(53.500, 53.500, 13, 13, "#fff4d8") + C(60, 60, 4, "#c9402f");
    }
  };

  L[135] = {
    que: "El cráneo de Piltdown y la lima del falsificador", tono: "#4d8069",
    dibujo: function (K) {
      var p = K.p, C = K.C, R = K.R, n = "#26180f", b = B(n, 2.4), i, o = R(0, 0, 120, 120, "#2f5c4b") + C(54, 54, 50, "#4d8069") + C(54, 52, 38, "#69a086");
      // el cráneo: yeso blanco y pedazos de hueso humano
      o += p("M50 76Q36 78 26 70C12 60 10 38 24 25 38 12 66 12 80 25 88 33 90 42 90 48L87 54Q92 60 95 68L96 77 74 80 64 76z", "#f3e9d2", b);
      o += '<clipPath id="l135-a"><path d="M50 76Q36 78 26 70C12 60 10 38 24 25 38 12 66 12 80 25 88 33 90 42 90 48L87 54Q92 60 95 68L96 77 74 80 64 76z"/></clipPath><g clip-path="url(#l135-a)">' + p("M8 20L40 8 46 28 38 44 28 42 10 50z", "#b57a42", B(n, 1.8)) + p("M54 8L84 14 92 40 76 38 66 30 52 32z", "#b57a42", B(n, 1.8)) + p("M36 52L54 46 60 58 50 72 38 68z", "#a56a36", B(n, 1.8)) + "</g>";
      o += p("M72 50Q78 44 86 50 88 58 82 62 74 62 72 50z", n) + p("M89 62L94 72H87z", n) + S("M52 66Q62 66 72 66 78 68 80 74", n, 2.2);
      for (i = 0; i < 4; i++) o += R(74 + i * 5.300, 77.500, 5, 6, "#fffaf0", 'rx="1.400" ' + B(n, 1.4));
      // la mandíbula de orangután, teñida
      o += p("M44 76Q50 72 56 78L62 90 92 88 99 86Q103 96 94 104 76 111 56 108 44 102 44 76z", "#7c3f1d", b) + S("M52 84Q54 98 66 102", "#a9622f", 2.4);
      for (i = 0; i < 4; i++) o += R(68 + i * 6.200, 84, 5.800, 6.500, "#e2c48c", 'rx="1" ' + B(n, 1.5));
      // la lima
      o += g("translate(66 84) rotate(-24)", "") + g("translate(74 91) rotate(28)", "");
      return o + g("translate(82 90) rotate(38)", R(-6, -4, 30, 8, "#c9d2d8", b) + S("M-3-2L0 2M1-2L4 2M5-2L8 2M9-2L12 2M13-2L16 2M17-2L20 2", "#66737d", 1.5) + p("M24-3L28-5H44V5H28L24 3z", "#e0a040", b));
    }
  };

  L[136] = {
    que: "Dieciocho figuras para contar un país entero", tono: "#37698f",
    dibujo: function (K) {
      var p = K.p, C = K.C, R = K.R, az = "#234f74", ro = "#d3502f", o = R(0, 0, 120, 120, "#f6ead0"), k = 0;
      function h(c) { return C(0, -7, 3, c) + p("M-5.800-9H5.800V-7.800H-5.800zM-3-9Q-3-12.500 0-12.500T3-9z", c) + p("M-2-3.500H2L7.500 5H-7.500z", c) + R(-4, 5, 3, 6, c) + R(1, 5, 3, 6, c); }
      function m(c) { return C(0, -8, 3.200, c) + C(0, -12, 1.800, c) + p("M-3-4H3L4 0 3 2 7.500 11H-7.500L-3 2-4 0z", c); }
      [4, 5, 5, 4].forEach(function (c, f) {
        var y = 23 + f * 24.500, i, x;
        o += R(0, y + 12, 120, 1.600, "#dcc79c");
        for (i = 0; i < c; i++) { x = 60 + (i - (c - 1) / 2) * 19; k++; o += g("translate(" + x + " " + y + ")", (i + f) % 2 ? m(k > 16 ? ro : az) : h(k > 16 ? ro : az)); }
      });
      return o;
    }
  };

  L[137] = {
    que: "Un cambio de vías, y el tren que ya pasó", tono: "#c05a2e",
    dibujo: function (K) {
      var p = K.p, C = K.C, R = K.R, n = "#231a2e", i, o = R(0, 0, 120, 120, "#f4a04a") + R(0, 0, 120, 16, "#7c3f63") + R(0, 16, 120, 14, "#b2504f") + R(0, 30, 120, 12, "#dc7440") + C(34, 50, 15, "#ffe08a");
      o += p("M0 50Q20 44 44 50T84 46 120 50V120H0z", "#5a3a52") + p("M0 62Q40 54 70 62T120 60V120H0z", "#43304a");
      function via(x1, y1, x2, y2, cx, w1, w2, riel, dur, desde) {
        var q = "", t, x, y, w, s, l = "", r = "";
        for (i = 0; i <= 24; i++) {
          s = i / 24; t = 1 - Math.pow(1 - s, 1.8);
          x = (1 - t) * (1 - t) * x1 + 2 * t * (1 - t) * cx + t * t * x2; y = y1 + (y2 - y1) * t; w = w1 + (w2 - w1) * t;
          if (i % 2 === 0 && s >= (desde || 0)) q += p("M" + (x - w * 1.5).toFixed(1) + " " + y.toFixed(1) + "H" + (x + w * 1.5).toFixed(1) + "V" + (y + w * 0.24).toFixed(1) + "H" + (x - w * 1.5).toFixed(1) + "z", dur);
          l += (i ? "L" : "M") + (x - w).toFixed(1) + " " + y.toFixed(1); r += (i ? "L" : "M") + (x + w).toFixed(1) + " " + y.toFixed(1);
        }
        return q + S(l + r, riel, 2.6);
      }
      o += via(54, 124, 100, 52, 60, 19, 1.6, "#8d6c7c", "#5d4255") + via(54, 124, 27, 52, 56, 19, 1.6, "#ffe9bd", "#8a5a48");
      // el tren, que se va por la izquierda
      o += R(23, 43, 9, 11, n) + R(25, 45, 5, 4, "#ffcf6a") + p("M26 43Q22 34 32 32 36 22 50 24 62 16 76 22 62 24 56 30 44 30 40 36 32 36 30 43z", "#fbe6cf", 'opacity=".9"');
      // los yuyos de la otra vía
      [[76, 74], [88, 66], [98, 60]].forEach(function (m, k) { var s = 1 - k * 0.28; o += g("translate(" + m[0] + " " + m[1] + ") scale(" + s + ")", S("M0 0Q-2-7-7-10M0 0V-12M0 0Q3-6 8-9", "#8fa85a", 2.4)); });
      // la palanca, con su disco
      o += p("M84 112H112V120H84z", n) + S("M98 112L90 64", n, 7) + S("M98 112L90 64", "#d9dfe6", 3) + C(88.500, 62, 11, "#fff6e2", B(n, 2.4)) + p("M77.500 62A11 11 0 0 1 99.500 62z", "#d3402c") + C(88.500, 62, 11, "none", B(n, 2.4)) + C(98, 112, 5, "#d9dfe6", B(n, 2.2));
      return o;
    }
  };

  L[138] = {
    que: "Un estante de historias, con un hueco vacío", tono: "#7a5a9c",
    dibujo: function (K) {
      var p = K.p, C = K.C, R = K.R, n = "#20142a", b = B(n, 2), i, o = R(0, 0, 120, 120, "#3c2a52") + R(0, 62, 120, 42, "#2d1f40");
      o += R(0, 0, 120, 14, "#a8693a", b);
      // los rollos de papiro, vistos de punta
      function rollo(x, y) { return C(x, y, 9.500, "#ecd09a", b) + S("M" + (x + 6) + " " + y + "a6 6 0 1 1-6-6 4.500 4.500 0 1 1-4 5", "#9c7038", 1.8) + C(x, y, 1.600, n); }
      o += rollo(22, 47) + rollo(41.500, 47) + rollo(32, 30.500) + p("M31 38L36 39 34 47 30 46z", "#d3502f", B(n, 1.4));
      // las tiras de bambú, a medio desenrollar
      for (i = 0; i < 6; i++) o += R(56 + i * 6.400, 20, 6.400, 36, i % 2 ? "#cdb35c" : "#dcc672", B(n, 1.5)) + S("M" + (59.200 + i * 6.400) + " 30v2M" + (57.800 + i * 6.400) + " 34.500h3M" + (59.200 + i * 6.400) + " 38v2.500M" + (57.800 + i * 6.400) + " 42.500h3", n, 1.5);
      o += S("M56 26H95M56 48H95", "#c8412f", 2.2) + R(94, 18, 14, 38, "#b2953f", 'rx="6" ' + b) + S("M99 20V54M104 21V53", "#7d6526", 1.6) + S("M95 26H107M95 48H107", "#c8412f", 2.2);
      o += R(-2, 56, 124, 7, "#a8693a", b);
      // el códice árabe, con su solapa
      o += R(12, 70, 24, 33, "#2f7f74", b) + R(15, 73, 18, 27, "none", B("#e9bd57", 1.4)) + p("M24 78L29 86.500 24 95 19 86.500z", "#e9bd57") + p("M36 70L45 79V94L36 103z", "#256a61", b) + C(40, 86.500, 1.800, "#e9bd57");
      // los tomos de cuero
      [["#9c3a2c", 34], ["#9c3a2c", 34]].forEach(function (t, k) { o += R(48 + k * 11, 103 - t[1], 11, t[1], t[0], b) + R(49 + k * 11, 75, 9, 6, "#2a1a14") + S("M" + (50 + k * 11) + " 72H" + (57 + k * 11) + "M" + (50 + k * 11) + " 84H" + (57 + k * 11) + "M" + (50 + k * 11) + " 97H" + (57 + k * 11), "#e9bd57", 1.6); });
      // el hueco y los libros de bolsillo, que se apoyan
      o += g("translate(92 103) rotate(-16)", R(-1, -31, 8, 31, "#f0a93a", b) + S("M3-26V-14", n, 1.8)) + R(101, 71, 9, 32, "#4fa3b8", b) + S("M105.500 76V90", "#fff6e2", 2);
      return o + R(-2, 103, 124, 20, "#a8693a", b) + S("M8 110Q40 107 70 111T116 109", "#7f4a26", 1.6) + S("M8 7Q40 4 70 8T116 6", "#7f4a26", 1.6);
    }
  };

  L[139] = {
    que: "Una lupa sobre un aviso de un diario viejo", tono: "#2f7792",
    dibujo: function (K) {
      var p = K.p, C = K.C, R = K.R, n = "#21262c", i, j, r = K.azar(139), o = R(0, 0, 120, 120, "#2f7792") + p("M0 84L120 54V120H0z", "#296a83"), q = "", s;
      // la hoja del diario, con sus columnas
      q += R(3, 3, 84, 108, "#173f4f", 'opacity=".5"') + p("M0 0H84V108H62L58 104 50 108H0z", "#f2e2b8") + R(12, 6, 60, 8, n) + R(5, 18, 74, 1.600, n) + R(5, 21, 74, 1, n);
      for (j = 0; j < 4; j++) for (i = 0; i < 20; i++) { s = (i * 3 + j * 5) % 11; if (s !== 4) q += R(5 + j * 19, 25 + i * 4, s === 3 ? 10 : 16, 2, "#9a8a68"); }
      q += R(23.300, 24, 0.900, 80, n) + R(42.300, 24, 0.900, 80, n) + R(61.300, 24, 0.900, 80, n);
      o += g("translate(16 8) rotate(-7)", q);
      // la lupa y lo que agranda: la viñeta de un barco
      o += S("M84 84L112 112", "#173f4f", 13, 'opacity=".5" transform="translate(2 3)"') + S("M82 82L112 112", n, 12) + S("M88 88L112 112", "#c9652e", 7.500);
      o += C(60, 58, 34, n) + C(60, 58, 30, "#fff6da") + '<clipPath id="l139-a"><circle cx="60" cy="58" r="29"/></clipPath><g clip-path="url(#l139-a)">' + R(28, 76, 64, 3.600, n) + R(36, 82, 48, 3.600, "#7d6e50") + R(28, 30, 64, 2, n);
      o += p("M38 62H84L78 72H45z", n) + S("M50 62V38M64 62V34M76 62V42M84 62L92 56", n, 2) + p("M43 41H57L58 50H42zM42 52H58L59 60H41zM57 37H71L72 47H56zM56 49H72L73 59H55zM71 45H81L82 52H70zM70 54H82L83 60H70z", n) + S("M44 44H56M43 55H57M58 41H70M57 53H71", "#fff6da", 1.1) + S("M30 73Q36 69 42 73T54 73 66 73 78 73 90 73", n, 1.800) + "</g>";
      o += S("M38 46Q42 36 52 33", "#ffffff", 3.4, 'opacity=".8"') + C(60, 58, 32, "none", B("#d9a441", 3.600));
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
