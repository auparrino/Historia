/*
 * Estación 6, plata, azúcar y fe (semanas 51-59).
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }

  L[51] = {
    que: "Subir de la mina con una vela en el pulgar", tono: "#a8472c",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, i, y, o = R(0, 0, 120, 120, "#1d1222");
      // la roca y la luz de las velas
      o += p("M0 0H34Q46 22 36 44T44 86 32 120H0z", "#4b2430") + p("M120 0H88Q78 26 86 50T80 92 90 120H120z", "#5a2c33") + p("M0 0H22Q32 26 22 50T30 92 20 120H0z", "#6b3436") + p("M120 0H100Q92 30 99 56T94 96 102 120H120z", "#7a3d38");
      o += p("M104 20L112 44 104 70 110 98", "none", 'stroke="#d8dce4" stroke-width="3.400" stroke-linejoin="round"') + p("M10 30L16 52 8 78", "none", 'stroke="#d8dce4" stroke-width="2.600" stroke-linejoin="round"');
      o += C(71, 30, 30, "#f0a040", 'opacity=".18"') + C(71, 30, 18, "#ffc45e", 'opacity=".3"');
      // la escalera de cuero
      o += S("M50 0V120", "#b98a56", 3.4) + S("M72 0V120", "#b98a56", 3.4);
      for (i = 0; i < 9; i++) { y = 8 + i * 14; o += S("M49 " + y + "H73", "#e0b67c", 3.2); }
      function hombre(x, yy, s, ropa, manta) {
        return '<g transform="translate(' + x + " " + yy + ") scale(" + s + ')">' + S("M-4 22Q-10 28-7 38", "#7c4a34", 6) + S("M4 22Q9 30 4 42", "#7c4a34", 6) + p("M-9 2Q0-4 9 2L8 24H-8z", ropa) + p("M-9 3Q-24 2-24 15T-9 25Q-4 14-9 3z", manta) + S("M-22 9Q-16 14-9 13M-20 20Q-14 20-8 18", "#f3e3c4", 1.6) + S("M-7 5Q2 11 9 5", "#f3e3c4", 2.6) +
          S("M7 4Q14-4 11-16", "#7c4a34", 5.4) + S("M-5 2Q-4-8 0-14", "#7c4a34", 5) + C(2, -6, 6.4, "#8a5238") + p("M-5-7Q-4-14 3-14 10-13 9-6 2-10-5-7z", "#2a1a1e") + "</g>";
      }
      o += hombre(60, 90, 0.95, "#3a7082", "#c9a25c") + hombre(60, 40, 1.05, "#b23a54", "#e0b04a");
      // la vela del que va adelante
      o += R(70.4, 13, 3.6, 10, "#fff3d6") + p("M72.200 2Q77 9 72.200 13 67.500 9 72.200 2z", "#ffd75e") + p("M72.200 6Q74.500 10 72.200 12.500 70 10 72.200 6z", "#fff7da");
      return o;
    }
  };

  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  function E(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (e || "") + "/>"; }

  L[52] = {
    que: "Un ángel con arcabuz, pintado en los Andes", tono: "#9c3f58",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#2a1418", oro = "#eab54a", i, o = R(0, 0, 120, 120, "#4a2a2c") + C(60, 46, 46, "#6d4038") + C(60, 42, 30, "#8a5a44");
      o += p("M0 104Q60 96 120 104V120H0z", "#33201f");
      // las alas
      function ala() {
        var q = p("M50 56C44 30 28 14 12 24 4 42 8 76 24 98 38 90 48 74 50 56z", "#e9e2d2");
        q += p("M50 56C44 32 30 20 16 28 10 42 14 64 24 80 38 76 48 66 50 56z", "#4b8a94") + p("M50 56C44 36 34 26 22 32 18 42 20 54 28 64 40 64 48 60 50 56z", "#c8493c");
        return q + S("M12 43L17 45M13 59L20 61M17 73L26 74M24 86L34 81", "#8d7f69", 2) + S("M20 36Q26 42 25 50M21 52Q28 54 30 62M34 30Q38 38 36 46", "#8f2f2a", 1.8);
      }
      o += ala() + g("translate(120 0) scale(-1 1)", ala());
      // las piernas y la casaca de brocado
      o += p("M44 98H58V120H46zM62 98H76L74 120H62z", "#3d6f7c") + p("M50 50H70C80 66 90 84 92 102 72 110 48 110 28 102 30 84 40 66 50 50z", "#b8324a") + p("M60 52L66 108H54z", "#8c2038");
      o += S("M28 102C48 110 72 110 92 102", oro, 4) + S("M55 54L51 106M65 54L69 106", oro, 2.2);
      [[42, 78], [38, 92], [78, 78], [82, 92]].forEach(function (m) { o += K.rueda(3.4, 4, function (a, u, w) { return C((m[0] + u).toFixed(1), (m[1] + w).toFixed(1), 2.2, oro); }); });
      // el arcabuz
      o += g("translate(61 72) rotate(-33)", p("M-46-3L-24-4-18-3.500V3.500L-26 5-44 10Q-49 4-46-3z", "#7a4524", 'stroke="' + n + '" stroke-width="1.8"') + R(-20, -3.5, 52, 7, "#7a4524", 'stroke="' + n + '" stroke-width="1.8"') + R(-16, -3.8, 68, 4.4, "#cfd3da", 'stroke="' + n + '" stroke-width="1.4"') + S("M-18-3Q-20-11-13-10", "#cfd3da", 2.4) + S("M-18 4Q-14 9-10 4", "#cfd3da", 1.8));
      // las mangas, con sus puños de encaje
      o += p("M50 50C36 50 28 62 30 76 34 84 44 86 48 80 50 72 52 62 50 50z", "#d14a5c", 'stroke="' + n + '" stroke-width="1.6"') + p("M70 50C84 48 92 54 92 62 90 70 80 74 74 70 70 64 69 58 70 50z", "#d14a5c", 'stroke="' + n + '" stroke-width="1.6"') + S("M36 60Q40 68 38 78M82 54Q80 62 84 68", oro, 2.2);
      o += C(47, 82, 6, "#fff6e4") + C(75, 68, 6, "#fff6e4") + C(50, 79, 4.2, "#e8b48c") + C(77, 62, 4.2, "#e8b48c");
      // la cara, el pelo y el sombrero de plumas
      o += p("M47 30C42 42 42 50 48 56H72C78 50 78 42 73 30z", "#5d3320") + p("M50 52Q60 62 70 52L67 48H53z", "#fff6e4") + R(56, 42, 8, 9, "#d99f78") + p("M51 30H69V36Q69 47 60 48 51 47 51 36z", "#f0c19c");
      o += C(56.5, 36, 1.4, n) + C(63.5, 36, 1.4, n) + S("M58 43Q60 44.5 62 43", "#b5453c", 1.5) + C(54, 40, 1.8, "#e58f7a") + C(66, 40, 1.8, "#e58f7a");
      o += p("M62 24C64 8 78 2 88 8 92 14 82 14 80 18 76 24 70 26 62 24z", "#fff6e4") + p("M58 24C52 6 62 0 72 4 76 8 68 10 68 14 68 20 64 25 58 24z", "#c8493c") + p("M66 25C74 14 88 14 94 20 92 26 76 28 66 25z", "#4b8a94");
      o += p("M49 28Q50 15 60 15T71 28z", n) + E(60, 28, 20, 4.6, n, 'transform="rotate(-5 60 28)"') + S("M50 26Q60 28 70 25", oro, 2.2);
      return o;
    }
  };

  L[53] = {
    que: "El zapato atado, bandera de los campesinos", tono: "#35689c",
    dibujo: function (K) {
      var R = K.R, p = K.p, n = "#1d1713", b = 'stroke="' + n + '" stroke-width="2.6" stroke-linejoin="round"', o = R(0, 0, 120, 120, "#efe0bd"), i;
      // el cielo rayado de un grabado en madera
      for (i = 0; i < 12; i++) o += S("M" + (i % 2 ? -4 : 6) + " " + (6 + i * 8) + "H" + (i % 3 ? 126 : 112), "#cdb88c", 1.5);
      // el asta y la bandera
      o += R(15, 6, 5, 116, "#8a5a30", b) + p("M17.5-4L22 8H13z", "#aab3bd", b);
      o += p("M20 16C38 8 52 26 72 18S98 12 112 20C108 38 114 58 110 80 96 74 84 84 68 82S38 74 20 84z", "#3f78b0", b);
      o += S("M42 20Q38 48 43 74M96 20Q100 48 94 74", "#2c5a8a", 2.4);
      // el zapato: cuero, vuelta y la tira larga
      o += g("translate(3 2)", p("M76 32C74 42 75 48 79 56 81 63 80 69 78 72H34C25 72 22 66 27 61 36 57 44 54 49 47 51 42 51 37 50 32z", "#fff6df", 'stroke="' + n + '" stroke-width="3" stroke-linejoin="round"') +
        p("M76 32C74 42 75 48 79 56 81 63 80 67 79 68H26C24 64 28 61 33 58 42 55 48 51 50 45 51 40 51 36 50 32z", "#b9733a") + p("M47 30H79L77 39H49z", "#d99a5a", b) + S("M27 69H78", n, 3) + S("M36 59Q40 62 40 67M69 54Q70 62 69 67", n, 1.8) +
        S("M49 47Q62 54 76 46M50 42Q62 48 75 41", n, 5) + S("M49 47Q62 54 76 46M50 42Q62 48 75 41", "#fff6df", 2.4) +
        S("M50 46C38 46 32 36 40 32 46 32 48 40 50 46C42 54 34 48 30 54M50 46C46 52 48 58 44 62", n, 5) + S("M50 46C38 46 32 36 40 32 46 32 48 40 50 46C42 54 34 48 30 54M50 46C46 52 48 58 44 62", "#fff6df", 2.4));
      // las herramientas de los que van abajo
      o += p("M0 112Q14 102 28 108 44 98 58 107 74 98 90 107 104 100 120 110V122H0z", n);
      o += S("M44 120V98M36 88V96Q36 99 44 99T52 96V88M44 99V87", n, 3.2) + S("M72 120L76 90", n, 3.4) + p("M73 91Q88 82 102 92 88 89 76 96z", "#aab3bd", 'stroke="' + n + '" stroke-width="2"');
      return o;
    }
  };

  L[54] = {
    que: "Una mano en la reja de la bodega", tono: "#2f7289",
    dibujo: function (K) {
      var R = K.R, p = K.p, i, o = R(0, 0, 120, 120, "#1a1216");
      // las tablas del techo y del costado
      for (i = 0; i < 9; i++) o += p("M" + (i * 14 - 3) + " 0H" + (i * 14 + 9) + "L" + (i * 20 - 14) + " 120H" + (i * 20 - 32) + "z", i % 2 ? "#30201f" : "#271a1b");
      o += '<linearGradient id="l54-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9e0e2" stop-opacity=".55"/><stop offset="1" stop-color="#b9e0e2" stop-opacity="0"/></linearGradient>' + p("M27 68H93L112 122H8z", "url(#l54-a)");
      // el cielo, del otro lado
      o += R(21, 11, 78, 60, "#4a2f26") + R(27, 17, 66, 50, "#6fbad0") + R(27, 40, 66, 27, "#a8dade") + p("M27 52Q40 42 54 48 64 40 76 48 86 44 93 50V67H27z", "#eef6ee") + K.pajaro(68, 29, 0.9, "#2f4a56");
      for (i = 0; i < 3; i++) o += R(41.5 + i * 16.5, 15, 4, 52, "#3a2520");
      for (i = 0; i < 2; i++) o += R(25, 30 + i * 18, 70, 4.4, "#432b23");
      o += R(21, 66, 78, 6, "#7a5140") + R(21, 11, 78, 5, "#5b3a2e");
      // la mano, apoyada en la reja
      var m = "#a3623f", s = "#2b1611", d = "M49 82L44 53M57 80L55.5 43M65 80L67.5 45M72 83L78.5 56", v = "M51 96L39 86 30 73";
      o += S(d, s, 11) + S(v, s, 11.5) + p("M48 124L50 102Q42 92 43.5 78H77Q79 92 71 102L74 124z", s);
      o += S(d, m, 7.6) + S(v, m, 8) + p("M50.5 124L52.5 101Q45 91 46 78H74.500Q76 91 68.5 101L71 124z", m);
      o += S("M44 53L44.5 56M55.5 43V46.500M67.5 45L67.2 48.500M78.5 56L77.7 59", "#ecc0a0", 4) + S("M49 84V90M57.5 83V90M65.5 83V90M72.5 84L72 90M56 106Q61 109 66 106", "#74412b", 1.9);
      return o;
    }
  };

  L[55] = {
    que: "El barco del rey Agaja, en tela cosida", tono: "#b0701c",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#1c1518", o = R(0, 0, 120, 120, "#e6ab3c"), i;
      function tela(d, c, h) { return p(d, c, 'stroke="' + h + '" stroke-width="1.5" stroke-dasharray="3 2.6" stroke-linejoin="round"'); }
      // el borde de triángulos
      o += C(60, 60, 56, "none", 'stroke="' + n + '" stroke-width="9"') + K.rueda(56, 26, function (a) { return g("rotate(" + (a * 180 / Math.PI).toFixed(1) + " 60 60) translate(116 60)", p("M4-5L-4 0 4 5z", "#d8432f")); });
      // las velas, los palos, el casco
      o += S("M60 18V76M37 28V76M83 28V76M88 72L104 58", n, 3.4);
      o += tela("M46 23H74L77 40H43z", "#fff3dc", "#d8432f") + tela("M44 44H76L79 64H41z", "#d8432f", "#fff3dc") + tela("M25 34H39L40 60H20z", "#2f6a9c", "#fff3dc") + tela("M81 34H94L98 58H81z", "#2f6a9c", "#fff3dc");
      o += tela("M60 11L74 15 60 19z", "#2f7a4f", "#fff3dc");
      o += tela("M16 64L30 66 32 72H84L98 66 102 69C98 82 92 90 84 92H36C26 88 18 78 16 64z", n, "#f06a48");
      for (i = 0; i < 4; i++) o += R(38 + i * 12.5, 77, 7, 6, "#fff3dc");
      // el mar y un pez
      o += '<clipPath id="l55-a"><circle cx="60" cy="60" r="51.5"/></clipPath><g clip-path="url(#l55-a)">' + tela("M6 88Q14 82 22 90T38 91 54 91 70 91 86 91 102 90 116 88V98H4z", "#3f9aa8", "#fff3dc") + tela("M40 104Q52 94 68 102L78 97V111L68 106Q52 113 40 104z", "#d8432f", "#fff3dc") + C(48, 103, 1.6, n) + "</g>";
      return o;
    }
  };

  L[56] = {
    que: "Un cimarrón toca el cuerno sobre los cañaverales", tono: "#4c7d3e",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#21120f", i, o = R(0, 0, 120, 120, "#f6d08a") + R(0, 0, 120, 26, "#f2b56a") + C(30, 30, 15, "#fff0c0");
      o += p("M0 62L16 46 28 54 46 34 64 50 84 28 104 46 120 38V120H0z", "#5b86a0") + p("M0 76Q20 58 40 68T84 60 120 62V120H0z", "#3f7d68");
      // el ingenio y el cañaveral, abajo y lejos
      o += p("M0 84Q30 74 64 86V120H0z", "#a9c04c");
      o += p("M10 81L13 69H21L24 81z", "#efe3cb") + S("M17 69L9 61M17 69L26 61M17 69L10 78M17 69L25 77", "#6a3d28", 1.8);
      for (i = 0; i < 9; i++) o += S("M" + (4 + i * 7) + " 122V" + (92 + (i % 3) * 4), "#6f8f2c", 2.6) + S("M" + (4 + i * 7) + " " + (94 + (i % 3) * 4) + "q-5-4-7 2M" + (4 + i * 7) + " " + (94 + (i % 3) * 4) + "q5-5 7 1", "#54762a", 2);
      // el hombre
      o += p("M44 122C46 100 56 90 70 88H88C104 90 112 104 114 122z", "#f4ead4") + p("M68 88L79 108 91 88z", "#6b3a26") + S("M58 108Q58 116 60 122M100 106Q100 114 99 122", "#cdbb98", 2);
      o += R(71, 74, 17, 18, "#57301f") + p("M62 46H97Q99 68 94 79 88 89 79 89 70 89 65 79 60 66 62 46z", "#7a4530") + p("M97 54Q103 53 101 61T95 67z", "#7a4530") + p("M88 46H97Q99 68 94 79 88 89 81 89 92 72 88 46z", "#643624");
      o += p("M60 50C58 32 68 24 80 24S102 32 99 50Q80 42 60 50z", "#d5453a") + S("M62 44Q80 35 98 44", "#f0a04a", 2.4) + p("M97 42Q108 42 110 52L104 50 103 57 96 48z", "#d5453a");
      o += S("M67 56Q71 53 75 56M84 56Q88 53 92 56", n, 2) + C(71.5, 59.5, 1.9, n) + C(87.5, 59.5, 1.9, n) + p("M77 58H81L84 67Q79 70 74 67z", "#57301f");
      // el abeng: se sopla por el costado, cerca de la punta
      o += E(69, 69, 6, 5, "#935539") + E(91, 69, 5, 5, "#85492f");
      o += g("translate(4 -3)", p("M95 77Q82 78 70 72C52 66 38 56 30 36L10 46C18 70 42 86 68 84 80 84 90 82 95 77z", n) + p("M92 77.500Q82 80 69 74.500C50 68 36 58 29 40L13 47.500C21 68 44 83 68 81.5 78 81 86 80 92 77.500z", "#f0dfb6") + p("M29 40L13 47.500Q15 52 17 55 27 52 33 48z", "#b98f5a") + S("M26 60Q42 76 66 78", "#cdb07a", 2.2) + g("rotate(-24 20 42)", E(20, 41, 11.5, 4.6, n) + E(20, 41, 8.4, 2.8, "#5a3424")));
      // la mano y el brazo
      o += S("M52 118Q44 104 52 88", "#f4ead4", 13) + S("M52 90L54 83", "#7a4530", 9) + S("M48 82L50 70M54 84L56 72M60 85L61 75", "#7a4530", 5);
      return o + S("M17 27Q24 21 32 25M14 19Q25 11 37 17", "#a8482c", 2.8);
    }
  };

  L[57] = {
    que: "Deshima, la isla en forma de abanico", tono: "#b8493c",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#23252f", i, j, a, o = R(0, 0, 120, 120, "#2f5f8a");
      // las olas
      for (j = 0; j < 6; j++) for (i = 0; i < 9; i++) o += S("M" + (i * 16 - (j % 2) * 8 - 8) + " " + (52 + j * 13) + "q8-8 16 0", "#4f82aa", 1.5);
      o += p("M0 0H120V27Q92 35 60 33T0 29z", "#efe0bb") + S("M0 29Q28 32 60 33T120 27", "#8c8674", 3.4);
      function casa(x, y, w, t, c) { return g("translate(" + x + " " + y + ") rotate(" + t + ")", R(-w / 2, 0, w, 5, "#fff8e6", 'stroke="' + n + '" stroke-width="1"') + p("M" + (-w / 2 - 2) + " 1L" + (-w / 2 + 2) + "-7H" + (w / 2 - 2) + "L" + (w / 2 + 2) + " 1z", c, 'stroke="' + n + '" stroke-width="1.3" stroke-linejoin="round"') + S("M" + (-w / 2 + 3) + "-4H" + (w / 2 - 3), "#a9b4c0", 1.2)); }
      // la ciudad de Nagasaki
      [[22, 12], [42, 10], [62, 11], [82, 10], [101, 13], [14, 24], [32, 24], [88, 24], [106, 23]].forEach(function (m) { o += casa(m[0], m[1], 15, 0, "#66707f"); });
      // un punto del abanico: el centro está en la ciudad
      function q(r, g2) { var t = g2 * Math.PI / 180; return (60 + r * Math.sin(t)).toFixed(1) + " " + (-10 + r * Math.cos(t)).toFixed(1); }
      function abanico(r1, r2, t) { return "M" + q(r1, -t) + "L" + q(r2, -t) + "A" + r2 + " " + r2 + " 0 0 0 " + q(r2, t) + "L" + q(r1, t) + "A" + r1 + " " + r1 + " 0 0 1 " + q(r1, -t) + "z"; }
      o += g("translate(0 6)", p(abanico(55, 99, 30), "#6e6a60", 'stroke="' + n + '" stroke-width="1.6"')) + p(abanico(55, 99, 30), "#f3dfae", 'stroke="' + n + '" stroke-width="1.8"') + p(abanico(58, 96, 28), "none", 'stroke="#a5763c" stroke-width="2"');
      o += p("M56 30H64V49H56z", "#c98d4a", 'stroke="' + n + '" stroke-width="1.3"') + S("M56 36H64M56 42H64", n, 1);
      // la huerta, las casas y el asta
      o += p("M" + q(66, 15) + "L" + q(90, 15) + "A90 90 0 0 0 " + q(90, 26) + "L" + q(66, 26) + "z", "#7fa353") + C(84.5, 58, 2.8, "#3f6b3a") + C(86, 69, 3, "#3f6b3a") + C(92.5, 62.5, 2.6, "#3f6b3a");
      for (i = 0; i < 3; i++) { a = [-21, -8, 8][i]; j = q(69, a).split(" "); o += casa(j[0], j[1], 13, -a, "#66707f"); }
      for (i = 0; i < 4; i++) { a = [-22, -11, 0, 11][i]; j = q(86, a).split(" "); o += casa(j[0], j[1], 14, -a, i === 2 ? "#c8503f" : "#66707f"); }
      // el barco holandés
      o += g("translate(64 107)", p("M-17-1H15L18-5 13 9H-12z", "#6b3d22", 'stroke="' + n + '" stroke-width="1.5"') + S("M-8 0V-16M4 0V-18", n, 1.8) + p("M-14-13H-3L-1-3H-15zM-1-15H9L12-3H0z", "#fff8e6", 'stroke="' + n + '" stroke-width="1.3"') + R(-17, -9, 7, 2, "#c8503f") + R(-17, -7, 7, 2, "#fff8e6") + R(-17, -5, 7, 2, "#2f5f8a"));
      return o;
    }
  };

  L[58] = {
    que: "Un cuervo y un casco en la nieve", tono: "#67758c",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#1c222e", b = 'stroke="' + n + '" stroke-width="2.2" stroke-linejoin="round"', i, r = K.azar(58), o = R(0, 0, 120, 120, "#a9b7c6") + R(0, 40, 120, 40, "#c3cdd6") + C(28, 32, 10, "#f2e6c8");
      // el pueblo sin humo y los árboles pelados
      o += p("M0 70Q40 60 120 68V90H0z", "#dfe6ec") + p("M4 68V58L11 51 18 58V68zM20 68V60L25 54 30 60V68zM8 52V38L11 30 14 38V54z", "#7d8a9b");
      o += S("M104 74V34M104 54L94 42M104 48L113 36M104 62L114 52M99 48L98 38M104 40L99 30", "#5d6a7c", 2.6);
      o += p("M0 84Q30 74 60 80T120 78V120H0z", "#f4f7f9");
      // el casco: calota con nervios, visera, barra, carrillera y cubrenuca
      function casco() {
        var q = "";
        for (i = 3; i >= 0; i--) q += p("M76 " + (68 + i * 6) + "Q" + (88 + i * 3) + " " + (70 + i * 6) + " " + (93 + i * 5) + " " + (78 + i * 7) + "L" + (86 + i * 4) + " " + (84 + i * 7) + "Q" + (82 + i * 2) + " " + (78 + i * 6) + " 74 " + (78 + i * 6) + "z", i % 2 ? "#6d7787" : "#8791a0", b);
        q += p("M46 74H66L64 96Q57 104 50 94z", "#6d7787", b) + C(55, 82, 1.5, n) + C(60, 86, 1.5, n) + C(55, 90, 1.5, n);
        q += p("M32 74C30 50 44 38 60 38S90 50 90 74Q60 80 32 74z", "#8c97a6", b) + p("M60 38C78 38 90 50 90 74L76 76C78 58 72 46 60 38z", "#6d7787") + S("M58 39Q40 50 42 74M60 39Q54 54 57 76M62 39Q74 52 74 75", n, 1.8) + S("M38 60Q40 50 47 45", "#d4dbe3", 3);
        q += p("M36 68Q24 68 14 79 26 80 40 76z", "#a8b2bf", b) + S("M26 56V94", n, 6) + S("M26 56V94", "#a8b2bf", 2.6) + p("M22 91H30L29 99H23z", "#a8b2bf", b) + C(33, 71, 2, "#d9a441", 'stroke="' + n + '" stroke-width="1"');
        return q + S("M33 73Q60 79 89 73", "#d9a441", 1.6);
      }
      o += g("translate(-3 8) rotate(-7 60 70)", casco());
      // la nieve encima y adelante
      o += p("M60 46Q74 46 86 58 90 66 86 66 78 64 76 58 70 60 66 54 60 54 62 46z", "#ffffff") + p("M0 104Q16 94 32 101 50 110 66 101 88 92 120 106V122H0z", "#ffffff") + p("M30 112Q52 104 76 112 96 106 112 112 96 122 60 122 40 122 30 112z", "#d9e2ea");
      // el cuervo
      o += S("M55 46L54 38M60 46L60 38", n, 2.2) + p("M36 21L46 17Q50 10 58 13 64 16 66 22 76 26 92 40L78 38 86 46 70 41Q54 44 49 34 46 28 46 23z", n) + S("M62 26Q70 32 78 36", "#4a566e", 2.2) + C(52, 18, 1.5, "#f4f7f9");
      for (i = 0; i < 16; i++) o += C((r() * 116).toFixed(0), (6 + r() * 88).toFixed(0), (1 + r()).toFixed(1), "#ffffff");
      return o;
    }
  };

  L[59] = {
    que: "Flor, oruga y polilla, como las pintó Merian", tono: "#85862f",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#3a2a1c", i, o = R(0, 0, 120, 120, "#f3e7c6") + C(60, 60, 50, "#faf1d8");
      // el tallo y las hojas de a pares
      o += S("M34 122C40 92 46 70 50 44", "#5f7f34", 4);
      function hoja(x, y, t, m, s) {
        for (var q = S("M0 0H" + (m * 7 + 4), "#4f7030", 1.8), k = 0; k < m; k++) q += E(7 + k * 7, -5, 3, 5, k % 2 ? "#6f9a3e" : "#82ad4a") + E(7 + k * 7, 5, 3, 5, k % 2 ? "#5d8636" : "#6f9a3e");
        return g("translate(" + x + " " + y + ") rotate(" + t + ") scale(" + (s || 1) + ")", q + E(m * 7 + 7, 0, 5, 3, "#82ad4a"));
      }
      o += hoja(46, 66, 198, 4) + hoja(36, 110, 4, 4) + hoja(44, 76, 24, 4) + hoja(50, 50, -8, 5);
      // las flores, con los estambres largos
      function flor(x, y, t, s) {
        var q = S("M0 0Q-8-18-16-27M0 0Q-3-18-6-30M0 0Q3-18 6-30M0 0Q8-18 16-26", "#c22e2a", 1.7) + C(-16, -27, 1.8, "#e9b02c") + C(-6, -30, 1.8, "#e9b02c") + C(6, -30, 1.8, "#e9b02c") + C(16, -26, 1.8, "#e9b02c");
        [-100, -50, 0, 50, 100].forEach(function (a) { q += g("rotate(" + a + ")", p("M0 0C-9-6-8-16 0-17 8-16 9-6 0 0z", "#e2512b", 'stroke="#f3b63a" stroke-width="1.8"')); });
        return g("translate(" + x + " " + y + ") rotate(" + t + ") scale(" + s + ")", q + C(0, 0, 3.4, "#f3b63a"));
      }
      o += flor(28, 46, -48, 0.82) + flor(74, 36, 42, 0.82) + flor(50, 38, -4, 1) + C(44, 12, 3.4, "#e2512b") + C(54, 9, 3, "#8fae3e");
      // la oruga, verde, con rayas y un cuerno en la cola
      o += g("translate(30 93) rotate(-10) scale(.84)", S("M-16 0Q-6-7 4-1T22-3", n, 12.5) + S("M-16 0Q-6-7 4-1T22-3", "#8fc04a", 9.5) + S("M-14 2L-10-6M-7 0L-3-7M0 1L4-5M7 2L11-4M14 0L18-6", "#fffaf0", 1.7) + S("M-19-4L-25-11", "#c8402c", 2.8) + C(23, -3, 1.6, n));
      // la polilla
      function alas() { return p("M2-6C14-20 32-26 42-22 38-8 24 4 4 6z", "#8d7a66", 'stroke="' + n + '" stroke-width="1.8" stroke-linejoin="round"') + p("M3 4C16 0 26 4 28 12 20 20 8 18 2 10z", "#c9b394", 'stroke="' + n + '" stroke-width="1.8" stroke-linejoin="round"') + S("M12-10Q20-6 22 0M22-17Q29-12 31-6", "#e6d8bd", 2) + S("M9 8Q16 8 20 14", "#6a5646", 2.2) + C(33, -18, 2, n); }
      o += g("translate(80 78) rotate(12) scale(.78)", alas() + g("scale(-1 1)", alas()) + S("M-2-13Q-8-22-12-22M2-13Q8-22 12-22", n, 1.8) + p("M0-15C6-14 7-4 6 2 7 12 4 24 0 30-4 24-7 12-6 2-7-4-6-14 0-15z", "#6a5646", 'stroke="' + n + '" stroke-width="1.8"') +
        [5, 11, 17].map(function (y) { return C(-3.4, y, 2.1, "#f0a02c") + C(3.4, y, 2.1, "#f0a02c"); }).join(""));
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
