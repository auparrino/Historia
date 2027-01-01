/*
 * Láminas de la estación 5, los mundos se chocan (semanas 41-49).  El color va
 * del verde del lago al púrpura de la seda, pasa por la cochinilla y el oro, y
 * termina en el verde de un campo que nadie cosecha.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function G(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  function E(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (e || "") + "/>"; }

  L[41] = {
    que: "Una canoa con maíz llega a Tenochtitlan", tono: "#2a7f78",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, i, o = R(0, 0, 120, 120, "#fbd9a0") + R(0, 0, 120, 26, "#f6b98a");
      // los volcanes, al sudeste
      o += p("M58 62L92 14Q96 11 100 14L130 62z", "#8a6f9c") + p("M80 31L92 14Q96 11 100 14L111 31 104 28 99 35 93 27 87 34z", "#fffaf0") + p("M-10 62L10 34 22 38 32 30 46 40 66 62z", "#a586ae") + p("M2 45L10 34 22 38 32 30 46 40 40 40 33 37 24 45 14 40z", "#fffaf0");
      // el Templo Mayor: dos escaleras y dos templos, el azul de Tláloc y el rojo de Huitzilopochtli
      o += p("M20 68L26 58H94L100 68z", "#c9a67a") + p("M28 58L33 48H87L92 58z", "#dcbc8e") + p("M35 48L39 39H81L85 48z", "#c9a67a");
      o += p("M43 68L48 39H58V68zM62 68V39H72L77 68z", "#f7ead0") + S("M46 63H58M47 57H58M48 51H58M48 45H58M62 63H75M62 57H74M62 51H73M62 45H72", "#c9a67a", 1.5);
      o += R(44, 28, 14, 11, "#f7ead0") + R(48, 31, 6, 8, "#1c3d4a") + p("M42 28L45 15H57L59 28z", "#2b83a8") + S("M48 18V26M53 18V26", "#f7ead0", 2);
      o += R(62, 28, 14, 11, "#f7ead0") + R(66, 31, 6, 8, "#4a1a1c") + p("M61 28L63 15H75L78 28z", "#c23a2e") + C(66, 21.5, 1.800, "#f7ead0") + C(72, 21.5, 1.800, "#f7ead0");
      // el lago
      o += R(0, 67, 120, 53, "#2a8f8c") + R(0, 67, 120, 5, "#63b9ad") + S("M30 80H52M84 78H98M52 110H84M24 104H36", "#8ed3c4", 2);
      // una chinampa a cada lado, con ahuejotes y maíz
      function ahuejote(x, y, h) { return R(x - 1.2, y - 6, 2.4, 8, "#5a3a22") + p("M" + x + " " + (y - h) + "q6 " + h * 0.3 + " 5 " + h * 0.7 + "-1 6-5 7-4-1-5-7-1-" + h * 0.4 + " 5-" + h * 0.7 + "z", "#2f6b3c") + p("M" + x + " " + (y - h) + "q-6 " + h * 0.3 + " -5 " + h * 0.7 + " 1 6 5 7z", "#4f8f4a"); }
      o += ahuejote(8, 84, 40) + ahuejote(20, 84, 30) + p("M-4 82H31L28 93H-4z", "#5b3b28") + R(-4, 81, 35, 3.500, "#7fa044") + ahuejote(112, 86, 44) + p("M96 86H124V98H98z", "#5b3b28") + R(95, 85, 29, 3.500, "#7fa044");
      // la canoa, con su carga
      function mazorca(x, y, a) { return G("translate(" + x + " " + y + ") rotate(" + a + ")", p("M-4.500 6V-8Q-4-14 0-14 4-14 4.500-8V6z", "#f6c53a", 'stroke="#7a4a12" stroke-width="1.400"') + S("M-1.500-11V4M1.500-11V4", "#c9881c", 1, 'stroke-dasharray="1.800 1.200" stroke-linecap="butt"') + p("M0 10Q-8 7-7-3-2 1 0 4 2 1 7-3 8 7 0 10z", "#8fb04a", 'stroke="#3f6a2c" stroke-width="1.300" stroke-linejoin="round"')); }
      o += mazorca(41, 95, -46) + mazorca(56, 90, -8) + mazorca(67, 92, 18) + mazorca(49, 92, -26) + mazorca(61, 94.500, 4);
      o += S("M93 50L84 97", "#5a2f1c", 2.600) + p("M30 92Q36 98 46 98H84Q92 98 98 91 97 105 86 107H42Q32 105 30 92z", "#7c4426") + p("M30 92Q36 98 46 98H84Q92 98 98 91L97 95Q92 101 84 101H46Q35 101 31 96z", "#a9673a");
      o += p("M78 98L77 85H88L87 98H83.500L82.800 90 81.500 98z", "#8a4a2c") + p("M75 88L77 70Q83 66 89 70L91 88Q83 91 75 88z", "#fffaf0") + S("M76 84Q83 87 90 84", "#c23a2e", 2.200) + S("M78 73Q82 80 86 79M88 73Q92 72 88 66", "#8a4a2c", 3.600) + C(83, 62, 5.200, "#8a4a2c") + p("M77.500 64Q76 55 83 55.500 90 56 88.500 63 85 59 80 60 79.500 65 77.500 64z", "#1f1416");
      return o;
    }
  };

  L[42] = {
    que: "Dos manos sostienen un quipu, hilos con nudos", tono: "#a04436",
    dibujo: function (K) {
      var R = K.R, p = K.p, o = R(0, 0, 120, 120, "#5e2228"), i, j, y, x, h, t, C = K.C, N = "#3a1218";
      // un tejido de fondo, con su guarda de cuadros
      for (i = 0; i < 12; i++) o += R(i * 10, 0, 5, 120, "#6a272d");
      o += R(0, 2, 120, 21, "#2a1018");
      for (i = 0; i < 7; i++) o += G("translate(" + (6.5 + i * 16) + " 5)", R(0, 0, 14, 15, ["#e0a13a", "#2f7a78", "#f6e3bd", "#b5432c"][i % 4]) + (i % 2 ? p("M7 2.500L12 7.500 7 12.500 2 7.500z", "#f6e3bd") + R(5.500, 6, 3, 3, "#2a1018") : p("M2 13V9H5V6H8V3H12V13z", "#5e2228")));
      var c = ["#f6e3bd", "#d98a3a", "#f6e3bd", "#4fa3a0", "#f6e3bd", "#e8b64a", "#d9694a", "#f6e3bd", "#4fa3a0", "#d98a3a", "#f6e3bd"], lar = [44, 60, 52, 66, 62, 70, 58, 68, 56, 60, 42];
      // en cada hilo, las decenas arriba y las unidades abajo
      var d = [[2, 3], [1, 4], [3, 2], [2, 5], [1, 3], [4, 2], [2, 4], [1, 5], [3, 3], [2, 2], [1, 3]];
      for (i = 0; i < 11; i++) {
        x = 26 + i * 6.8; t = i / 10; y = 37 + 26 * t * (1 - t); h = lar[i];
        o += S("M" + x.toFixed(1) + " " + y.toFixed(1) + "q" + (i % 2 ? 2 : -2) + " " + h / 2 + " 0 " + h, N, 5.4) + S("M" + x.toFixed(1) + " " + y.toFixed(1) + "q" + (i % 2 ? 2 : -2) + " " + h / 2 + " 0 " + h, c[i], 2.8);
        t = i % 2 ? 0.8 : -0.8;
        for (j = 0; j < Math.min(3, d[i][0]); j++) o += C((x + t).toFixed(1), (y + 14 + j * 6.5).toFixed(1), 2.7, c[i]);
        // el nudo largo de las unidades: tantas vueltas como el número
        if (h > 50) o += G("translate(" + (x + t).toFixed(1) + " " + (y + 38).toFixed(1) + ")", R(-3, 0, 6, d[i][1] * 2.6 + 2, c[i], 'rx="2.600"') + K.rueda(0, d[i][1], function (a, u, w, q) { return S("M-2.500 " + (q * 2.6 + 3) + "L2.500 " + (q * 2.6 + 1.2), N, 1); }));
      }
      // el hilo principal
      o += S("M8 36Q60 52 112 36", N, 9) + S("M8 36Q60 52 112 36", "#f6e3bd", 5.6) + S("M8 36Q60 52 112 36", "#b5532a", 5.6, 'stroke-dasharray="2 7" stroke-linecap="butt"');
      // las manos
      function mano() {
        var P = "#a5623c", Q = "#7c4226";
        return p("M-22-26L-4-14Q6-12 8-5L9 4Q9 9 5 9L-2 12Q-8 12-11 6L-26-4z", P, 'stroke="' + N + '" stroke-width="2" stroke-linejoin="round"') + S("M8-4Q10 2 7 7M3-1Q5 5 2 10M-2 1Q0 7-3 11", Q, 1.8) + p("M-9-12Q0-16 8-11 12-8 8-5 2-8-4-6z", P, 'stroke="' + N + '" stroke-width="2" stroke-linejoin="round"') + p("M-36-38L-14-24-20 0-42-12z", "#e8b64a", 'stroke="' + N + '" stroke-width="2" stroke-linejoin="round"') + S("M-19-25L-25-4", "#2f7a78", 3.4);
      }
      return o + G("translate(28 39)", mano()) + G("translate(92 39) scale(-1 1)", mano());
    }
  };

  L[43] = {
    que: "La jirafa de Bengala, pintada en seda", tono: "#7d4480",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, o = R(0, 0, 120, 120, "#4a2350"), i, j, r = K.azar(43), x, y, n = "#4a2413";
      for (i = 0; i < 7; i++) for (j = 0; j < 7; j++) o += G("translate(" + (i * 20 + (j % 2 ? 10 : 0)) + " " + j * 19 + ")", S("M-5 1Q-5-4 0-4 5-4 5 1M-2 2Q-2-1 0-1 2-1 2 2", "#6b3a72", 2));
      // el rollo de seda
      o += R(17, 6, 86, 108, "#c9973c") + R(21, 6, 78, 108, "#2f6d6a") + R(26, 6, 68, 108, "#f4e2b8") + R(26, 96, 68, 18, "#dcc48e") + p("M26 96Q46 92 62 95T94 94V99H26z", "#dcc48e");
      var cu = "M31 27Q28 23 33 20L42 13Q49 9 53 15L77 51Q92 53 95 63L96 78 92 103H86.500L86 80Q76 84 67 80L66 103H60.500L58 76Q53 66 55 56L45 26 38 30Q33 32 31 27z";
      o += '<g transform="translate(5.500 9) scale(.91)">';
      // las patas de atrás
      o += p("M62 78L70 76 73 103H68.500zM79 78L87 74 82 88 83 103H78.500z", "#b98a52");
      o += S("M95 64Q101 74 98 84", "#b98a52", 2.4) + p("M96.500 82L100 83 99 92 95 90z", n);
      o += '<clipPath id="l43-a"><path d="' + cu + '"/></clipPath>' + p(cu, "#fbedc8", 'stroke="' + n + '" stroke-width="2.400" stroke-linejoin="round"') + '<g clip-path="url(#l43-a)">';
      for (j = 0; j < 9; j++) for (i = 0; i < 8; i++) {
        x = 42 + i * 8.6 + (j % 2 ? 4.3 : 0) + (r() - 0.5) * 1.6; y = 24 + j * 7.4 + (r() - 0.5) * 1.6;
        o += p("M" + (x - 3.4).toFixed(1) + " " + (y - 1.8).toFixed(1) + "l3.500-1.700 3.300 1.800 0 3.400-3.500 1.700-3.400-1.800z", "#a8552a", 'stroke="#a8552a" stroke-width="1" stroke-linejoin="round"');
      }
      o += "</g>" + S("M54 17L77 50", "#8a3f20", 2.600, 'stroke-dasharray="3 1.500" stroke-linecap="butt"');
      // la cabeza, con sus dos cuernitos
      o += p("M32 27Q29 23 33.500 20.500L42 14Q49 10 52 16 53 22 46 25L38 29.500Q34 31 32 27z", "#e9c68c") + S("M44 13L42 6M49 12L49 5", n, 2.400) + C(42, 6, 1.900, n) + C(49, 5, 1.900, n) + p("M51 15L60 13 55 20z", "#e9c68c", 'stroke="' + n + '" stroke-width="1.600" stroke-linejoin="round"') + C(43, 18, 1.900, n) + C(34, 24.500, 1.100, n);
      // el cuidador, con la rienda roja
      o += S("M39 29.500L46 23M36 30Q40 50 51 66", "#c8342c", 2);
      o += p("M31 101L33 68Q34 62 40 62 46 62 47 68L51 101Q41 104 31 101z", "#c8342c", 'stroke="' + n + '" stroke-width="1.800" stroke-linejoin="round"') + p("M34 66Q42 63 50 63L51 70Q43 71 37 77z", "#a3241f", 'stroke="' + n + '" stroke-width="1.500" stroke-linejoin="round"') + C(51, 67, 2.800, "#e9bf94") + C(42.500, 57, 1, n) + R(32.300, 80, 16.500, 3.400, "#e8b64a") + C(40, 56, 5.600, "#e9bf94") + p("M33.500 55Q33 47 40 47.500 47 47 46.500 55 40 52 33.500 55z", "#241a2a") + R(30, 52.500, 20, 2.600, "#241a2a", 'rx="1.300"') + p("M34 101H40V104H33zM43 101H49L50 104H43z", "#241a2a") + "</g>";
      // las varillas del rollo
      return o + R(12, 3, 96, 6, "#7a2f22", 'rx="3"') + R(12, 111, 96, 6, "#7a2f22", 'rx="3"');
    }
  };

  L[44] = {
    que: "Un plato de Iznik, con tulipanes y claveles", tono: "#2c5ca8",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, o = R(0, 0, 120, 120, "#123a63"), A = "#1f4fa0", r = "#cf3a26", v = "#2f8a6a", n = "#142447";
      // el borde de olas y el plato
      o += C(60, 61.500, 55, "#0b2542") + C(60, 60, 54, "#fbf8ee") + C(60, 60, 54, "none", 'stroke="' + A + '" stroke-width="2.400"');
      o += G("translate(60 60)", K.rueda(47.5, 18, function (a, x, y, i) { return G("translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (a * 57.296 + 90).toFixed(0) + ")", i % 3 ? S("M-7 4Q-6-4 0-4 5-3 3 1 0 3-1 0", A, 2) : E(0, 0, 4.5, 3, "#3fa7a5") + C(0, 0, 1.3, r)); }));
      o += C(60, 60, 41, "#fbf8ee", 'stroke="' + A + '" stroke-width="2.400"');
      // los tallos salen de una mata
      o += S("M60 94Q59 70 60 44M58 94Q48 76 40 56M62 94Q72 76 82 56M57 94Q40 88 32 76M63 94Q80 88 88 76", v, 2.2);
      function tul(x, y, a, s) { return G("translate(" + x + " " + y + ") rotate(" + a + ") scale(" + s + ")", p("M0 2Q-10 0-9-10-8-17-4-22-2-16 0-24 2-16 4-22 8-17 9-10 10 0 0 2z", r, 'stroke="' + n + '" stroke-width="1.700" stroke-linejoin="round"') + S("M-3-16Q-5-7 0 0M3-16Q5-7 0 0", "#fbf8ee", 1.600)); }
      function cla(x, y, a, s) { return G("translate(" + x + " " + y + ") rotate(" + a + ") scale(" + s + ")", p("M0 0L-13-8-10-10-11-14-7-13.500-6-18-2.500-15 0-19 2.500-15 6-18 7-13.500 11-14 10-10 13-8z", A, 'stroke="' + n + '" stroke-width="1.600" stroke-linejoin="round"') + S("M-6-10L-2-4M0-12V-4M6-10L2-4", "#fbf8ee", 1.600) + p("M-4-2H4L2 5H-2z", v, 'stroke="' + n + '" stroke-width="1.200"')); }
      // las hojas largas, dentadas, en curva
      o += p("M60 95Q34 88 29 60 27 46 34 34 35 42 38 46 36 50 41 54 39 60 45 64 44 70 51 74 51 82 60 95z", "#3fa7a5", 'stroke="' + n + '" stroke-width="1.700" stroke-linejoin="round"') + S("M57 91Q36 76 33 44", "#fbf8ee", 1.600);
      o += p("M60 95Q72 92 78 80 82 72 90 70 82 84 84 88 74 88 60 95z", v, 'stroke="' + n + '" stroke-width="1.700" stroke-linejoin="round"');
      o += tul(60, 46, 0, 1.05) + tul(83, 57, 24, 0.95) + cla(46, 63, -14, 0.85) + cla(71, 74, 22, 0.85) + C(45, 36, 3, r) + C(75, 30, 3, A);
      return o + p("M50 96Q52 88 56 92 60 84 64 92 68 88 70 96 60 99 50 96z", v, 'stroke="' + n + '" stroke-width="1.700" stroke-linejoin="round"');
    }
  };

  L[45] = {
    que: "Una letra de metal y su huella en el papel", tono: "#96552c",
    dibujo: function (K) {
      var R = K.R, p = K.p, i, n = "#1c1512", o = R(0, 0, 120, 120, "#7a3b22");
      // la mesa de madera
      o += S("M0 22H120M0 52H120M0 84H120M0 108H120", "#63301c", 2.4) + S("M10 36Q30 32 46 36M76 98Q96 94 112 98", "#8f4a2c", 2);
      // una B gótica, hecha de trazos de pluma
      var B = "M-15-20L-9-24-3-20V-3L4-7V-15L-1-18 6-24 14-18V-8L8-3 15 2V14L4 24-4 19-10 24-16 19-11 15V-16zM-3 2V14L3 18 7 14V3L3-1z";
      function letra(t, c) { return G(t, p(B, c, 'fill-rule="evenodd"')); }
      // el papel, con la letra al derecho
      o += G("rotate(7 82 46)", R(50, 1, 62, 92, "#4a2013", 'opacity=".5"') + R(47, -2, 62, 92, "#f8ecd0") + letra("translate(76 37) scale(1.050)", n) + S("M70 70H101M76 78H101", "#b9a582", 3) + R(88, 82.500, 13, 5, "#c23a2e"));
      // el tipo de plomo: un prisma largo, con la letra en relieve y al revés
      o += p("M14 48L56 48 84 84V120H42L14 90z", "#33221c", 'opacity=".45" transform="translate(5 6)"');
      o += p("M56 48L90 82V126L56 92z", "#5d6875") + p("M12 92H56L90 126H46z", "#434c58") + p("M12 48H56V92H12z", "#a9b4c0") + p("M12 48H56V51H15V92H12z", "#dfe6ec") + S("M66 64V99", "#434c58", 4);
      return o + letra("translate(35.500 71.500) scale(-.88 .88)", "#69747f") + letra("translate(33.500 69.500) scale(-.88 .88)", n);
    }
  };

  L[46] = {
    que: "Tres barcos, vistos detrás de una hamaca", tono: "#bf5a3c",
    dibujo: function (K) {
      var R = K.R, p = K.p, i, t, x, y, n = "#3a1a2c", o = R(0, 0, 120, 120, "#f58a5c") + R(0, 18, 120, 50, "#f9a868") + R(0, 34, 120, 40, "#fcc987") + R(0, 47, 120, 20, "#fee3ae");
      // el mar y los tres barcos
      o += R(0, 60, 120, 40, "#2f7f93") + R(0, 60, 120, 4, "#6cb3b4") + S("M30 72H46M70 70H92M44 82H60", "#6cb3b4", 2);
      function barco(x, s, nao) {
        return G("translate(" + x + " 61) scale(" + s + ")", p("M-15-6L-13 2H11L16-9 9-9 8-5-8-5-8-7z", n) + S("M-1-5V-28M8-8V-22" + (nao ? "M-10-6V-20" : ""), n, 1.5) + p("M-8-25H6Q9-16 6-9H-8Q-4-17-8-25z", "#fffaf0") + p("M8-22L14-11 7-12z", "#fffaf0") + (nao ? p("M-14-18H-7Q-5-13-7-9H-14Q-12-13-14-18z", "#fffaf0") + S("M-1-28l6 1.500", "#c23a2e", 2) : ""));
      }
      o += barco(61, 0.85, true) + barco(38, 0.55) + barco(82, 0.55);
      // la playa
      o += p("M0 98Q40 90 70 94T120 92V120H0z", "#f3d9a4") + p("M0 106Q50 99 120 104V120H0z", "#dfbb7e");
      // los troncos y las hojas de palma
      o += p("M-2 0H12Q9 60 15 112H0z", "#5c2f34") + p("M108 0H122V112H105Q111 60 108 0z", "#5c2f34") + S("M3 20L10 22M3 44L10 46M5 70L12 72M5 92L13 94M110 24L118 22M111 52L118 50M109 78L118 76", "#8a4d47", 2.2);
      o += p("M-4-6Q30-2 46 26 34 22 31 16 30 24 33 30 22 24 20 15 17 24 18 30 8 22 4 8zM124-6Q92-4 76 20 88 18 91 12 91 20 88 27 99 20 102 11 104 20 102 27 112 20 118 8z", "#2c5a46");
      // la hamaca vacía
      var A = "M10 44Q60 104 110 44", Z = "M10 44Q60 150 110 44";
      o += E(60, 110, 34, 5, "#c79d62") + p("M10 44Q60 150 110 44Q60 104 10 44z", "#fff1d2");
      for (i = 1; i < 5; i++) o += S("M10 44Q60 " + (104 + i * 9.2) + " 110 44", i % 2 ? "#c8452f" : "#2f7f93", i % 2 ? 3 : 1.8);
      for (i = 1; i < 14; i++) { t = i / 14; x = 2 * t * (1 - t) * 60 + (1 - t) * (1 - t) * 10 + t * t * 110; o += S("M" + x.toFixed(1) + " " + (44 + 120 * t * (1 - t)).toFixed(1) + "V" + (44 + 212 * t * (1 - t)).toFixed(1), "#e0b982", 1.3); }
      return o + S(A, "#b98a5c", 2.6) + S(Z, "#b98a5c", 2.6) + S("M-2 38L13 40M-2 42L13 44M-2 46L13 48M122 38L107 40M122 42L107 44M122 46L107 48", "#f3d9a4", 2.600);
    }
  };

  L[47] = {
    que: "Malintzin pasa las palabras de un lado al otro", tono: "#b0335a",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#2c1414", b = 'stroke="' + n + '" stroke-width="2" stroke-linejoin="round"', P = "#c07a4c", o = R(0, 0, 120, 120, "#f0dfb8"), i;
      o += p("M0 96H120V120H0z", "#c9a25e") + S("M0 96H120", n, 2);
      // a la izquierda, un señor mexica con su diadema; a la derecha, un español de barba
      o += '<g transform="translate(0 9)">' + p("M-4 120V74Q10 62 22 76L27 120z", "#2f8f8c", b) + p("M4 50H18Q22 56 21 60L25 65 21 67Q21 74 14 75H4z", P, b) + p("M2 74V48Q12 42 21 50L12 54V64L10 76z", n) + p("M2 50L22 52 23 37 14 44z", "#3fb0b0", b) + C(17, 59, 1.500, n);
      o += p("M124 120V74Q110 64 98 76L93 120z", "#3b3f63", b) + p("M116 50H102Q98 56 99 60L95 65 99 67Q99 74 106 75H116z", "#edc49c", b) + p("M99 65Q97 80 106 82 116 80 118 62L110 62 106 68z", "#7a3a1e", b) + p("M92 53Q106 47 124 52V46H118Q116 34 106 36 101 38 101 47L93 49z", "#1f2038", b) + S("M112 38Q118 28 124 32", "#c8342c", 3.6) + C(103, 58, 1.500, n) + "</g>";
      // ella, con el huipil
      o += '<g transform="translate(3 9) scale(.95)">';
      o += p("M42 120L44 100H76L78 120z", "#b0335a", b) + S("M45 109H75", "#f2bd45", 3);
      o += p("M43 76L24 84 26 90 46 88zM77 76L96 84 94 90 74 88z", P, b) + p("M25 84L16 80 15 83 21 86 15 88 17 91 26 90zM95 84L104 80 105 83 99 86 105 88 103 91 94 90z", P, b);
      o += p("M49 66H71Q82 68 84 80L77 90 79 110H41L43 90 36 80Q38 68 49 66z", "#fffaf0", b) + R(52, 70, 16, 13, "#c8342c", b) + S("M56 76.500H64", "#f2bd45", 3) + S("M43 103H77", "#c8342c", 3) + S("M46 97l4-3 4 3 4-3 4 3 4-3 4 3 4-3", "#2f8f8c", 1.800);
      // el pelo suelto y la cara
      o += p("M42 74Q40 30 60 29 80 30 78 74L69 76V46H51V76z", n) + p("M55 58H65V68Q60 73 55 68z", "#a5623c") + p("M49 44Q60 36 71 44V54Q69 65 60 66 51 65 49 54z", P) + p("M48 50Q47 36 60 35 73 36 72 50 68 42 60 40 52 42 48 50z", n);
      o += S("M53 48Q56 46 58 48M62 48Q64 46 67 48", n, 1.800) + C(56, 51, 1.600, n) + C(64, 51, 1.600, n) + S("M60 51L59 56H61", "#8a4a2c", 1.500) + p("M56 60Q60 57.500 64 60 60 64.500 56 60z", "#8f2a30") + "</g>";
      // las volutas de la palabra, que salen de cada boca: una por lengua
      function voz(d, c) { return S(d, n, 8) + S(d, c, 4.600); }
      return o + voz("M27 73Q37 69 37 52 37 29 25 27 13 26 14 36 17 43 24 38", "#2f8f8c") + voz("M93 73Q83 69 83 52 83 29 95 27 107 26 106 36 103 43 96 38", "#c8342c");
    }
  };

  L[48] = {
    que: "Atahualpa señala hasta dónde llenar de oro", tono: "#a57a1a",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#241a22", o = R(0, 0, 120, 120, "#2e2836"), i, j, w = [[0, 30, 58, 84, 130], [-10, 18, 44, 76, 104, 130], [0, 32, 62, 90, 130], [-10, 20, 50, 78, 106, 130], [0, 34, 60, 92, 130], [-10, 16, 46, 74, 102, 130]];
      // el muro de piedra, sin mortero
      for (i = 0; i < 6; i++) for (j = 0; j < w[i].length - 1; j++) o += R(w[i][j] + 1, i * 20 + 1, w[i][j + 1] - w[i][j] - 2, 18, ["#6f6676", "#7b7180", "#665d6e"][(i + j * 2) % 3], 'rx="3.500"') + R(w[i][j] + 4, i * 20 + 2.500, w[i][j + 1] - w[i][j] - 9, 2, "#8f8593", 'rx="1"');
      // el nicho, más ancho abajo
      o += p("M78 44H104L108 88H74z", "#8f8593") + p("M81 47H101L104.500 88H77.500z", "#2e2836");
      // la raya
      o += S("M-4 27L124 25", "#fffaf0", 4);
      // el oro que entra
      o += p("M58 120Q62 98 78 100 84 88 96 94 110 88 124 98V120z", "#a86f12");
      function vaso(x, y, a, s) { return G("translate(" + x + " " + y + ") rotate(" + a + ") scale(" + s + ")", p("M-10-18H10L7 14H-7z", "#f2bd35", 'stroke="#6a4208" stroke-width="2" stroke-linejoin="round"') + E(0, -18, 10, 3, "#8a5a0c") + R(-8.500, -7, 17, 6, "#c98a1b") + S("M-5-12L-4 10", "#ffe9a0", 2)); }
      o += vaso(91, 74, 0, 0.9) + vaso(108, 102, 18, 0.9) + C(68, 110, 9, "#e0a42a", 'stroke="#6a4208" stroke-width="2"') + C(68, 110, 3, "#a86f12");
      o += G("translate(86 104) rotate(-24)", p("M0-16Q8-10 7 4 6 14 0 16-6 14-7 4-8-10 0-16z", "#f2bd35", 'stroke="#6a4208" stroke-width="2"') + S("M-3-9V11M0-12V13M3-9V11M-6-3H6M-7 3H7M-6 9H6", "#b97c14", 1.300));
      // el brazo y la mano, que llega a la raya
      var P = "#a8643c", Q = "#7a4022", b = 'stroke="' + n + '" stroke-width="2.200" stroke-linejoin="round"';
      o += p("M12 124L29 66H49L46 124z", P, b) + p("M12 124L29 66H35L24 124z", "#c07e52");
      o += p("M30 68Q25 58 24 50L15 43Q12 38 17 37L26 42 25 24Q25 20 28.500 20 32 20 32.500 24L33 19Q33 14 37 14 40.500 14 41 19L42 22Q42 17 45.500 17.500 49 18 49 22L49 27Q50 24 53 25 56 26 55.500 30L54 48Q53 59 49 68z", P, b) + S("M32.500 24L33.500 40M41 20V39M49 26L48 41", Q, 1.800) + S("M28.500 22V25M37 16.500V20M45.500 20V23M53 27.500V30", "#e0aa80", 3) + S("M34 46l2-2M41 44l2-1M47 46l2-1", Q, 1.600);
      o += p("M27 64L50 65 49 82 23 80z", "#f2bd35", b) + S("M28 70L48 71M26 76L48 77", "#a86f12", 1.800);
      // la túnica, con su guarda de tocapu
      o += p("M-4 124V96L14 92 50 106 54 124z", "#b0332c", b);
      for (i = 0; i < 4; i++) o += G("translate(" + (14 + i * 9) + " " + (96 + i * 3.5) + ") rotate(21)", R(0, 0, 8, 8, ["#f2bd35", "#fffaf0", "#2f7a78", "#f2bd35"][i], 'stroke="' + n + '" stroke-width="1.200"') + R(2.500, 2.500, 3, 3, n));
      return o;
    }
  };

  L[49] = {
    que: "Una vaca en la milpa de una casa vacía", tono: "#63802e",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#33201a", o = R(0, 0, 120, 120, "#cfd6c8") + R(0, 24, 120, 40, "#e6dfc0"), i;
      o += p("M0 60Q20 36 44 48T86 40 120 52V80H0z", "#9db08a") + p("M0 70Q50 60 120 68V120H0z", "#7f9a3f") + p("M0 96Q50 88 120 94V120H0z", "#55722a");
      // la casa: adobe, paja con un agujero, la puerta oscura
      o += R(12, 50, 46, 34, "#d9a873") + R(12, 50, 46, 5, "#a8764a") + p("M44 84L58 84V58L50 66z", "#c08f5c") + R(22, 58, 13, 26, "#2a1a1c") + p("M22 58L16 61V86L22 84z", "#7a4a2c");
      o += p("M4 54Q16 34 24 22H48Q56 36 66 54 36 60 4 54z", "#b98a3c") + p("M24 22H48L50 26H22z", "#8f6526") + S("M16 40L12 54M26 30L22 55M36 28V56M52 42L57 54", "#8f6526", 1.800) + p("M35 31L46 29 45 35 50 40 42 43 36 38z", "#2a1a1c") + S("M40 31L42 42M35 37L47 34", "#8f6526", 1.600);
      // las enredaderas
      o += S("M10 86Q16 76 12 66", "#3f6a2c", 2.400);
      [[13, 78], [10, 70], [13, 64]].forEach(function (m) { o += E(m[0], m[1], 3.400, 2.600, "#5f8f3a"); });
      // el maíz
      function mata(x, y, s, e) { return G("translate(" + x + " " + y + ") scale(" + s + ")", S("M0 0Q1-16 " + (e || 0) + "-32", "#3f6a2c", 2.800) + S("M0-6Q-5-19-14-11M0-6Q5-19 14-11M0-16Q-5-29-12-21M0-16Q5-29 12-21", "#8fb04a", 3) + p("M1-14Q7-20 5-27 0-22 1-14z", "#f2c142") + S("M" + (e || 0) + "-32l-3-5M" + (e || 0) + "-32v-6M" + (e || 0) + "-32l3-5", "#d9b45a", 1.600)); }
      o += mata(108, 90, 1) + mata(98, 84, 0.8);
      // la vaca, de cuernos largos
      o += p("M58 98V76H64V98zM96 98L98 72H104L102 98z", "#6d2f1c");
      o += p("M46 74Q48 60 62 60L96 60Q108 62 108 74L106 100H99L97 84Q84 88 72 84L70 102H63L61 84Q50 86 46 74z", "#a34a26", 'stroke="' + n + '" stroke-width="2" stroke-linejoin="round"') + p("M76 61H92Q90 74 82 75 74 72 76 61zM63 88H70L69 97H63.500z", "#fff3dc") + R(63, 99, 7, 4, n) + R(99, 97, 7, 4, n) + S("M107 68Q114 76 111 88", n, 2.400) + p("M109 86L113 86 113 95 109 94z", n);
      o += S("M44 68Q32 66 32 54M56 66Q62 60 60 50", n, 5) + S("M44 68Q32 66 32 54M56 66Q62 60 60 50", "#fff3dc", 2.800);
      o += p("M42 68Q50 62 58 68L57 78 52 91Q46 95 41 90L41 78z", "#a34a26", 'stroke="' + n + '" stroke-width="2" stroke-linejoin="round"') + p("M47 66H52L51 84H46z", "#fff3dc") + p("M41 85Q46 82 54 86L52 91Q46 95 41 90z", "#e0a890", 'stroke="' + n + '" stroke-width="1.600"') + p("M58 69L67 67 64 74 57 74zM42 69L34 72 36 77 41 75z", "#6d2f1c") + C(44, 76, 1.700, n) + C(54, 76, 1.700, n);
      return o + mata(28, 112, 0.95, -3) + mata(44, 118, 0.85, 4) + S("M42 91L34 94 26 90", "#8fb04a", 3) + mata(80, 120, 0.7);
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
