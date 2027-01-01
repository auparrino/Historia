/*
 * Estación 8, el mundo del vapor (semanas 71-79).
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  function E(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (e || "") + "/>"; }
  function B(c, w) { return 'stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"'; }

  L[71] = {
    que: "Una camelia blanca en la solapa", tono: "#2f7f5c",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#14192a", i, o = R(0, 0, 120, 120, "#f3c98a") + R(0, 0, 120, 20, "#eeb070");
      // los cerros de Río, detrás de los hombros
      o += p("M0 46L8 20Q14 10 20 26L26 40V60H0zM74 50L84 24Q90 8 98 16 106 26 120 34V60H74z", "#5f9a80");
      // el cuello, la camisa y la corbata
      o += p("M28 0H64V20Q60 30 46 34 32 30 28 20z", "#6b3d28") + p("M52 0H64V20Q60 28 50 33 58 18 52 0z", "#532c1d");
      o += p("M24 16L46 34 68 16 76 40 52 122H38L16 40z", "#fbf4e6") + p("M24 14Q32 26 46 34L36 46 20 24zM68 14Q60 26 46 34L58 46 73 24z", "#ffffff", B("#cfc3ae", 1.4));
      o += p("M46 34L36 27 35 42zM46 34L57 27 58 42z", "#a83246", B("#6e1a2c", 1.4)) + C(46, 35, 3.6, "#c8475a");
      o += C(46, 62, 1.8, "#b9a98c") + C(46, 76, 1.8, "#b9a98c");
      // el saco y las solapas
      o += p("M22 18Q4 26-4 44V124H50L42 92z", "#26304a") + p("M71 18Q100 28 124 44V124H40L46 92z", "#26304a") + p("M22 18L42 92 46 104 20 72 24 62 10 56z", "#34415f", B(n, 2)) + p("M71 18L48 90 43 106 92 76 86 62 104 54z", "#34415f", B(n, 2)) + S("M45 104V122", n, 2);
      // las hojas
      function hoja(t, a) { return g("translate(74 63) rotate(" + t + ")", p("M10 0Q24-17 44-3 32 15 10 0z", a, B("#123a2a", 1.8)) + S("M14 0Q28-3 41-3", "#9fd0a0", 1.6)); }
      o += hoja(38, "#2f8a58") + hoja(122, "#267549") + hoja(-62, "#3a9a63");
      // la flor: tres vueltas de pétalos y los estambres
      function vuelta(r, m, a, b, d, c) { return K.rueda(r, m, function (t, u, w) { return g("translate(" + (74 + u).toFixed(1) + " " + (63 + w).toFixed(1) + ") rotate(" + (t * 180 / Math.PI + d).toFixed(1) + ")", E(0, 0, a, b, c, B("#a9a1ae", 1.5))); }); }
      o += vuelta(17, 7, 11, 11.5, 0, "#f1e9ee") + g("rotate(24 74 63)", vuelta(11, 6, 9.5, 9.5, 0, "#faf5f6")) + g("rotate(-10 74 63)", vuelta(6, 5, 7.5, 7.5, 0, "#ffffff"));
      o += C(74, 63, 6, "#e7a52c") + K.rueda(4.2, 9, function (a, u, w) { return C((74 + u).toFixed(1), (63 + w).toFixed(1), 1.5, "#ffe08a"); }) + C(74, 63, 1.8, "#ffe08a");
      return o;
    }
  };

  L[72] = {
    que: "Un jinete lakota en un libro de cuentas", tono: "#2f6aa3",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#2a211f", i, q = "", o = R(0, 0, 120, 120, "#f2e5c4");
      // la hoja del libro de cuentas: renglones, columnas y las cuentas viejas
      for (i = 0; i < 12; i++) o += R(0, 8 + i * 9.6, 120, 1, "#a9c0c4");
      o += R(22, 0, 1.4, 120, "#d68a7c") + R(97, 0, 1.4, 120, "#d68a7c") + R(101, 0, 1.4, 120, "#d68a7c");
      [[28, 15, 52], [28, 24.6, 30], [28, 101.4, 50], [28, 111, 38]].forEach(function (m) { for (var d = "M" + m[0] + " " + m[1], x = 0; x < m[2]; x += 5) d += "q1.500-5 2.500-1t2.500 1"; o += S(d, "#b79c74", 1.1); });
      // el caballo, que va de derecha a izquierda
      function pata(d, x, y, t, c) { return S(d, n, 8) + S(d, c, 4.400) + g("translate(" + x + " " + y + ") rotate(" + t + ")", p("M-3.400-3H3.400L5 5H-5z", n)); }
      q += S("M28 59Q12 50 7 60 3 68 5 78", n, 10) + S("M28 59Q12 50 7 60 3 68 5 78", "#2a211f", 6) + S("M14 51L18 59", "#d8432f", 4.400);
      q += pata("M36 66Q32 80 20 82 10 84 4 92", 4, 93, 40, "#33699c") + pata("M82 64Q92 78 102 74 110 72 115 79", 115, 80, -40, "#33699c");
      q += p("M26 62C27 48 42 47 52 50 62 52 70 50 74 44 79 32 85 26 93 23L94 14 99 21C106 25 112 32 115 39 115 45 109 46 105 43 101 40 98 40 96 41 95 50 92 59 86 67 78 75 60 73 50 72 40 78 27 76 26 62z", "#4a8cc6", B(n, 2.2));
      q += pata("M42 70Q42 84 32 90 24 95 23 102", 22, 104, 20, "#4a8cc6") + pata("M78 68Q82 82 92 84 101 86 103 95", 104, 97, -18, "#4a8cc6");
      q += p("M94 15L98 21Q84 27 77 46L70 50Q72 32 94 15z", n) + C(103, 30, 1.8, n) + S("M109 42Q98 46 81 36", "#d8432f", 2.200) + C(36, 60, 4.400, "#f2e5c4") + C(82, 58, 3.800, "#f2e5c4") + C(88, 50, 2.800, "#f2e5c4") + C(43, 67, 2.800, "#f2e5c4");
      // el jinete, con el tocado largo
      for (i = 0; i < 9; i++) q += g("translate(" + (53 - i * 4.400) + " " + (12 + i * 3.600) + ") rotate(" + (-36 - i * 5) + ")", p("M0 0C-4-4-4-14 0-19 4-14 4-4 0 0z", "#fffaf0", B(n, 1.3)) + p("M-2.700-13Q-2-17 0-19 2-17 2.700-13z", n));
      q += S("M54 13Q34 24 17 42", "#d8432f", 4.400);
      q += S("M58 50Q60 64 64 70L72 74", n, 9) + S("M58 50Q60 64 64 70L72 74", "#e0a83a", 5.400);
      q += p("M48 30Q58 24 66 30L67 53H48z", "#d8432f", B(n, 2));
      // el brazo con la rienda y el escudo
      q += p("M53 12Q64 5 70 14L74 21 70 22.500Q70 31 62 31H55z", "#b8703f", B(n, 1.8)) + p("M52 16Q56 4 70 12L70 15Q60 11 56 20L55 30 51 28z", n) + S("M52 15Q60 7 70 14", "#f2b53a", 3.400) + C(66, 19, 1.3, n) + S("M67 26.500H70", n, 1.4);
      q += S("M62 35Q70 43 80 36", n, 6.800) + S("M62 35Q70 43 80 36", "#b8703f", 4);
      q += C(50, 46, 10.500, "#f2b53a", B(n, 2)) + C(50, 46, 5.200, "#2f7a5a", B(n, 1.4)) + S("M44 56L41 65M50 57V67M56 56L58 65", n, 2);
      return o + g("translate(118 4) scale(-.95 .95)", q);
    }
  };

  L[73] = {
    que: "Un chapati pasa de mano en mano", tono: "#c06a22",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#3a1a16", i, r = K.azar(1857), o = R(0, 0, 120, 120, "#2b2a5c") + R(0, 34, 120, 30, "#6b3a6c") + R(0, 52, 120, 30, "#c65a4a") + R(0, 66, 120, 30, "#f0a04a");
      for (i = 0; i < 14; i++) o += C((r() * 116).toFixed(0), (4 + r() * 28).toFixed(0), 0.9, "#fff3d0");
      // la aldea, de madrugada
      o += p("M0 82Q60 74 120 82V120H0z", "#4a2338") + p("M4 84V74H1L12 64 23 74H20V84zM98 84V72H94L106 62 118 72H114V84z", "#4a2338") + R(9, 76, 5, 8, "#ffc95a") + R(103, 75, 5, 8, "#ffc95a");
      o += S("M26 84Q28 66 24 52", "#4a2338", 2.6) + S("M24 52Q14 50 10 57M24 52Q16 44 9 47M24 52Q25 43 20 39M24 52Q32 44 37 48M24 52Q34 52 36 60", "#4a2338", 2.4) + p("M48 120Q56 92 62 79H66Q70 94 84 120z", "#7a3c3c");
      o += p("M8 112V98H4L20 84 36 98H32V112z", "#3a1a30") + R(16, 99, 8, 10, "#ffc95a");
      // las manos: el pulgar adelante, los dedos detrás del pan
      function dedos(c) { var d = "M-44-8L-26-12M-46 0L-24-3M-46 8L-24 6M-44 15L-26 14"; return S(d, n, 9.600) + S(d, c, 6.200); }
      function palma(c, t, u) {
        return p("M-78-9L-52-11Q-44-22-32-19-20-15-14-10-11-6-14-3-18-1-26-5-30 4-38 14-44 20-54 16L-78 13z", c, B(n, 2.2)) + S("M-16-7L-20-9", "#f3d3ae", 3) +
          p("M-86-15L-58-16-55 19-86 21z", t, B(n, 2.2)) + S("M-60-14L-57.500 17", u, 4.400);
      }
      var izq = "translate(58 60) rotate(-14)", der = "translate(62 54) rotate(-20) scale(-1 1)";
      o += g(izq, dedos("#85492a")) + g(der, dedos("#5d3320"));
      o += C(60, 56, 30, "#e9bd74", B(n, 2.600)) + C(60, 55, 25.500, "#f5d596");
      [[52, 42, 5, 3.400, 20], [70, 45, 5, 3.400, -24], [58, 60, 4, 2.800, 0], [70, 66, 4, 3, 30], [47, 70, 3.800, 2.600, -30], [62, 33, 3.400, 2, 10], [60, 75, 4.600, 2.600, -8], [77, 57, 2.600, 2, 0]].forEach(function (m) { o += E(m[0], m[1], m[2], m[3], "#b06a30", 'transform="rotate(' + m[4] + " " + m[0] + " " + m[1] + ')"') + E(m[0], m[1], m[2] * 0.5, m[3] * 0.5, "#7c4220"); });
      o += g(izq, palma("#a8643a", "#fff6e4", "#d8432f")) + g(der, palma("#74402a", "#2f7a5a", "#f2b53a"));
      return o;
    }
  };

  L[74] = {
    que: "Una tijera a punto de cortar la trenza", tono: "#35619a",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#171a26", i, y, o = R(0, 0, 120, 120, "#d8553a");
      // nubes chinas
      function nube(x, y, s) { return g("translate(" + x + " " + y + ") scale(" + s + ")", S("M-16 6H14Q20 6 20 1T14-4Q13-10 7-10T0-5Q-3-9-8-8T-12-2Q-18-2-18 2T-14 6M-6 1Q-6-3-2-3M8 1Q12 1 12-3", "#f2a05a", 2.6)); }
      o += nube(20, 30, 1) + nube(102, 24, 1) + nube(10, 58, 0.8) + nube(112, 52, 0.7);
      // la espalda y el cuello de la túnica
      o += p("M-2 124Q0 82 24 70 40 64 46 56H74Q80 64 96 70 120 82 122 124z", "#3f74b0", B(n, 2.4)) + S("M22 124Q20 104 26 92M98 124Q100 104 94 92", "#2c5688", 2.6);
      o += p("M47 42H73V62Q60 69 47 62z", "#e0aa7c", B(n, 2)) + p("M43 56Q60 66 77 56L78 64Q60 74 42 64z", "#f4e6c6", B(n, 2));
      // la cabeza, de atrás: rapada alrededor, pelo solo en la coronilla
      o += p("M33 30Q27 30 29 38T36 44zM87 30Q93 30 91 38T84 44z", "#e0aa7c", B(n, 2)) + p("M60 5C78 5 87 17 86 32 85 46 76 55 60 55S35 46 34 32C33 17 42 5 60 5z", "#eabb90", B(n, 2.2));
      o += p("M37 22Q44 8 60 8T83 22Q76 15 60 15T37 22z", "#d9a77c") + p("M60 12C72 12 78 21 76 32 74 42 67 48 64 54H56C53 48 46 42 44 32 42 21 48 12 60 12z", n) + S("M60 16V46M53 17Q49 30 57 47M67 17Q71 30 63 47", "#454c66", 1.5);
      // la tijera de hierro: una hoja por detrás de la trenza y la otra por delante
      var m = B(n, 2), tij = "translate(77 84) rotate(8)";
      o += g(tij, p("M4 2L-38-13Q-34-5 0 6z", "#cfd6dd", m));
      // la trenza
      for (i = 0; i < 9; i++) { y = 55 + i * 6.6; o += g("translate(60 " + y + ") scale(" + (1 - i * 0.035) + ")", p("M-7 0Q-8 7 1 10 4 5 1 1-2-3-7 0z", n) + p("M7 0Q8 7-1 10-4 5-1 1 2-3 7 0z", "#2b3042") + S("M-4 3L0 7M4 3L1 6", "#59617e", 1.3)); }
      o += R(56, 114, 8, 3, "#d8432f");
      o += g(tij, p("M4-2L-38 13Q-34 5 0-6z", "#eef2f5", m) +
        S("M3 1Q18 2 22 8 36 22 42 10 40 0 22 5", n, 6.4) + S("M3 1Q18 2 22 8 36 22 42 10 40 0 22 5", "#8f9aa8", 3) + S("M3-1Q18-2 22-8 36-22 42-10 40 0 22-5", n, 6.4) + S("M3-1Q18-2 22-8 36-22 42-10 40 0 22-5", "#8f9aa8", 3) + C(2, 0, 3, "#e0a83a", m));
      return o;
    }
  };

  L[75] = {
    que: "Una obrera saca el hilo de los capullos", tono: "#b8433f",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#1f2233", i, o = R(0, 0, 120, 120, "#f3e3bf");
      o += '<linearGradient id="l75-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c93a34"/><stop offset="1" stop-color="#f3e3bf" stop-opacity="0"/></linearGradient>' + R(0, 0, 120, 46, "url(#l75-a)");
      // la pared de ladrillo de la fábrica, una novedad
      o += R(0, 44, 60, 50, "#c9745a") + S("M0 52H60M0 60H60M0 68H60M0 76H60M8 44V52M28 44V52M48 44V52M18 52V60M38 52V60M58 52V60M8 60V68M28 60V68M48 60V68M18 68V76M38 68V76M58 68V76M8 76V84M28 76V84M48 76V84", "#e3a283", 1.300) + S("M0 44H60V90", n, 2);
      // la rueda con la seda
      o += C(32, 30, 20, "none", B(n, 7)) + C(32, 30, 20, "none", B("#fffaf0", 4)) + K.rueda(18, 6, function (a, u, w) { return S("M32 30L" + (32 + u).toFixed(1) + " " + (30 + w).toFixed(1), "#7a4a2a", 2.8); }) + C(32, 30, 3.6, "#7a4a2a", B(n, 1.4));
      // la obrera
      o += p("M62 122Q60 88 72 70 80 62 92 64 110 70 118 90V122z", "#35558f", B(n, 2.2)) + S("M74 76L70 120M84 68L84 120M96 68L100 120M108 76L114 112", "#7f9cc8", 2);
      o += p("M78 50H92V66Q86 74 76 68z", "#f6dcc0", B(n, 1.8)) + p("M73 67Q84 78 95 63L99 68Q86 86 72 74z", "#d8433c", B(n, 1.8));
      o += p("M70 28Q66 34 66 40L62 45 65 47Q64 52 68 55 74 60 84 57 94 50 92 34 84 22 70 28z", "#fbe8d0", B(n, 1.8));
      o += p("M69 31Q66 20 76 18 80 8 92 10 102 12 100 22 108 26 106 38 104 50 92 54 96 46 90 40 82 38 80 30 74 32 69 31z", n) + S("M82 14Q90 10 96 16M98 28Q102 36 97 46", "#4d5570", 1.8) + S("M76 20L94 24", "#d8433c", 3) + C(95, 24, 3, "#f2b53a");
      o += S("M68 40Q71 38 74 40M67 34.500Q71 32 75 34", n, 1.6) + S("M66 51.500L70 51", "#c8332f", 2.4);
      // la pileta de agua caliente y los capullos
      o += p("M2 92H78L70 122H10z", "#b9763c", B(n, 2.2)) + E(40, 92, 38, 10, "#8a5228", B(n, 2.2)) + E(40, 92, 33, 7, "#8fc6cc");
      [[20, 91, -12], [33, 95, 8], [47, 91, -6], [60, 94, 14]].forEach(function (m) { o += E(m[0], m[1], 7, 4.6, "#fffdf6", 'transform="rotate(' + m[2] + " " + m[0] + " " + m[1] + ')" ' + B(n, 1.5)); });
      // los hilos y el brazo
      o += S("M20 88L46 65M33 91L47 66M47 87L48 67M46 64Q28 60 13 36", "#ffffff", 1.900);
      o += S("M80 86Q66 84 55 71", n, 11) + S("M80 86Q66 84 55 71", "#f6dcc0", 7.400) + S("M55 69L45 65M57 70L49 59M56 72L46 71", n, 6) + p("M50 66L58 64 64 72 56 77z", "#f6dcc0") + S("M55 69L45 65M57 70L49 59M56 72L46 71", "#f6dcc0", 3.400);
      o += p("M70 78Q82 68 92 78 96 92 82 98 70 96 68 88z", "#35558f", B(n, 2.2)) + S("M76 78L74 92M84 76L84 95", "#7f9cc8", 2);
      // el vapor
      return o + S("M12 82Q8 76 13 71T12 60M28 84Q24 78 29 73", "#ffffff", 3, 'opacity=".9"');
    }
  };

  L[76] = {
    que: "El banco de oro que los asante no entregaron", tono: "#a67a18",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#2a120e", oro = "#f2bd3a", luz = "#ffe391", som = "#c4831c", i, j, x, b = B(n, 2.4), o = R(0, 0, 120, 120, "#5c1a22");
      o += C(60, 70, 46, "#7d2a2a") + C(60, 72, 32, "#a8452f");
      // la sombrilla grande de la corte
      o += R(57.500, 30, 5, 44, n);
      var c = ["#1f6b46", oro, "#c93a2c", oro, "#1f6b46"];
      o += p("M6 36Q14 2 60 2T114 36z", "#c93a2c", b) + p("M6 36Q14 2 60 2 32 10 28 36zM114 36Q106 2 60 2 88 10 92 36z", "#1f6b46", b) + p("M46 36Q48 10 60 2 72 10 74 36z", oro, b);
      for (i = 0; i < 9; i++) o += p("M" + (6 + i * 12) + " 35h12v5q-6 9-12 0z", i % 2 ? oro : "#1c1512", B(n, 1.6));
      // el paño kente
      for (i = 0; i < 9; i++) for (j = 0; j < 2; j++) { x = -6 + i * 15; o += R(x, 100 + j * 11, 15, 11, ["#1f6b46", "#c93a2c", "#1c1512"][(i + j) % 3]) + ((i + j) % 2 ? R(x + 2, 103 + j * 11, 11, 2, oro) + R(x + 2, 107 + j * 11, 11, 2, oro) : R(x + 4, 102 + j * 11, 2.4, 7, oro) + R(x + 9, 102 + j * 11, 2.4, 7, oro)); }
      o += S("M0 100H120", n, 2.4);
      // el banco: asiento curvo, columna calada y base
      o += p("M28 90H92V101H28z", oro, b) + R(30, 92, 60, 2.6, luz) + R(30, 97, 60, 2.6, som);
      o += p("M34 90Q42 82 38 74H47Q50 82 46 90zM86 90Q78 82 82 74H73Q70 82 74 90z", oro, b) + p("M52 74H68V90H52z", oro, b) + C(60, 82, 4, n) + S("M54 77V88M66 77V88", som, 1.6);
      o += p("M14 52Q20 50 24 54 40 68 60 68T96 54Q100 50 106 52 104 64 92 72 78 78 60 78T28 72Q16 64 14 52z", oro, b) + S("M21 56Q38 71 60 71T99 56", luz, 2.6) + S("M30 72Q44 76 60 76T90 72", som, 2);
      // las campanas
      function campana(x, y) { return S("M" + x + " " + (y - 8) + "V" + y, n, 2) + p("M" + (x - 5) + " " + (y + 9) + "Q" + (x - 4) + " " + y + " " + x + " " + y + "T" + (x + 5) + " " + (y + 9) + "z", oro, B(n, 1.8)) + C(x, y + 10, 1.8, n); }
      return o + campana(21, 74) + campana(99, 74);
    }
  };

  L[77] = {
    que: "La firma de un jefe maorí, su moko", tono: "#a63f33",
    dibujo: function (K) {
      var R = K.R, p = K.p, n = "#1d1514", o = R(0, 0, 120, 120, "#a8362c");
      // un borde de koru, como los de las vigas pintadas
      o += K.rueda(50, 9, function (a, u, w) { return g("translate(" + (60 + u).toFixed(1) + " " + (60 + w).toFixed(1) + ") rotate(" + (a * 180 / Math.PI + 90).toFixed(1) + ")", S("M-20 9Q-8 10 2 7 12 2 9-6 5-12-3-9-8-5-3-1 1 0 1-3", n, 9) + S("M-20 9Q-8 10 2 7 12 2 9-6 5-12-3-9-8-5-3-1 1 0 1-3", "#fbf0da", 4.800)); });
      // el pergamino, comido en los bordes
      o += g("rotate(-5 60 60)", p("M20 20L44 16 50 20 74 15 98 18 101 40 97 46 102 66 99 92 103 104 80 103 74 107 48 104 22 108 18 84 23 76 18 56z", "#7c2a22", 'transform="translate(2 4)"') + p("M20 20L44 16 50 20 74 15 98 18 101 40 97 46 102 66 99 92 103 104 80 103 74 107 48 104 22 108 18 84 23 76 18 56z", "#f3e2b8", B("#b9975c", 1.6)));
      [[30, 29, 9], [30, 37, 11], [30, 97, 7]].forEach(function (m) { for (var d = "M" + m[0] + " " + m[1], x = 0; x < m[2]; x++) d += "q1.400-5 2.600-1t2.600 1"; o += S(d, "#a98a5c", 1.3); });
      // el moko: dos espirales enfrentadas y sus líneas
      function lado() { return S("M0 50Q3 60 12 62 25 62 26 74 25 85 15 85 6 83 7 75 9 68 15 70 19 73 15 77", n, 3.4) + S("M0 44Q8 52 18 52 32 54 36 66 36 76 33 84", n, 3) + S("M0 92Q12 95 24 90", n, 2.6); }
      o += g("translate(54 7) scale(.86)", lado() + g("scale(-1 1)", lado()) + S("M0 44V52M0 62V90", n, 2.6));
      // la pluma
      o += g("translate(83 78) rotate(28)", p("M0 0Q-2-12-3-20-14-38-10-62-2-76 10-82 16-60 12-38 8-26 3-19 2-10 0 0z", "#ffffff", B(n, 2)) + S("M0 0Q0-40 8-74", n, 1.6) + S("M-9-50L2-42M-10-36L1-28M13-56L5-48M11-40L3-32", "#9fb4ba", 1.8) + p("M-1.600-8L0 2 1.800-8z", n));
      return o;
    }
  };

  L[78] = {
    que: "La bomba de Broad Street, sin manija", tono: "#4a7183",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#16242c", i, b = B(n, 2.4), o = R(0, 0, 120, 120, "#f6edd6"), m = "#e0cfa6", f = "#3f7486", h = "#6fa5b3", s = "#2c5666";
      // el mapa de Snow: manzanas, calles y una rayita negra por cada muerte
      o += g("rotate(-14 60 60)", p("M-20-20H30V22H-20zM38-20H84V16H38zM92-20H150V30H92zM-20 30H26V66H-20zM92 38H150V74H92zM-20 74H30V150H-20zM92 82H150V150H92zM38 24H84V60H38zM38 68H84V150H38z", m, B("#b9a273", 1.2)) +
        [[30, 2, 5, -1], [30, 12, 3, -1], [26, 36, 7, -1], [26, 44, 5, -1], [26, 52, 8, -1], [26, 60, 4, -1], [92, 42, 7, 1], [92, 50, 9, 1], [92, 58, 5, 1], [92, 66, 4, 1], [30, 80, 6, -1], [30, 88, 4, -1], [92, 12, 4, 1], [92, 20, 6, 1], [92, 88, 5, 1], [92, 96, 3, 1]].map(function (q) { for (var t = "", k = 0; k < q[2]; k++) t += R(q[0] + (q[3] > 0 ? 2 : -3.8) + q[3] * k * 2.7, q[1], 1.8, 5.400, n); return t; }).join(""));
      // el empedrado
      o += p("M0 96Q60 88 120 96V122H0z", "#a3afb3", b) + S("M12 103H22M96 101H110M40 117H56M66 116H80", "#6c7b83", 2);
      // la bomba
      o += '<g transform="translate(0 -4.500)">' + p("M40 106L44 98H78L82 106z", s, b) + p("M46 98V38H76V98z", f, b) + R(49, 40, 6, 56, h) + R(68, 40, 6, 56, s) + S("M61 62V94", s, 2.4);
      o += p("M42 38H80V31H42zM44 60H78V54H44z", h, b) + p("M46 31Q46 14 61 13T76 31z", f, b) + S("M52 27Q53 19 59 18", h, 3) + C(61, 11, 4, h, b);
      // el pico
      o += p("M46 64H34Q24 64 23 78H33Q34 74 38 74H46z", h, b) + S("M21 79H35", n, 3.4);
      // donde iba la manija: el hueco y el perno
      o += p("M76 40H86V52H76z", s, b) + C(82, 46, 2.6, "#f6edd6", B(n, 1.6)) + "</g>";
      // la manija, en el suelo
      o += S("M34 106Q52 115 70 111 82 107 92 110", n, 8.600) + S("M34 106Q52 115 70 111 82 107 92 110", "#e07a3c", 4.800) + C(33, 105.500, 5, "#e07a3c", b) + C(33, 105.500, 1.500, n);
      return o;
    }
  };

  L[79] = {
    que: "Una sufragista en bicicleta, con su banda", tono: "#7a4a98",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#241a33", b = B(n, 2), i, o = R(0, 0, 120, 120, "#f6e3b0");
      o += K.rueda(1, 9, function (a, u, w, k) { return g("translate(66 84) rotate(" + (k * 20 + 190) + ")", p("M0 0L120-9V9z", "#f9efce")); });
      o += p("M0 98Q60 92 120 98V122H0z", "#5f9a63") + p("M0 106Q60 99 120 106V122H0z", "#3f7a50");
      o += '<g transform="translate(2.500 6.500) scale(.96)">';
      // las ruedas y el cuadro
      [[30, 86], [90, 86]].forEach(function (m) { o += K.rueda(16, 10, function (a, u, w) { return S("M" + m[0] + " " + m[1] + "L" + (m[0] + u).toFixed(1) + " " + (m[1] + w).toFixed(1), "#8b8496", 1); }) + C(m[0], m[1], 17, "none", B(n, 3.6)) + C(m[0], m[1], 2.6, n); });
      o += S("M30 86L46 62M30 86H56M46 58L56 86Q66 84 79 60M90 86L78 50M78 50Q80 44 72 45", "#2f7a5a", 3.6) + C(56, 86, 5, "none", B(n, 2.6)) + S("M40 58H52", n, 4.4);
      // la pollera al viento, el pie en el pedal
      o += S("M60 78L62 93", n, 5) + p("M58 91H70Q72 96 66 96H58z", n);
      o += p("M40 54Q46 48 54 49 68 52 74 64 72 76 68 88 52 90 36 82 26 78 20 70 34 66 40 54z", "#6c418f", b) + S("M46 56Q42 70 32 77M54 54Q56 72 50 84M62 58Q66 72 62 86", "#4b2a6b", 2);
      // la blusa, la banda y el brazo
      o += p("M40 52Q38 36 46 27H58Q66 34 62 52z", "#ffffff", b) + S("M46 29L61 50", n, 8.400) + S("M46 29L61 50", "#6c418f", 6) + S("M47 28.500L62 49.500", "#ffffff", 2) + S("M44.800 30L59.800 51", "#2f8a5a", 2);
      o += p("M49 29Q60 25 63 35 64 42 74 42L80 44 79 49Q66 52 57 46 48 40 49 29z", "#ffffff", b) + C(80, 46, 3.2, "#efc19c", B(n, 1.4));
      // la cabeza, el rodete y el sombrero de paja
      o += R(50, 21, 6, 7, "#dfa883") + p("M47 10H61V15L64 19 61 20Q61 26 55 26 47 25 47 18z", "#efc19c", B(n, 1.6)) + p("M46 9H54Q52 16 53 20 50 24 46 22 40 22 40 16 41 11 46 9z", "#6a3520", B(n, 1.4)) + C(58.500, 16, 1.1, n) + S("M58 22H61", "#b5453c", 1.5);
      o += E(54, 10, 15, 3, "#f0c65a", b) + p("M46 9V3H62V9z", "#f0c65a", b) + R(46.800, 6, 14.400, 2.600, "#6c418f");
      // la cinta que vuela
      return o + p("M43 32Q32 28 26 34T10 34L14 39 10 44Q20 46 28 42T44 40z", "#6c418f", b) + S("M15 39Q22 40 28 37T43 36", "#ffffff", 2.4) + S("M14 43Q22 44 28 41T43 39", "#2f8a5a", 2.2) + "</g>";
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
