/*
 * Estación 2, imperios, dioses y ciudades (semanas 11-19): cobre y vidrio,
 * ladrillo esmaltado, figuras negras, terracota pintada y rojo de Pompeya.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  // una línea sin relleno
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  // el mismo dibujo, corrido, girado o espejado
  function G(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }

  L[11] = {
    que: "Lingotes de cobre en el fondo del mar", tono: "#b0592f",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, o = R(0, 0, 120, 120, "#0f4a63");
      o += p("M0 0H120V34Q90 44 60 36T0 40z", "#1c6d84") + p("M0 0H120V14Q84 24 56 16T0 20z", "#2f93a3");
      o += p("M50 0H74L112 92H16z", "#8fd6d0", 'opacity=".2"') + p("M56 0H66L84 92H40z", "#c8f0e0", 'opacity=".2"');
      o += p("M0 80Q26 66 60 72T120 68V120H0z", "#0a3044") + p("M0 101Q34 88 66 95T120 90V120H0z", "#c9a873");
      // el lingote, con forma de cuero de buey estirado
      function lingote(t, a, b, e) {
        var d = "M-36-24Q0-6 36-24 21 0 36 24 0 6-36 24-21 0-36-24z";
        return G(t, '<path d="' + d + '" transform="translate(0 6)" fill="' + e + '" stroke="' + e + '" stroke-width="6" stroke-linejoin="round"/>' + p(d, a, 'stroke="' + a + '" stroke-width="6" stroke-linejoin="round"') +
          S("M-32-21Q0-4 32-21", b, 2.4) + p("M9 0Q17-3 21 4 17 10 10 7 5 5 9 0z", "#4fa08c") + p("M-29 15Q-23 10-19 15-22 19-27 19z", "#4fa08c") + C(-11, 1, 2, e) + C(-3, -3, 1.4, e));
      }
      // un ánfora cananea
      o += G("translate(21 62) rotate(-20) scale(1.05)", S("M-7-14Q-15-10-10 0M7-14Q15-10 10 0", "#c99d6b", 3.4) + p("M-5-24H5V-17Q14-12 12 4 9 18 0 27-9 18-12 4-14-12-5-17z", "#e6c08c") + p("M5-17Q14-12 12 4 9 18 0 27 5 10 3-17z", "#c99d6b") + R(-7, -27, 14, 4.5, "#f3d7a8", 'rx="2"'));
      o += lingote("translate(84 55) rotate(-16) scale(.66 .6)", "#a04a2a", "#cf7f50", "#4d2116") + lingote("translate(61 82) rotate(-5) scale(1.04 .96)", "#dd7a43", "#f9bd8c", "#7a3319");
      // y el vidrio azul, también en lingotes
      o += '<ellipse cx="88" cy="110" rx="10" ry="5.500" fill="#16358f"/><ellipse cx="88" cy="107" rx="10" ry="5.500" fill="#3f6fe0"/><ellipse cx="85" cy="105.500" rx="4" ry="1.600" fill="#9db9ff"/>';
      // el buzo que los encontró
      o += G("translate(66 25) rotate(12)", p("M-20-3Q-8-8 8-5L12 1Q-4 6-20 3z", "#08202e") + C(17, -2, 5.6, "#08202e") + S("M-18 0L-32-4M-18 1L-31 7", "#08202e", 4) + p("M-31-7L-43-9-34 0zM-30 4L-42 11-30 11z", "#08202e") + S("M8 0L15 12 23 14", "#08202e", 3.8) + R(19, -4.5, 3.6, 4.6, "#bff0ea"));
      return o + C(96, 20, 2.4, "#c8f0e0") + C(91, 13, 1.7, "#c8f0e0") + C(96, 9, 1.2, "#c8f0e0");
    }
  };

  L[12] = {
    que: "Las liras colgadas junto al río de Babilonia", tono: "#74508f",
    dibujo: function (K) {
      var R = K.R, p = K.p, o = R(0, 0, 120, 120, "#f4b66a") + K.C(40, 50, 14, "#fff0c0"), i, x;
      // la ciudad, lejos
      o += p("M0 84V70H10V62H22V70H34V62H46V70H58V62H70V70H82V62H94V70H106V62H120V84z", "#c27a7c") + p("M22 84V60H30V52H38V44H50V52H58V60H66V84z", "#a8637a");
      // el río, con las olas de los relieves asirios
      o += R(0, 83, 120, 37, "#2d6f98");
      for (i = 0; i < 3; i++) for (x = -6; x < 120; x += 20) o += S("M" + (x + (i % 2) * 10) + " " + (93 + i * 10) + "q5-7 10 0t10 0", "#8cc7d6", 2.4);
      // el árbol
      o += p("M-4 120Q16 98 10 66 6 34 -6 10L10 0Q18 15 34 17 74 11 124 20V28Q74 20 36 26 21 30 21 50 22 92 36 120z", "#4f2c3a") + p("M-4 120Q16 98 10 66 6 34 -6 10L0 6Q14 36 15 64 17 96 10 120z", "#6d4152");
      // la lira: caja, dos brazos desparejos y el yugo, como en los relieves de Laquis
      function lira(t, a, b) {
        return G(t, S("M-5-45L-2-25M9-45L4-26", b, 2) + S("M-15 12Q-23-6-15-23M15 12Q27-4 21-29", b, 5.4) + S("M-9 14V-22M-3 14V-23M3 14V-24M9 14V-25", "#fffbe8", 1.5) + S("M-22-21L28-29", b, 7.4) + S("M-22-21L28-29", a, 4) +
          p("M-20 8Q0 3 20 8L16 27Q0 32-16 27z", a, 'stroke="' + b + '" stroke-width="2.800" stroke-linejoin="round"') + R(-10, 13, 20, 3.4, b) + S("M-11 22Q0 25 11 22", "#ffd98f", 1.8));
      }
      o += lira("translate(44 52) scale(.6) rotate(6)", "#cf7f3c", "#4f2327") + lira("translate(80 66) scale(1.02) rotate(-4)", "#eba048", "#5d2629");
      // las hojas
      [[28, 20, 75], [33, 22, 110], [56, 18, 82], [60, 19, 48], [106, 23, 100], [112, 24, 66], [20, 42, 40], [100, 21, 60], [24, 32, 62]].forEach(function (h, k) { o += G("translate(" + h[0] + " " + h[1] + ") rotate(" + h[2] + ") scale(1.1)", p("M0 0Q9-5 20 0 9 5 0 0z", k % 2 ? "#7c8c3c" : "#4a5a2c")); });
      return o + p("M0 120V108Q24 102 46 112L52 120z", "#4a5a2c");
    }
  };

  L[13] = {
    que: "El rey arquero en una moneda de oro", tono: "#1b7b86",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#14636f"), N = "#6b3c0c", A = "#ffe596", M = "#f0c04e";
      // el friso de rosetas de ladrillo esmaltado
      o += C(60, 60, 58, "#1f8c96") + C(60, 60, 45, "#0f4f5b");
      o += K.rueda(51.5, 14, function (a, x, y) {
        return G("translate(" + (60 + x).toFixed(1) + " " + (60 + y).toFixed(1) + ")", C(0, 0, 8, "#0f4f5b") + K.rueda(4.3, 8, function (b, u, v) { return C(u.toFixed(1), v.toFixed(1), 2.2, "#fbf3dc"); }) + C(0, 0, 2.7, "#eeb03a"));
      });
      // la moneda, golpeada a mano
      o += p("M27 47Q36 20 62 20 88 21 98 46 104 70 88 88 66 104 42 96 18 82 27 47z", "#8a5713") + p("M26 45Q35 18 61 18 87 19 97 44 102 68 87 85 65 101 41 93 18 79 26 45z", "#e0a02f") + p("M31 47Q39 24 61 23 84 24 92 46 97 66 83 81 64 95 43 88 24 76 31 47z", "#cf8b20");
      // el rey: corona, barba, túnica, arco y lanza
      var b = 'stroke="' + N + '" stroke-width="2" stroke-linejoin="round"';
      o += S("M33 86L80 26", N, 5) + S("M33 86L80 26", A, 2.2) + p("M78 30L79 21 85 20 83 27z", A, b) + C(33, 86, 3, A, b);
      o += p("M49 51Q56 46 64 51L66 64Q76 64 80 70L78 84H70L70 76 60 77Q52 86 38 84L36 78 46 72 47 62z", M, b) + S("M52 54Q50 66 44 78M58 53Q58 66 52 80M62 62Q66 68 74 70", N, 1.6);
      o += p("M69 82H79L84 87H69zM31 79L39 77 40 85 33 89z", A, b);
      o += S("M62 55L76 54", N, 8) + S("M62 55L76 54", A, 4.6) + S("M51 55L46 65 53 64", N, 7.4) + S("M51 55L46 65 53 64", A, 4);
      o += S("M77 37Q92 54 79 73", N, 5.6) + S("M77 37Q92 54 79 73", A, 2.6) + S("M77 37L79 73", N, 1.3);
      o += p("M50 37H65V43L68 46 65 47Q66 55 60 57 54 54 52 48z", A, b) + p("M56 47Q61 45 65 48 66 55 60 58 55 54 56 47z", N) + p("M48 38L47 29 51 33 54 27 57 32 61 27 63 33 67 29 66 38z", A, b) + p("M48 38Q43 42 46 49L53 48V38z", N) + C(61, 41.5, 1.3, N);
      return o;
    }
  };

  L[14] = {
    que: "La segunda trirreme, a todo remo", tono: "#b5532a",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, N = "#1e1310", T = "#dc7a3c", W = "#fbeed4", i, o = R(0, 0, 120, 120, T);
      // la greca del borde del vaso
      o += R(0, 0, 120, 21, N);
      for (i = 0; i < 9; i++) o += S("M" + (8 + i * 12) + " 17V8H" + (16 + i * 12) + "V14H" + (12 + i * 12) + "M" + (8 + i * 12) + " 17H" + (20 + i * 12), T, 1.8, 'stroke-linecap="butt"');
      // el mar
      o += p("M0 84Q10 77 20 84T40 84 60 84 80 84 100 84 120 84V120H0z", N);
      var mar = o; o = "";
      // los remos
      for (i = 0; i < 11; i++) { o += S("M" + (33 + i * 5.8) + " 66L" + (19 + i * 5.8) + " 99", i % 2 ? W : "#f2c08a", 2); }
      // los remeros
      for (i = 0; i < 8; i++) o += C(39.5 + i * 7.4, 49.5, 2.7, N) + S("M" + (37 + i * 7.4) + " 59L" + (38.8 + i * 7.4) + " 53L" + (43 + i * 7.4) + " 56.500", N, 2.8);
      // el casco: popa curva, espolón y ojo
      o += p("M22 58H97L104 50Q107 60 104 67L118 72 104 77Q62 82 32 77 14 72 10 56 6 40 15 30 23 24 29 31 21 32 19 40 17 50 22 58z", N);
      o += S("M24 62H98", "#c9382c", 3.2) + S("M20 68Q60 74 98 69", W, 1.4) + S("M12 44Q3 38 6 28M14 36Q9 28 15 22", N, 3);
      for (i = 0; i < 11; i++) o += C(34 + i * 5.4, 65.8, 1.2, W);
      o += p("M90 71Q96 64 102 70 97 77 90 71z", W) + C(96, 70.6, 2, N);
      // el timonel
      o += S("M25 54L8 92", W, 2.4) + C(27, 46, 3.2, N) + p("M22 60Q23 49 27 49L31 60z", N);
      o = mar + G("translate(5 5) scale(.93)", o);
      // la espuma y el delfín
      o += S("M2 95Q11 88 20 95T38 95 56 95 74 95 92 95 110 95 124 94", T, 1.8) + p("M68 110Q80 97 94 104L99 102 97 108Q92 110 88 109 80 108 74 112L66 115zM82 102L80 96 88 101z", T);
      return o + S("M14 106Q23 99 32 106T50 106", T, 1.8);
    }
  };

  L[15] = {
    que: "El Faro de Alejandría, encendido de noche", tono: "#3b62a8",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, r = K.azar(15), i, o = R(0, 0, 120, 120, "#17224f") + R(0, 50, 120, 50, "#26397a") + R(0, 74, 120, 26, "#3d5a9f");
      for (i = 0; i < 22; i++) o += C((8 + r() * 104).toFixed(0), (5 + r() * 52).toFixed(0), (0.7 + r()).toFixed(1), "#f4e7c0");
      // la luz
      o += p("M60 27L-6 6V42zM60 27L126 6V42z", "#ffdf8a", 'opacity=".42"') + p("M60 27L-6 16V34zM60 27L126 16V34z", "#fff0bd", 'opacity=".5"') + C(60, 27, 19, "#ffc34d", 'opacity=".4"');
      // los tres cuerpos: cuadrado, octogonal y redondo
      o += p("M43 98L47 58H73L77 98z", "#f4e6c6") + p("M60 58H73L77 98H60z", "#cdb58c") + R(43, 54, 34, 5, "#fff6de") + p("M43 54L41 49 46 54zM77 54L79 49 74 54z", "#fff6de");
      o += p("M50 54L52 40H68L70 54z", "#f4e6c6") + p("M62 40H68L70 54H63z", "#cdb58c") + R(49, 37, 22, 4, "#fff6de");
      o += R(53, 23, 3.4, 14, "#f4e6c6") + R(63.6, 23, 3.4, 14, "#cdb58c") + p("M60 21Q67 29 64 35 60 38 56 35 53 29 60 21z", "#ff8a2a") + p("M60 27Q63 31 62 35 60 36.500 58 35 57 31 60 27z", "#fff3b0");
      o += p("M51 23Q60 13 69 23z", "#fff6de") + p("M58.500 16L59 9 57 6 59 5A2 2 0 1 1 61.500 5L62 10 61.500 16z", "#f0b83e") + S("M63.500 4V15", "#f0b83e", 1.2);
      [[52, 66], [60, 66], [68, 66], [51, 76], [60, 76], [69, 76]].forEach(function (v) { o += R(v[0] - 1.5, v[1], 3, 5, "#2b2a4a"); });
      o += p("M55.500 98V90a4.500 4.500 0 0 1 9 0V98z", "#2b2a4a");
      // la isla y el mar
      o += p("M20 103L30 95 42 97H80L94 94 102 103z", "#5b4a4e") + R(0, 101, 120, 19, "#122a5c") + p("M50 101H70L66 120H54z", "#f0b24a", 'opacity=".5"') + S("M52 106H68M55 112H66", "#ffe08a", 2) + S("M8 108H26M96 109H112", "#4f74bd", 2);
      // un barco que llega
      return o + G("translate(21 88)", p("M-13 8H14Q12 17 6 17H-6Q-12 16-13 8z", "#0c1434") + S("M0 9V-16", "#0c1434", 2.2) + p("M-11-14H11Q14-4 10 4H-10Q-6-5-11-14z", "#e8d2a2") + S("M-4-14V4M4-14V4", "#b48a5a", 1.2));
    }
  };

  L[16] = {
    que: "El elefante de Dhauli sale de la roca", tono: "#4b7650",
    dibujo: function (K) {
      var p = K.p, C = K.C, i, o = K.R(0, 0, 120, 120, "#4f9c7c"), n = "#2c2226", A = "#dccbb0", B = "#b39d84", D = "#806b60";
      // el monzón
      o += p("M0 0H120V26Q108 36 96 26 84 38 70 27 56 38 42 26 26 36 14 25 6 30 0 26z", "#2b6a62") + p("M0 0H120V11Q104 21 90 11 74 22 58 12 40 22 26 11 12 19 0 12z", "#173f45");
      for (i = 0; i < 14; i++) o += S("M" + (4 + i * 9) + " " + (32 + (i % 3) * 8) + "l-4 12", "#c3ead2", 1.6);
      // la roca, todavía sin tallar
      o += p("M-2 120V78L8 62 20 54 28 36 46 24 64 27 78 20 94 32 102 50 114 58 122 76V120z", "#3f3438") + p("M4 120V82L14 66 26 58 34 40 48 30 64 33 78 27 90 37 97 54 108 62 116 80V120z", "#5f4f4f") + p("M78 27L90 37 97 54 108 62 116 80V120H98L92 60z", "#4d3f42");
      o += S("M14 66L22 84 18 100M108 62L100 82 106 98M34 40L40 46M90 37L82 46", "#3f3438", 2.2);
      // las patas, las orejas, la cabeza y la trompa
      o += p("M34 72L33 108H53L54 74zM86 72L87 108H67L66 74z", B) + p("M34 72L33 108H39L42 74zM86 72L87 108H81L78 74z", D);
      o += p("M44 44Q26 34 20 47 16 62 25 75 33 84 44 72zM76 44Q94 34 100 47 104 62 95 75 87 84 76 72z", B) + p("M41 50Q30 43 26 51 23 62 30 70 37 74 42 66zM79 50Q90 43 94 51 97 62 90 70 83 74 78 66z", D);
      o += p("M42 52Q40 36 51 34 57 33 60 38 63 33 69 34 80 36 78 52 77 65 69 74L67 90Q65 104 51 103 40 101 41 91 44 87 48 90 49 96 54 95 56 93 55 86L51 74Q43 65 42 52z", A);
      o += p("M60 38Q63 33 69 34 80 36 78 52 77 65 69 74L67 90Q65 104 51 103 61 99 61 86 65 60 60 38z", B, 'opacity=".55"') + S("M54 78H67M56 84H67M57 90H66", D, 1.9);
      o += p("M49 71L37 82Q38 88 43 88L54 78zM71 71L83 82Q82 88 77 88L67 78z", "#fff8e6") + C(49.5, 57, 2.4, n) + C(70.5, 57, 2.4, n) + S("M45 52Q50 49 54 53M75 52Q70 49 66 53", D, 1.9) + S("M52 42Q60 48 68 42", D, 1.8);
      // el edicto, en letras brahmi, sobre la roca pulida
      o += p("M10 100H110L114 120H6z", "#e6d6b6");
      return o + S("M33 111L36.500 104 40 111M48 104V111M45 111H51M59.500 104q-4.500 3.500 0 7 4.500-3.500 0-7M71 104V107M67 107q0 4 4 4t4-4M83 104V111M79.500 107.500H86.500", n, 2.1);
    }
  };

  L[17] = {
    que: "Guerrero de terracota, mitad sin pintura", tono: "#7c4d8f",
    dibujo: function (K) {
      var p = K.p, R = K.R, C = K.C, o = R(0, 0, 120, 120, "#4b2a2c") + R(60, 0, 60, 120, "#3b2458"), i;
      // la fila de atrás
      function bulto(x, c) { return C(x, 44, 9, c) + C(x + 3, 32, 4.5, c) + p("M" + (x - 17) + " 122V76Q" + (x - 14) + " 57 " + x + " 56T" + (x + 17) + " 76V122z", c); }
      o += bulto(18, "#6d4038") + bulto(102, "#55387a");
      function guerrero(c) {
        var q = p("M14 120Q14 88 40 82H80Q106 88 106 120z", c.manga), x, y;
        q += p("M34 120V86Q60 78 86 86V120z", c.placa);
        for (y = 0; y < 3; y++) for (x = 0; x < 4; x++) q += R(36.500 + x * 12.3, 92 + y * 11, 10.4, 9.6, c.placa2, 'rx="1.5"') + R(40.500 + x * 12.3, 94.500 + y * 11, 2.4, 3.4, c.cinta);
        q += p("M16 120Q16 94 34 85L36 120zM104 120Q104 94 86 85L84 120z", c.hombro) + S("M19 104Q27 100 35 102M101 104Q93 100 85 102", c.placa2, 2.4);
        q += p("M49 66H71V84Q60 92 49 84z", c.piel2) + p("M42 82Q50 74 60 86 70 74 78 82 74 92 60 94 46 92 42 82z", c.bufanda) + S("M48 83Q54 86 60 91 66 86 72 83", c.bufanda2, 2);
        // el rodete va corrido hacia un lado, como el de los arqueros y la infantería
        q += p("M58 22Q56 8 68 6 81 7 79 20L76 27 60 28z", c.pelo) + S("M60 20Q68 23 78 19", c.cinta, 3.2);
        q += p("M36 44Q35 20 60 20T84 44L82 56H38z", c.pelo) + p("M36 46q-5 0-3 7t6 6zM84 46q5 0 3 7t-6 6z", c.piel2);
        q += p("M38 42Q46 30 60 30T82 42Q84 60 77 70 70 80 60 80T43 70Q36 60 38 42z", c.piel) + p("M60 30Q74 30 82 42 84 60 77 70 70 80 60 80 70 62 60 30z", c.piel2, 'opacity=".4"');
        q += S("M44 46Q50 42 56 46M64 46Q70 42 76 46", c.pelo, 2.8) + p("M44 52Q50 47 56 53 50 56 44 52zM76 52Q70 47 64 53 70 56 76 52z", c.ojo) + C(50, 51.700, 1.7, c.tinta) + C(70, 51.700, 1.700, c.tinta);
        return q + S("M58 47L56 61Q60 64 64 61", c.linea, 2) + p("M50 67Q56 63 60 65 64 63 70 67 60 64 50 67z", c.pelo) + p("M53 70Q60 67 67 70 60 75 53 70z", c.boca);
      }
      var barro = { manga: "#8d5b43", placa: "#754733", placa2: "#a87152", cinta: "#754733", hombro: "#96634a", piel: "#cf9a74", piel2: "#a87152", bufanda: "#b98260", bufanda2: "#754733", pelo: "#87553e", ojo: "#b98260", tinta: "#754733", linea: "#945f46", boca: "#a06a4d" };
      var color = { manga: "#2f9a72", placa: "#2a1c22", placa2: "#4a3340", cinta: "#e5483a", hombro: "#3a2832", piel: "#f5cfae", piel2: "#dfa283", bufanda: "#8f5cc4", bufanda2: "#5e3590", pelo: "#1c1418", ojo: "#ffffff", tinta: "#1c1418", linea: "#b97a5c", boca: "#c9443a" };
      o += '<defs><clipPath id="l17-a"><path d="M0 0H60V120H0z"/></clipPath><clipPath id="l17-b"><path d="M60 0H120V120H60L63 108 58 96 63 84 59 72 62 60 58 46 62 32 58 18 61 8z"/></clipPath></defs>';
      o += guerrero(barro) + '<g clip-path="url(#l17-b)">' + guerrero(color) + "</g>";
      // la pintura que se descascara
      for (i = 0; i < 5; i++) o += p("M" + [53, 50, 54, 49, 53][i] + " " + [37, 60, 76, 90, 106][i] + "l3-3 3 2-1 4-4 1z", ["#f5cfae", "#f5cfae", "#8f5cc4", "#4a3340", "#e5483a"][i]);
      return o;
    }
  };

  L[18] = {
    que: "La puerta de Augusto, con laureles y corona", tono: "#a5352b",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, o = R(0, 0, 120, 120, "#a8362a") + R(0, 0, 120, 38, "#8a2721"), W = "#f7ecd6", Z = "#d8c6a6", B = "#6b4a24";
      o += R(0, 37, 120, 3, "#f0bd4e");
      // el marco y las dos hojas de bronce
      o += R(32, 44, 56, 62, W) + R(28, 40, 64, 7, W) + R(28, 46, 64, 2, Z) + R(38, 51, 44, 55, "#3b2415") + R(39.500, 52, 20, 54, B) + R(60.500, 52, 20, 54, B);
      [[42, 56], [63, 56], [42, 82], [63, 82]].forEach(function (v) { o += R(v[0], v[1], 15, 21, "#8f6a35") + R(v[0] + 3, v[1] + 3, 9, 15, B); });
      o += C(55, 80, 3, "none", 'stroke="#f3cc6a" stroke-width="1.800"') + C(65, 80, 3, "none", 'stroke="#f3cc6a" stroke-width="1.800"');
      // los escalones
      o += R(0, 112, 120, 8, "#6a1f1c") + R(24, 105, 72, 5, W) + R(18, 109, 84, 6, Z) + R(18, 109, 84, 1.600, W);
      // la corona de hojas de roble, por salvar ciudadanos
      var hoja = "M0 0Q-5-2-4-5-7-7-4-10-6-13 0-17 6-13 4-10 7-7 4-5 5-2 0 0z";
      o += p("M52 38L44 50 50 49 52 54 60 40zM68 38L76 50 70 49 68 54 60 40z", "#f0bd4e");
      o += G("translate(60 24)", C(0, 0, 13, "none", 'stroke="#3d5a24" stroke-width="4"') + K.rueda(13, 13, function (a, x, y, i) { return G("translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (a * 57.296 + 150).toFixed(0) + ") scale(.72)", p(hoja, i % 2 ? "#8fae4a" : "#b5c763")); }) + K.rueda(12, 6, function (a, x, y) { return C(x.toFixed(1), y.toFixed(1), 2.2, "#f0bd4e"); }));
      // los laureles
      function laurel(x) {
        var q = S("M0 106V52", "#5a3a22", 3.4), i;
        for (i = 0; i < 7; i++) q += G("translate(0 " + (98 - i * 7.5) + ")", p("M0 0Q-3-9-14-13-13-2 0 0zM0 0Q3-9 14-13 13-2 0 0z", i % 2 ? "#4f8a4a" : "#2f6b3c"));
        return G("translate(" + x + " 0)", q + p("M0 54Q-7 44 0 36 7 44 0 54z", "#4f8a4a") + C(-4, 84, 1.900, "#1d2a3a") + C(5, 69, 1.900, "#1d2a3a") + C(-5, 58, 1.900, "#1d2a3a") + p("M-9 102H9L7 114H-7z", "#d98a4a") + R(-10, 100, 20, 4, "#eeb07a"));
      }
      return o + laurel(19) + laurel(101);
    }
  };

  L[19] = {
    que: "Un pan de Pompeya, marcado en ocho", tono: "#a8691f",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, o = R(0, 0, 120, 120, "#a5322a"), i, j, x;
      // la pared pintada y la mesa
      o += R(0, 0, 120, 12, "#1d1a1c") + R(0, 12, 120, 2.5, "#eeb94c") + S("M22 66V23H98V66", "#eeb94c", 1.8);
      o += R(0, 64, 120, 56, "#3a2420") + R(0, 64, 120, 5, "#6d4532") + S("M0 84H120M0 104H120", "#2a1917", 1.8);
      // la jarra de vidrio azul
      o += S("M43 26Q54 28 49 42", "#8fd0d6", 3.4) + p("M30 20H43L41 30Q40 34 46 40 52 50 47 62H26Q21 50 27 40 33 34 32 30z", "#3f97a8") + p("M32 20H36L36 31Q35 37 31 42 27 50 29 60H26Q21 50 27 40 33 34 32 30z", "#a5dfe0") + p("M24.500 50H48.500Q50 56 47 62H26Q23 56 24.500 50z", "#7a2440", 'opacity=".7"');
      // dos higos
      o += G("translate(90 50)", p("M0-13Q3-8 8-3 13 6 6 12-1 15-7 11-13 5-7-3-2-8 0-13z", "#6d3a78") + S("M2-6Q7 0 7 6", "#a873ae", 1.8)) + G("translate(76 55) rotate(-14) scale(.8)", p("M0-13Q3-8 8-3 13 6 6 12-1 15-7 11-13 5-7-3-2-8 0-13z", "#56305f") + S("M2-6Q7 0 7 6", "#8d5a95", 1.8));
      // el pan: gordo, con ocho cortes y una cintura alrededor
      function masa(dy, c, k) {
        var d = "", r = function (v) { return v.toFixed(1); };
        for (j = 0; j <= 8; j++) {
          var a = (j - 0.5) * Math.PI / 4 + 0.16, m = a - Math.PI / 8, X = Math.cos(a) * 42 * k, Y = Math.sin(a) * 23 * k;
          d += j ? "Q" + r(60 + Math.cos(m) * 52 * k) + " " + r(76 + dy + Math.sin(m) * 28.5 * k) + " " + r(60 + X) + " " + r(76 + dy + Y) : "M" + r(60 + X) + " " + r(76 + dy + Y);
        }
        return p(d + "z", c);
      }
      o += '<ellipse cx="60" cy="93" rx="50" ry="21" fill="#1d1110"/>' + masa(15, "#8a4a1c", 0.98) + masa(12, "#a86026", 1) + masa(7, "#4a2612", 0.985) + masa(5, "#b06a28", 1) + masa(0, "#cf8a3b", 1);
      for (i = 0; i < 8; i++) {
        var a1 = (i - 0.5) * Math.PI / 4 + 0.16, pt = function (t, r) { return (Math.cos(t) * r).toFixed(1) + " " + (Math.sin(t) * r * 0.55).toFixed(1); };
        // el corte sigue por el costado
        if (Math.sin(a1) > 0.1) o += S("M" + (60 + Math.cos(a1) * 42).toFixed(1) + " " + (76 + Math.sin(a1) * 23).toFixed(1) + "v14", "#5a2d12", 2.6);
        o += G("translate(60 75)", p("M" + pt(a1 + 0.39, 11) + "L" + pt(a1 + 0.17, 34) + "Q" + pt(a1 + 0.39, 43) + " " + pt(a1 + 0.62, 34) + "z", "#eebb6c", 'stroke="#eebb6c" stroke-width="2" stroke-linejoin="round"'));
      }
      for (i = 0; i < 4; i++) { var t = (i - 0.5) * Math.PI / 4 + 0.16; x = Math.cos(t) * 42; j = Math.sin(t) * 23; o += S("M" + (60 - x).toFixed(1) + " " + (76 - j).toFixed(1) + "L" + (60 + x).toFixed(1) + " " + (76 + j).toFixed(1), "#5a2d12", 2.6); }
      return o + C(60, 76, 3, "#5a2d12");
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
