/*
 * Estación 9, del Río de la Plata a la Argentina (semanas 81-89).
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  function E(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (e || "") + "/>"; }
  // lo mismo de los dos lados del eje x = 60
  function dos(s) { return s + g("translate(120 0) scale(-1 1)", s); }

  L[81] = {
    que: "Una urna de Santa María, con cara que llora", tono: "#a8502c",
    dibujo: function (K) {
      var R = K.R, p = K.p, n = "#2a1712", cr = "#f6e6c2", ro = "#b5432c", i, j, q, o = R(0, 0, 120, 120, "#7cc0c4");
      // los cerros del valle y los cardones
      o += p("M0 62L16 40 30 54 46 34 74 58 92 36 108 52 120 44V120H0z", "#c8704a") + p("M0 78L18 60 40 76 66 62 96 78 120 62V120H0z", "#a44d36") + p("M0 94Q60 84 120 94V120H0z", "#e0a95a");
      function cardon(x, y, s) { return g("translate(" + x + " " + y + ") scale(" + s + ")", S("M0 0V-34M0-10H-8V-22M0-14H8V-27", "#22533f", 6.4) + S("M-1-2V-32", "#4c8a5c", 1.6)); }
      o += cardon(17, 96, 1) + cardon(104, 97, 1.1) + E(60, 110, 30, 5, "#a8702f");
      // la urna
      var f = "M35 13H85C82 20 79 28 79 38 79 46 80 51 82 55 92 62 95 72 90 83 85 93 76 101 72 110H48C44 101 35 93 30 83 25 72 28 62 38 55 40 51 41 46 41 38 41 28 38 20 35 13z";
      q = R(20, 8, 80, 104, cr) + R(20, 104, 80, 10, ro) + R(20, 102, 80, 2.4, n) + S("M30 93H90", n, 2.4) + S("M45 97.5H75", n, 2, 'stroke-dasharray="0.1 5"');
      // el cuello: los damero de los costados y la cara
      for (i = 0; i < 7; i++) for (j = 0; j < 2; j++) if ((i + j) % 2) q += R(37.5 + j * 5, 20 + i * 5, 5, 5, n) + R(72.5 + j * 5, 20 + i * 5, 5, 5, n);
      q += R(20, 8, 80, 9, ro) + R(20, 17, 80, 2.6, n) + S("M28 56.5H92", n, 3);
      q += dos(S("M28 62Q30 60 34 60", n, 2) + S("M33 77V63.5H53V74H40V69H47", n, 3) + S("M60 60V72", ro, 3));
      o += '<clipPath id="l81-a"><path d="' + f + '"/></clipPath><g clip-path="url(#l81-a)">' + q + p("M78 8H100V112H70Q86 94 88 78 88 64 76 56 74 30 78 8z", "#5c2a1c", 'opacity=".2"') + "</g>" + p(f, "none", 'stroke="' + n + '" stroke-width="2.6" stroke-linejoin="round"');
      // cejas y nariz en relieve, ojos, lágrimas y boca
      o += dos(S("M47 29Q53 24 60 29V39", n, 5.6) + p("M47.5 35Q52 31 57 36 52 40 47.5 35z", "#fffaf0", 'stroke="' + n + '" stroke-width="1.8"') + S("M49.5 35.5H55", n, 1.8) + S("M50 40V52M54 41V47", ro, 2.2)) + dos(S("M48 28.5Q54 25 60 29.5V39", "#e8c98a", 2.4));
      o += E(60, 48, 5, 3, n) + S("M57.5 48H62.5", "#fffaf0", 1.6);
      // los brazos, que sostienen un cuenquito
      o += dos(S("M31 74Q34 88 52 84", n, 6.6) + S("M31 74Q34 88 52 84", "#e8c98a", 3.4)) + p("M50 78H70Q69 89 60 89T50 78z", "#d9923c", 'stroke="' + n + '" stroke-width="2.2" stroke-linejoin="round"') + S("M54 83.5H66", n, 1.6, 'stroke-dasharray="0.1 3.9"') + E(60, 78, 10, 2.6, n);
      return o;
    }
  };

  L[82] = {
    que: "Un cuero estaqueado y un barco de noche", tono: "#4f7f5a",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#14202b", i, o = R(0, 0, 120, 120, "#24406b") + C(88, 20, 9, "#f8ecc4") + C(88, 20, 15, "#f8ecc4", 'opacity=".16"');
      // el río y el barco que no tendría que estar
      o += R(0, 33, 120, 16, "#4c7ba0") + S("M78 38H98M74 42H92M82 46H100M8 42H20M4 38H12", "#c9dfe0", 1.5);
      o += g("translate(-7 1)", p("M24 31H62L57 39H30z", n) + S("M34 32V9M49 32V6M60 31L70 24", n, 2) + p("M26 14H42L44 28H25zM41 10H57L60 28H45z", "#e6dcc0") + p("M28 20H43M42 17H58", "none", 'stroke="#a89a78" stroke-width="1.4"') + C(61, 30, 2, "#ffc24a") + C(61, 30, 4.5, "#ffc24a", 'opacity=".3"'));
      // el pasto
      o += p("M0 48Q30 44 60 47T120 46V120H0z", "#2f6a4c") + p("M0 66Q60 54 120 64V120H0z", "#3c7f55");
      for (i = 0; i < 11; i++) o += S("M" + (6 + (i * 37) % 110) + " " + (60 + (i * 23) % 54) + "l-2-5M" + (7 + (i * 37) % 110) + " " + (60 + (i * 23) % 54) + "l2-5", "#6fae6c", 1.5);
      // el cuero, estirado con estacas
      var f = "M53 49Q60 45 67 49L70 57Q80 56 86 51L95 56Q90 64 88 70 89 80 88 88 92 95 100 101L91 108Q82 101 74 100 66 101 63 104L60 116 57 104Q54 101 46 100 38 101 29 108L20 101Q28 95 32 88 31 80 32 70 30 64 25 56L34 51Q40 56 50 57z";
      var e = [[60, 46, 60, 42], [90, 53, 97, 47], [30, 53, 23, 47], [89, 72, 99, 71], [31, 72, 21, 71], [96, 104, 104, 108], [24, 104, 16, 108], [88, 87, 98, 87], [32, 87, 22, 87]];
      o += '<g transform="translate(0 3)">' + g("translate(2 3)", p(f, "#1f4a38"));
      o += '<clipPath id="l82-a"><path d="' + f + '"/></clipPath><g clip-path="url(#l82-a)">' + R(10, 40, 100, 80, "#f7ead0") + p("M50 40H84V58Q76 66 66 62T50 52zM20 66Q36 60 46 70T50 88 36 92 20 96zM68 74Q84 68 92 74V112H78Q66 104 70 92T68 74zM18 96H34V114H18zM22 48H34V60H22z", "#a8482c") + S("M60 52V104", "#7c3422", 1.4, 'opacity=".5"') + "</g>" + p(f, "none", 'stroke="#3a1a14" stroke-width="2.4" stroke-linejoin="round"');
      e.forEach(function (v) { o += S("M" + v[0] + " " + v[1] + "L" + v[2] + " " + v[3], "#f0d9a0", 1.6) + S("M" + v[2] + " " + (v[3] - 3) + "V" + (v[3] + 4), "#3a1a14", 4.6) + S("M" + v[2] + " " + (v[3] - 3) + "V" + (v[3] + 3), "#d09a5a", 2.4); });
      return o + "</g>";
    }
  };

  L[83] = {
    que: "Un liberto cruza los Andes en mula", tono: "#3b6fa6",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#1c1a2a", b = 'stroke="' + n + '" stroke-width="2" stroke-linejoin="round"', i, o = R(0, 0, 120, 120, "#9fd0e6");
      // la cordillera
      o += p("M-4 74L22 26 36 46 52 14 72 46 92 20 126 76V120H-4z", "#5d86b4") + p("M22 26L36 46 28 52 22 44 14 50 11 46zM52 14L72 46 62 42 54 50 46 40 37 44zM92 20L108 46 99 42 92 50 84 42 77 43z", "#ffffff") + p("M52 14L72 46 92 76H62L56 48zM92 20L126 76H104L96 48z", "#33568a", 'opacity=".45"');
      o += p("M-4 82Q30 66 64 76T126 66V120H-4z", "#dcebf2");
      // los que vienen atrás
      for (i = 0; i < 4; i++) o += g("translate(" + (12 + i * 9.5) + " " + (72 - i * 1.5) + ") scale(.62)", p("M-6-3H5L8-8 10-6 7 1V7H5V2H-4V7H-6z", "#33456e") + p("M-4-3L-1-12 3-3z", "#33456e") + C(-0.5, -13, 2.6, "#33456e"));
      o += p("M-4 104Q40 96 70 102T126 94V124H-4z", "#8a7f86") + p("M-4 110Q40 101 74 107T126 101V124H-4z", "#6b5f6c");
      // la mula
      var m = "#8a5a3c", d = "#6b4230";
      o += S("M40 82L37 94 39 105M78 80L82 92 79 104", d, 6) + S("M29 72Q23 78 25 92", n, 4);
      o += p("M28 74Q28 63 40 64L68 66Q76 62 82 50L84 42Q86 36 92 38L106 50Q109 54 105 57 100 58 94 54 92 62 88 72 86 84 76 86L42 87Q28 86 28 74z", m, b) + S("M34 82L30 94 32 106M70 84L72 96 69 107", m, 6.4) + S("M29 106.5H34M66.5 107.5H72M36.5 105H41M76.5 104H81", n, 4);
      o += p("M86 42Q80 30 82 22 89 28 91 38zM91 40Q90 28 95 22 98 32 95 41z", m, b) + C(95, 46, 1.7, n) + S("M104 51L102 53", n, 1.6) + S("M84 44Q80 58 72 65", n, 3.4) + S("M99 42L96 55M100 52Q82 60 66 58", "#c8433a", 2);
      // el jinete: poncho, fusil a la espalda, gorra
      o += S("M40 24L62 70", n, 4.4) + S("M40 24L46 37", "#cfd6de", 2) + S("M46 37L62 70", "#9c6238", 2.6);
      o += p("M54 66L60 84 58 90H68L66 82 64 64z", "#2c3f74", b);
      o += p("M46 40Q56 34 64 41L74 62Q60 72 42 68 34 66 36 60z", "#b8382f", b) + S("M40 60Q56 68 72 60M43 53Q56 59 69 53", "#f3c65a", 2.6) + S("M55 38L57 46 61 39", n, 1.8);
      o += p("M56 88H68Q72 90 71 94H56z", n) + C(69, 59, 3.8, "#6b3f2b", b);
      o += p("M49 24H67L68 29 72 34 68.5 36 69 39 66.5 40Q66 45 60 44L58 47H50L50 40Q47 32 49 24z", "#6b3f2b", b) + E(52.5, 33, 2.4, 3.4, "#8a5840") + S("M50 27V30", n, 3) + S("M63.5 29.5V32", n, 2.6) + S("M61 27L66 26.5", n, 1.6) + S("M65 39.5H68", n, 1.6);
      o += p("M46 26Q45 12 56 11 69 11 69 23L75 26.5H48z", "#2c3f74", b) + S("M47.5 23.5H69", "#e0483c", 3);
      // nieve que cae
      [[14, 20], [34, 12], [104, 14], [110, 78], [16, 56], [78, 12], [106, 64]].forEach(function (v) { o += C(v[0], v[1], 1.7, "#fff"); });
      return o;
    }
  };

  L[84] = {
    que: "Una porteña de espaldas, con peinetón y divisa", tono: "#b0343c",
    dibujo: function (K) {
      var R = K.R, p = K.p, n = "#2a1414", i, a, q = "", o = R(0, 0, 120, 120, "#efc9a8") + R(0, 78, 120, 42, "#dba586");
      // la pared y la reja
      for (i = 0; i < 5; i++) o += R(0, 12 + i * 16, 120, 1.4, "#e2b48f");
      // el peinetón de carey, calado
      var f = "M49 52C34 50 16 46 8 32 14 14 34 6 60 6S106 14 112 32C104 46 86 50 71 52z";
      o += p(f, "#7a3a14", 'stroke="' + n + '" stroke-width="2.6" stroke-linejoin="round"') + '<clipPath id="l84-a"><path d="' + f + '"/></clipPath><g clip-path="url(#l84-a)">';
      o += p("M49 52C36 49 24 45 17 33 24 20 40 14 60 14S96 20 103 33C96 45 84 49 71 52z", "#c9742a");
      for (i = 0; i < 9; i++) { a = (-80 + i * 20) * Math.PI / 180; q += g("translate(" + (60 + Math.sin(a) * 39).toFixed(1) + " " + (46 - Math.cos(a) * 25).toFixed(1) + ") rotate(" + (a * 57.3 * 0.8).toFixed(0) + ")", p("M0-6Q6-1 0 7-6-1 0-6z", "#ffe2b0")); }
      for (i = 0; i < 11; i++) { a = (-75 + i * 15) * Math.PI / 180; q += S("M60 56L" + (60 + Math.sin(a) * 27).toFixed(1) + " " + (52 - Math.cos(a) * 19).toFixed(1), "#7a3a14", 2); }
      o += q + "</g>" + S("M14 27Q28 11 60 10.5", "#f0ab5a", 2);
      // el vestido y el chal
      o += p("M50 82Q34 82 22 88 8 96 6 124H114Q112 96 98 88 86 82 70 82z", "#3c5a58", 'stroke="' + n + '" stroke-width="2.4"') + p("M44 84Q60 96 76 84L70 76H50z", "#e6b18c") + R(53, 66, 14, 18, "#e6b18c") + p("M53 74Q60 79 67 74V68H53z", "#b97a58");
      o += p("M43 84Q30 92 24 124H96Q90 92 77 84 62 98 43 84z", "#c4303a", 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"') + S("M50 92Q46 104 46 120M70 92Q74 104 74 120M60 95V120", "#8c1c2a", 2.2) + S("M43 85Q61 99 77 85", "#f6c25e", 2.4);
      // la cabeza, de atrás: rodete, rulos y la cinta punzó
      o += p("M43 58Q43 42 60 42T77 58Q77 72 60 75 43 72 43 58z", n) + S("M75 60Q80 63 78 69", n, 4.4) + K.C(60, 50, 9, "#4a2620") + S("M54 50Q60 43 66 50M55 54Q60 59 65 54", "#8a5644", 1.8) + S("M47 62Q52 70 60 71M73 62Q68 70 60 71", "#6b3c30", 1.6);
      o += S("M46 62L36 76M46 62L44 80", "#8c1c2a", 6.4) + S("M46 62L36 76M46 62L44 80", "#ee3b40", 4) + p("M46 60L34 52Q30 60 35 67zM46 60L54 51Q60 58 56 67z", "#ee3b40", 'stroke="#8c1c2a" stroke-width="1.8" stroke-linejoin="round"') + K.C(46, 60, 3.6, "#8c1c2a");
      return o;
    }
  };

  L[85] = {
    que: "La cruz que hablaba, vestida con un huipil", tono: "#2c7f62",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#10241f", i, o = R(0, 0, 120, 120, "#123a34");
      // la selva y la luz de las velas
      for (i = 0; i < 9; i++) o += g("translate(" + [8, 24, 2, 112, 98, 118, 40, 82, 60][i] + " " + [26, 8, 56, 26, 8, 56, 0, 0, -4][i] + ") rotate(" + [60, 20, 90, -60, -20, -90, 10, -10, 0][i] + ")", p("M0-16Q14 2 0 24-14 2 0-16z", i % 2 ? "#1f5f48" : "#2b7a55") + S("M0-12V20", "#123a34", 1.6));
      o += C(60, 66, 46, "#f2b54a", 'opacity=".2"') + C(60, 70, 34, "#f8cf70", 'opacity=".28"');
      o += p("M0 100Q60 92 120 100V120H0z", "#5a3320") + p("M22 98H98V112H22z", "#8a5230") + R(20, 95, 80, 5, "#b9743e");
      function flor(x, y, r, c) { return K.rueda(r, 5, function (a, u, w) { return C((x + u).toFixed(1), (y + w).toFixed(1), r * 0.8, c); }) + C(x, y, r * 0.7, "#ffd75e"); }
      // la cruz verde
      o += p("M54 7H66V33H108V45H66V98H54V45H12V33H54z", "#1f8f6e", 'stroke="' + n + '" stroke-width="2.6" stroke-linejoin="round"') + S("M58 11V34M16 37H26", "#6fd0a4", 2);
      // el huipil
      o += p("M30 32H50V42H70V32H90L94 62H80L84 92H36L40 62H26z", "#fffaf0", 'stroke="' + n + '" stroke-width="2.6" stroke-linejoin="round"') + S("M41 62L42 48M79 62L78 48", "#cdbfa8", 2);
      o += p("M44 32H50V42H70V32H76V49H44z", "#c8304a") + R(37.5, 80, 45, 8.5, "#c8304a") + S("M37 90.5H83", "#2f6fb0", 2);
      o += flor(47, 45.5, 2, "#fff") + flor(60, 45.5, 2, "#fff") + flor(73, 45.5, 2, "#fff") + flor(45, 84.2, 2.1, "#fff") + flor(55, 84.2, 2.1, "#f6a53a") + flor(65, 84.2, 2.1, "#fff") + flor(75, 84.2, 2.1, "#f6a53a") + flor(60, 65, 4.6, "#d8456a") + S("M52 70Q48 66 50 60M68 70Q72 66 70 60", "#2c8a5a", 2.6);
      // las cintas y las velas
      o += S("M18 45Q14 52 19 58T16 72", "#f0b03a", 3.2) + S("M102 45Q106 52 101 58T104 72", "#f0b03a", 3.2);
      [[28, 82], [92, 82], [18, 88], [102, 88]].forEach(function (v) { o += R(v[0] - 2.5, v[1], 5, 98 - v[1], "#fff1cc") + C(v[0], v[1] - 5, 7, "#ffcf5a", 'opacity=".35"') + p("M" + v[0] + " " + (v[1] - 10) + "q4.5 6 0 10-4.5-4 0-10z", "#ffe27a"); });
      return o;
    }
  };

  L[86] = {
    que: "Cándido López pinta con la mano izquierda", tono: "#8f6b33",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#22181a", i, o = R(0, 0, 120, 120, "#7a4a38") + p("M0 0H120V60L0 84z", "#8f5b42");
      // el cuadro, muy ancho, con el campamento
      o += S("M30 56L16 124M90 56L104 124", "#4c2c20", 5) + R(4, 15, 112, 48, n) + R(7, 18, 106, 42, "#d9a441") + R(10, 21, 100, 36, "#a8d3e0") + p("M10 34Q36 29 60 33T110 31V57H10z", "#7fa04a") + p("M10 46Q50 41 110 46V57H10z", "#a3b95c") + p("M10 34Q16 26 24 29 30 24 36 30 42 28 46 33zM80 32Q86 24 92 28 100 23 110 28V32z", "#33694a");
      for (i = 0; i < 6; i++) o += p("M" + (45 + i * 11) + " 40l5-7 5 7z", "#fffaf0", 'stroke="#55604a" stroke-width=".9"');
      for (i = 0; i < 9; i++) o += R(39 + i * 8, 44, 3, 5, "#2c4a86") + R(39 + i * 8, 49, 3, 3, "#fffaf0") + C(40.5 + i * 8, 42.5, 1.7, "#c8382f");
      // el pintor, de espaldas
      o += p("M32 126Q30 97 44 92 60 87 76 92 88 97 88 126z", "#2f3a52", 'stroke="' + n + '" stroke-width="2.4"') + S("M60 94V124", "#1d2436", 2);
      // el brazo izquierdo, con el pincel
      o += S("M42 101Q22 92 27 66", n, 15) + S("M42 101Q22 92 27 66", "#3b4866", 10.5) + S("M24 64H32", "#fffaf0", 6);
      o += S("M20 66L34 40", n, 4) + S("M20 66L32 44", "#e2b26a", 2.2) + S("M32 44L34 40", "#c8382f", 3.2) + p("M23 62Q20 54 26 51 33 50 34 55 34 61 31 63z", "#e3aa84", 'stroke="' + n + '" stroke-width="1.8"') + S("M28 52L33 55M27 56L33 58", "#a86a4c", 1.4);
      // la manga derecha, vacía
      o += p("M72 92Q88 91 92 102L90 112 77 110Q79 103 74 100z", "#7183ae", 'stroke="' + n + '" stroke-width="2.2" stroke-linejoin="round"') + S("M82 98Q81 103 85 106M87 101L86 106", "#4b5a82", 1.8) + E(83.5, 111, 7, 3, n, 'transform="rotate(8 83.5 111)"') + E(83.5, 111, 7, 3, "none", 'stroke="#a9b6d6" stroke-width="1.6" transform="rotate(8 83.5 111)"');
      // la cabeza
      o += g("translate(7 15) scale(.88)", R(54, 74, 12, 14, "#c98a66") + p("M47 88Q60 94 73 88L70 81H50z", "#fffaf0", 'stroke="' + n + '" stroke-width="1.8"') + p("M46 64Q44 48 60 48T74 64Q74 78 60 79 46 78 46 64z", "#3a231c", 'stroke="' + n + '" stroke-width="2"') + E(45, 66, 2.8, 4.2, "#e3aa84") + E(75, 66, 2.8, 4.2, "#e3aa84") + S("M52 56Q60 51 68 56M53 63Q60 59 67 63M54 71Q60 68 66 71", "#6b4534", 1.8));
      return o;
    }
  };

  L[87] = {
    que: "Una pizarra de escuela, con letras y un tren", tono: "#b0762a",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#26180f", t = "#f6f3e6", i, q, o = R(0, 0, 120, 120, "#6fa3b8");
      for (i = 0; i < 5; i++) o += R(0, i * 26 - 2, 120, 1.8, "#568aa2");
      // la pizarra con su marco de madera
      q = R(-45, -35, 90, 70, n, 'rx="5" opacity=".35" transform="translate(3 4)"') + R(-45, -35, 90, 70, "#c98a44", 'rx="5" stroke="' + n + '" stroke-width="2.4"') + S("M-40-31H30M-41-28V20", "#eab672", 2) + R(-37, -27, 74, 54, "#2c3b3c", 'stroke="' + n + '" stroke-width="2"');
      for (i = 0; i < 2; i++) q += S("M-34 " + (-5 + i * 24) + "H34", "#5b6d6c", 1.2);
      q += p("M-2 12Q12 4 30 12L24 22Q8 14-2 20z", "#4a5b5b", 'opacity=".45"');
      // A a, E e
      q += S("M-31-6L-24-23-17-6M-28.5-12H-19.5", t, 3) + S("M-4-14Q-12-18-12-10T-4-9M-4-16V-6", t, 2.8) + S("M17-23H7V-6H17M7-15H15", t, 3) + S("M23-11H32Q32-17 27.5-17T23-11 27-6 32-8", t, 2.8);
      // el tren de tiza
      q += '<g transform="translate(5 0.5) scale(1.1)">' + S("M-33 19H10M-28 13V3H-18V13H-4V6H-18M-28 13H-4M-7 6V-0.5M-10-0.5H-4M-4 13L1 16", t, 2) + C(-23, 16, 2.8, "none", 'stroke="' + t + '" stroke-width="1.8"') + C(-13, 16, 2.8, "none", 'stroke="' + t + '" stroke-width="1.8"') + C(-5, 16, 2.4, "none", 'stroke="' + t + '" stroke-width="1.8"');
      q += S("M-4-1.5Q0-4.5 4-1.5 8-3.5 11 0", t, 1.8) + "</g>";
      o += g("translate(58 52) rotate(-7)", q);
      // la mano del chico con el pizarrín
      o += S("M81 66L104 88", n, 6) + S("M81 66L104 88", "#d8dcd6", 3.4);
      o += p("M90 124L92 104Q84 98 84 88 84 80 90 77 95 74 99 79 106 78 109 84 116 88 114 98L122 106V124z", "#d99c74", 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"') + S("M85 88Q90 91 96 86M99 80Q104 86 98 92M109 85Q110 92 104 97", "#9c6244", 2);
      o += p("M86 110L124 98V124H84z", "#f4ead2", 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"');
      return o;
    }
  };

  L[88] = {
    que: "La zanja que cortó el camino de los toldos", tono: "#a3602f",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#2b1a24", i, o = '<linearGradient id="l88-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a86"/><stop offset=".55" stop-color="#e58a62"/><stop offset="1" stop-color="#f9cf7c"/></linearGradient>' + R(0, 0, 120, 50, "url(#l88-a)") + C(86, 42, 10, "#fff0bd");
      // la pampa, del otro lado
      o += R(0, 45, 120, 75, "#c99a45") + p("M0 52Q60 47 120 53V76H0z", "#b88a3c");
      // los toldos, con humo
      function toldo(x, y, s) { return g("translate(" + x + " " + y + ") scale(" + s + ")", S("M-2-13Q-8-22-2-28T-3-42", "#f5dcc0", 3, 'opacity=".6"') + p("M-15 0L-12-11 3-14 15-8 17 0z", "#7a4530", 'stroke="' + n + '" stroke-width="1.8" stroke-linejoin="round"') + p("M-15 0L-12-11-3-13-4 0z", "#a8663f") + p("M2 0L4-9 11-7 12 0z", n)); }
      o += toldo(24, 50, 0.9) + toldo(52, 49, 1.05);
      // la rastrillada: muchas huellas juntas
      function huellas(a, b, y0, y1, k) { var q = p("M" + (b - k) + " " + y0 + "L" + (a - k * 3) + " " + y1 + "H" + (a + k * 3) + "L" + (b + k) + " " + y0 + "z", "#e8c884"); for (i = -2; i < 3; i++) q += S("M" + (b + i * k * 0.42) + " " + y0 + "L" + (a + i * k * 1.25) + " " + y1, "#a06c34", 1.8); return q; }
      o += huellas(58, 52, 50, 124, 7);
      // la zanja
      o += p("M-2 76L122 66V74L-2 85z", "#8f5f32") + p("M-2 80L122 70V88L-2 101z", "#2e1a20") + p("M-2 80L122 70V75L-2 86z", "#5c3528");
      o += p("M-2 97Q10 90 20 95 32 88 44 92 56 86 68 89 82 83 94 86 108 80 122 83V92Q60 98-2 108z", "#a9713c") + S("M2 99Q12 94 20 98M30 94Q38 91 46 95M56 91Q64 88 72 92M84 88Q92 85 100 88", "#d69c58", 2);
      // un jinete, parado del otro lado
      o += g("translate(84 71) scale(1.12)", S("M-11-12L-12-6-11 0M-7-11L-7-5-6 0M6-11L7-5 6 0M10-12L12-6 11 0", n, 2.8) + p("M-14-15Q-14-22-6-22H6Q11-24 13-31L15-36 17-33Q20-32 25-26L23-23 18-24Q17-17 13-13 9-9 3-10H-8Q-14-9-14-15z", n) + S("M-13-19Q-18-15-16-5", n, 2.8) + S("M14-32Q10-29 9-23", n, 2.4) + S("M4-27L20-27", "#c8433a", 1.4) +
        S("M0-20Q4-15 3-9L6-8", "#e8d6b0", 3.4) + p("M-7-20Q-6-35 1-36 8-35 8-21 1-16-7-20z", "#b8382f", 'stroke="' + n + '" stroke-width="1.6"') + S("M-4.5-28L6.5-28M-5.5-23.5H7", "#f6e6c2", 1.8) + p("M-3.5-44H5L6-39Q5-35 1-35-4-35-3.5-44z", "#8a5740", 'stroke="' + n + '" stroke-width="1.4"') + p("M-4-41Q-6-36-5-33L-2-34V-41z", n) + p("M-4.5-42Q-4-47.5 1-47.5T6-42z", n) + S("M-4-42H5.5", "#f6e6c2", 2.2));
      for (i = 0; i < 8; i++) o += S("M" + [14, 26, 20, 92, 104, 84, 98, 32][i] + " " + [108, 114, 119, 102, 108, 112, 118, 106][i] + "l-3-7m3 7l1-8m-1 8l4-6", "#7d6a2c", 1.6);
      return o;
    }
  };

  L[89] = {
    que: "Escobas en alto en el patio del conventillo", tono: "#3d6f9e",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#1f1a24", b = 'stroke="' + n + '" stroke-width="2.2" stroke-linejoin="round"', i, o = R(0, 0, 120, 120, "#3f7fa6");
      // el patio: chapa, puertas y la galería de arriba
      for (i = 0; i < 20; i++) o += R(i * 6, 0, 2, 120, "#35709a");
      for (i = 0; i < 3; i++) o += R(12 + i * 38, 14, 18, 34, "#1f3f5c") + R(14 + i * 38, 16, 14, 32, ["#d9a13c", "#3f7a52", "#b5482f"][i]);
      o += R(0, 48, 120, 5, "#7a3f2a") + R(0, 35, 120, 3, "#7a3f2a");
      for (i = 0; i < 15; i++) o += R(3 + i * 8, 36, 1.8, 13, "#7a3f2a");
      o += R(12, 60, 20, 60, "#1f3f5c") + R(88, 60, 20, 60, "#1f3f5c");
      // las escobas
      function escoba(x, y, a, h, c, m) {
        return g("translate(" + x + " " + y + ") rotate(" + a + ")", S("M0 30V" + (-h), n, 5.4) + S("M0 30V" + (-h), "#c98a4a", 3) + p("M-4 " + (-h + 1) + "L-10 " + (-h - 22) + "Q0 " + (-h - 27) + " 10 " + (-h - 22) + "L4 " + (-h + 1) + "z", "#f2c04e", b) + S("M-3 " + (-h - 4) + "L-6 " + (-h - 20) + "M0 " + (-h - 4) + "V" + (-h - 21) + "M3 " + (-h - 4) + "L6 " + (-h - 20), "#a8701f", 1.6) + S("M-5 " + (-h - 4) + "H5", "#c8382f", 2.6) +
          S("M0 2L" + m + " 44", n, 11) + S("M0 6L" + m + " 44", c, 7) + C(0, 0, 5, "#e6ad86", b));
      }
      o += escoba(22, 66, -14, 20, "#e8e2d4", 6) + escoba(98, 64, 13, 20, "#d98a3c", -6) + escoba(48, 58, -4, 22, "#c8434c", 4) + escoba(76, 62, 7, 16, "#5f9a5c", -4);
      // las cabezas, de atrás: pañuelos, un rodete y una gorra
      function cuerpo(x, y, c) { return p("M" + (x - 17) + " 126Q" + (x - 17) + " " + (y + 14) + " " + x + " " + (y + 12) + "T" + (x + 17) + " 126z", c, b); }
      o += cuerpo(28, 92, "#e8e2d4") + p("M17 90Q17 77 28 77T39 90Q38 100 28 103 18 100 17 90z", "#c8434c", b) + p("M25 100L20 112 28 107 35 112 31 100z", "#c8434c", b) + C(24, 86, 1.6, "#fff") + C(32, 86, 1.6, "#fff") + C(28, 93, 1.6, "#fff");
      o += cuerpo(92, 92, "#d98a3c") + p("M81 91Q81 78 92 78T103 91Q102 103 92 104 82 103 81 91z", "#4a2a20", b) + C(92, 80, 6, "#4a2a20", b) + S("M88 80Q92 76 96 80", "#8a5a44", 1.6);
      o += cuerpo(60, 98, "#5b4a7c") + p("M50 98Q50 88 60 88T70 98Q69 108 60 109 51 108 50 98z", "#e6ad86", b) + p("M50 103Q60 109 70 103V97H50z", "#6b3f2a") + p("M47 98Q46 84 60 84T73 98Q60 101 47 98z", "#6d6a72", b) + S("M60 85V98", "#48464e", 1.6);
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
