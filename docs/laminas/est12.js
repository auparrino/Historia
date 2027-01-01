/*
 * Estación 12, América Latina en el siglo XX (semanas 111-119).
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  function E(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (e || "") + "/>"; }
  function B(n, w) { return 'stroke="' + n + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"'; }

  L[111] = {
    que: "Soldados y soldaderas en el techo del tren", tono: "#b4512a",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#2b1512", b = B(n, 1.8), i, o = R(0, 0, 120, 120, "#f2b45a") + R(0, 0, 120, 24, "#e98f45");
      // el volcán con nieve y los cerros
      o += p("M-4 66L40 16Q46 12 53 17L104 66z", "#5d6c93") + p("M40 16Q46 12 53 17L66 30 58 28 53 34 46 27 40 33 30 28z", "#fff6e6") + p("M60 66Q84 40 124 46V80H60z", "#7d4a56") + p("M0 62Q20 50 46 64V80H0z", "#8c5a4c");
      // la vía
      o += R(0, 96, 120, 24, "#c9793c") + R(0, 104, 120, 3, n);
      for (i = 0; i < 9; i++) o += R(3 + i * 14, 107, 7, 5, "#6d3a24");
      // el vagón de carga, con los caballos adentro
      [22, 36, 84, 98].forEach(function (x) { o += C(x, 99, 6, "#4b4f5c", b) + C(x, 99, 1.8, "#c9ccd4"); });
      o += R(4, 58, 112, 36, "#a63a2a", b) + R(4, 90, 112, 5, "#5d2018", b) + S("M14 62V89M24 62V89M34 62V89M88 62V89M98 62V89M108 62V89", "#7d2a20", 1.8) + R(42, 62, 38, 28, "#31161a", b);
      o += g("translate(63 78)", p("M4 12C8 2 6-8-2-12L-5-17-8-12C-14-9-18 0-20 5-21 9-16 11-13 8L-7 4-6 12z", "#8a5230", b) + p("M-5-17C4-15 11-6 10 12H4C7 0 3-9-5-12z", n) + C(-9, -5, 1.6, n) + S("M-19 5L-17 6", n, 1.6) + S("M-15 1L-9 5-5-8", "#e9c27a", 1.6));
      o += R(0, 55, 120, 5, "#6d2a20", b);
      // los que viajan arriba
      function hombre(x, c, a, s) {
        return g("translate(" + x + " 57)", p("M-8 0H8L8 13H2L0 4-2 13H-8z", "#fff3dc", b) + R(-8, 13, 6, 3, "#6d3a24") + R(2, 13, 6, 3, "#6d3a24") + p("M-9 2Q-12-15-5-18H5Q12-15 9 2z", c, b) + S("M-7-16L8-2M7-16L-8-2", "#7a4424", 3.4) + S("M-7-16L8-2M7-16L-8-2", "#f6cf6a", 1.5, 'stroke-dasharray=".2 2.9"') +
          C(0, -22, 5.4, "#9a5a38", b) + S("M-3-19.500Q0-21.500 3-19.500", n, 2) + E(0, -26, 14, 3.8, s, b) + p("M-5.5-27Q-5-37 0-38 5-37 5.5-27 0-25-5.5-27z", s, b) + S("M-5-28.500Q0-27 5-28.500", a, 1.8));
      }
      o += S("M36 56L41 22", "#4b2a20", 2.8) + S("M39.300 34L41 22", "#9aa3b0", 2);
      o += hombre(24, "#fff3dc", "#b23a2a", "#e6bd6a") + hombre(96, "#4c7f86", "#b23a2a", "#f0d08a");
      // la soldadera, con el rebozo y la canasta
      o += g("translate(59 57)", p("M-10 0H10L13 14Q0 18-13 14z", "#d9486a", b) + S("M-11 10Q0 14 11 10", "#ffd98a", 1.8) + p("M-10 3Q-14-14-7-19L7-19Q14-14 10 3z", "#33588c", b) + p("M-4-18H4L2-6H-2z", "#fff3dc") + S("M-6-17Q-3-6 7 1M8-15Q4-8-2-3", "#7fa6cf", 1.6) +
        p("M-7-17Q-9-34 0-34T7-17Q0-13-7-17z", "#33588c", b) + E(0, -23.5, 4.4, 5.6, "#9a5a38") + p("M-4.400-24Q-4-30 0-30T4.400-24Q1-27 0-28-1-27-4.400-24z", n) + C(-1.9, -23, 0.8, n) + C(1.9, -23, 0.8, n) + S("M-1.300-20H1.300", "#6d2a20", 1));
      o += g("translate(78 57)", p("M-6 0H6L8-7H-8z", "#d9a04a", b) + S("M-5-7Q0-16 5-7", n, 1.8) + S("M-6-3.500H6", "#8a5a24", 1.4));
      return o;
    }
  };

  L[112] = {
    que: "Un paquete de velas en la pieza de los peones", tono: "#4d7396",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#161a26", b = B(n, 2), i, o = R(0, 0, 120, 120, "#2b3446");
      // la chapa acanalada de la pared
      for (i = 0; i < 15; i++) o += R(i * 8, 0, 4, 120, "#333f54");
      // la ventana: la estepa al anochecer, con alambrado y ovejas
      o += R(36, 12, 68, 46, "#6b4a36", b) + R(41, 17, 58, 36, "#7fa9c4") + R(41, 30, 58, 10, "#c5cfcb") + p("M41 35L54 31 66 35 82 29 99 34V44H41z", "#56738e") + R(41, 39, 58, 14, "#a8a067");
      function oveja(x, y, s) { return g("translate(" + x + " " + y + ") scale(" + s + ")", S("M-4 4V8M4 4V8", n, 1.8) + p("M-8 0Q-9-6-3-6 0-8 4-6 9-5 8 1 7 5 0 5T-8 0z", "#f4efe2") + E(-9, -2, 3, 3.6, "#2b2626")); }
      o += oveja(58, 43, 0.8) + oveja(87, 42, 0.7) + oveja(75, 47, 1);
      o += S("M41 41H99M41 46H99", "#4a4438", 0.9) + S("M50 37V51M90 37V51", "#4a4438", 1.8) + R(68, 15, 4, 40, "#6b4a36") + R(33, 57, 74, 5, "#8a6044", b);
      // la luz
      o += C(33, 46, 34, "#f0a040", 'opacity=".16"') + C(33, 46, 21, "#ffc45e", 'opacity=".26"');
      // el cajón que hace de mesa
      o += R(-4, 92, 128, 34, "#8a5a38", b) + R(-4, 92, 128, 6, "#b57a4a") + S("M0 109H120M30 99V120M92 99V120", "#5d3a26", 2);
      // la vela encendida, en una lata
      o += p("M20 78H46V93Q33 97 20 93z", "#9fb0ba", b) + S("M20 84Q33 88 46 84", "#64747f", 1.8) + E(33, 78, 13, 3.4, "#5d6c78", b) + R(28.5, 56, 9, 23, "#fff3d6", b) + p("M37.500 58Q41 62 39.500 68L37.500 66z", "#fff3d6") + S("M33 56V51", n, 1.8) + p("M33 33Q41 44 38 50 35 54 33 54T28 50Q26 44 33 33z", "#ffb838") + p("M33 42Q37 48 35 51 33 53 31 51 29 48 33 42z", "#fff7da");
      // el paquete: las velas, el papel y el hilo
      o += g("translate(80 79) rotate(-5)", (function () {
        for (var q = "", k = 0; k < 2; k++) for (i = 0; i < 4; i++) q += g("translate(0 " + (k * 9 - 2 + i * 0) + ")", "");
        [[-5, 0], [3, 0], [11, 0]].forEach(function (m) { q += S("M27 " + m[0] + "H33", n, 1.6) + R(-28, m[0] - 4, 56, 8, "#fff3d6", 'rx="1.6" ' + b) + S("M-24 " + (m[0] + 1.8) + "H24", "#dcc79c", 1.6); });
        q += R(-18, -11, 34, 28, "#3f79a8", b) + p("M-18-11H16V-4Q0-8-18-3z", "#6ba3cb") + S("M-18 3H16M-1-11V17", "#f6d9a0", 2.2) + S("M-1 3C-10-6-14-2-10 1-7 3-3 3-1 3 8-7 13-3 9 0 6 3 2 3-1 3L-7 11M-1 3L6 11", "#f6d9a0", 2);
        return q;
      })());
      return o;
    }
  };

  L[113] = {
    que: "Una radio frente al Pan de Azúcar", tono: "#23807a",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#22181c", b = B(n, 2.2), i, o = R(0, 0, 120, 120, "#f7c667");
      // la voz que sale en círculos
      o += C(60, 50, 62, "#f4b154") + C(60, 50, 52, "#f7c667") + C(60, 50, 42, "#f4b154") + C(60, 50, 33, "#fbe09a");
      // la bahía y los morros
      o += R(0, 70, 120, 24, "#2f9a9a") + p("M-4 76V58Q2 56 6 46 12 28 20 28 28 29 32 48 34 60 42 76z", "#27594c") + p("M20 28Q28 29 32 48 34 60 42 76H26Q28 50 20 28z", "#1c443c") + p("M84 76Q92 56 102 54 112 54 124 66V76z", "#27594c") + S("M-2 82H24M98 81H122M92 87H108", "#8fd3c6", 1.8);
      // la vereda de ondas de Copacabana
      o += R(0, 92, 120, 28, "#fff6e4");
      for (i = 0; i < 3; i++) { o += p("M-16 " + (96 + i * 10) + "q8-7 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0v4.600q-8 7-16 0t-16 0-16 0-16 0-16 0-16 0-16 0-16 0-16 0z", n); }
      // la radio, de las de arco
      o += E(60, 103, 33, 4, n, 'opacity=".5"') + p("M31 102V52Q31 20 60 20T89 52V102z", "#7a3b22", b) + p("M36 97V52Q36 25 60 25T84 52V97z", "#b9642f") + S("M36 52Q36 25 60 25", "#e39a56", 2);
      o += '<clipPath id="l113-a"><path d="M41 67V51Q41 31 60 31T79 51V67z"/></clipPath><g clip-path="url(#l113-a)">' + R(38, 28, 44, 42, "#f2d9a0");
      for (i = 0; i < 9; i++) o += S("M" + (38 + i * 5.5) + " 28V70", "#dcb872", 1.2);
      o += p("M58 28H62V70H58zM46 28H50V70H46zM70 28H74V70H70z", "#7a3b22") + S("M38 58Q60 36 82 58", "#7a3b22", 4) + "</g>" + p("M41 67V51Q41 31 60 31T79 51V67z", "none", b);
      // el dial encendido y las perillas
      o += p("M48 84Q48 72 60 72T72 84z", "#ffd75e", b) + S("M60 83L66 76", "#c8392c", 2.2) + S("M52 81L54 82M54 77L55.500 78.500M60 74.500V76", n, 1.3);
      o += C(44, 90, 4.2, "#2b1a18", b) + C(60, 91, 4.2, "#2b1a18", b) + C(76, 90, 4.2, "#2b1a18", b) + C(43, 89, 1.3, "#e39a56") + C(59, 90, 1.3, "#e39a56") + C(75, 89, 1.3, "#e39a56");
      return o + R(28, 99, 64, 5, "#5d2a18", b);
    }
  };

  L[114] = {
    que: "Los pies en la fuente, el 17 de octubre", tono: "#3d7fb0",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#23202c", b = B(n, 1.9), i, o = R(0, 0, 120, 120, "#bfe0ea");
      // la Casa Rosada y una palmera
      o += p("M8 52V22H112V52z", "#e59a94") + R(6, 19, 108, 4, "#c9736f") + p("M48 52V14H72V52z", "#eeaea6") + R(46, 11, 28, 4, "#c9736f") + p("M54 52V30Q60 22 66 30V52z", "#a9575a");
      for (i = 0; i < 4; i++) o += R(13 + i * 9, 28, 4, 9, "#a9575a") + R(76 + i * 9, 28, 4, 9, "#a9575a");
      // el agua y el borde de la fuente
      o += R(0, 74, 120, 46, "#4f9fc4") + R(0, 56, 120, 9, "#f3ead6", b) + R(0, 65, 120, 13, "#cfc2a8", b);
      function piernas(x, c, piel, m) {
        // los pies, debajo del agua
        var q = p("M-8 70V91Q-14 95-14 98-9 101-3 98L-2 70zM8 70V91Q14 95 14 98 9 101 3 98L2 70z", piel, b);
        return g("translate(" + x + " 0)", q + m + (c ? p("M-11 52H11L11 74Q6 77 1 74L0 62-1 74Q-6 77-11 74z", c, b) + S("M-10.500 71.500Q-6 74-1 71.500M1 71.500Q6 74 10.500 71.500", "#f3ead6", 1.8) : ""));
      }
      function torso(x, c, piel, pelo, extra) {
        return g("translate(" + x + " 0)", S("M-10 34Q-16 44-13 55", c, 7) + S("M10 34Q16 44 13 55", c, 7) + C(-12.5, 56, 3.4, piel) + C(12.5, 56, 3.4, piel) + p("M-11 56L-12 34Q-11 29-5 28H5Q11 29 12 34L11 56z", c, b) + p("M-3.500 26H3.500V30L0 35-3.500 30z", piel) + C(0, 20, 7.2, piel, b) + pelo + C(-2.6, 20.5, 1, n) + C(2.6, 20.5, 1, n) + S("M-2.600 23.800Q0 26 2.600 23.800", "#8a3a34", 1.4) + (extra || ""));
      }
      var corto = p("M-7.500 20Q-9 11 0 11.500T7.500 20Q5 15 0 15.500T-7.500 20z", n), largo = p("M-7 27Q-12 24-9 16-7 10 0 10.500T9 16Q12 24 7 27 8 18 4 15.500 0 17-5 16-8 19-7 27z", "#5a2f22");
      o += piernas(28, "#4a5a7c", "#d79a72", "") + torso(28, "#fff8ea", "#d79a72", corto, S("M0 36V54", "#cdbfa4", 1.4));
      o += piernas(92, "#6b5a44", "#b9744c", "") + torso(92, "#5f8fb8", "#b9744c", p("M-8 17Q-8 10 0 10T8 17Q12 17 13 19H-8z", "#7a7466", b), S("M-6 29V40H6V29M-6 40V55M6 40V55", "#33587c", 1.8));
      o += torso(60, "#d8504a", "#e2ab84", largo, S("M-5 30Q0 37 5 30", "#fff8ea", 2.6)) + piernas(60, "", "#e2ab84", p("M-11 52H11L14 73Q0 79-14 73z", "#d8504a", b) + S("M-5 56L-7 73M5 56L7 73", "#a5332f", 1.5));
      // el agua por encima de los pies
      o += p("M0 84Q10 80 20 84T40 84 60 84 80 84 100 84 120 84V120H0z", "#3a8fbd", 'opacity=".62"') + S("M0 84Q10 80 20 84T40 84 60 84 80 84 100 84 120 84", "#e8f7fa", 2.2) + S("M22 108Q30 105 38 108M56 112Q64 109 72 112M84 106Q92 103 100 106", "#a9dbe8", 2);
      // el zapato que alguien dejó en el borde
      return o + g("translate(44 53)", p("M-5 4V-3H0Q1 0 6 1V4z", "#3b2a26", b));
    }
  };

  L[115] = {
    que: "Un racimo de bananas y el barco blanco", tono: "#5f8a2f",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#16261f", b = B(n, 1.8), i, j, m, o = R(0, 0, 120, 120, "#f6d68c") + C(88, 34, 15, "#f0843c");
      o += R(0, 70, 120, 50, "#1f7f8c") + S("M4 82H30M88 94H112M8 98H34M84 106H100M20 110H40", "#6fc0bd", 2);
      o += p("M0 70Q10 58 30 64L40 70z", "#3a6a5a");
      // el barco blanco de la frutera
      o += g("translate(91 74)", p("M-26-4H24L20 9H-20z", "#fffaf0", b) + p("M-22 5H21.300L20 9H-20z", "#b8392c") + R(-14, -12, 28, 8, "#fffaf0", b) + R(-8, -17, 17, 5, "#fffaf0", b) + p("M-2-17L-1-28H6L7-17z", "#e5a53a", b) + R(-1.3, -28, 7.6, 4, n) + S("M-20-4V-24M19-4V-22", n, 1.6) + S("M-10-8H10", n, 1.8, 'stroke-dasharray=".2 4"') + S("M3-31Q8-38 16-37", "#8c7f78", 3.4));
      // las hojas
      function hoja(t, c, d) { return g(t, p("M0 0C18-16 46-18 74 4 46 16 18 14 0 0z", c, b) + S("M2 0Q38-4 70 4", d, 2.2) + S("M20-2L26-11M34-3L41-11M48-2L55-7M20 0L27 9M34 0L42 9M48 1L55 7", d, 1.5)); }
      o += hoja("translate(44 8) rotate(150)", "#3f8a3c", "#24602e") + hoja("translate(44 6) rotate(18)", "#4f9c42", "#24602e");
      // el cabo, el racimo, mano sobre mano, y la flor
      o += S("M44-4Q46 50 45 96", n, 8) + S("M44-4Q46 50 45 96", "#7f9a3c", 5);
      for (j = 0; j < 4; j++) {
        m = [5, 5, 4, 3][j];
        [0, 4, 1, 3, 2].forEach(function (k) {
          if (k >= m) return; i = k - (m - 1) / 2;
          o += g("translate(" + (45 + i * 8.6).toFixed(1) + " " + (38 + j * 16 - Math.abs(i) * 2.5).toFixed(1) + ") rotate(" + (i * 17).toFixed(0) + ") scale(" + (i < 0 ? -1 : 1) * (1 - j * 0.05) + " " + (1 - j * 0.05) + ")",
            p("M-4 2C-7-8-6-16-2-22L0.500-24 3-22C5-14 7-6 4 2 2 5-2 5-4 2z", (j + k) % 3 ? "#a9c63a" : "#c4d548", b) + S("M1-18Q2.500-8 1 0", "#6f8f24", 1.5) + p("M-2-22L0.500-25 3-22z", n));
        });
      }
      o += p("M45 92C35 98 34 108 45 118 56 108 55 98 45 92z", "#8c2f58", b) + S("M45 94Q40 104 45 115", "#c8628c", 2);
      return o;
    }
  };

  L[116] = {
    que: "Una mano pinta una sigla prohibida en la pared", tono: "#8a5590",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#1e1524", b = B(n, 2.2), i, j, o = R(0, 0, 120, 120, "#4a3358");
      // los ladrillos y la luz del farol
      o += p("M40 0H100L128 96 110 120H-4L-6 90z", "#6d4a76") + p("M54 0H88L106 100H14z", "#8a6290");
      for (j = 0; j < 12; j++) for (i = 0; i < 6; i++) if ((i * 5 + j * 3) % 7 < 3) o += R(i * 24 - (j % 2) * 12 + 1, j * 10 + 1, 21, 7.6, n, 'opacity=".16" rx="1"');
      o += R(0, 104, 120, 16, n) + R(0, 102, 120, 3, "#3a2746");
      // un afiche arrancado
      o += p("M84 10H114V46L106 42 100 48 92 43 84 47z", "#d9784a", 'opacity=".8"') + p("M114 46L106 42 100 48 104 34z", "#f3e0bd", 'opacity=".8"');
      // la P metida en la V, a la cal
      function cal(d, w) { return S(d, "#fff6e0", w); }
      o += cal("M24 26Q36 56 50 88 62 62 73 41", 8.5) + cal("M50 86V24Q68 20 68 34T50 48", 7.5) + cal("M26 34V42M50 88V98M37 62V70M62 48V53", 2.6);
      // la brocha, la mano y el brazo
      o += g("translate(74 40) rotate(38)", p("M-7 1H7L6-9H-6z", "#fff6e0", b) + R(-7.5, 0, 15, 6, "#aab0bd", b) + p("M-3 6H3L4 32H-4z", "#e0a050", b));
      o += p("M72 124L84 92 98 82 124 96V124z", "#2f6f86", b) + S("M92 90L88 122", "#1d4a5c", 2) + p("M80 92L90 76 104 84 96 98z", "#fff6e0", b);
      o += p("M52 62" + "", "none") + g("translate(61 60) rotate(38)", "");
      o += p("M81 88Q66 80 65 68 65 61 72 60L84 64Q93 70 94 80z", "#d79a72", b) + S("M66 65Q61 60 55 60M67 70Q61 66 56 67M70 75Q64 73 60 74", n, 0);
      o += g("translate(64 66) rotate(38)", "") + S("M70 60L62 56M68 66L59 62M69 72L60 69", n, 7.6) + S("M70 60L62 56M68 66L59 62M69 72L60 69", "#d79a72", 4.6) + S("M77 62Q71 52 66 51", n, 7.6) + S("M77 62Q71 52 66 51", "#e5ad86", 4.6);
      // el balde
      o += g("translate(25 100)", p("M-13-14H13L10 10H-10z", "#8fa0ae", b) + E(0, -14, 13, 3.6, "#fff6e0", b) + S("M-13-13Q0-36 13-13", n, 1.8) + S("M6-11V-4M-3-11V-7", "#fff6e0", 3));
      return o;
    }
  };

  L[117] = {
    que: "Tres madres de pañuelo blanco, en la Plaza", tono: "#5c6f9a",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#1f2536", b = B(n, 2), i, o = R(0, 0, 120, 120, "#a9b9cf") + R(0, 30, 120, 40, "#c9d2dc") + R(0, 52, 120, 30, "#e2ddd2");
      // los edificios, lejos, y la Pirámide de Mayo
      o += p("M0 62V34H14V28H26V62zM94 62V30H106V38H120V62z", "#8d9cb5") + R(0, 62, 120, 60, "#7d89a0");
      o += R(44, 50, 32, 14, "#f4f1ea", b) + R(49, 42, 22, 9, "#f4f1ea", b) + p("M53 42L56.500 16H63.500L67 42z", "#f4f1ea", b) + p("M61 42L61 16H63.500L67 42z", "#c3c8d2") + p("M57 16Q56 8 58.500 6L60 1.500 61.500 6Q64 8 63 16z", "#f4f1ea", b) + S("M62.500 8L66 6V16", n, 1.6);
      // de espaldas, del brazo
      function madre(x, y, s, c, h, pelo, d) {
        return g("translate(" + x + " " + y + ") scale(" + s + ")", p("M-24 76L-22 32Q-20 20-8 18H8Q20 20 22 32L24 76z", c, b) + S("M0 30V76", h, 2) + S("M-15 34Q-17 48-15 72M15 34Q17 48 15 72", h, 2) +
          p("M-9 10Q-10 20-6 22H6Q10 20 9 10z", pelo, b) + p("M-13 6C-15-10-8-17 0-17S15-10 13 6C11 12 6 14 2 23Q0 26-2 23C-6 14-11 12-13 6z", "#ffffff", b) + S(d, "#a9b6cc", 2));
      }
      o += madre(24, 54, 0.98, "#6a5a7c", "#4c3f5c", "#8a8f9c", "M-8-8Q-7 4-1 16M7-8Q8 2 3 12") + madre(96, 54, 0.98, "#4b6f74", "#33525a", "#5d4434", "M-7-9Q-8 2-3 12M8-7Q7 5 1 16");
      o += S("M44 78Q34 84 30 96M76 78Q86 84 90 96", n, 13) + S("M44 78Q34 84 30 96M76 78Q86 84 90 96", "#3f5688", 9);
      o += madre(60, 53, 1.1, "#3f5688", "#2b3d66", "#d9d6d0", "M-8-8Q-7 4-1 17M8-8Q7 4 1 17");
      o += C(29, 99, 4.4, "#d9a684", b) + C(91, 99, 4.4, "#d9a684", b);
      return o;
    }
  };

  L[118] = {
    que: "La cueca sola, cosida en una arpillera", tono: "#b04465",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#2a1a1a", i, o = R(0, 0, 120, 120, "#c99d62");
      // la trama de la arpillera
      for (i = 0; i < 30; i++) o += R(i * 4, 0, 1.2, 120, "#b58748") + R(0, i * 4, 120, 1.2, "#dcb67e", 'opacity=".6"');
      function tela(d, c, h, w) { return p(d, c, 'stroke="' + h + '" stroke-width="' + (w || 1.5) + '" stroke-dasharray="3 2.6" stroke-linejoin="round"'); }
      // el cielo, el sol, la cordillera y el piso
      o += '<clipPath id="l118-a"><circle cx="60" cy="60" r="52"/></clipPath><g clip-path="url(#l118-a)">';
      o += tela("M4 4H116V72H4z", "#78b7d8", "#fff8ea") + K.rueda(1, 10, function (a) { return g("translate(28 30) rotate(" + (a * 180 / Math.PI).toFixed(0) + ")", S("M13 0H18", "#f0a02c", 2.6)); }) + tela("M28 20Q38 20 38 30T28 40 18 30 28 20z", "#f7c843", "#c8392c");
      o += tela("M4 70L24 44 38 58 60 34 80 56 96 40 118 66V84H4z", "#7a4f86", "#fff8ea") + tela("M60 34L69 44 62 48 57 45 51 47zM24 44L31 51 24 54 18 52zM96 40L103 48 96 51 89 48z", "#fff8ea", "#7a4f86", 1.1);
      o += tela("M2 82Q60 72 118 82V118H2z", "#5f9a4a", "#f7e08a") + "</g>";
      // el lugar del que falta: solo el hilo
      o += p("M84 47C79 47 77 51 77 55S80 62 82 63C74 64 71 68 71 76L72 88H76L77 106H91L92 88H96L97 76C97 68 94 64 86 63 88 62 91 59 91 55S89 47 84 47z", "none", 'stroke="#fff8ea" stroke-width="2.4" stroke-dasharray="3.600 3.200" stroke-linecap="round"');
      // la que baila, con su pañuelo
      o += g("translate(44 0)", S("M8 60Q18 52 16 36", "#fff8ea", 6.5) + C(16, 34, 3.2, "#c98a62") + tela("M16 33Q8 24 12 14 18 20 27 15 25 26 16 33z", "#ffffff", "#b04465", 1.3) + S("M-8 60Q-19 66-13 78", "#fff8ea", 6.5) + C(-12, 79, 3, "#c98a62") +
        S("M-5 100V109H-9M6 100V109H10", n, 3.4) + tela("M-9 76H9L20 102Q0 109-20 102z", "#23202c", "#e0567a") + tela("M-10 57Q0 52 10 57L9 77H-9z", "#fff8ea", "#b04465") +
        R(-2.5, 53, 5, 5, "#c98a62") + C(0, 46, 8, "#d79a72", 'stroke="' + n + '" stroke-width="1.2"') + p("M-8.500 47Q-10 36 0 36.500T8.500 47Q6 41 0 41T-8.500 47z", n) + C(-9, 50, 3.2, n) + C(-2.8, 46.5, 1.1, n) + C(2.8, 46.5, 1.1, n) + S("M-2 50H2", "#a5333a", 1.5) +
        R(-4.5, 61, 9, 11, "#d5d8de", 'stroke="' + n + '" stroke-width="1.3"') + C(0, 65, 2.1, "#5d6470") + p("M-3.500 72Q-3 68 0 68T3.500 72z", "#5d6470"));
      // el borde de lana
      return o + C(60, 60, 54.5, "none", 'stroke="#c8344e" stroke-width="5"') + C(60, 60, 54.5, "none", 'stroke="#f7c843" stroke-width="2.2" stroke-dasharray="4 5.500" stroke-linecap="round"');
    }
  };

  L[119] = {
    que: "Una cacerola golpeada en el balcón, de noche", tono: "#b9771f",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#14152a", b = B(n, 2.2), i, j, o = R(0, 0, 120, 120, "#232a55");
      // los edificios de enfrente, con ventanas prendidas
      o += R(0, 20, 34, 100, "#343d72") + R(34, 6, 40, 114, "#2c3463") + R(74, 26, 48, 94, "#3a4480");
      for (j = 0; j < 7; j++) for (i = 0; i < 9; i++) if ((i + 2) % 3) o += R(5 + i * 12.6, 12 + j * 13, 7, 8, (i * 3 + j * 5) % 4 < 2 ? "#ffcf5e" : "#4b5690", (i > 2 && i < 6) || j > 1 ? "" : 'opacity="0"');
      // el golpe
      o += C(62, 62, 42, "#ffb43c", 'opacity=".2"') + K.rueda(1, 16, function (a) { return g("translate(60 62) rotate(" + (a * 180 / Math.PI).toFixed(1) + ")", S("M41 0H49", "#ffd75e", 3)); });
      // la cacerola, abollada
      o += g("translate(54 66) rotate(-12)", p("M-27-16H27L25 12Q24 21 14 21H-14Q-24 21-25 12z", "#c3cad6", b) + p("M8-16H27L25 12Q24 21 14 21H4Q14 16 12 4T8-16z", "#8f99ad") + S("M-20-8V8Q-19 14-14 15", "#ffffff", 3) + S("M14-4Q20 0 15 7", "#5d6880", 2.4) + E(0, -16, 28, 6.5, "#e6eaf0", b) + E(0, -15.5, 23, 4.2, "#5d6880") + S("M-26-7H-33V3H-26", n, 6.5) + S("M-26-7H-33V3H-26", "#8f99ad", 2.8));
      // la mano que la sostiene
      o += p("M4 124L10 88 24 78 30 92 24 124z", "#c8503f", b) + p("M12 90Q8 76 14 70L26 72Q32 82 28 92z", "#d79a72", b) + S("M16 71H25M15 77H26M15 83H25", "#8f5a3a", 1.6);
      // la cuchara de madera y la otra mano
      o += g("translate(78 54) rotate(42)", R(0, -2.6, 36, 5.2, "#d99a4a", b) + E(-3, 0, 9, 6.4, "#e8b060", b) + E(-4, 0, 5, 3, "#b9772f"));
      o += p("M94 124L96 92 110 84 124 92V124z", "#4f9a8c", b) + p("M94 78Q92 70 100 68L112 76Q114 88 108 96L96 92z", "#a9683f", b) + S("M95 76L105 72M95 82L108 79M97 88L109 86", "#6d3d24", 1.6);
      // la baranda
      o += R(0, 106, 120, 4.5, n);
      for (i = 0; i < 10; i++) o += R(4 + i * 12, 108, 2.6, 14, n);
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
