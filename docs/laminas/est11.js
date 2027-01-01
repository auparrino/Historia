/*
 * Estación 11, el mundo partido (semanas 101-109).
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  function E(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (e || "") + "/>"; }

  L[101] = {
    que: "La perra Laika en su cabina espacial", tono: "#b8452f",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#1b1a2c", i, o = R(0, 0, 120, 120, "#c9523a");
      // la pared acolchada
      for (i = -6; i < 7; i++) o += S("M" + (i * 20) + " 0L" + (i * 20 + 120) + " 120M" + (i * 20 + 120) + " 0L" + (i * 20) + " 120", "#a63c2b", 2);
      // la ventanilla: estrellas y la Tierra
      o += C(60, 51, 47, n) + C(60, 51, 44, "#e9dcc0") + C(60, 51, 37, "#16224a");
      o += K.rueda(40.5, 12, function (a, x, y) { return C((60 + x).toFixed(1), (51 + y).toFixed(1), 1.7, "#8a7d68"); });
      o += '<clipPath id="l101-a"><circle cx="60" cy="51" r="37"/></clipPath><g clip-path="url(#l101-a)">' + C(104, 62, 36, "#7fd0d8", 'opacity=".35"') + C(104, 62, 32, "#3f9fb5") + p("M78 46Q86 40 92 46T100 58 90 66 80 62 78 46zM84 76Q92 72 98 80L90 88z", "#e9dcc0") + "</g>";
      [[36, 32, 1.5], [48, 22, 1.1], [32, 50, 1.2], [64, 19, 1.6], [78, 25, 1.1], [30, 66, 1.3]].forEach(function (m) { o += C(m[0], m[1], m[2], "#fff6df"); });
      // el cuerpo y el arnés
      o += p("M28 122C30 102 42 92 60 92S90 102 92 122z", "#fff3de", 'stroke="' + n + '" stroke-width="2.6"') + p("M36 102Q44 94 52 96L48 122H31z", "#6b3d28");
      o += S("M44 97L60 112 76 97M60 112V122", n, 8.5) + S("M44 97L60 112 76 97M60 112V122", "#3f8f8a", 5) + C(60, 111, 4, "#e9b84a", 'stroke="' + n + '" stroke-width="1.8"');
      // las orejas, con la punta doblada
      function oreja() { return p("M44 54C38 42 37 34 40 27 45 27 54 34 59 44z", "#4f2b1e", 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"') + p("M40 27C32 28 28 35 28 43 34 44 42 42 47 36z", "#74432c", 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"'); }
      o += oreja() + g("translate(120 0) scale(-1 1)", oreja());
      // la cara
      o += p("M60 42C74 42 83 50 84 62 84 72 77 77 74 84 72 94 67 98 60 98S48 94 46 84C43 77 36 72 36 62 37 50 46 42 60 42z", "#6b3d28", 'stroke="' + n + '" stroke-width="2.6"');
      o += p("M60 43.500C64 50 65 60 69 68 76 72 74 80 72.500 84 71 93 67 96.500 60 96.500S49 93 47.500 84C46 80 44 72 51 68 55 60 56 50 60 43.500z", "#fff3de");
      o += E(49, 62, 4.6, 5, n) + E(71, 62, 4.6, 5, n) + C(50.6, 60, 1.6, "#fff") + C(72.6, 60, 1.6, "#fff") + S("M43 54Q47 51 51 53M77 54Q73 51 69 53", "#a8683f", 2.4);
      return o + p("M52 77Q60 72 68 77 67 84 60 86 53 84 52 77z", n) + S("M56 77.500Q59 76 62 76.500", "#7d7f95", 1.6) + S("M60 85V89M60 89Q55 93 51 89M60 89Q65 93 69 89", n, 2);
    }
  };

  L[102] = {
    que: "Un saco bordado y un portafolio de cuero", tono: "#b23a5c",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#2a1420", b = 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"', i, j, o = R(0, 0, 120, 120, "#e9c27a");
      o += R(0, 86, 120, 34, "#b98a4c") + R(0, 84, 120, 2.4, "#8f6534");
      // la percha
      o += S("M52 20V14Q52 8 57 9", n, 2.6);
      var cuerpo = "M40 20Q52 26 64 20L78 26 80 98Q52 104 24 98L26 26z";
      // las mangas
      o += p("M28 25C16 30 11 48 9 74L21 78C24 62 27 52 30 46z", "#9c2440", b) + p("M76 25C88 30 93 48 95 74L83 78C80 62 77 52 74 46z", "#9c2440", b);
      o += S("M10.500 69L22 72.500M93.500 69L82 72.500", "#f2b632", 3.4) + S("M14 56L24 60M17 44L27 48M90 56L80 60M87 44L77 48", "#f0803c", 3);
      o += p(cuerpo, "#b82c4a", b) + '<clipPath id="l102-a"><path d="' + cuerpo + '"/></clipPath><g clip-path="url(#l102-a)">';
      // el phulkari: rombos de hilo de seda
      for (j = 0; j < 5; j++) for (i = 0; i < 4; i++) {
        var x = 31 + i * 14, y = 35 + j * 14.5, c = ["#f6bf3a", "#f58a3c", "#ffe7b0", "#f26a8c"][(i + j * 3) % 4];
        o += g("translate(" + x + " " + y + ")", p("M0-6.500L5.800 0 0 6.500-5.800 0z", c) + S("M0-6.500V6.500M-5.800 0H5.800", "#8a1c36", 1.5));
      }
      o += R(20, 92, 64, 3.6, "#f6bf3a") + "</g>";
      o += S("M52 24V101", n, 2.4) + p("M40 20Q52 26 64 20L52 42z", "#5a1830", b) + S("M40 20L52 42 64 20", "#f6bf3a", 2.6);
      // el portafolio
      o += E(82, 108, 34, 5, "#8f6534") + S("M74 72V66Q74 62 78 62H90Q94 62 94 66V72", n, 7) + S("M74 72V66Q74 62 78 62H90Q94 62 94 66V72", "#8a4f2a", 3.2);
      o += p("M58 72H108Q111 72 111 75V104Q111 108 107 108H59Q55 108 55 104V75Q55 72 58 72z", "#8a4f2a", b) + p("M56 72H110L108 88Q83 96 58 88z", "#a9673a", b);
      o += R(64, 72, 5, 24, "#5f3219") + R(97, 72, 5, 24, "#5f3219") + R(77, 86, 12, 10, "#e9c27a", 'rx="1.5" ' + b) + C(83, 91, 1.6, n);
      return o + S("M62 77Q72 76 82 76", "#cf9160", 2);
    }
  };

  L[103] = {
    que: "Un gorrión de papel recortado, sobre el trigo", tono: "#b02a30",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, r = "#c4212c", f = "#f8ecd2", o = R(0, 0, 120, 120, f), i;
      // el borde, con dientes de sierra
      o += C(60, 60, 56.5, "none", 'stroke="' + r + '" stroke-width="5"') + K.rueda(53, 36, function (a) { return g("rotate(" + (a * 180 / Math.PI).toFixed(1) + " 60 60)", p("M114.500 56.500L108.500 60 114.500 63.500z", r)); });
      // las espigas
      function espiga(x, y, t, s) {
        var q = S("M0 0V30", r, 2.6), k;
        for (k = 0; k < 5; k++) q += g("translate(0 " + (-k * 6.2) + ")", p("M0 2C-8 0-9-6-7-10-2-8 0-4 0 2zM0 2C8 0 9-6 7-10 2-8 0-4 0 2z", r));
        return g("translate(" + x + " " + y + ") rotate(" + t + ") scale(" + s + ")", q + p("M0-28Q-4-34 0-40 4-34 0-28z", r) + S("M-6-34L-10-44M6-34L10-44M0-38V-48", r, 1.5));
      }
      o += S("M26 104C50 92 74 92 98 100", r, 4) + espiga(24, 84, -16, 0.86) + espiga(98, 82, 14, 0.9);
      o += p("M40 100Q30 92 20 96 28 106 40 100zM82 97Q92 106 102 102 94 92 82 97z", r);
      // el gorrión
      o += S("M56 82L54 95M67 81L67 94", r, 3.4) + S("M49 96L59 94M62 95L73 94", r, 3);
      o += p("M25 43L36 38C38 27 48 22 57 25 66 28 69 35 72 41 82 46 90 54 94 62L112 78 104 80 106 87 88 78C80 84 68 87 57 84 44 80 37 70 38 58 38 53 37 50 36 47z", r);
      // los calados
      o += C(47, 35, 3.6, f) + C(47, 35, 1.7, r) + S("M52 27Q60 29 64 37", f, 2) + p("M37 45Q42 50 50 48 48 56 41 56 38 52 37 45z", f) + C(57, 43, 3, f);
      o += p("M58 51C72 46 84 54 92 66 82 74 66 74 58 64 55 59 55 55 58 51z", f) + p("M60 54C71 50 81 56 88 65 80 71 67 71 61 63 58 59 58 56 60 54z", r);
      o += S("M65 57Q69 61 68 67M72 57Q76 61 75 68M79 60Q82 63 81 67", f, 2.2);
      for (i = 0; i < 5; i++) o += p("M" + (43 + i * 5.6) + " " + (64 + i * 3.4) + "q5 1 4 6-5-1-4-6z", f);
      return o + S("M93 68L104 77M91 73L101 81", f, 1.8);
    }
  };

  L[104] = {
    que: "Una naranja de Jaffa, con el puerto detrás", tono: "#c06a1e",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#2b2a30", i, o = R(0, 0, 120, 120, "#f4dcae") + R(0, 0, 120, 30, "#efcf9a") + C(28, 26, 10, "#fff4d6");
      // el mar
      o += R(0, 60, 120, 60, "#2f8a98") + R(0, 60, 120, 9, "#57aab0");
      for (i = 0; i < 9; i++) o += S("M" + (4 + (i * 37) % 62) + " " + (73 + i * 5) + "h" + (9 + (i * 5) % 8), "#8fd0cf", 1.9);
      // la ciudad en la loma
      o += p("M40 62Q52 52 70 46T122 38V63z", "#a8794a");
      function casa(x, y, w, h, c) { return R(x, y, w, h, c, 'stroke="' + n + '" stroke-width="1.5"'); }
      o += casa(92, 32, 30, 20, "#fff0cf") + casa(72, 36, 13, 16, "#d9a866") + p("M71.500 36a7 7 0 0 1 14 0z", "#f6e6c2", 'stroke="' + n + '" stroke-width="1.5"');
      o += casa(86, 16, 9, 34, "#e9bf80") + p("M84 16L90.500 6 97 16z", "#b9573a", 'stroke="' + n + '" stroke-width="1.5"') + R(89, 20, 3.400, 7, n);
      o += casa(62, 22, 6, 30, "#fff8e6") + R(60, 29, 10, 3, n) + p("M61 22Q65 11 69 22z", "#3f8a72", 'stroke="' + n + '" stroke-width="1.5"');
      o += casa(104, 42, 16, 19, "#d9a866") + casa(86, 46, 19, 15, "#f6e6c2") + casa(68, 48, 19, 13, "#fff0cf") + casa(53, 52, 16, 9, "#e9bf80");
      [[57, 55], [72, 52], [79, 52], [90, 51], [98, 51], [108, 47], [100, 36], [107, 36], [77, 41]].forEach(function (m) { o += R(m[0], m[1], 2.800, 4.600, n); });
      // un velero del puerto
      o += g("translate(70 24)", p("M12 64H36L31 71H17z", "#6d3d24", 'stroke="' + n + '" stroke-width="1.6"') + p("M25 40V61H37z", "#fff8e6", 'stroke="' + n + '" stroke-width="1.6"') + S("M23.500 40V64", n, 2));
      // la naranja, ovalada, con sus hojas y su flor
      o += '<g transform="translate(-16 9) scale(.95)">' + E(64, 83, 30, 32, "#ef8b22", 'stroke="' + n + '" stroke-width="2.6"') + p("M84 61C98 76 96 104 74 113 54 117 42 106 38 96 56 108 88 102 84 61z", "#d56a14");
      o += E(50, 73, 7, 11, "#ffb95a", 'transform="rotate(28 50 73)"');
      [[62, 78], [72, 74], [68, 90], [56, 92], [80, 86], [60, 102], [46, 88], [76, 99]].forEach(function (m) { o += C(m[0], m[1], 1.3, "#b95510"); });
      var h = 'stroke="' + n + '" stroke-width="2.2" stroke-linejoin="round"';
      o += S("M64 54Q62 46 54 40", n, 5) + S("M64 54Q62 46 54 40", "#6f7f3a", 2.4) + p("M63 52C72 36 90 36 100 46 92 58 74 60 63 52z", "#3f7d42", h) + S("M66 52Q80 46 96 46", "#9cc46a", 1.8) + p("M61 52C50 42 34 46 28 57 38 64 54 62 61 52z", "#5a9a4a", h) + S("M58 52Q46 52 33 57", "#b9d98a", 1.8);
      return o + g("translate(61 54)", K.rueda(6.2, 5, function (a, x, y) { return g("rotate(" + (a * 180 / Math.PI - 90).toFixed(0) + ")", p("M0 0C-5 4-4 10 0 12 4 10 5 4 0 0z", "#fffaf0", 'stroke="' + n + '" stroke-width="1.5"')); }) + C(0, 0, 3, "#f2c23a", 'stroke="' + n + '" stroke-width="1.2"')) + "</g>";
    }
  };

  L[105] = {
    que: "Una mujer escucha la independencia por radio", tono: "#2b5f9e",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#1d1226", i, j, o = R(0, 0, 120, 120, "#f0a62c");
      // las ondas, como un estampado wax
      for (i = 8; i > 0; i--) o += C(30, 84, 10 + i * 11, i % 2 ? "#f0a62c" : "#e2622a") + K.rueda(15.5 + i * 11, 6 + i * 6, function (a, x, y) { return C((30 + x).toFixed(1), (84 + y).toFixed(1), 1.7, i % 2 ? "#fff0c4" : "#f9c95a"); });
      // el vestido
      var v = "M60 122C60 106 70 98 82 95H100C112 98 120 106 124 122z";
      o += p("M81 78L80 100Q90 108 101 99L100 66z", "#56301f") + p(v, "#2b5f9e", 'stroke="' + n + '" stroke-width="2.4"');
      o += '<clipPath id="l105-a"><path d="' + v + '"/></clipPath><g clip-path="url(#l105-a)">';
      for (j = 0; j < 3; j++) for (i = 0; i < 5; i++) o += C(66 + i * 14 + (j % 2) * 7, 104 + j * 9, 4, "#fff0c4") + C(66 + i * 14 + (j % 2) * 7, 104 + j * 9, 2, "#d8432f");
      o += "</g>" + S("M80 97Q90 107 101 97", "#f9c95a", 3);
      // la cara, de perfil
      o += p("M68 34C65 41 66 45 64.500 49L59 57.500Q58 61 62.500 61.500 59.500 63.500 59.500 66 61 67.500 62 68 60 70 61.500 73 64 74.500 64 77 65 84 73 84 80 84 84 80L102 70 104 40z", "#7d4a30") + p("M84 80Q92 74 94 62L103 66 100 76z", "#56301f");
      o += p("M67 51.500Q71 48 75 51.500 71 54 67 51.500z", "#fff6e4") + C(70, 51.3, 1.9, n) + S("M66.500 50.500Q71 47 76 51", n, 1.7) + S("M66 45Q71 41.500 77 44.500", n, 2.2) + S("M60 66.500Q64 67 67 66", "#4a2018", 1.8) + p("M59.500 65.500Q62 62.500 66 66 62 70 60.500 68z", "#a8403c");
      o += E(89, 58, 4, 6, "#7d4a30") + S("M87.500 55Q91 54 90.500 60", "#4a2a1c", 1.6) + C(89, 69, 4.4, "none", 'stroke="#f9c95a" stroke-width="2.4"');
      // el pañuelo atado
      o += p("M92 20C104 4 118 10 112 24 120 28 114 38 102 34z", "#d8432f", 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"') + p("M65 44C60 26 72 12 90 14 108 17 112 36 100 55 92 44 80 40 65 44z", "#2b5f9e", 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"');
      o += S("M66 38Q84 33 102 48M69 29Q88 24 106 38", "#f9c95a", 2.6) + C(80, 21, 2.6, "#fff0c4") + C(93, 23, 2.6, "#fff0c4") + C(78, 31, 2.2, "#d8432f") + C(91, 34, 2.2, "#d8432f") + C(82, 39, 1.8, "#fff0c4");
      // la radio
      o += R(0, 104, 120, 16, "#6b2f1e", 'opacity="0"') + R(9, 64, 46, 40, "#7a3d22", 'rx="6" stroke="' + n + '" stroke-width="2.6"') + R(13, 68, 38, 18, "#f3dfb0", 'rx="2"');
      for (i = 0; i < 6; i++) o += R(16 + i * 5.6, 70, 2.6, 14, "#b98a4c");
      o += R(23, 89, 18, 10, "#fff0c4", 'rx="1.5" stroke="' + n + '" stroke-width="1.6"') + S("M34 90.500V97.500", "#d8432f", 2) + C(17, 94, 3.6, "#f9c95a", 'stroke="' + n + '" stroke-width="1.6"') + C(47, 94, 3.6, "#f9c95a", 'stroke="' + n + '" stroke-width="1.6"') + R(6, 104, 54, 16, "#3a1a1c");
      return o;
    }
  };

  L[106] = {
    que: "Una bicicleta cargada de arroz en la selva", tono: "#4f7f3c",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#22201c", b = 'stroke="' + n + '" stroke-width="2.2" stroke-linejoin="round"', i, o = R(0, 0, 120, 120, "#f2dfae") + C(90, 28, 13, "#d9532f");
      // los cerros, como en un grabado de Dong Ho
      o += p("M0 60Q14 30 30 44 44 24 62 46 80 32 94 50 108 42 120 54V120H0z", "#9db67a") + p("M0 78Q18 52 38 66T78 62 120 72V120H0z", "#5f9150") + p("M0 100Q60 92 120 100V120H0z", "#a8703c") + S("M0 100Q60 92 120 100", n, 2);
      function rueda(x) { return C(x, 88, 17, "none", 'stroke="' + n + '" stroke-width="4.6"') + K.rueda(16, 10, function (a, u, w) { return S("M" + x + " 88L" + (x + u).toFixed(1) + " " + (88 + w).toFixed(1), "#6a6456", 1.2); }) + C(x, 88, 3.4, "#d9a441", b); }
      // el que la lleva, del otro lado
      o += p("M40 72C40 54 44 46 56 45H62C74 46 78 54 78 72z", "#3a5f7a", b) + R(54, 38, 10, 9, "#b9794c") + E(59, 33, 9, 10, "#c98a5a", b);
      o += S("M54.500 35H56.500M61.500 35H63.500", n, 2.2) + S("M57 39.500Q59 40.500 61 39.500", "#7a3b28", 1.6);
      o += p("M34 30Q58 1 84 30 58 37 34 30z", "#e6c26a", b) + S("M59 13L47 30M59 13V32M59 13L71 30", "#b58a3c", 1.5);
      // los brazos y las cañas de bambú
      o += S("M25 72L25 42", n, 5.6) + S("M25 72L25 42", "#c9b04a", 3) + S("M94 74L98 46", n, 5.6) + S("M94 74L98 46", "#c9b04a", 3);
      o += S("M44 54Q36 62 27 52", n, 10) + S("M44 54Q36 62 27 52", "#3a5f7a", 6) + S("M74 54Q86 64 95 56", n, 10) + S("M74 54Q86 64 95 56", "#3a5f7a", 6) + C(26, 51, 4.2, "#c98a5a", b) + C(96, 56, 4.2, "#c98a5a", b);
      // la bicicleta
      o += rueda(28) + rueda(92) + S("M28 88L40 68H82L92 88M82 68L60 90 40 68M28 88H60", n, 4) + S("M84 70L94 74", n, 3.4);
      // las bolsas
      o += p("M36 66Q34 60 42 60H56Q60 60 60 66L61 92Q61 98 54 98H40Q33 98 34 91z", "#e9d6a2", b) + p("M60 66Q60 60 66 60H78Q85 60 84 66L86 91Q86 98 79 98H66Q60 98 60 92z", "#d8bd80", b);
      o += S("M35 72H60M34.500 86H61M61 72H85M61 86H86", "#8a5a2c", 2.4) + S("M47 61V97M73 61V97", "#8a5a2c", 2.4);
      // hojas adelante
      o += p("M2 120Q6 96 24 92 20 110 10 122zM14 122Q24 106 40 108 32 120 22 124z", "#2f6a3c", b) + p("M118 120Q114 98 98 94 100 112 110 122z", "#2f6a3c", b);
      return o;
    }
  };

  L[107] = {
    que: "Ir a pie, con el colectivo vacío al lado", tono: "#4a7a4c",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#201a22", b = 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"', i, o = R(0, 0, 120, 120, "#f0b79a");
      // el colectivo, sin nadie adentro
      o += R(8, 10, 130, 66, "#f7ecd0", 'rx="12" ' + b) + p("M8 45H130V76H14Q8 76 8 70z", "#4f9a5c", b) + R(9, 43, 130, 4.500, "#e9b23a");
      o += p("M12 21Q12 18 15 18H24V40H12z", "#9fc4cc", b);
      for (i = 0; i < 5; i++) o += R(30 + i * 19, 18, 15, 22, "#9fc4cc", 'rx="2.5" ' + b) + p("M" + (32 + i * 19) + " 34L" + (39 + i * 19) + " 20H" + (42.5 + i * 19) + "L" + (33.5 + i * 19) + " 39H" + (32 + i * 19) + "z", "#d9ecea") + R(35 + i * 19, 34, 9, 6, "#8a4a32");
      o += C(11, 58, 3, "#fff3b8", 'stroke="' + n + '" stroke-width="1.6"') + C(38, 78, 10, n) + C(38, 78, 4.500, "#b9b2a4");
      // la vereda
      o += R(0, 92, 120, 28, "#d8c6a8") + R(0, 90, 120, 3, n) + S("M26 93L12 120M72 93L70 120", "#b5a07c", 2);
      // los que caminan, hacia la izquierda
      function T(d, c, w) { return S(d, n, w + 3.800) + S(d, c, w); }
      function zap(x, y, t, c) { return g("translate(" + x + " " + y + ") rotate(" + t + ")", p("M3.500-3.500H-2.500Q-5 0-9 .5-10 4-8 4H3.500z", c, 'stroke="' + n + '" stroke-width="1.8" stroke-linejoin="round"')); }
      function cabeza(c) { return R(-2.500, -2, 6, 9, c) + p("M-6-9Q-6-14 0-14 7-14 7-7 7 0 1 1-4 1-5-2L-7.500-4z", c, 'stroke="' + n + '" stroke-width="1.8" stroke-linejoin="round"'); }
      // una mujer de vestido y sombrero
      o += g("translate(27 51)", T("M3 34L8 46 13 53", "#5f3623", 4.400) + zap(15, 54, -28, "#2f4f8a") + T("M-2 34L-5 46-6 54", "#7a4830", 4.400) + zap(-6, 57, 0, "#2f4f8a") +
        p("M-6 6H6L8 18 14 38Q0 43-12 38L-7 18z", "#d8432f", b) + S("M-7 18H8", "#fff3dc", 2.600) + T("M1 10L5 20-3 26", "#d8432f", 4) + C(-4, 26, 2.800, "#7a4830", 'stroke="' + n + '" stroke-width="1.5"') + p("M-9 27H2V36H-9z", "#f2c23a", 'stroke="' + n + '" stroke-width="1.8"') + cabeza("#7a4830") + S("M-10-9.500Q0-13 10-8", n, 4) + p("M-6-11Q-4-19 2-18 8-17 7-9z", "#fff3dc", 'stroke="' + n + '" stroke-width="1.8"'));
      // un hombre con el saco al hombro
      o += g("translate(62 45)", T("M3 32L9 46 17 57", "#3d3a5c", 6) + zap(19, 59, -30, "#6b3a22") + T("M-2 32L-5 48-9 60", "#565280", 6) + zap(-9, 63.500, 0, "#8a4f2c") +
        p("M-7 7Q0 4 8 7L9 35H-8z", "#fff3dc", b) + S("M-8 33H9", n, 2.600) + T("M1 11L-6 21-13 15", "#fff3dc", 4) + C(-13, 14, 2.800, "#5f3623", 'stroke="' + n + '" stroke-width="1.5"') + cabeza("#5f3623") + p("M-5-10Q-5-16 1-16 9-15 7-5L3-9z", n));
      // una chica con sus libros
      o += g("translate(95 58)", T("M3 30L7 40 12 46", "#8a5638", 4) + zap(14, 47.500, -28, n) + T("M-2 30L-4 41-5 47", "#a3683f", 4) + S("M-4.500 44L-5 47", "#fffaf0", 4.400) + zap(-5, 50, 0, n) +
        p("M-6 6H6L7 17 13 33Q0 37-11 33L-6 17z", "#f2c23a", b) + S("M-6 17H7", "#4f9a5c", 2.600) + R(-9, 13, 8, 11, "#3c6fb0", 'stroke="' + n + '" stroke-width="1.8"') + T("M2 10L5 19-4 21", "#f2c23a", 3.600) + cabeza("#a3683f") + p("M-5-10Q-4-16 2-15 9-14 7-5L3-9z", n) + C(10, -7, 4, n) + S("M6-12L8-5", "#d8432f", 2.400));
      return o;
    }
  };

  L[108] = {
    que: "El pastillero redondo de la píldora", tono: "#c2487a",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#3a1638", i, o = R(0, 0, 120, 120, "#f58a3c");
      // flores de los sesenta
      function flor(x, y, r, c, m) { return g("translate(" + x + " " + y + ")", K.rueda(r, 6, function (a, u, w) { return C(u.toFixed(1), w.toFixed(1), (r * 0.62).toFixed(1), c); }) + C(0, 0, r * 0.62, m)); }
      o += flor(16, 24, 13, "#fbd04a", "#d8336a") + flor(104, 92, 14, "#e84f86", "#fbd04a") + flor(20, 102, 12, "#e84f86", "#fff3dc") + flor(64, 2, 11, "#fff3dc", "#e84f86");
      // el disco
      o += C(56, 65, 43, "#7a1f4e", 'opacity=".45"') + C(54, 61, 43, "#fff6ea", 'stroke="' + n + '" stroke-width="2.6"') + C(54, 61, 37, "#8fd0d4") + C(54, 61, 21, "#fff6ea", 'stroke="' + n + '" stroke-width="2.2"');
      o += K.rueda(29, 20, function (a, x, y, k) { var u = (54 + x).toFixed(1), w = (61 + y).toFixed(1); return k > 14 ? C(u, w, 3.500, "#4f9aa4") + C(u, w, 2.2, "#3b7f8a") : C(u, w, 4.100, "#fff", 'stroke="' + n + '" stroke-width="1.3"'); });
      // la perilla del medio, con su flecha
      o += C(54, 61, 13, "#e84f86", 'stroke="' + n + '" stroke-width="2"') + g("translate(54 61) rotate(-34)", p("M-9-3H3V-8L12 0 3 8V3H-9z", "#fff6ea"));
      // los dedos, con una pastilla
      var d1 = "M128 22Q112 18 103 24T92 41", d2 = "M128 62Q112 68 104 64T93 54", m = "#b9754c";
      o += S(d1, n, 16) + S(d2, n, 16) + p("M106 20H130V66H106Q114 44 106 20z", n) + C(86, 47.500, 6.500, "#fff", 'stroke="' + n + '" stroke-width="2.2"');
      o += S(d1, m, 11.500) + S(d2, m, 11.500) + p("M108 24H130V63H110Q118 44 108 24z", m) + S("M108 29Q116 42 111 58", "#8a5030", 2.200);
      return o + S("M91 42.500L94 36", "#d8336a", 6.500) + S("M92 53.500L97 58", "#d8336a", 6.500);
    }
  };

  L[109] = {
    que: "Cincel y martillo contra el Muro pintado", tono: "#7a4fa0",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#1c1826", b = 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"', i, o = R(0, 0, 120, 120, "#1f2450");
      // el muro, con el caño redondo de arriba
      o += R(0, 20, 120, 100, "#c9c6c0");
      o += p("M0 34C20 26 34 40 30 58S46 84 30 98 8 104 0 100z", "#e8528a") + p("M70 24H120V62C104 70 92 56 84 46S66 36 70 24z", "#3fa7c9") + p("M120 74C104 72 98 88 104 120H120z", "#f2c23a") + p("M26 120C30 100 52 102 64 108S84 112 88 120z", "#56a65a");
      o += S("M8 46C20 42 22 56 14 62S10 82 22 84", "#fff3dc", 4.4) + S("M90 34Q98 28 104 36T116 40", "#fff3dc", 4.4) + S("M40 30L50 38 58 29", "#d8432f", 4.6);
      o += R(0, 12, 120, 12, "#a9a6a4", 'stroke="' + n + '" stroke-width="2"') + S("M0 16H120", "#d8d5cf", 2.6) + S("M34 24V120M100 24V120", "#8f8b90", 1.8);
      // el agujero y la luz del otro lado
      o += p("M58 40L72 35 84 41 97 38 103 54 98 66 105 78 91 88 76 84 62 88 54 77 58 65 50 53z", "#8b8790", b) + p("M63 46L73 41 83 47 93 45 97 56 92 66 97 77 88 82 76 78 65 82 60 75 64 64 57 54z", "#ffe08a");
      o += C(80, 61, 10, "#fff6d6") + S("M73 41V79M88 46V81", "#7a4a34", 2.400);
      o += p("M50 92L56 90 58 96 52 98zM66 95L71 94 72 99 67 100zM44 103L48 101 50 106 45 107z", "#d9d6d0", 'stroke="' + n + '" stroke-width="1.6" stroke-linejoin="round"');
      // el cincel, en la mano izquierda
      o += g("translate(57 64) rotate(33)", p("M1 0L-7-4H-44V4H-7z", "#c3cbd6", b) + S("M-40-1.500H-10", "#eef2f6", 1.800));
      o += S("M4 100Q12 82 28 50", n, 18) + S("M4 100Q12 82 28 50", "#3c4f8c", 13.500) + g("translate(33 48) rotate(33)", p("M-8-7Q-9-10-5-10H7Q11-10 11-6V6Q11 10 7 10H-5Q-9 10-9 6z", "#d8432f", b) + S("M-8-3.500H4M-8 2.500H4", "#8f2320", 1.800));
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
