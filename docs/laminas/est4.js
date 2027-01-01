/*
 * Estación 4, un mundo de rutas (semanas 31-39).  Cada una con la materia de
 * su lugar: miniatura de Bagdad, rollo de seda, vitral, plata, piedra jabón,
 * toba volcánica, cuentas de concha.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function G(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  function el(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (e || "") + "/>"; }

  L[31] = {
    que: "Un barco cosido, con los pasajeros asomados", tono: "#1f7f86",
    dibujo: function (K) {
      var p = K.p, C = K.C, n = "#2e1710", o = K.R(0, 0, 120, 120, "#f3e1b8"), i, x, y;
      // el palo, la vela de estera hinchada y la gente de la cubierta
      o += p("M59 12Q96 16 101 42 96 50 62 52 72 32 59 12z", "#c8452e", 'stroke="' + n + '" stroke-width="2"') + S("M71 15Q84 32 76 51M84 21Q94 34 90 49", "#f0b04c", 2.4);
      o += S("M57 8V66", n, 4) + S("M57 11L22 60M101 42L104 56", n, 1.5) + p("M57 5L40 9 57 14z", "#1f7f86");
      function gente(a, b, t, r) { return p("M" + (a - 7) + " " + (b + 16) + "Q" + (a - 7) + " " + (b + 5) + " " + a + " " + (b + 5) + "T" + (a + 7) + " " + (b + 16) + "z", r) + C(a, b, 4.6, "#a8663c") + el(a, b - 3.4, 6, 3.6, t) + S("M" + (a - 2.6) + " " + (b + 3.4) + "Q" + a + " " + (b + 7) + " " + (a + 2.6) + " " + (b + 3.4), n, 1.6); }
      o += gente(28, 51, "#fffaf0", "#2f6fa8") + S("M33 60L43 56 35 42", "#2f6fa8", 4) + C(34.6, 40.5, 2.6, "#a8663c") + gente(90, 55, "#f0b04c", "#3f7a48");
      // el mar
      o += p("M0 84Q10 78 20 84T40 84 60 84 80 84 100 84 120 84V120H0z", "#1f7f86");
      // el casco, de tablas cosidas con fibra de coco
      o += p("M5 50L13 46Q16 64 34 66H88Q104 64 108 44L116 47Q116 80 94 102H30Q9 88 5 50z", "#a8622c", 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"');
      o += p("M34 66H88Q100 65 105 54L112 60Q111 68 108 74H14Q10 66 9 60L14 54Q19 65 34 66z", "#c98440");
      o += S("M14 75H108M20 91H103", n, 2);
      for (i = 0; i < 12; i++) { x = 20 + i * 7.4; o += S("M" + (x - 2) + " 71.500L" + (x + 2) + " 78.500M" + (x + 2) + " 71.500L" + (x - 2) + " 78.500", "#fff0c8", 1.5); if (i && i < 11) o += S("M" + (x - 2) + " 87.500L" + (x + 2) + " 94.500M" + (x + 2) + " 87.500L" + (x - 2) + " 94.500", "#fff0c8", 1.5); }
      // los ojos de buey, con las caras
      [[30, "#fffaf0"], [50, "#f0b04c"], [70, "#fffaf0"], [90, "#7fc4bd"]].forEach(function (v) { x = v[0]; y = 83; o += C(x, y, 6.6, n) + C(x, y + 1.4, 4.2, "#b9754a") + p("M" + (x - 5.400) + " " + (y - 0.4) + "Q" + x + " " + (y - 9.6) + " " + (x + 5.400) + " " + (y - 0.4) + "z", v[1]) + C(x - 1.5, y + 1.3, 0.8, n) + C(x + 1.5, y + 1.3, 0.8, n); });
      // las olas de adelante y un pez
      o += p("M0 98Q10 92 20 98T40 98 60 98 80 98 100 98 120 98V120H0z", "#17606a");
      for (i = 0; i < 6; i++) o += S("M" + (4 + i * 20) + " 104q5-6 10 0t10 0", "#8fd0c8", 1.8);
      return o + p("M46 112Q56 105 66 111L73 107V117L66 113Q56 119 46 112z", "#f0b04c") + C(51, 111.4, 1.1, n);
    }
  };

  L[32] = {
    que: "El puente lleno de gente del rollo Qingming", tono: "#7a7f3f",
    dibujo: function (K) {
      var p = K.p, C = K.C, n = "#3a2415", o = K.R(0, 0, 120, 120, "#e2c68c"), i, a, x, y;
      // el sauce y los techos de Kaifeng
      o += p("M0 46H20L26 38 16 30H0zM94 46H120V28H102z", "#b99a62") + p("M0 36L18 28 30 40Q14 38 0 42zM120 34L104 26 90 39Q106 36 120 40z", "#6e5a3a");
      o += p("M0 76H120V120H0z", "#6f9a86") + S("M6 104q8-5 16 0t16 0M84 108q7-5 14 0t14 0M4 92q6-4 12 0M100 94q6-4 12 0", "#cfe0c4", 2);
      // la gente
      function uno(t, r, h) { var q = p("M-4 0L-3-10Q0-13 3-10L4 0z", r) + C(0, -14, 2.9, "#d9a374"); return G(t, q + (h ? p("M-5.400-15.500L0-20 5.400-15.500z", "#f4e6bf", 'stroke="' + n + '" stroke-width="1"') : p("M-3-15Q0-20 3-15z", n))); }
      for (i = 0; i < 11; i++) { a = (i - 5) / 5; x = 60 + a * 46; y = 44 + a * a * 23; o += uno("translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (a * 16).toFixed(1) + ") scale(1.150)", ["#a8392b", "#2f5f6a", "#f7ecd0", "#6b4a7a"][(i * 3) % 4], i % 3 === 1); }
      // un quitasol
      o += S("M60 26V44", n, 1.8) + p("M46 27Q60 9 74 27 60 23 46 27z", "#a8392b", 'stroke="' + n + '" stroke-width="1.4"');
      // el arco de troncos, sin pilares
      o += S("M4 82Q60 14 116 82", n, 17) + S("M4 82Q60 14 116 82", "#a8562c", 13) + S("M4 86Q60 18 116 86", "#7d3a1e", 4);
      o += '<path d="M4 79Q60 11 116 79" fill="none" stroke="#e0a25a" stroke-width="3" stroke-dasharray="11 2.500"/>';
      for (i = 0; i < 7; i++) { a = (i - 3) / 3; o += C((60 + a * 41).toFixed(1), (49.5 + a * a * 18.5).toFixed(1), 2.2, n); }
      // la barca que llega con el palo a medio bajar
      o += S("M70 92L38 60", n, 3) + S("M70 92L38 60", "#d9a05a", 1.400);
      o += p("M28 88L40 92H86L98 84Q96 104 82 108H44Q32 104 28 88z", "#4a2c1a") + p("M31 92L41 96H86L95 90Q92 103 81 105H45Q35 102 31 92z", "#8a5a30");
      o += p("M52 93Q54 76 70 76T88 93z", "#e8cf94", 'stroke="' + n + '" stroke-width="1.600"') + S("M58 92Q60 80 66 77M70 92V77M82 92Q80 80 75 77", "#a8844a", 1.300);
      o += uno("translate(44 94) scale(1.200)", "#2f5f6a", 1) + S("M47 84L54 112", n, 1.800) + uno("translate(93 90) rotate(8) scale(1.100)", "#a8392b", 0);
      return o;
    }
  };

  L[33] = {
    que: "Un campesino siega el trigo en un vitral", tono: "#35549c",
    dibujo: function (K) {
      var p = K.p, n = "#120f1c", b = 'stroke="' + n + '" stroke-width="2.800" stroke-linejoin="round"', o = K.R(0, 0, 120, 120, n), i;
      // la orla y el fondo azul, en pedazos
      o += K.rueda(1, 16, function (a, x, y, j) { var c = a + 0.35; return '<path d="M' + [60 + x * 44, 60 + y * 44, "L" + (60 + x * 62), 60 + y * 62, "L" + (60 + Math.cos(c) * 62), 60 + Math.sin(c) * 62, "L" + (60 + Math.cos(c) * 44), 60 + Math.sin(c) * 44].map(function (v) { return typeof v === "number" ? v.toFixed(1) : v.slice(0, 7); }).join(" ") + 'z" fill="' + (j % 2 ? "#c42334" : "#2f8a5a") + '"/>' + K.C((60 + Math.cos(a + 0.17) * 51).toFixed(1), (60 + Math.sin(a + 0.17) * 51).toFixed(1), 2.6, "#ffe08a"); });
      o += '<clipPath id="l33-a"><circle cx="60" cy="60" r="44"/></clipPath><g clip-path="url(#l33-a)">' + K.R(0, 0, 120, 120, "#1d4fb0") + p("M10 10H46L40 50 10 62z", "#2b66cc", b) + p("M46 10H84L76 40 60 34 42 42z", "#17409a", b) + p("M84 10H112V60L76 40z", "#2b66cc", b) + p("M10 62L40 50 36 92 10 96z", "#17409a", b);
      o += p("M10 92Q60 84 110 92V112H10z", "#2f8a5a", b) + S("M44 90V106M76 89V106", n, 2.4);
      // el trigo
      for (i = 0; i < 5; i++) { var x = 76 + i * 6.5; o += S("M" + x + " 92V58", n, 6) + S("M" + x + " 92V58", "#f0b429", 3.4) + el(x, 51 - (i % 2) * 3, 3.7, 8.5, "#ffd257", 'stroke="' + n + '" stroke-width="1.800"') + S("M" + x + " " + (57 - (i % 2) * 3) + "v-10", "#b87414", 1.2); }
      // el segador, doblado
      o += p("M30 92L40 92 42 98H24Q24 93 30 92z", "#7a4a26", b) + p("M28 64H45L40 92H30z", "#e9dcc0", b) + p("M52 92L61 91 70 95V99H52z", "#7a4a26", b) + p("M40 64H54L61 91 52 93z", "#fff3d6", b);
      o += p("M27 70Q24 50 42 42 56 36 66 42L68 54Q60 58 56 72z", "#c42334", b) + S("M36 48Q40 58 38 70M50 42Q52 54 49 70", "#7d1524", 2);
      o += p("M62 30Q72 28 76 36L78 42 75 43Q74 50 67 49 60 47 60 39z", "#f2c9a0", b) + p("M58 38Q56 26 68 25 78 25 79 33 68 32 64 41z", "#f7ecd0", b) + K.C(72, 38, 1.2, n);
      // los brazos: uno junta las espigas, el otro lleva la hoz
      o += p("M58 48L68 50 84 62 80 69 62 60z", "#e5485a", b) + K.C(83, 66, 4, "#f2c9a0", 'stroke="' + n + '" stroke-width="2"');
      o += S("M68 79Q84 94 97 78 98 70 93 66", n, 7) + S("M68 79Q84 94 97 78 98 70 93 66", "#e4ecf2", 3.6) + p("M46 54L56 52 62 68 70 74 66 81 54 74z", "#e5485a", b) + K.C(68, 78, 4.2, "#f2c9a0", 'stroke="' + n + '" stroke-width="2"');
      return o + "</g>" + K.C(60, 60, 44, "none", 'stroke="' + n + '" stroke-width="4"');
    }
  };

  L[34] = {
    que: "Una moneda cruzada escrita en árabe", tono: "#a03a4a",
    dibujo: function (K) {
      var p = K.p, C = K.C, n = "#2b333d", o = K.R(0, 0, 120, 120, "#7d2233"), i;
      // un paño de seda
      for (i = 0; i < 5; i++) o += S("M" + (-20 + i * 34) + " 0Q" + (10 + i * 34) + " 60 " + (-20 + i * 34) + " 120", i % 2 ? "#9c3244" : "#64182a", 9);
      // la moneda, a martillo: el borde no es parejo
      var d = "M58 12Q74 9 88 20 104 32 107 52 110 72 99 88 86 105 66 107 44 110 28 97 13 84 13 62 11 40 26 25 40 13 58 12z";
      o += p(d, "#3d0d18", 'transform="translate(3 5)" opacity=".600"') + p(d, "#c3ccd5") + '<clipPath id="l34-a"><path d="' + d + '"/></clipPath>' + p("M0 0H120V20L20 120H0z", "#e9eef2", 'clip-path="url(#l34-a)"') + p(d, "none", 'stroke="#8b97a4" stroke-width="2.400"');
      o += C(60, 60, 43, "none", 'stroke="' + n + '" stroke-width="2.600" stroke-dasharray=".1 4.820" stroke-linecap="round"');
      // la cruz en el medio
      o += G("translate(60 59)", [0, 90, 180, 270].map(function (a) { return '<path d="M-1.700 0L-2-10Q-3-13-6.500-15.500 0-14 6.500-15.500 3-13 2-10L1.700 0z" fill="#8f2036" transform="rotate(' + a + ')"/>'; }).join("") + C(0, 0, 3.4, "#8f2036") + [[-8, -8], [8, -8], [-8, 8], [8, 8]].map(function (v) { return C(v[0], v[1], 2, n); }).join(""));
      // «un solo Dios»
      o += G("translate(45 39) scale(1.400)", p("M5.5 -2.5Q5.4 -2.8 5.3 -3.2Q5.3 -3.4 5.2 -3.6Q4.5 -3.5 4.2 -3.2Q3.8 -3 3.8 -2.6Q3.8 -2.2 4.4 -2.2Q5.1 -2.2 5.5 -2.5ZM5.1 -5.4Q5.1 -5.7 5.1 -5.9Q5.1 -5.9 7.9 -5.9Q7.9 -4.3 8.2 -3.2Q8.3 -2.5 8.7 -2.3Q9.2 -2 9.3 -2Q9.3 -2 9.9 -2Q9.9 -2 9.9 0Q9.9 0 8.1 0Q7.4 0 6.8 -0.3Q6.3 -0.5 6.2 -0.8Q5.3 -0.3 3.5 -0.3Q3.1 -0.3 2.6 -0.4Q1 -0.8 1 -2.2Q1 -3.7 2.7 -4.8Q3.6 -5.3 5.1 -5.4ZM14.4 -2.9Q14.4 -1.5 13.8 -0.7Q13.3 0 12.3 0H9.5V-2H10.3Q10.8 -2 11.2 -2.3Q11.6 -2.7 11.6 -3.6V-12.2H14.4ZM17.1 -12.2H19.9V0H17.1ZM17 2.9Q17 2.9 17.6 2.8Q17.2 2.7 17.1 2.4Q16.9 2.2 16.9 1.8Q17 1 17.4 0.7Q17.7 0.4 18.8 0.4Q19.3 0.4 19.8 0.5Q19.8 0.5 19.8 1.5Q19.2 1.4 18.8 1.4Q18.4 1.4 18.3 1.4Q18.1 1.5 18.1 1.9Q18.1 2.3 18.6 2.4Q18.7 2.5 19 2.5Q19 2.5 19.8 2.3Q19.8 2.3 19.8 3.3Q19.8 3.3 17 3.9Q17 3.9 17 2.9Z", n)) + G("translate(38 91) scale(1.220)", p("M7.2 -3.7Q7.4 -2.8 7.9 -2.3Q8.2 -2 8.8 -2Q8.8 -2 9.4 -2Q9.4 -2 9.4 0Q9.4 0 8.4 0Q7 0 6.5 -0.8Q5.6 0 3.6 0.2Q2.1 0.4 1 0Q1 0 1 -2Q2.2 -1.5 3.1 -1.7Q4.4 -2.1 4.6 -2.7Q4.8 -3.4 4.3 -4.5Q3.8 -5.4 2.6 -6.6Q2.6 -6.6 5.4 -6.6Q6.5 -5.4 6.7 -5Q7 -4.3 7.2 -3.7ZM16 -3.9Q15.4 -4.1 14.5 -4.2Q13.8 -4.3 12.6 -4.4Q12.1 -4.5 10.7 -4.4Q10.7 -4.4 10.7 -6.4Q11.3 -6.5 11.9 -6.5Q13.8 -6.5 15.2 -6.2Q17.4 -5.8 19.3 -5.2Q19.3 -5.2 19.3 -3.2Q18.6 -3 17.7 -2.5Q16.7 -1.9 15.6 -1.2Q14.7 -0.6 13.1 -0.3Q11.6 0 10.1 0Q10.1 0 9.1 0Q9.1 0 9.1 -2Q9.1 -2 9.9 -2Q11.5 -2 12.6 -2.3Q13.7 -2.5 14.5 -3.1Q15.3 -3.6 16 -3.9ZM22.1 -12.2H24.9V0H22.1ZM35 -1.2Q35 0.4 34.3 1.5Q33.6 2.7 31.9 3.3Q29.9 3.9 25.6 3.9V1.9Q27.5 2 28.8 1.8Q30.2 1.5 30.8 1.1Q31.6 0.6 31.8 0Q31.6 0 30.8 -0Q29.1 -0.1 28.3 -0.7Q27.6 -1.3 27.6 -2.4Q27.6 -2.8 27.6 -3.1Q27.9 -4.4 29 -4.8Q29.8 -5.1 31 -5.2Q32.8 -5.2 33.6 -4.7Q34.4 -4.3 34.8 -3.1Q35 -2.4 35 -1.2ZM32.1 -2.5Q32.1 -2.9 31.7 -3.2Q31.5 -3.4 31.2 -3.3Q30.8 -3.3 30.6 -3.1Q30.4 -2.9 30.4 -2.7Q30.4 -2.3 30.6 -2.2Q30.9 -2 31.2 -2H32.1Q32.1 -2.3 32.1 -2.5Z", n));
      return o + [[30, 59], [90, 59]].map(function (v) { return K.rueda(4, 6, function (a, x, y) { return C((v[0] + x).toFixed(1), (v[1] + y).toFixed(1), 1.7, n); }) + C(v[0], v[1], 1.7, n); }).join("");
    }
  };

  L[35] = {
    que: "Un mensajero de la posta mongola, al galope", tono: "#3a86a8",
    dibujo: function (K) {
      var p = K.p, C = K.C, n = "#2a1712", h = "#8a4a26", s = "#5f2f1a", o = K.R(0, 0, 120, 120, "#8fcbd6");
      // nubes, cerros y pasto
      function nube(t) { return G(t, S("M-16 4H14Q22 4 20-3 16-9 9-5 8-13-1-12-8-10-6-3M-16 4Q-20-4-12-6", "#fffaf0", 3.4)); }
      o += C(92, 26, 11, "#f4b73c") + nube("translate(28 28)") + nube("translate(104 46) scale(.7)");
      o += p("M0 74Q24 54 48 70T96 64 120 70V120H0z", "#5f9a64") + p("M0 88Q40 76 120 84V120H0z", "#a9c96e") + S("M28 111l3-7 3 7M84 110l3-7 3 7M56 106l3-7 3 7M6 84l2-5 2 5", "#4f8a4a", 2);
      // el caballo
      var q = S("M26 54Q12 50 4 62", n, 7) + S("M26 54Q12 50 5 61", s, 4);
      // las patas de atrás del dibujo, el cuerpo, las patas de adelante
      function pata(d1, d2, d3, c) { return S(d1, c, 9) + S(d2, c, 5) + S(d3, n, 5.400); }
      q += pata("M40 60L34 69", "M34 69L24 73 18 83", "M18 83L14 85", s) + pata("M74 62L84 70", "M84 70L94 72 92 83", "M92 83L95 85", s);
      q += p("M27 60Q25 48 39 46 54 50 67 46 78 40 84 27L89 19 91 25Q100 30 107 41 107 47 102 47 97 45 93 42 90 48 88 56 85 66 76 67 60 68 47 66 36 72 30 69 26 66 27 60z", h);
      q += pata("M34 61L26 67", "M26 67L13 68 5 76", "M5 76L1 77", h) + pata("M78 60L90 64", "M90 64L101 62 110 68", "M110 68L113 71", h);
      q += p("M66 46Q78 38 84 26L89 19 90 24Q84 32 82 42 76 50 66 46z", n) + C(95, 33, 1.7, n) + S("M103 43L97 41", n, 1.4) + S("M100 38L92 42 96 29M94 42L64 45", "#f4b73c", 2);
      // la montura y el jinete
      q += p("M42 46Q54 52 66 46L68 58Q56 62 44 58z", "#f4b73c", 'stroke="' + n + '" stroke-width="1.600"');
      q += p("M50 46L62 44 68 54 62 66 70 68V72H56L55 66 58 56 48 54z", "#c43a2c") + p("M55 64L63 63 63 67 71 69V73H56z", n);
      q += p("M45 48Q44 28 54 24 64 24 65 32L66 48Q56 52 45 48z", "#c43a2c") + S("M46 42Q56 46 66 42", "#f4e6bf", 4) + S("M52 26Q56 34 64 36", "#f4b73c", 2);
      q += S("M60 30Q68 40 76 41", "#8f2420", 6) + C(78, 41, 3, "#d99a66") + S("M50 30Q40 30 36 20", "#c43a2c", 6) + C(35, 17, 3, "#d99a66") + S("M35 17L24 8", n, 2) + S("M24 8Q14 8 12 18", n, 1.4);
      q += C(59, 16, 6.6, "#d99a66") + p("M51 17Q48 6 59 3 69 5 68 14 60 10 51 17z", "#274f7a") + S("M52 14Q60 7 68 13", "#f4e6bf", 4) + C(59, 2, 2, "#c43a2c") + S("M52 17L46 24", n, 2.4) + C(63, 16, 0.9, n);
      // la placa de paso
      q += S("M56 25L58 38", n, 1.2) + C(58, 39, 4.6, "#ffe08a", 'stroke="' + n + '" stroke-width="1.600"');
      return o + G("translate(6 20) scale(.950)", q);
    }
  };

  L[36] = {
    que: "El pájaro de piedra de Gran Zimbabue", tono: "#b5602e",
    dibujo: function (K) {
      var p = K.p, C = K.C, n = "#1f2b26", a = "#7f9c8a", b = "#56715f", c = "#aac4ae", o = K.R(0, 0, 120, 120, "#f09a45") + K.R(0, 0, 120, 30, "#e07a35"), i, j, r = K.azar(36);
      o += C(84, 42, 22, "#ffd88a") + p("M0 78Q12 54 30 62 40 44 62 58 78 70 96 56 110 54 120 66V120H0z", "#9a4a2c");
      // el muro sin argamasa, con su guarda en zigzag
      o += K.R(0, 74, 120, 46, "#4a2f26");
      for (j = 0; j < 5; j++) if (j !== 1) for (i = -1; i < 9; i++) o += K.R((i * 15 + (j % 2) * 7 + r() * 2).toFixed(1), (75 + j * 9).toFixed(1), (12.4 + r()).toFixed(1), 7.6, ["#a98a72", "#8f7260", "#bd9f84"][Math.floor(r() * 3)], 'rx="1.500"');
      o += S("M-2 91L6 85 14 91 22 85 30 91 38 85 46 91 54 85 62 91 70 85 78 91 86 85 94 91 102 85 110 91 118 85 126 91", "#d9bb9a", 3.4);
      // la columna
      o += p("M44 76H74L76 120H42z", b, 'stroke="' + n + '" stroke-width="2.400"') + p("M44 77H56L55 120H43z", a) + S("M44 84H75M43 96H76", n, 2) + S("M45 93L50 87 55 93 60 87 65 93 70 87 75 93", c, 2);
      // el pájaro
      o += p("M44 76Q40 60 38 46 37 33 45 24 46 10 60 9 72 9 76 17L84 24Q83 30 75 28 73 33 74 39 80 48 77 58 75 63 71 65L77 72V77H44z", a, 'stroke="' + n + '" stroke-width="2.800" stroke-linejoin="round"');
      o += p("M45 25Q38 34 39 46L45 75H53Q62 62 62 48 60 34 45 25z", b) + S("M46 30Q62 36 62 50 60 66 53 75M43 42L56 47M43.500 50L57 55M45 58L55 62", n, 1.800);
      o += p("M49 20Q50 12 60 12 52 15 51 27z", c) + S("M71 40Q76 49 73 57", c, 3) + C(67, 18.5, 3.4, c, 'stroke="' + n + '" stroke-width="1.600"') + C(67.5, 18.5, 1.2, n) + S("M76 23L83 25", n, 1.6) + S("M62 63Q64 70 63 76M68 69L70 76", n, 2);
      return o;
    }
  };

  L[37] = {
    que: "Una rata baja por la amarra, de noche", tono: "#5f5a94",
    dibujo: function (K) {
      var p = K.p, C = K.C, n = "#100d1e", o = K.R(0, 0, 120, 120, "#2a2a55"), i;
      o += C(84, 32, 24, "#4a4a80") + C(84, 32, 16, "#f6e7b4") + C(79, 28, 2.600, "#dcc98e") + C(89, 37, 3.4, "#dcc98e");
      // el puerto dormido
      o += p("M60 78V66H70V58L76 52 82 58V66H92V60H102V70H120V84H60z", "#1b1a3a") + K.R(74, 62, 3.6, 5, "#f2a93c") + K.R(97, 65, 3.6, 5, "#f2a93c");
      o += K.R(0, 82, 120, 38, "#1d3a5c") + S("M70 88H98M78 94H92M52 100H66M22 108H44", "#f6e7b4", 2, 'opacity=".700"');
      // la popa de la galera
      o += p("M-4 14H34L40 34Q40 66 28 92H-4z", "#5b3320") + p("M-4 14H34L36 21H-4z", "#a8642e") + S("M-4 34H40M-4 48H39M-4 62H36M-4 76H33", n, 2) + K.R(8, 24, 10, 7, "#f2a93c") + S("M13 24V31", n, 1.600);
      o += p("M0 92H29Q20 98 0 98z", n, 'opacity=".500"');
      // el muelle
      o += p("M78 102H120V120H74z", "#6a5a5a") + p("M78 102H120V106.500H77z", "#9a8880") + K.R(90, 86, 12, 18, n, 'rx="3"') + K.R(87, 82, 18, 6, "#4a3640", 'rx="3"');
      // la soga
      o += S("M30 42Q60 71 94 93", n, 6) + S("M30 42Q60 71 94 93", "#d9b070", 3.6) + S("M88 94H104M88 98H104", "#d9b070", 3.600) + '<path d="M30 42Q60 71 94 93" fill="none" stroke="#8a6234" stroke-width="3.600" stroke-dasharray="1.200 4"/>' + C(30, 42, 3.4, n);
      // la rata
      var m = "#8c7a84", q = S("M-22-4Q-34-13-42-3T-58 1", n, 5.600) + S("M-22-4Q-34-13-42-3T-58 1", "#d99a92", 3);
      q += S("M12-1L16 4M19-1L25 3M-10 0L-5 4M-17 0L-14 4", n, 5) + S("M12-1L16 4M19-1L25 3M-10 0L-5 4M-17 0L-14 4", "#d99a92", 2.600);
      q += p("M-24-2Q-27-15-13-19 2-22 11-15L20-14Q29-9 36-2 33 2 24 1 12 3 6 1L-14 1Q-22 2-24-2z", m, 'stroke="' + n + '" stroke-width="2.200" stroke-linejoin="round"') + p("M-22-3Q-10 0 5-3 20 1 34-2 31 1 24 0 12 2 6 0L-14 0Q-21 1-22-3z", "#c9b6b6") + S("M-8-2Q-14-8-6-13", n, 1.800);
      q += C(13, -15, 5.600, "#d99a92", 'stroke="' + n + '" stroke-width="2.200"') + C(24, -7.500, 1.900, n) + C(24.600, -8.200, 0.600, "#fff") + C(36, -2, 2, "#d99a92", 'stroke="' + n + '" stroke-width="1"') + S("M30-3L39-10M31-2L41-6", "#e9dfe6", 1);
      return o + G("translate(56 61.500) rotate(35)", q);
    }
  };

  L[38] = {
    que: "Un moái con los ojos de coral puestos", tono: "#c0563f",
    dibujo: function (K) {
      var p = K.p, C = K.C, n = "#241a24", a = "#8d7f80", b = "#5f5259", c = "#b5a69c", o = K.R(0, 0, 120, 120, "#2b3566") + K.R(0, 26, 120, 94, "#7a3f72") + K.R(0, 46, 120, 74, "#d9584a") + K.R(0, 64, 120, 56, "#f5a04a"), i;
      [[16, 32], [28, 14], [92, 12], [104, 34]].forEach(function (v) { o += p("M" + v[0] + " " + (v[1] - 4) + "l1.200 2.800 2.800 1.200-2.800 1.200-1.200 2.800-1.200-2.800-2.800-1.200 2.800-1.200z", "#ffe9b0"); });
      o += C(22, 80, 11, "#ffe9a8") + K.R(0, 80, 120, 40, "#1f6a7c") + S("M8 86H36M14 91H30M90 88H112M94 94H108", "#ffe9a8", 2);
      // la canoa doble, lejos
      o += p("M90 80Q100 84 114 79L112 84H93z", n) + p("M100 80L96 62Q104 70 112 60 112 72 104 80z", "#a8342c", 'stroke="' + n + '" stroke-width="1.400"');
      // el altar
      o += K.R(0, 106, 120, 14, "#3a2c34") + p("M14 104H40V112H14zM42 104H70V112H42zM72 104H106V112H72z", "#6f5f64");
      // el torso y las orejas
      o += p("M26 107Q27 95 42 91H78Q93 95 94 107z", b, 'stroke="' + n + '" stroke-width="2.400"') + p("M28 105Q30 96 43 93H56L54 105z", a);
      o += p("M42 46Q36 46 35 52L36 84 42 86zM78 46Q84 46 85 52L84 84 78 86z", b, 'stroke="' + n + '" stroke-width="2"') + S("M39 74V80M81 74V80", n, 1.600);
      // la cabeza, larga
      o += p("M43 30H77L80 50 78 84Q77 92 72 98 60 103 48 98 43 92 42 84L40 50z", b, 'stroke="' + n + '" stroke-width="2.600" stroke-linejoin="round"') + p("M44.300 31.500H60V99.500Q52 99 49 97 44.500 92 43.500 84L41.500 50z", a);
      // los ojos, la frente que sobresale, la nariz
      o += p("M43 52H77L76 63Q68 67 65 60H55Q52 67 44 63z", "#40343c") + [49.500, 70.500].map(function (x) { return el(x, 57.500, 6.600, 4.800, "#fffdf4", 'stroke="' + n + '" stroke-width="1.400"') + C(x, 56.800, 3, n); }).join("");
      o += p("M39 47Q48 42 60 42T81 47L80 51.500Q72 51 65 52.500L69 76Q68 82 60 82T51 76L55 52.500Q48 51 40 51.500z", c, 'stroke="' + n + '" stroke-width="1.800" stroke-linejoin="round"') + p("M61 51H64L68 76Q67 81 61 81z", "#93857f") + S("M53.500 77Q55 74 57 77M63 77Q65 74 66.500 77", n, 1.400);
      // la boca fina y el mentón
      o += p("M49 89Q55 85 60 86.500 65 85 71 89 65 92 60 91.500 55 92 49 89z", c, 'stroke="' + n + '" stroke-width="1.400"') + S("M50 89H70", n, 1.600);
      // el pukao
      return o + p("M37 15Q60 10 83 15L82 32Q60 36 38 32z", "#b8402c", 'stroke="' + n + '" stroke-width="2.400" stroke-linejoin="round"') + p("M39 16.500Q48 14 58 14V33.300Q46 33 39.500 31z", "#d9634a") + p("M51 13Q51 7 60 7T69 13Q60 11 51 13z", "#b8402c", 'stroke="' + n + '" stroke-width="2"');
    }
  };

  L[39] = {
    que: "El cinturón de cuentas de las cinco naciones", tono: "#70439a",
    dibujo: function (K) {
      var p = K.p, n = "#2a1638", o = K.R(0, 0, 120, 120, "#f6d58c"), i, j, x, y, w = "";
      // el gran pino blanco y el bosque
      o += K.C(60, 44, 40, "#fbe7b4") + p("M0 72L8 52 15 66 23 46 32 70H88L97 46 105 66 112 52 120 72V120H0z", "#8aa85a");
      o += K.R(55.5, 48, 9, 54, "#6b3f22") + p("M60 4L70 20H65L77 34H70L85 50H35L50 34H43L55 20H50z", "#1f5a40") + p("M60 4V50H35L50 34H43L55 20H50z", "#2f7a52");
      o += p("M0 98Q60 88 120 98V120H0z", "#3f6a3a") + S("M60 96V112M58 98Q46 104 34 102M62 98Q74 104 86 102", "#fffaf0", 3.4);
      // el cinturón: dos cuadrados, el pino del medio, dos cuadrados, todos unidos
      function en(q, f) {
        if (q < 4.400) return f > 1 && f < 9 && q < [1, 1, 2, 2, 3, 3, 4][f - 2] || f === 9 && q < 1;
        if (q > 6 && q < 11) return f === 2 || f === 8 || f > 2 && f < 8 && (q < 7 || q > 10);
        if (q > 12 && q < 17) return f === 2 || f === 8 || f > 2 && f < 8 && (q < 13 || q > 16);
        return f === 5;
      }
      var a = 2.7, X = 60 - 19 * a, v = "", b = "", alto = function (x) { return 63 - 7 * Math.pow((x - 60) / 51, 2); };
      for (i = 0; i <= 38; i++) { x = X + i * a; v += (i ? "L" : "M") + x.toFixed(1) + " " + alto(x).toFixed(1); }
      for (i = 38; i >= 0; i--) { x = X + i * a; v += "L" + x.toFixed(1) + " " + (alto(x) + 34).toFixed(1); }
      o += S("M10 60L3 56M10 68L2 68M10 78L2 80M10 88L4 93M110 60L117 56M110 68L118 68M110 78L118 80M110 88L116 93", "#b9793f", 2.400);
      o += p(v + "z", "#70439a", 'stroke="' + n + '" stroke-width="3.600" stroke-linejoin="round"');
      for (i = 0; i < 38; i++) { x = X + i * a; y = alto(x + a / 2); b += "M" + x.toFixed(1) + " " + alto(x).toFixed(1) + "v34"; for (j = 0; j < 11; j++) if (en(Math.abs(i - 18.5), j)) w += "M" + (x + 0.2).toFixed(1) + " " + (y + 0.7 + j * 3).toFixed(1) + "h2.300v2.600h-2.300z"; }
      o += S(b, "#54307c", 0.700) + p(w, "#fffaf0");
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
