/*
 * Estación 3, creer y comerciar (semanas 21-29).  Cada una con la materia de
 * su lugar: barro, mosaico, papiro, latón, loza de tres colores, hoja de oro.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function G(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  function el(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (e || "") + "/>"; }

  L[21] = {
    que: "Una cabeza nok de barro, todavía en la tierra", tono: "#b2552a",
    dibujo: function (K) {
      var p = K.p, C = K.C, n = "#2c120c", b = "#d9783a", s = "#a94f22", o = K.R(0, 0, 120, 120, "#5b2418"), q;
      // las capas de la tierra
      o += p("M0 0H120V22Q90 30 60 24T0 28z", "#e9b765") + p("M0 28Q30 20 60 24T120 22V46Q80 56 50 48T0 52z", "#8d3b20") + p("M0 84Q30 76 62 84T120 80V120H0z", "#43190f");
      o += el(14, 70, 6, 4, "#8d3b20") + el(106, 66, 7, 4.500, "#8d3b20") + el(18, 94, 5, 3.500, "#6f2c1a") + el(101, 98, 6, 4, "#6f2c1a") + el(12, 42, 4, 3, "#5b2418") + el(108, 38, 4.500, 3, "#5b2418");
      // el peinado: rodetes
      q = [[-27, -21, -48], [27, -21, 48], [-16, -33, -22], [16, -33, 22], [0, -39, 0]].map(function (v) { return G("translate(" + v[0] + " " + v[1] + ") rotate(" + v[2] + ")", el(0, 0, 8.500, 10, s, 'stroke="' + n + '" stroke-width="1.800"') + S("M-3.500 6Q-4-2-1-7M3.500 6Q4-2 1-7", n, 1.400)); }).join("");
      // orejas, cuello partido y cara
      q += p("M-25-2Q-35-5-34 7-31 15-24 13zM25-2Q35-5 34 7 31 15 24 13z", s) + C(-29, 5, 2, n) + C(29, 5, 2, n) + p("M-14 28V46L-8 42-3 48 4 43 9 47 14 42V28z", s);
      q += p("M0-33C20-33 28-22 28-4 27 18 17 40 0 40S-27 18-28-4C-28-22-20-33 0-33z", b) + p("M10-32C23-29 28-19 28-4 27 18 17 40 0 40 13 31 20 12 20-5 20-18 17-27 10-32z", s);
      q += p("M-27-13Q0-29 27-13L26-19Q0-35-26-19z", n) + S("M-20-19.500L-18-25M-10-23L-9-28M0-24V-30M10-23L9-28M20-19.500L18-25", b, 1.800);
      // las cejas en arco y los ojos: triángulos con la pupila agujereada
      q += S("M-24-3Q-14-16-4-5M24-3Q14-16 4-5", n, 2.600) + p("M-23 1Q-13-5-4 1L-13 16zM23 1Q13-5 4 1L13 16z", "#f9c48c", 'stroke="' + n + '" stroke-width="2.400" stroke-linejoin="round"') + C(-13, 5.600, 3.800, n) + C(13, 5.600, 3.800, n);
      q += p("M-3 3H3L9 18Q0 23-9 18z", "#ee9a5c") + C(-4, 17.500, 1.900, n) + C(4, 17.500, 1.900, n);
      q += el(0, 29, 10.500, 5.200, "#7d3018") + S("M-9 29H9", n, 2.800);
      // la rajadura y los granos del barro
      q += S("M17-28L13-20 18-12M-22 20L-17 23-16 29", n, 1.500) + C(-10, -6, 0.900, s) + C(-18, 17, 0.900, s) + C(-2, -9, 0.900, s) + C(10, 23, 0.900, n);
      o += G("translate(60 62) rotate(-6) scale(1.060)", q);
      // la tierra que todavía la tapa
      return o + p("M0 104Q24 94 42 103T78 101 120 98V120H0z", "#6f2c1a") + el(40, 110, 5, 3, "#8d3b20") + el(82, 109, 6, 3, "#43190f");
    }
  };

  L[22] = {
    que: "La escalera que soñó Perpetua en la cárcel", tono: "#3f5a9c",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#1f3468"), i, t, y, a, n = "#12203f";
      // el cielo, en mosaico
      [[58, "#2c4a8a"], [44, "#3f6bab"], [31, "#e0a63c"], [20, "#ffdf86"]].forEach(function (v) { o += C(60, 6, v[0], v[1]) + C(60, 6, v[0] - 3, "none", 'stroke="#fff" stroke-opacity=".28" stroke-width="2" stroke-dasharray="2.500 2"'); });
      // la escalera de bronce, con los hierros a los lados
      function hierro(x, yy, s, r, k) {
        var h = k === 0 ? p("M-2.600 0V-15L0-20 2.600-15V0z", "#e8eef2") + S("M-5 0H5", "#c9862c", 2.600) + S("M0 0V5", "#c9862c", 3) : k === 1 ? S("M0 5V-12", "#8a5a2c", 2.400) + p("M-4-11L0-22 4-11z", "#e8eef2") : S("M0 5V-9Q0-19 8-17 11-14 7-11", "#e8eef2", 2.800);
        return G("translate(" + x + " " + yy + ") rotate(" + r + ") scale(" + s + ")", h);
      }
      o += hierro(75, 82, 1.250, 66, 0) + hierro(73, 64, 1.150, 60, 2) + hierro(71, 46, 1.050, 58, 1) + hierro(69, 29, 0.850, 55, 0) + hierro(51, 27, 0.850, -58, 1);
      o += S("M45 104L55 6M75 104L65 6", "#8c4f1c", 5) + S("M45 104L55 6M75 104L65 6", "#e39a3e", 2.800);
      for (i = 0; i < 9; i++) { t = i / 9; y = 96 - 92 * (1 - Math.pow(1 - t, 1.250)); a = 15 - 10 * (104 - y) / 98; o += S("M" + (60 - a).toFixed(1) + " " + y.toFixed(1) + "H" + (60 + a).toFixed(1), "#e39a3e", 3); }
      // la serpiente, al pie
      o += S("M100 84Q112 92 100 102 84 112 62 108T22 108Q6 102 16 92", "#1d5a48", 13) + S("M100 84Q112 92 100 102 84 112 62 108T22 108Q6 102 16 92", "#4fa277", 8) + S("M102 98Q84 110 62 105T24 105", "#bfe0a0", 2.400, 'stroke-dasharray="1 5"') + p("M94 87Q95 74 104 66 104 78 107 88z", "#1d5a48") + p("M97 86Q98 78 102 73 102 80 104 87z", "#4fa277");
      o += p("M12 97Q8 82 22 78 38 78 47 88L44 94 30 97z", "#1d5a48") + p("M14 94Q12 84 23 81 36 81 44 88L30 92z", "#4fa277") + C(25, 86, 2.800, "#ffdf86") + C(25.500, 86, 1.300, n) + S("M45 91L53 89M49 90L53 93", "#e5533a", 1.800);
      // Perpetua, que le pisa la cabeza
      o += S("M39 62Q40 72 36 79M31 62Q29 70 30 78", "#d99a72", 4) + p("M28 40Q35 35 42 40L45 68Q35 72 24 67z", "#fdf6e6") + S("M33 45L32 66M38 45L40 67", "#d5c3a4", 1.600) + S("M40 43Q47 45 53 40", "#d99a72", 4);
      o += p("M28 40Q34 36 42 40L38 46 27 55z", "#c0472f") + C(36, 31, 6.200, "#d99a72") + p("M29 35Q27 23 37 23 44 24 42.500 29 36 28 35 33 34 38 29 35z", "#3a1d16");
      return o;
    }
  };

  L[23] = {
    que: "Santa Sofía en obra, bajo un sol sin brillo", tono: "#77608e",
    dibujo: function (K) {
      var p = K.p, R = K.R, C = K.C, i, o = R(0, 0, 120, 120, "#6d6386"), m = "#4a2f35";
      o += p("M0 20Q30 12 60 20T120 16V34Q90 42 60 34T0 38z", "#7d7394") + p("M0 52Q40 44 70 52T120 48V70H0z", "#8b7f9c");
      // el sol, apagado
      o += C(88, 27, 17, "#8f86a3") + C(88, 27, 11, "#d9d3d6");
      // la iglesia, sin minaretes
      o += p("M30 62Q30 46 46 46H74Q90 46 90 62V70H30z", "#c98a72") + p("M34 46Q36 24 60 24T86 46z", "#e3b04a") + p("M60 24Q84 24 86 46H72Q72 30 60 24z", "#b9822f");
      o += R(33, 45, 54, 7, "#f2dcb4"); for (i = 0; i < 9; i++) o += R(36 + i * 5.700, 46.500, 2.600, 5.500, m);
      o += p("M10 70Q11 54 30 54V70zM110 70Q109 54 90 54V70z", "#a9763a") + R(8, 69, 104, 27, "#dba58a") + R(27, 54, 9, 42, "#c07f68") + R(84, 54, 9, 42, "#c07f68") + R(8, 69, 104, 3.500, "#f2dcb4");
      o += p("M40 69V66A20 18 0 0 1 80 66V69z", "#f2dcb4") + p("M44 69V67A16 14 0 0 1 76 67V69z", "#8f5a50") + S("M52 69V57M60 69V54M68 69V57", "#f2dcb4", 2);
      for (i = 0; i < 3; i++) o += p("M" + (43 + i * 13) + " 96V85a4 4 0 0 1 8 0V96z", m);
      [13, 20, 97, 104].forEach(function (x) { o += p("M" + x + " 87V80a2 2 0 0 1 4 0V87z", m); });
      // los andamios y la grúa
      o += S("M17 96V28M29 96V17M16 41H43M16 55H31M16 69H31M16 83H31M17 55L29 41M17 69L29 55M17 83L29 69", "#33202c", 2.600) + S("M29 19L55 8M29 31L55 8M55 8V16", "#33202c", 2.600) + R(51, 15, 8, 6, "#f2dcb4");
      // el agua
      return o + R(0, 95, 120, 25, "#3c3a5c") + S("M14 102H46M58 104H92M30 110H66M76 112H98", "#8b7f9c", 2) + S("M82 101H94M84 107H92", "#d9d3d6", 2);
    }
  };

  L[24] = {
    que: "Un recibo de ovejas en griego y árabe", tono: "#8f7a2c",
    dibujo: function (K) {
      var p = K.p, C = K.C, i, n = "#2b1a12", o = K.R(0, 0, 120, 120, "#1f5a55"), q;
      for (i = 0; i < 6; i++) o += S("M0 " + (10 + i * 20) + "L120 " + (4 + i * 20), "#1a4d49", 5);
      // el papiro, con sus fibras cruzadas
      q = p("M-40-46L-30-44-20-47-6-45 8-47 22-45 40-46 39-20 41 0 38 24 40 46 24 44 10 47-8 45-24 47-40 45-38 20-41 0-39-24z", "#e6c987");
      for (i = 0; i < 9; i++) q += S("M-38 " + (-40 + i * 10) + "H38", "#d6b26a", 1.200) + S("M" + (-34 + i * 8.500) + "-44V44", "#dcbc78", 0.900);
      // «próbata» y 65 en griego; «shah», oveja, en árabe
      q += S("M-36-25V-34H-29V-25M-24.500-24V-34q6 0 6 3t-6 3M-14-29.500a3.600 4.500 0 1 0 7.200 0 3.600 4.500 0 1 0-7.200 0M-2-25V-34q5.500 0 5 2T-2-30q6.500 0 6 2.500T-2-25M8-25l3.700-9 3.700 9M9.500-28h4.500M18-34h7M21.500-34v9M28-25l3.700-9 3.700 9M29.500-28h4.500", n, 2.200);
      q += S("M-33-20h9M-32-15h7M-33-10h9M-10-19q-8-2-8 4.500t8 4.500M-17-15h6", n, 2.300);
      q += S("M32-4V5H12V-10M26 5V-2M19 5V-2", n, 3.300) + S("M2 5Q-6 4-4-1-1-5 2-2T2 5z", n, 3) + C(23, -8, 1.500, n) + C(27, -8, 1.500, n) + C(25, -12, 1.500, n);
      o += G("translate(58 50) rotate(-4)", q);
      // la oveja, de cola gorda
      o += S("M48 92V112M57 94V112M80 94V112M89 92V112", n, 5);
      o += p("M96 70Q110 72 107 88 105 98 97 95 92 84 96 70z", "#e2d3b4") + p("M42 76Q40 64 52 65 56 57 65 61 73 55 80 61 91 58 94 67 103 71 99 81 102 91 91 94 85 102 76 97 68 104 60 98 48 102 46 92 37 86 42 76z", "#fbf3e0") + S("M56 74q4-5 8 0M72 70q4-5 8 0M64 86q4-5 8 0M80 84q4-5 8 0", "#d9c7a2", 2.400);
      o += p("M26 70Q30 62 41 64L48 74Q46 86 38 88L26 90Q19 88 21 82z", "#7a4a2c") + p("M42 64Q54 62 55 74 46 78 40 70z", "#5a3320") + C(32, 74, 1.900, "#fbf3e0") + S("M22 85L27 84", n, 1.500) + p("M32 66Q36 56 46 62 46 68 40 68z", "#fbf3e0");
      return o;
    }
  };

  L[25] = {
    que: "Un astrolabio, el cielo en un disco", tono: "#2f5f9e",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#16295a"), d = "#e6b04a", n = "#5b3a12";
      [[14, 44], [22, 28], [34, 14], [9, 64], [16, 88], [32, 110], [88, 14], [100, 30], [108, 50], [111, 74], [100, 98], [84, 112], [42, 24], [78, 22], [60, 117]].forEach(function (v, j) { o += p("M0-3.400L.8-.8 3.400 0 .8.8 0 3.400-.8.8-3.400 0-.8-.8z", "#dfe8ff", 'transform="translate(' + v[0] + " " + v[1] + ") scale(" + (j % 3 ? 0.700 : 1.200) + ')"'); });
      o += S("M60 0V8", "#c0472f", 3) + C(60, 11, 4.500, "none", 'stroke="' + d + '" stroke-width="2.600"') + p("M44 30Q46 20 54 20 55 15 60 14 65 15 66 20 74 20 76 30z", d) + C(60, 22.500, 2.400, n);
      o += C(60, 68, 45, d) + C(60, 68, 45, "none", 'stroke="' + n + '" stroke-width="1.500"') + C(60, 68, 36.500, "#1f4a86");
      o += K.rueda(1, 48, function (t, x, y, j) { var k = j % 4 ? 41 : 38.500; return S("M" + (60 + x * k).toFixed(1) + " " + (68 + y * k).toFixed(1) + "L" + (60 + x * 43.500).toFixed(1) + " " + (68 + y * 43.500).toFixed(1), n, j % 4 ? 1 : 1.700); });
      // la lámina: los círculos del horizonte
      o += '<defs><clipPath id="l25-a"><circle cx="60" cy="68" r="36.500"/></clipPath></defs><g clip-path="url(#l25-a)">';
      [34, 26, 18, 10].forEach(function (k, j) { o += C(60, 56 - j * 0.500, k, "none", 'stroke="#7fb0dc" stroke-width="1.100"'); });
      o += "</g>";
      // la araña: la eclíptica y las puntas que marcan estrellas
      o += C(60, 68, 34.500, "none", 'stroke="' + d + '" stroke-width="3.600"') + C(60, 57.500, 22, "none", 'stroke="' + d + '" stroke-width="5"') + C(60, 57.500, 22, "none", 'stroke="' + n + '" stroke-width="1" stroke-dasharray="1 4.760"');
      o += S("M26 68H94M60 79V102", d, 2.800);
      [[36, 90, 40], [47, 96, 10], [84, 90, -40], [73, 96, -14], [32, 52, 130], [88, 52, -130], [50, 62, 160], [71, 60, 200]].forEach(function (v) { o += G("translate(" + v[0] + " " + v[1] + ") rotate(" + v[2] + ")", p("M-3.500 7Q-4 0 0-9 1-2 3.500 1 4 5 2 7z", "#ffd97a")); });
      // la regla
      return o + G("translate(60 68) rotate(-34)", p("M-43-1.800H-7L0-4 7-1.800H43V1.800H7L0 4-7 1.800H-43z", "#fff0c0", 'stroke="' + n + '" stroke-width="1"') + K.R(-31, -5, 4, 10, "#fff0c0", 'stroke="' + n + '" stroke-width="1"') + K.R(27, -5, 4, 10, "#fff0c0", 'stroke="' + n + '" stroke-width="1"')) + C(60, 68, 5, d, 'stroke="' + n + '" stroke-width="1.500"') + C(60, 68, 1.600, n);
    }
  };

  L[26] = {
    que: "Un camello de loza en tres colores", tono: "#a8641f",
    dibujo: function (K) {
      var p = K.p, C = K.C, c = "#f6e7c2", a = "#cf7f22", b = "#96501a", v = "#3f8a50", o = K.R(0, 0, 120, 120, "#213a5c"), q;
      // el medallón de perlas de las sedas
      o += K.rueda(54, 26, function (t, x, y) { return C((60 + x).toFixed(1), (60 + y).toFixed(1), 4.600, "#f6e7c2"); }) + C(60, 60, 47.500, "#a33a30");
      o += K.R(28, 98, 64, 7, c) + K.R(28, 101.500, 64, 3.500, "#cbb68a");
      // las patas
      q = p("M43 72L41 86 43 98H50L48.500 86 54 72zM80 70L85 84 83 98H90L92 83 89 66z", b) + p("M50 72L50 86 52 98H59L57.500 86 62 72zM72 70L77 85 74 98H81L84 84 83 68z", a) + p("M43 95H50V99H42zM52 95H59V99H51zM74 95H81V99H73zM83 95H90V99H82z", c);
      // el cuerpo, las jorobas y el cuello
      q += p("M40 60Q44 50 50 50 52 38 58 42 62 48 64 52 70 52 74 50 76 38 82 41 87 46 89 56 94 66 88 74 76 80 64 77 50 80 43 74z", a) + p("M50 50Q51 37 57 40 62 45 63 52zM74 51Q75 37 82 40 87 45 88 54z", c) + p("M58 41Q62 45 63 52H59zM83 41Q87 46 88 54H83z", "#d9c08c");
      q += p("M46 78Q34 76 31 62 29 50 32 40L40 38Q40 52 47 55z", a) + p("M32 40Q28 52 31 62 34 74 44 77 36 64 37 52z", c) + S("M90 58Q96 64 93 74", b, 3) + C(93, 75, 2.600, c);
      // la cabeza, que brama
      q += p("M30 42Q29 32 36 29L20 20Q16 20 16 25L27 34 21 35Q19 38 23 40L31 43 41 42Q45 34 40 29 38 26 34 28z", a) + p("M35 29Q36 21 42 25 43 30 40 32z", c) + C(33, 31, 1.800, "#2b140c") + S("M18 26L28 34 22 36", "#5e1f18", 2) + p("M39 30L46 27 43 35z", b);
      // la manta y la carga
      q += p("M52 52Q68 46 84 52L86 66Q84 70 82 66 80 76 77 68 74 72 71 68 69 79 66 70 62 74 60 69 57 76 54 68 51 70 50 64z", v) + p("M54 54Q68 49 82 54L83 60Q68 55 53 60z", c) + el(68, 46, 9, 7, v) + S("M61 46H75M68 39V53", c, 2);
      return o + G("translate(2 0)", q) + S("M44 64Q48 70 46 76M87 60Q90 66 86 72", c, 2.200);
    }
  };

  L[27] = {
    que: "Una dama de Heian escribe de espaldas", tono: "#94407a",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#e8be5a"), i, n = "#17121c", h;
      for (i = 0; i < 20; i++) o += K.R((i % 5) * 26 - 4, Math.floor(i / 5) * 26 - 4, 25, 25, i % 3 ? "#edc766" : "#e2b44c");
      // el piso de estera y la cortina
      o += p("M0 78L120 66V120H0z", "#8fa65a") + S("M0 78L120 66M0 100L120 92", "#4f6a38", 2.400);
      o += K.R(74, 0, 46, 9, "#3a2420") + p("M78 9H88V52Q83 55 78 51zM90 9H100V49Q95 53 90 50zM102 9H112V46Q107 50 102 47z", "#f6efe2") + S("M83 10V44M95 10V42M107 10V40", "#c0472f", 2.600);
      // las capas del vestido
      [["#f6efe2", 0], ["#3f8a72", 5], ["#f0a0a0", 10], ["#d2564c", 15]].forEach(function (v) { h = v[1]; o += p("M52 46Q32 52 " + (22 + h * 0.400) + " 76L" + (8 + h) + " " + (106 - h * 0.700) + "Q50 " + (124 - h * 1.100) + " " + (98 - h) + " " + (108 - h * 0.800) + "L" + (84 - h * 0.400) + " 74Q78 52 60 46z", v[0]); });
      o += p("M52 46Q34 50 30 74L27 92Q50 104 79 93L78 72Q76 50 60 46z", "#7c2f78");
      // la manga, la mano y el pincel
      o += p("M66 52Q82 58 92 72L84 92Q72 84 64 84z", "#f6efe2") + p("M66 52Q80 57 90 70L82 88Q72 81 62 81z", "#3f8a72") + p("M64 50Q78 55 87 68L79 84Q70 78 60 78z", "#94408e") + [[70, 62], [78, 70], [37, 76], [70, 88]].map(function (v) { return C(v[0], v[1], 2.600, "#f0c0d0"); }).join("");
      o += p("M80 95L108 84 118 97 90 109z", "#fffaf0", 'stroke="#c9a860" stroke-width="1"') + S("M95 94l3 7M101 91.500l4 8M107 89l3 6", n, 1.900);
      o += S("M95 58L88 88", "#8a3322", 2.800) + p("M88.900 83L87 95 92 84z", n) + p("M84 71Q92 68 96 74 96 79 90 80 85 80 83 77z", "#f3d3b4") + S("M88 74H94M88 77H93", "#c98f6c", 1);
      // el pelo, que baja hasta el piso
      o += p("M56 20C68 20 71 32 68 42 66 52 68 70 66 86 64 100 56 108 44 110 38 111 34 108 38 102 46 90 44 62 44 42 41 30 45 20 56 20z", n) + S("M56 26Q50 50 52 74T46 104M61 30Q58 54 59 76T54 100", "#4a4060", 1.700);
      return o;
    }
  };

  L[28] = {
    que: "Una maya teje con telar de cintura", tono: "#2c8a8c",
    dibujo: function (K) {
      var p = K.p, C = K.C, n = "#2a1512", o = K.R(0, 0, 120, 120, "#efd3a0"), i, q = "", s = "#b5683c", c = ["#c0392b", "#f6e7c2", "#2c8a8c", "#f0b03a", "#c0392b", "#f6e7c2", "#2c8a8c"];
      o += K.R(0, 0, 120, 17, "#c0392b") + K.R(0, 17, 120, 3, n);
      for (i = 0; i < 6; i++) o += p("M" + (8 + i * 20) + " 14V5H" + (20 + i * 20) + "V11H" + (14 + i * 20) + "V9", "none", 'stroke="#f0b03a" stroke-width="2.400"');
      o += K.R(0, 102, 120, 18, "#2c8a8c") + K.R(0, 100, 120, 3, n);
      // el árbol y el pájaro
      o += p("M96 101Q100 70 95 44L104 42Q107 70 112 101z", "#6b4226", 'stroke="' + n + '" stroke-width="2"') + S("M100 46Q102 34 112 30", "#6b4226", 5) + p("M103 32Q108 20 118 24 116 36 103 32zM102 46Q110 40 118 48 110 54 102 46z", "#4f8a3c", 'stroke="' + n + '" stroke-width="1.600"');
      // el telar, del árbol a la cintura
      o += S("M98 46L84 56M98 46L90 62", n, 1.800) + G("translate(86 58) rotate(139)", (function () { for (i = 0; i < 7; i++) q += K.R(i * 5.800, -11, 6, 22, c[i], 'stroke="' + n + '" stroke-width=".8"'); return q; })() + S("M0-14V14", "#8a4a22", 4) + S("M24-14V14", "#fff3d6", 2.600) + S("M41-14V14", "#8a4a22", 4));
      // la mujer, de rodillas
      o += p("M20 100Q16 82 32 78L58 84Q70 90 68 100z", "#2c6f8a", 'stroke="' + n + '" stroke-width="2.200"') + S("M26 92Q44 88 64 95", "#f6e7c2", 2.400, 'stroke-dasharray="1 5"');
      o += p("M30 50Q40 44 48 52L52 82Q40 90 25 84 22 64 30 50z", "#fbf0d6", 'stroke="' + n + '" stroke-width="2.200"') + S("M27 72Q38 78 51 73M26 78Q38 84 52 79", "#c0392b", 2.400);
      o += S("M40 56Q46 68 62 68", n, 8.500) + S("M40 56Q46 68 62 68", s, 5) + C(64, 68, 3.600, s);
      // la cabeza, de perfil
      o += p("M34 50V42Q28 32 36 25 44 21 51 27L57 36 53 38 54 42 51 43 51 46 44 47V52z", s, 'stroke="' + n + '" stroke-width="2.200" stroke-linejoin="round"');
      o += p("M48 25Q40 19 32 24 22 24 20 34 18 50 24 62L30 58Q28 46 34 40 36 32 48 25z", n) + S("M26 30Q34 32 36 26M21 40L30 42M22 50L29 51", "#c0392b", 3) + S("M46 34.500L50 35.500", n, 2.200) + C(35, 43, 3.200, "#2fa39a", 'stroke="' + n + '" stroke-width="1.200"');
      o += S("M95 43V47M99 42V46", n, 1.600) + p("M104 42L113 60 106 58 100 44z", "#2c8a5c", 'stroke="' + n + '" stroke-width="1.600"') + p("M84 29L90 25Q99 21 103 31 107 40 102 44 92 46 89 38L88 32z", "#3f9a5c", 'stroke="' + n + '" stroke-width="1.800" stroke-linejoin="round"') + p("M90 36Q96 36 99 43 91 45 90 36z", "#d2402f") + C(92, 29.500, 1.500, n);
      return o;
    }
  };

  L[29] = {
    que: "Un barco vikingo con los escudos al costado", tono: "#35708c",
    dibujo: function (K) {
      var p = K.p, C = K.C, n = "#2b1a14", o = K.R(0, 0, 120, 120, "#b9d2d2"), i, x, y;
      o += K.R(0, 0, 120, 30, "#9dbfc6") + C(94, 34, 9, "#fbe7b4") + p("M0 72L14 58 24 66 36 54 50 72zM86 72L100 62 110 68 120 60V72z", "#7a9ba0") + K.R(0, 71, 120, 49, "#2f6a88");
      // la vela de lana, con tiras rojas cosidas
      o += K.R(58.500, 10, 3.500, 74, n) + p("M28 20Q60 15 92 20 97 42 90 62 60 70 30 62 23 42 28 20z", "#f6ead0");
      for (i = 0; i < 4; i++) o += p("M" + (34 + i * 15) + " 18.500h7Q" + (43 + i * 15) + " 42 " + (41 + i * 14.500) + " 66h-7Q" + (35 + i * 14.500) + " 42 " + (34 + i * 15) + " 18.500z", "#b53a2c");
      o += S("M26 20Q60 14 94 20", "#6b4226", 3.600) + S("M29 62L20 78M91 62L101 78M60 10L14 66M60 10L106 66", n, 1.100);
      // el casco, de tablas encimadas
      o += p("M8 56Q12 80 30 84H90Q108 80 112 56L116 57Q114 92 90 98H30Q6 92 4 57z", "#8a5428") + S("M10 76Q18 88 32 89.500H88Q102 88 110 76M14 86Q22 93 32 94H88Q98 93 106 86", "#5a3218", 1.600);
      for (i = 0; i < 8; i++) { x = 31 + i * 8.300; y = 83; o += C(x, y, 5.600, i % 2 ? "#e9b83a" : "#231a1c", 'stroke="#f6ead0" stroke-width="1"') + C(x, y, 1.700, "#c8ced2"); }
      // el mar
      return o + p("M0 100Q8 94 16 100T32 100 48 100 64 100 80 100 96 100 112 100 128 100V120H0z", "#245470") + S("M0 100Q8 94 16 100T32 100 48 100 64 100 80 100 96 100 112 100 128 100", "#d5ebea", 2) + S("M10 110q5-4 10 0t10 0M52 112q5-4 10 0t10 0M88 108q5-4 10 0", "#8fc0cc", 2);
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
