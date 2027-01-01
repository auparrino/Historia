/*
 * Estación 10, las catástrofes (semanas 91-99).
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  function E(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (e || "") + "/>"; }

  L[91] = {
    que: "Un soldado indio escribe en la trinchera", tono: "#8a7434",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#1c1a1c", i, o = R(0, 0, 120, 120, "#24485a");
      // el cielo que se ve desde abajo
      o += C(24, 14, 1.3, "#f4ead0") + C(50, 7, 1.1, "#f4ead0") + C(92, 13, 1.4, "#f4ead0") + C(74, 5, 1, "#f4ead0");
      o += S("M8 30L14 12M4 18L22 26M98 27L106 9M96 14L112 24", "#101c24", 2.4) + S("M0 21Q30 12 60 20T120 17", "#101c24", 1.4);
      // las bolsas de arena y las tablas
      o += R(0, 44, 120, 80, "#4a3728");
      for (i = 0; i < 7; i++) o += R(i * 19 - 6, 44, 17, 80, i % 2 ? "#5a4330" : "#523c2b");
      for (i = 0; i < 6; i++) o += R(i * 24 - 16, 36, 23, 13, "#8d7a54", 'rx="6" stroke="' + n + '" stroke-width="1.8"');
      for (i = 0; i < 6; i++) o += R(i * 24 - 4, 25, 23, 13, "#a08c60", 'rx="6" stroke="' + n + '" stroke-width="1.8"');
      // la luz de la vela
      o += C(93, 76, 38, "#f6b04a", 'opacity=".2"') + C(93, 76, 23, "#ffd074", 'opacity=".34"');
      // el cuerpo
      o += p("M6 122C8 96 20 84 38 80H64C84 84 94 98 96 122z", "#8a7a44", 'stroke="' + n + '" stroke-width="2.2"') + p("M42 78L51 96 62 78z", "#6c5f34");
      o += S("M24 88L60 122", "#5a3820", 5) + S("M22 106Q24 114 22 122", "#6c5f34", 2);
      // la cara, la barba y el turbante
      o += p("M34 42H70V60C70 72 62 78 53 78S34 72 34 58z", "#a5673f", 'stroke="' + n + '" stroke-width="2"') + p("M33 58C38 62 42 64 46 63 52 59 57 59 62 63 66 64 69 61 71 57 73 74 66 90 55 92 42 90 32 76 33 58z", n);
      o += S("M49 68Q55 71 60 68", "#a5673f", 2.2) + p("M54 50L60 60Q57 63 52 61z", "#8a512f") + S("M39 53Q43 56 47 54M59 54Q63 56 67 53", n, 2.2) + S("M38 48Q43 45 48 48M58 48Q63 45 68 48", n, 2.6);
      o += p("M30 50C22 30 32 14 52 14S82 28 74 50C66 42 58 38 53 34 46 39 38 42 30 50z", "#c0aa68", 'stroke="' + n + '" stroke-width="2.2" stroke-linejoin="round"');
      o += S("M53 34C44 32 34 36 28 42M53 34C62 32 70 36 76 42M50 26C42 24 34 27 28 33M56 26C64 24 72 27 76 33M52 19Q46 17 40 19", "#85733c", 2);
      // el cajón, la carta y la vela
      o += p("M22 106L112 100V122H18z", "#7a5330", 'stroke="' + n + '" stroke-width="2"') + p("M40 103L74 99 82 113 44 118z", "#fff6df", 'stroke="' + n + '" stroke-width="1.5" stroke-linejoin="round"') + S("M47 106L68 103.500M49 110L62 108.500", "#4a5a78", 1.7);
      o += S("M77 110L70 110", n, 11) + S("M77 110L70 110", "#a5673f", 8) + p("M70 90Q88 86 94 101 98 114 88 116L76 115V105L80 104z", "#8a7a44", 'stroke="' + n + '" stroke-width="2" stroke-linejoin="round"') + S("M84 101Q88 104 87 109", "#6c5f34", 2) + S("M67 111L75 94", n, 2.6);
      return o + R(97, 84, 7, 18, "#fff3d6", 'stroke="' + n + '" stroke-width="1.4"') + R(93, 100, 15, 4, "#9aa3a5", 'rx="1.5" stroke="' + n + '" stroke-width="1.4"') + p("M100.500 66Q107 76 100.500 83 94 76 100.500 66z", "#ffb52e") + p("M100.500 73Q104 78 100.500 82 97 78 100.500 73z", "#fff6cf");
    }
  };

  L[92] = {
    que: "Dos mujeres salvan un libro partido en dos", tono: "#a8383f",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#2b1418", b = 'stroke="' + n + '" stroke-width="2" stroke-linejoin="round"', o = R(0, 0, 120, 120, "#e3ae3f"), i;
      // las montañas y el camino
      for (i = 0; i < 13; i++) o += S("M60 52L" + (60 + Math.cos(Math.PI + i * Math.PI / 12) * 90).toFixed(1) + " " + (52 + Math.sin(Math.PI + i * Math.PI / 12) * 90).toFixed(1), "#edc565", 2.4);
      o += p("M-4 66L18 34 34 52 60 22 86 54 102 36 126 66V120H-4z", "#35629a", b) + p("M60 22L50 34 57 33 61 39 66 32 70 34z", "#f6ead0");
      function mujer(manto, ropa) {
        var q = p("M4 122C2 92 10 66 22 52L48 52C56 66 58 92 58 122z", ropa, b);
        q += p("M34 12C18 12 14 28 15 44 15 58 8 66 6 78L24 70H46L54 62C50 54 52 46 52 36 52 22 46 12 34 12z", manto, b);
        q += p("M35 21C26 21 24 30 25 38 26 47 31 52 36 52S46 46 46 38C47 28 44 21 35 21z", "#e8b88c", 'stroke="' + n + '" stroke-width="1.8"');
        q += p("M24 34C25 24 31 21 35 21 41 21 46 25 46 33 40 31 37 28 35 25 33 29 29 32 24 34z", n);
        return q + p("M28 36q3.500-3 7 0-3.500 2.600-7 0zM38 36q3-3 6.500 0-3 2.600-6.500 0z", "#fffaf0") + C(32, 36, 1.7, n) + C(41.5, 36, 1.7, n) + S("M28 33.500Q30.500 30.500 34.500 31.500M39 31.500Q42.500 30.500 45 33.500", n, 1.3) + S("M37.500 37V41.500H36", "#9c6444", 1.5) + S("M34.5 46.500Q37 47.500 39.500 46.500", "#a8383f", 2);
      }
      o += g("translate(-2 2)", mujer("#a8383f", "#5c2746")) + g("translate(122 2) scale(-1 1)", mujer("#2f7a68", "#8a4a22"));
      // cada una con su mitad: juntas, las páginas forman un arco
      function mitad() {
        var q = p("M14 66L53 63V116L14 119z", "#6b3320", b) + p("M19 66L55 62 53 72 56 82 53 92 56 102 54 113 19 116z", "#fff3d6", b);
        q += p("M25 88C26 76 38 68 54.5 67L53 72 54 76C43 77 36 82 35 90z", "#2f5fa0", 'stroke="' + n + '" stroke-width="1.5"') + R(25, 89, 10, 22, "#a8383f", 'stroke="' + n + '" stroke-width="1.5"') + R(23, 86, 14, 4.5, "#e3ae3f", 'stroke="' + n + '" stroke-width="1.3"');
        return q + S("M41 89H51M41 95H50M41 101H52M41 107H49", "#7a4a34", 2) + C(44, 82, 0, n) + C(31, 80, 1.8, "#e3ae3f") + C(38, 74.5, 1.8, "#e3ae3f") + C(47, 72, 1.8, "#e3ae3f");
      }
      var m = S("M13 95L25 98M12 102L25 104M14 109L25 110", n, 7) + S("M13 95L25 98M12 102L25 104M14 109L25 110", "#e8b88c", 4.2);
      return o + mitad() + m + g("translate(120 0) scale(-1 1)", mitad() + m);
    }
  };

  L[93] = {
    que: "Las mujeres salen de la cola del pan", tono: "#c4402c",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#1b1a1f", r = "#cf3a26", o = R(0, 0, 120, 120, "#efe3cb");
      // la fábrica, en planos
      o += p("M120 0V120H40z", "#dccdb0") + C(92, 30, 16, "#f6efdf") + R(88, 26, 7, 54, "#6d6a70") + R(101, 16, 8, 64, n) + p("M76 80V58L86 50V58L96 50V58L106 50V58L120 48V90H76z", "#3c3a42") + p("M109 16Q118 6 126 10V-6H100Q112 2 101 16z", "#8d8a8c");
      // la bandera
      o += S("M52 96L70 6", n, 4) + p("M69 9L2 22 14 36 0 54 60 50z", r) + p("M69 9L36 15.500 30 52 60 50z", "#a82a1e");
      function mujer(x, y, s, pan, abr, luz, flor) {
        var b = 'stroke="' + n + '" stroke-width="2" stroke-linejoin="round"', q = p("M-16 12Q-32 26-34 84H28Q28 34 9 14z", abr, b) + p("M-17 15Q-30 28-32 84H-17Q-17 40-7 20z", luz);
        q += p("M4-15Q13-13 14-4L18.500 3.500 14.500 5.500 15 10Q13 16 4 15L-4 4z", "#f0c49c", 'stroke="' + n + '" stroke-width="1.6" stroke-linejoin="round"');
        // el pañuelo, atado bajo la barbilla
        q += p("M-6 16L-25 25-20 2C-20-14-8-24 4-21 12-19 15-14 14-8 8-10 5-6 5 0 5 7 8 12 11 15L6 20z", pan, b) + p("M8 15L18 20 12 24 14 33 4 29 4 19z", pan, b);
        q += S("M10-14Q0-15 0 0 0 10 6 16", flor, 1.700);
        [[-8, -12], [-13, -2], [-6, 4], [-14, 9], [-6, 13], [-18, 18]].forEach(function (m) { q += C(m[0], m[1], 2, flor); });
        return g("translate(" + x + " " + y + ") scale(" + s + ")", q + C(10.500, -0.500, 1.6, n) + S("M8-5L13-5.500", n, 1.6) + S("M12 9.500H14.500", "#b0392a", 1.8));
      }
      o += mujer(29, 64, 0.94, "#f6efdf", "#4b6a78", "#3a5461", "#3f6f86") + mujer(58, 54, 0.98, "#5f8792", "#57525c", "#413d47", "#f6efdf");
      o += S("M52 96L56 76", n, 4) + S("M44 92L54 84", "#57525c", 9) + C(55, 83, 5, "#f0c49c");
      o += mujer(86, 64, 1.08, r, "#2a2830", "#45414c", "#f7d9a0");
      // la canasta, vacía
      o += S("M84 88L100 100", "#3a3740", 11) + S("M86 104Q92 82 106 100", "#8a5a2c", 3.400) + p("M78 101H112L106 121H84z", "#c98f45") + S("M79 103H111M82 110H109M90 103L92 120M100 103L99 120", "#8a5a2c", 1.8);
      [[20, 66], [8, 72], [113, 40], [118, 62], [95, 12], [84, 32], [112, 78], [50, 100], [22, 104], [66, 112], [80, 8], [98, 38], [40, 84], [6, 92]].forEach(function (m, j) { o += C(m[0], m[1], 1.3 + (j % 3) * 0.4, "#ffffff"); });
      return o;
    }
  };

  L[94] = {
    que: "Una chica junta espigas en el rastrojo", tono: "#a67c22",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#2a2022", i, x, o = R(0, 0, 120, 120, "#a9bcc4") + R(0, 0, 120, 22, "#8ea5b0") + R(0, 32, 120, 12, "#c9d2cf");
      // la aldea, sin humo en las chimeneas
      function casa(x, y, s) { return g("translate(" + x + " " + y + ") scale(" + s + ")", R(-8, -7, 16, 8, "#eee6d4") + p("M-11-6L-6-15H6L11-6z", "#6d5c48") + R(2, -18, 3, 5, "#6d5c48") + R(-3, -5, 4, 4, "#3d4a52")); }
      o += casa(20, 42, 0.9) + casa(38, 41, 0.7) + casa(100, 42, 0.9);
      // el campo ya cortado
      o += p("M0 41Q60 36 120 41V120H0z", "#d9ab45");
      for (i = -7; i < 9; i++) o += p("M" + (60 + i * 7) + " 39L" + (60 + i * 27) + " 122H" + (69 + i * 27) + "L" + (60.8 + i * 7) + " 39z", "#b98a2e");
      for (i = 0; i < 30; i++) { x = (i * 37) % 120; o += S("M" + x + " " + (56 + (i * 23) % 62) + "l-1.5-5M" + (x + 3) + " " + (56 + (i * 23) % 62) + "l1.500-4.500", "#f3d684", 1.7); }
      // la chica, agachada
      o += E(54, 110, 40, 6, "#8a6420", 'opacity=".6"');
      o += p("M18 108C14 82 24 60 44 56 62 56 74 76 76 108Q48 114 18 108z", "#4a4f6b", 'stroke="' + n + '" stroke-width="2.2"') + S("M30 72Q24 90 26 106M42 76Q40 92 44 108M56 82Q58 96 58 108", "#343850", 2.2);
      o += p("M62 106L78 104Q84 108 82 112H60z", "#7a5638", 'stroke="' + n + '" stroke-width="1.8"');
      o += p("M24 70C26 52 42 42 60 46L74 62C68 72 62 78 54 82 42 82 30 78 24 70z", "#7d6a5a", 'stroke="' + n + '" stroke-width="2.2" stroke-linejoin="round"') + S("M34 72Q44 76 54 74", "#5d4c40", 2);
      // los brazos y las espigas
      o += S("M62 62Q76 76 88 88", n, 12) + S("M62 62Q76 76 88 88", "#7d6a5a", 8) + S("M87 87L93 93", "#e2b38a", 7);
      function espiga(x, y, a, s) {
        var q = S("M0 24Q1 8 0-2", "#8a6420", 2.2), j;
        for (j = 0; j < 4; j++) q += E(-2.7, -2 - j * 4.4, 2.1, 3.6, "#ffe08a", 'transform="rotate(-24 -2.700 ' + (-2 - j * 4.4) + ')" stroke="#8a6420" stroke-width=".9"') + E(2.7, -2 - j * 4.4, 2.1, 3.6, "#ffe08a", 'transform="rotate(24 2.700 ' + (-2 - j * 4.4) + ')" stroke="#8a6420" stroke-width=".9"');
        return g("translate(" + x + " " + y + ") rotate(" + a + ") scale(" + s + ")", q + E(0, -20, 2, 3.8, "#ffe08a", 'stroke="#8a6420" stroke-width=".9"') + S("M-5-16L-8-26M5-16L8-26M0-23V-32", "#ffe08a", 1.3));
      }
      o += espiga(95, 90, 24, 1) + S("M90 94L98 97", "#e2b38a", 5);
      o += espiga(50, 84, -30, 0.8) + espiga(53, 83, -8, 0.8) + espiga(56, 84, 14, 0.8) + S("M40 70Q42 88 52 94", n, 11) + S("M40 70Q42 88 52 94", "#8c7866", 7.400) + C(54, 95, 5, "#e2b38a", 'stroke="' + n + '" stroke-width="1.4"');
      // la cabeza, con pañuelo
      o += p("M70 30C80 30 86 38 85 46L88 51 84 53Q84 60 76 61L64 56z", "#e2b38a", 'stroke="' + n + '" stroke-width="1.8"') + p("M52 54C46 36 54 24 68 24 78 24 84 30 84 36 76 38 72 46 76 62L66 66z", "#f6efe0", 'stroke="' + n + '" stroke-width="2.2" stroke-linejoin="round"') + p("M75 60L82 66 72 70z", "#f6efe0", 'stroke="' + n + '" stroke-width="1.6"');
      [[60, 36], [69, 31], [60, 48], [68, 43], [68, 55]].forEach(function (m) { o += C(m[0], m[1], 2.1, "#c0392f"); });
      return o + S("M79 46Q81 47.500 83 46", n, 1.8) + S("M80 56H83", "#9c5340", 1.6);
    }
  };

  L[95] = {
    que: "Brasil quema su café para que valga", tono: "#8f4f78",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#25141f", i, o = R(0, 0, 120, 120, "#7fa3c0") + R(0, 30, 120, 30, "#b3c3c6");
      // las lomas con hileras de cafetos
      o += p("M0 58Q30 38 62 54T120 48V90H0z", "#7a4a63");
      for (i = 0; i < 7; i++) o += S("M" + (4 + i * 18) + " 84Q" + (16 + i * 16) + " 66 " + (30 + i * 13) + " 56", "#4f7a4a", 4, 'stroke-dasharray=".1 6.500"');
      o += p("M0 78Q60 66 120 78V122H0z", "#5c3049");
      // el humo
      o += p("M30 66C14 58 18 42 32 42 24 26 40 14 54 22 56 4 82-4 92 8 108 2 124 14 120 28 112 40 92 36 84 42 80 54 66 52 62 62z", "#3b2b3a") + p("M38 62C28 56 32 46 42 48 38 34 52 28 60 36 64 20 84 16 92 24 82 30 72 32 70 42 64 50 54 50 52 62z", "#5d4a5a");
      // la montaña de café, en llamas
      o += p("M4 106Q22 72 44 70T84 106z", "#4a2417", 'stroke="' + n + '" stroke-width="2"');
      o += p("M20 82C12 66 24 62 22 48 34 56 32 62 38 64 38 50 50 46 48 32 64 46 56 58 62 64 66 60 66 56 65 50 76 62 74 74 68 86Q44 74 20 82z", "#ee6a24") + p("M28 80C24 70 32 68 32 60 40 66 38 70 44 72 46 62 52 58 52 50 60 60 54 68 60 74 62 74 64 72 64 68 68 76 66 80 64 84Q44 74 28 80z", "#ffc542");
      function grano(x, y, a, s, c) { return g("translate(" + x + " " + y + ") rotate(" + a + ") scale(" + s + ")", E(0, 0, 7, 5, c || "#7a3f26", 'stroke="' + n + '" stroke-width="1.5"') + S("M-6 0Q-2-2.500 0 0T6 0", n, 1.6)); }
      for (i = 0; i < 15; i++) o += grano(14 + (i * 29) % 62, 90 + (i * 7) % 16, i * 47, 0.62, i % 3 ? "#7a3f26" : "#96552f");
      // el que echa la pala
      o += S("M92 84L88 108M100 84L106 108", "#f4ead8", 10) + S("M84 110H91M104 110H111", "#8a5236", 6);
      o += p("M88 52Q98 46 106 54L106 88H86z", "#f4ead8", 'stroke="' + n + '" stroke-width="1.8"');
      o += S("M108 74L58 62", n, 5) + S("M108 74L58 62", "#b98a50", 2.6) + p("M62 56L46 54Q42 62 50 66L60 68z", "#8f9aa6", 'stroke="' + n + '" stroke-width="1.8" stroke-linejoin="round"') + grano(51, 57, 10, 0.55) + grano(43, 52, 60, 0.55) + grano(37, 58, 120, 0.5);
      o += S("M92 56L82 68M103 58Q112 66 103 73", n, 9.500) + S("M92 56L82 68M103 58Q112 66 103 73", "#8a5236", 6.400);
      o += p("M88 38H102V46Q100 52 94 51 88 51 88 47L84.500 46 88 41z", "#8a5236", 'stroke="' + n + '" stroke-width="1.6" stroke-linejoin="round"') + C(91, 43.500, 1.2, n) + S("M90 48H92.500", n, 1.300) + p("M80 41Q96 32 110 42 96 40 80 41z", "#e8c068", 'stroke="' + n + '" stroke-width="1.8" stroke-linejoin="round"') + p("M87 38Q88 28 96 29T103 38z", "#e8c068", 'stroke="' + n + '" stroke-width="1.8"');
      // los granos de adelante
      [[24, 110, 20], [40, 114, -25], [57, 110, 40], [74, 114, -10], [90, 117, 30], [32, 120, 0], [66, 121, 15]].forEach(function (m, j) { o += grano(m[0], m[1], m[2], 1.25, j % 2 ? "#96552f" : "#7a3f26"); });
      return o;
    }
  };

  L[96] = {
    que: "El roble de Gernika, en pie entre ruinas", tono: "#55804a",
    dibujo: function (K) {
      var p = K.p, R = K.R, n = "#1e2022", b = 'stroke="' + n + '" stroke-width="2" stroke-linejoin="round"', o = R(0, 0, 120, 120, "#8c9194"), i;
      // el cielo roto en planos
      o += p("M0 0H44L26 40 0 54z", "#6b7074") + p("M44 0H84L66 30 26 40z", "#b9bdbd") + p("M84 0H120V40L66 30z", "#7c8286") + p("M120 40V76L84 60 66 30z", "#a5aaab") + p("M0 54L26 40 40 76 0 88z", "#9da2a3") + p("M0 0L30 0 8 30z", "#4d5256") + p("M96 0H120V22z", "#4d5256");
      // las casas
      o += p("M4 100V58L14 50 18 60 26 46 34 62V100z", "#d9dad4", b) + p("M4 100V58L14 50 16 100z", "#5d6265") + p("M21 66h7v12h-7zM21 84h7v10h-7z", n);
      o += p("M116 100V50L106 58 102 48 94 64 88 60V100z", "#d9dad4", b) + p("M116 100V50L106 58V100z", "#5d6265") + p("M93 70h7v11h-7zM93 87h7v8h-7z", n) + S("M88 60L82 46M34 62L40 50", n, 3);
      o += p("M-2 98L30 92 60 96 92 92 122 98V122H-2z", "#3a3f42") + p("M6 108L22 98 30 110zM92 110L102 98 114 108z", "#8c9194", b) + p("M26 116L40 104 48 116zM76 116L84 105 94 116z", "#c9cbc6", b);
      // el roble
      o += p("M50 104L54 70 40 54 46 50 57 60 58 42H64L65 60 76 48 82 52 68 70 72 104 82 112H40z", "#6a4228", b) + p("M64 44L65 60 68 70 72 104 78 110H64L61 72z", "#4a2c1c") + S("M56 78L55 96", "#93633c", 2.4);
      var h = [["M24 50L22 36 34 26 46 32 48 50 36 58z", "#3f6f3c"], ["M36 28L42 14 58 8 64 24 50 36z", "#5f9448"], ["M58 8L76 12 84 26 70 34 64 24z", "#3f6f3c"], ["M84 26L97 36 96 50 84 58 72 50 70 34z", "#5f9448"], ["M50 36L64 24 70 34 72 50 60 54 48 50z", "#86b358"]];
      for (i = 0; i < 5; i++) o += p(h[i][0], h[i][1], b);
      o += p("M34 26L46 32 48 50z", "#86b358") + p("M42 14L58 8 50 36z", "#86b358") + p("M76 12L84 26 70 34z", "#5f9448") + p("M97 36L96 50 84 58 84 42z", "#3f6f3c") + p("M60 40L72 50 60 54 48 50z", "#5f9448");
      // las bellotas
      [[30, 57, 14], [90, 58, -12], [47, 55, 4]].forEach(function (m) { o += g("translate(" + m[0] + " " + m[1] + ") rotate(" + m[2] + ")", S("M0-4V0", n, 2) + p("M-4 2Q-4 11 0 13 4 11 4 2z", "#d9a441", 'stroke="' + n + '" stroke-width="1.500"') + p("M-5.500 3Q-5-2 0-2T5.500 3z", "#7a4a2a", 'stroke="' + n + '" stroke-width="1.500"')); });
      return o + S("M58 112Q56 104 50 102M58 112Q60 102 66 100", "#86b358", 3);
    }
  };

  L[97] = {
    que: "Un bote entre los techos del campo inundado", tono: "#ad7524",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#1d1a1b", c = "#f4e8cf", i, j, o = R(0, 0, 120, 120, c);
      // el cielo, tallado en madera
      for (i = 0; i < 11; i++) o += p("M-4 " + (i * 4.6 - 1) + "L" + (40 + (i * 31) % 60) + " " + (i * 4.6 + 0.6) + " " + (124) + " " + (i * 4.6 - 1) + "V" + (i * 4.6 + 1.6) + "L" + (30 + (i * 17) % 50) + " " + (i * 4.6 + 2.6) + " -4 " + (i * 4.6 + 1.4) + "z", n);
      // el agua amarilla
      o += p("M0 48Q60 44 120 48V122H0z", "#d79a34");
      for (j = 0; j < 9; j++) for (i = 0; i < 5; i++) o += p("M" + (i * 30 - (j % 2) * 15 - 6) + " " + (55 + j * 8) + "q8-4 18 0-9-1.400-18 0z", n);
      // los techos que asoman
      function techo(x, y, s) {
        var q = p("M-25 16L-16-7H16L25 16z", "#4f5a62", 'stroke="' + n + '" stroke-width="2.600"'), k;
        for (k = -4; k < 5; k++) q += S("M" + k * 3.3 + " -4L" + k * 5 + " 15", n, 1.700);
        q += S("M-22-12Q-18-7-12-7H12Q18-7 22-12", n, 6) + S("M-20-10Q-17-7.300-12-7.300H12Q17-7.300 20-10", c, 1.600);
        return g("translate(" + x + " " + y + ") scale(" + s + ")", q + p("M-30 19Q-22 13-12 17T8 17 30 16V21H-30z", "#d79a34") + S("M-30 18Q-22 13-12 17T8 17 30 16", n, 1.800));
      }
      o += techo(25, 46, 0.8) + techo(98, 62, 1.05) + S("M53 52V28M53 42L45 33M53 37L61 28M53 30L49 22", n, 2.6);
      // el bote
      o += p("M10 90Q20 94 30 95H84Q98 93 110 84 108 102 92 108H34Q16 106 10 90z", n) + S("M20 97Q34 101 60 101T102 94", "#d79a34", 1.8) + S("M28 103H94", c, 1.3);
      // la que rema, con el bambú
      o += S("M92 30L72 118", c, 5.500) + S("M92 30L72 118", n, 3);
      o += p("M68 95L70 62Q76 54 84 60L88 95z", "#b83c2a", 'stroke="' + n + '" stroke-width="2"') + S("M74 66L86 62M80 70L82 78", n, 8) + S("M74 66L86 62M80 70L82 78", "#b83c2a", 4.600) + C(87, 60, 3, c, 'stroke="' + n + '" stroke-width="1.400"') + C(83, 79, 3, c, 'stroke="' + n + '" stroke-width="1.400"');
      o += C(77, 50, 7, c, 'stroke="' + n + '" stroke-width="1.800"') + p("M70 51Q68 41 77 41 86 42 84 49 78 47 74 48 73 52 72 55z", n) + C(69, 53, 3.4, n);
      o += S("M77 51.500H79M82 51.500H83", n, 1.800) + S("M79 55H81.500", "#b83c2a", 1.500);
      // los chicos y los bultos
      o += p("M44 95Q42 76 52 74T62 95z", "#3f6f86", 'stroke="' + n + '" stroke-width="1.800"') + C(52, 68, 6.4, c, 'stroke="' + n + '" stroke-width="1.800"') + p("M45.500 68Q45 60 52 60T58.500 67Q52 63 45.500 68z", n) + S("M50 69H51.500M55 69H56.500", n, 1.700) + S("M52 72H54.500", "#b83c2a", 1.400);
      o += p("M20 94Q16 78 30 78T42 95z", c, 'stroke="' + n + '" stroke-width="2"') + p("M26 79L24 71 31 75 37 71 35 79z", c, 'stroke="' + n + '" stroke-width="1.800" stroke-linejoin="round"') + S("M24 84Q30 90 38 83M23 91Q30 87 39 91", "#b83c2a", 2.200);
      return o;
    }
  };

  L[98] = {
    que: "Un reloj parado a las ocho y cuarto", tono: "#3a679e",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#171a24", i, j, x, y, o = R(0, 0, 120, 120, "#274a7c");
      // la tela azul, bordada con puntadas blancas
      for (j = 0; j < 7; j++) for (i = 0; i < 6; i++) { x = i * 24 - (j % 2) * 12; y = j * 20; o += K.rueda(1, 6, function (a) { var c = Math.cos(a + Math.PI / 6), s = Math.sin(a + Math.PI / 6); return S("M" + (x + c * 3).toFixed(1) + " " + (y + s * 3).toFixed(1) + "L" + (x + c * 11).toFixed(1) + " " + (y + s * 11).toFixed(1), "#9fbad6", 1.5, 'stroke-dasharray="3 2.500"'); }); }
      o += p("M0 88Q30 96 44 122H0z", "#1b355c") + S("M0 88Q30 96 44 122", "#14294a", 2.400);
      // el reloj
      o += g("rotate(14 60 62)", E(64, 70, 42, 41, "#101c34", 'opacity=".55"') + C(60, 15, 8.5, "none", 'stroke="' + n + '" stroke-width="6.500"') + C(60, 15, 8.5, "none", 'stroke="#a9783c" stroke-width="3.200"') + R(54, 18, 12, 9, "#8a5c2c", 'rx="2" stroke="' + n + '" stroke-width="2"') +
        C(60, 65, 41, "#a9783c", 'stroke="' + n + '" stroke-width="2.400"') + S("M26 50A37.500 37.500 0 0 1 60 27.500", "#dcb272", 3) + C(60, 65, 33.5, "#efe3c8", 'stroke="' + n + '" stroke-width="2"') +
        p("M31 78Q40 74 42 84 52 88 50 96 38 94 31 78zM84 42Q76 46 78 54 88 58 92 56 90 47 84 42z", "#c99a5c", 'opacity=".75"') +
        K.rueda(1, 12, function (a, u, w, k) { return S("M" + (60 + Math.cos(a) * 29).toFixed(1) + " " + (65 + Math.sin(a) * 29).toFixed(1) + "L" + (60 + Math.cos(a) * (k % 3 ? 25 : 22)).toFixed(1) + " " + (65 + Math.sin(a) * (k % 3 ? 25 : 22)).toFixed(1), n, k % 3 ? 2.400 : 4); }) +
        // la hora: las ocho y cuarto
        S("M60 65L" + (60 + Math.sin(247.5 * Math.PI / 180) * 16).toFixed(1) + " " + (65 - Math.cos(247.5 * Math.PI / 180) * 16).toFixed(1), n, 5) + S("M60 65H83", n, 3.400) + C(60, 65, 3.800, n) +
        // el vidrio roto
        S("M44 35L54 50 48 60M54 50L68 46 78 36M68 46L72 56", "#ffffff", 1.700) + S("M45.200 34.500L55 49.500", "#8d9aa8", 1));
      return o;
    }
  };

  L[99] = {
    que: "Una lechera enterrada, llena de papeles", tono: "#7d6650",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#1f191a", b = 'stroke="' + n + '" stroke-width="1.800" stroke-linejoin="round"', i, o = R(0, 0, 120, 120, "#c7b9ac");
      // arriba, las paredes que quedaron
      o += p("M8 30V12L16 16 20 8 28 14V30zM36 30V20L44 16 50 22V30zM74 30V10L82 6 88 14 96 12V30zM104 30V18L114 20V30z", "#8d7f7c") + p("M14 18h4v6h-4zM80 14h4v7h-4zM89 18h4v6h-4z", "#c7b9ac");
      o += p("M0 29Q30 25 60 29T120 28V122H0z", "#4a3329") + p("M0 29Q30 25 60 29T120 28V34Q90 38 60 34T0 35z", "#8a7466");
      o += p("M0 52Q30 46 60 52T120 50V122H0z", "#3c2922") + p("M0 92Q40 86 70 94T120 90V122H0z", "#2f1f1b");
      [[14, 46, 5, 3], [104, 44, 6, 3.500], [16, 74, 6, 4], [108, 72, 5, 3], [20, 102, 5, 3], [100, 104, 6, 4]].forEach(function (m) { o += R(m[0] - m[2], m[1] - m[3], m[2] * 2, m[3] * 2, "#7c4a38", 'rx="1" transform="rotate(' + (m[0] % 40 - 20) + " " + m[0] + " " + m[1] + ')"'); });
      o += C(60, 72, 42, "#d9a860", 'opacity=".16"') + C(60, 66, 32, "#f0c47c", 'opacity=".2"');
      // los papeles: una foto, un dibujo, una carta, un envoltorio
      o += g("rotate(-20 44 50)", R(34, 34, 17, 30, "#fff4dc", b) + S("M38 40H47M38 45H47M38 50H45", "#54617c", 1.800));
      o += g("rotate(17 76 50)", R(67, 35, 19, 28, "#f6e7c4", b) + p("M71 52V46L76.500 41 82 46V52z", "#c8493c") + C(80, 39, 2, "#e0a52e") + S("M70 53H83", "#4f7f4a", 2));
      o += g("rotate(-3 60 44)", R(51, 31, 18, 30, "#e5ddd0", b) + R(53.5, 34, 13, 14, "#6d6864") + C(60, 39, 2.800, "#d9cdbd") + p("M55 48Q55 42.500 60 42.500T65 48z", "#d9cdbd"));
      // la lechera
      o += S("M37 74Q26 76 28 88M83 74Q94 76 92 88", n, 6) + S("M37 74Q26 76 28 88M83 74Q94 76 92 88", "#a9b3b8", 3);
      o += p("M43 54H77V64Q88 70 88 80V112Q88 116 84 116H36Q32 116 32 112V80Q32 70 43 64z", "#9aa6ad", 'stroke="' + n + '" stroke-width="2.400" stroke-linejoin="round"');
      o += p("M43 54H50V65Q42 72 42 82V115H36Q32 116 32 112V80Q32 70 43 64z", "#cfd8da") + p("M77 54V64Q88 70 88 80V112Q88 116 84 116H76V82Q76 72 70 65V54z", "#6c7a84") + S("M33 82H87M33 106H87", n, 1.800) + S("M44 64H76", n, 1.800) + R(40, 51, 40, 6, "#b9c4c8", 'rx="3" stroke="' + n + '" stroke-width="2.200"');
      return o + p("M48 88Q54 84 58 90T56 99 48 97zM70 92l6 2-2 7-6-3z", "#9a5f3c", 'opacity=".7"');
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
