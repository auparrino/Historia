/*
 * Estación 1, de dónde venimos (semanas 1-9): del hielo de los Alpes y la
 * ceniza de Laetoli al ocre de las cuevas, el barro de Uruk, el bronce de los
 * Shang y el basalto olmeca.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function G(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }

  L[1] = {
    que: "El hacha de cobre de Ötzi, en el hielo", tono: "#3a7c9e",
    dibujo: function (K) {
      var p = K.p, R = K.R, i, h, o = R(0, 0, 120, 120, "#2f7196");
      // el hielo, en planos
      o += p("M0 0H52L30 38 0 52z", "#9fd0e2") + p("M52 0H120V30L74 44 30 38z", "#5fa3c2") + p("M0 52L30 38 42 82 0 104z", "#5a9cbd") + p("M120 30L74 44 88 90 120 82z", "#4488ab") + p("M30 38L74 44 88 90 42 82z", "#225f84");
      o += S("M52 0L30 38 0 52M30 38L42 82 0 104M30 38L74 44 120 30M74 44L88 90 120 82M42 82L88 90", "#d8f0f6", 1.3, 'opacity=".7"');
      // el mango de tejo, con su codo, y la hoja atada con cuero
      h = S("M26 6L27 86", "#3b2113", 12) + S("M26 6Q12-2-8 2", "#3b2113", 14) + S("M26 6L27 86", "#a9673a", 8) + S("M26 6Q12-2-8 2", "#a9673a", 10) + S("M24 14L25 84", "#d3935c", 2);
      h += p("M-10-5L-36-10Q-40 3-36 16L-10 9z", "#6e2c14", 'stroke="#3b2113" stroke-width="2.4" stroke-linejoin="round"') + p("M-10-5L-36-10Q-40 3-36 16L-10 9z", "#d9743a") + p("M-10-4L-36-9-37-1-10 1z", "#f4a768") + p("M-36-10Q-40 3-36 16L-32.500 15Q-36 3-32.500-9z", "#ffd9ae");
      for (i = 0; i < 5; i++) h += S("M" + (-10 + i * 5) + " " + (-5 - i * 0.2) + "L" + (-8 + i * 5) + " 9", i % 2 ? "#5a3520" : "#7a4a2c", 4.4);
      o += G("translate(64 36) rotate(24)", h);
      // la nieve que lo tapa
      return o + p("M0 98Q18 84 36 96 54 106 70 97 92 86 120 102V120H0z", "#f4fbfc") + p("M0 108Q24 98 46 108 80 118 120 110V120H0z", "#c4e2ec");
    }
  };

  L[2] = {
    que: "Huellas en la ceniza de Laetoli", tono: "#96683a",
    dibujo: function (K) {
      var p = K.p, i, t, o = K.R(0, 0, 120, 120, "#f3b765") + K.R(0, 0, 120, 20, "#e58f4e") + K.C(84, 33, 11, "#fff0c0");
      o += p("M-4 46L28 20 34 23 40 19 76 46z", "#8a4a4c") + p("M40 19L76 46H52z", "#6d3843") + p("M30 21Q22 10 32 6 34-4 48 0 46 8 40 9 42 16 39 20L34 23z", "#f7dcb4");
      o += p("M0 43Q60 38 120 44V120H0z", "#c7ab86") + p("M0 43Q60 38 120 44V50Q60 44 0 50z", "#a98a68") + S("M4 62q14-3 26 0M92 58q12-2 22 1M6 92q8-2 14 1M100 84q8-3 16 0", "#a98a68", 1.8);
      function pie(x, y, s, lado) {
        function f(c) {
          return p("M-2 16C-8 16-9 9-7 3-6-2-9-6-8-11-7-16 7-17 8-11 9-5 5-1 5 4 6 11 4 16-2 16z", c) + K.C(-6.2, -18, 3.7, c) + K.C(-0.8, -19.6, 2.5, c) + K.C(3.4, -18.6, 2.2, c) + K.C(6.7, -16.6, 2, c) + K.C(9.2, -13.8, 1.7, c);
        }
        return G("translate(" + x + " " + y + ") scale(" + (s * lado).toFixed(3) + " " + (s * 0.9).toFixed(3) + ")", G("translate(" + 1.6 * lado + " 2)", f("#ecd6b4")) + f("#5f4230"));
      }
      // dos que caminan a la par, uno más grande; las pisadas se achican con la distancia
      [[46, 102, 0.98, 1], [33, 79, 0.76, -1], [47, 64, 0.56, 1], [43, 53.5, 0.4, -1]].forEach(function (v) { o += pie(v[0], v[1], v[2], v[3]); });
      [[75, 97, 0.74, -1], [88, 78, 0.58, 1], [72, 65, 0.44, -1], [75, 55.5, 0.32, 1]].forEach(function (v) { o += pie(v[0], v[1], v[2], v[3]); });
      return o;
    }
  };

  L[3] = {
    que: "Cuerda de junco atada a una estaca", tono: "#567a4c",
    dibujo: function (K) {
      var p = K.p, i, o = K.R(0, 0, 120, 120, "#a9c6b8") + K.R(0, 46, 120, 20, "#7fa79c");
      for (i = 0; i < 7; i++) o += p("M" + (i * 19 - 12) + " 60l11-" + (36 + (i * 7) % 15) + " 11 " + (36 + (i * 7) % 15) + "z", i % 2 ? "#3f6b55" : "#2f5847");
      o += p("M0 58Q60 52 120 58V80H0z", "#6fa9b5") + S("M4 64h14M62 66h14M64 74h20", "#cfe6e6", 1.8) + p("M0 76Q50 70 120 82V120H0z", "#6b7a3a") + p("M0 94Q60 86 120 96V120H0z", "#3f2c20");
      // el toldo de cuero, con su ojal y su costura
      o += p("M58-4H124V96Q112 96 108 84 106 72 98 66 92 58 90 46 88 36 78 32 66 24 58-4z", "#8a532c") + p("M70-4H124V88Q114 86 112 76 108 62 102 56 96 48 95 38 92 26 82 22 74 14 70-4z", "#c48a52");
      o += S("M98 4Q100 26 110 46M114 0Q112 22 120 40", "#9c6636", 2.2) + S("M75 4Q78 18 86 24 96 30 98 42 102 54 108 60 114 70 116 82", "#f0cf9c", 2, 'stroke-dasharray="3 4.5"') + K.C(91, 40, 5.4, "#2c1a12");
      // la estaca, clavada
      o += p("M22 18L40 12 55 18 58 110 42 122 28 110z", "#4a2c1a") + p("M25 20L40 15 42 114 31 108z", "#b98250") + p("M40 15L52 20 55 108 44 118 42 114z", "#8a5832") + p("M23 19L40 12 54 18 38 25z", "#ecc48e") + S("M33 30V44M47 28V42M33 88V98", "#6e4526", 1.8) + p("M12 104Q40 92 72 106L78 120H6z", "#2e1f17");
      // la cuerda: tres vueltas, el cruce y las dos puntas
      function cuerda(d, w) { return S(d, "#35240f", w + 3.4) + S(d, "#ecd288", w) + S(d, "#a07c38", w - 1, 'stroke-dasharray="1.3 4.4" style="stroke-linecap:butt"'); }
      o += cuerda("M50 62Q70 54 91 40", 7) + cuerda("M34 74Q24 84 14 88", 7);
      o += cuerda("M24 50Q40 57 56 50", 7.4) + cuerda("M24 60Q40 67 56 60", 7.4) + cuerda("M24 70Q40 77 56 70", 7.4) + cuerda("M24 80Q40 87 57 80", 7.4);
      return o + cuerda("M28 76Q36 60 54 48", 8.4);
    }
  };

  L[4] = {
    que: "Manos pintadas en la Cueva de las Manos", tono: "#a8472c",
    dibujo: function (K) {
      var r = K.azar(44), roca = "#dcae7c", i, a, d, o;
      o = '<defs><filter id="l4-f" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.2"/></filter></defs>' + K.R(0, 0, 120, 120, roca);
      o += K.p("M0 0H120V12Q70 26 0 10z", "#c48f5e") + K.p("M0 120V104Q50 112 120 96V120z", "#b87f50") + S("M0 56Q20 50 30 60M92 64Q108 58 120 64M70 8Q74 20 70 28", "#c08a5a", 1.8);
      function mano(c, mas) {
        function t(q, w) { return S(q, c, w + mas); }
        return K.p("M-11-3Q0-9 11-2L11 12Q9 20 6 20H-6Q-11 18-11 8z", c, mas ? 'stroke="' + c + '" stroke-width="' + mas + '" stroke-linejoin="round"' : "") + t("M-7.500 0L-12-24", 6.2) + t("M-2-2L-3-30", 6.4) + t("M4-1L7-27", 6.2) + t("M8.500 3L16-18", 5.6) + t("M-7 12L-22-2", 6.4) + t("M0 14L1 30", 13);
      }
      function plantilla(x, y, rot, s, c, lado) {
        var q = '<g filter="url(#l4-f)">' + mano(c, 13) + "</g>";
        for (i = 0; i < 26; i++) { a = r() * 6.283; d = 27 + r() * 13; q += K.C((Math.cos(a) * d).toFixed(1), (Math.sin(a) * d - 4).toFixed(1), (0.6 + r() * 1.1).toFixed(1), c); }
        return G("translate(" + x + " " + y + ") rotate(" + rot + ") scale(" + s * lado + " " + s + ")", q + mano(roca, 0));
      }
      o += plantilla(90, 32, 18, 0.72, "#f8ecd4", -1) + plantilla(28, 36, -14, 0.78, "#2c1c19", -1) + plantilla(94, 82, 12, 0.8, "#c8811f", 1) + plantilla(30, 92, -22, 0.7, "#f8ecd4", -1);
      return o + plantilla(59, 62, -2, 1.06, "#94291a", -1);
    }
  };

  L[5] = {
    que: "Del teosinte al maíz, tres espigas", tono: "#a5742a",
    dibujo: function (K) {
      var p = K.p, i, j, y, o = K.R(0, 0, 120, 120, "#7c2a3a") + K.C(60, 58, 49, "#8f3544") + p("M0 101Q60 94 120 101V120H0z", "#33161c") + S("M12 109h10M40 112h14M78 108h12", "#5d2c30", 2);
      // el teosinte: dos filas de granos duros, en triángulo
      o += S("M24 102Q24 94 24 88", "#9db05a", 3) + p("M24 100Q8 86 11 62 22 76 25 100z", "#8aa04c") + p("M24 100Q40 88 38 68 27 78 23 100z", "#b4c46e");
      o += S("M24 42Q23 33 16 30M24 42Q26 33 33 31", "#b4c46e", 2);
      for (i = 0; i < 7; i++) {
        y = 1.05 - i * 0.05;
        o += G("translate(" + (i % 2 ? 27.5 : 20.5) + " " + (89 - i * 7.2) + ") scale(" + (i % 2 ? -y : y).toFixed(2) + " " + y.toFixed(2) + ") rotate(-16)", p("M-6.500-3Q-6.500-6-3.500-6L5-5.500Q8-5 7-2L4.500 4Q3.500 6 1 5.500L-4 4Q-6.500 3-6.500 0z", i % 3 === 1 ? "#a07c48" : i % 3 ? "#c9b07a" : "#efe0b4", 'stroke="#2c1a16" stroke-width="1.7" stroke-linejoin="round"') + S("M-3.500-3.200L2.500-2.800", i % 3 === 1 ? "#d3b87c" : "#fffbe8", 1.6));
      }
      function mazorca(cx, base, alto, ancho, filas, col, c, id) {
        var q = "", h = alto / filas, w = ancho / col, m = ancho / 2, d = "M" + (cx - m * 0.8) + " " + base + "C" + (cx - m * 1.15) + " " + (base - alto * 0.45) + " " + (cx - m * 0.75) + " " + (base - alto) + " " + cx + " " + (base - alto) + "C" + (cx + m * 0.75) + " " + (base - alto) + " " + (cx + m * 1.15) + " " + (base - alto * 0.45) + " " + (cx + m * 0.8) + " " + base + "z";
        for (i = 0; i < filas; i++) for (j = 0; j < col; j++) q += K.R((cx - m + j * w + 0.4).toFixed(1), (base - (i + 1) * h + 0.4).toFixed(1), (w - 0.8).toFixed(1), (h - 0.8).toFixed(1), c[(i * 3 + j * 2) % c.length], 'rx="2"');
        return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>' + p(d, "#8f4f18", 'stroke="#5a2c1a" stroke-width="2"') + '<g clip-path="url(#' + id + ')">' + q + "</g>";
      }
      // la mazorca chica de las primeras
      o += mazorca(51, 98, 38, 14, 8, 3, ["#d8923a", "#eebb62", "#c27430"], "l5-a") + p("M51 103Q38 98 38 82 48 88 51 103zM51 103Q64 98 63 84 53 90 51 103z", "#8aa04c");
      // la de hoy
      o += mazorca(87, 98, 82, 37, 13, 6, ["#f8cf4a", "#fbe08a", "#f2b632", "#f8cf4a", "#f8cf4a"], "l5-b");
      o += p("M86 104C64 102 58 82 64 56 72 74 82 82 86 104z", "#6f9a42") + p("M86 104C108 102 114 82 108 56 100 74 90 82 86 104z", "#9dbd5c") + p("M86 106C74 98 74 84 76 74 84 82 90 92 86 106z", "#86ac4e") + S("M84 100Q76 82 66 64M88 100Q96 82 106 64", "#47702c", 1.4);
      return o + S("M84 17Q78 8 72 10M86 16Q86 7 82 4M88 17Q94 8 99 11", "#f0c69a", 1.8);
    }
  };

  L[6] = {
    que: "Una tablilla de Uruk que cuenta cebada", tono: "#a86a2e",
    dibujo: function (K) {
      var p = K.p, x, y, k, o = K.R(0, 0, 120, 120, "#241a20"), c = ["#8c2f26", "#d9c39a", "#2f2a30"];
      // el mosaico de conos de las paredes de Uruk
      for (y = 0; y < 15; y++) for (x = 0; x < 15; x++) { k = (Math.abs(x - 7) + Math.abs(y - 7)) % 6; o += K.C(x * 8.5, y * 8.5, 3.9, c[k < 2 ? 0 : k < 4 ? 1 : 2]); }
      o += K.R(0, 0, 120, 120, "#1c1218", 'opacity=".3"');
      var b = "M26 30Q24 22 34 22Q58 18 82 22Q92 22 92 32Q95 58 92 86Q92 96 82 97Q58 101 34 97Q24 96 25 86Q22 58 26 30z", n = "#6e3d1e";
      o += '<path d="' + b + '" fill="#160f12" opacity=".55" transform="translate(4 5)"/>' + p(b, "#8a5028") + '<g transform="translate(58 58) scale(.94) translate(-59.500 -60)">' + p(b, "#dca565") + "</g>";
      o += S("M29 58H89M60 26V58", n, 1.8);
      function punto(a, d, r) { return K.C(a, d, r, n) + K.C(a + 0.9, d + 1, r * 0.72, "#4a2612"); }
      function cuna(a, d) { return p("M" + a + " " + d + "h6q6 0 6 4.500t-6 4.500h-6z", n) + p("M" + (a + 1.5) + " " + (d + 2) + "h5q4 0 4 3t-4 3h-5z", "#4a2612"); }
      // los números: redondos y en forma de uña
      o += punto(38, 35, 4.6) + punto(50, 35, 4.6) + punto(38, 48, 4.6) + cuna(68, 28.5) + cuna(68, 38) + cuna(68, 47.5);
      // la espiga de cebada
      o += S("M44 92V64", n, 3);
      for (k = 0; k < 4; k++) o += S("M44 " + (72 + k * 5) + "l-8.500-7M44 " + (72 + k * 5) + "l8.500-7", n, 2.6);
      // el cuenco de la ración
      o += p("M64 65H86L80 83H70z", n) + p("M67.500 68H82.500L78 80H72z", "#dca565");
      // la caña
      return o + G("translate(84 94) rotate(-44)", K.R(0, -5, 62, 10, "#4b3a1c") + K.R(0, -3.6, 62, 7.2, "#e0c878") + K.R(0, -3.6, 62, 2.4, "#f6e6ae") + K.R(18, -5, 2.6, 10, "#9a7a34") + K.R(42, -5, 2.6, 10, "#9a7a34") + p("M0-5L-9 4Q-4 6 0 5z", "#4b3a1c") + p("M1-3L-6 3.300 1 3.600z", "#f6e6ae"));
    }
  };

  L[7] = {
    que: "Obreros sentados detrás del templo", tono: "#9c6a1e",
    dibujo: function (K) {
      var p = K.p, R = K.R, i, n = "#22130e", b = 'stroke="' + n + '" stroke-width="1.8" stroke-linejoin="round"', o = R(0, 0, 120, 120, "#f0dba6");
      // el friso
      o += R(0, 0, 120, 21, "#e3bf74") + R(0, 21, 120, 2.4, n);
      for (i = 0; i < 12; i++) o += p("M" + (i * 11 - 6) + " 21V11q0-7 5-10 5 3 5 10V21z", ["#2f6f8f", "#b5402a", "#3f7a55"][i % 3], 'stroke="' + n + '" stroke-width="1.4"');
      for (i = 0; i < 15; i++) o += R(i * 9 - 4, 23.4, 9, 4.6, ["#b5402a", "#fff6df", "#2f6f8f"][i % 3]);
      o += R(0, 28, 120, 2, n);
      o += R(0, 94, 120, 26, "#b5402a") + R(0, 91, 120, 4, n);
      // el mazo y el cincel, en el suelo
      o += R(34, 103, 20, 4, "#e6b672", b) + p("M52 99Q66 97 68 105 66 113 52 111z", "#d08a45", b) + p("M76 102.500H94L99 105 94 107.500H76z", "#f0a45c", b);
      function obrero(x, piel) {
        var q = S("M-9-5Q-4-4 3-4", "#fffaf0", 10) + S("M-4-8L13-21", piel, 8.5) + S("M13-21L11-2", piel, 7) + p("M8 1V-5H15L22-1V1z", piel);
        q += p("M-14 1Q-18-6-13-14Q-4-17 9-25 16-27 17-20 16-16 11-13L5-5 5 1z", "#fffaf0", 'stroke="' + n + '" stroke-width="1.6" stroke-linejoin="round"');
        q += p("M-13-12Q-16-26-15-34Q-8-38 5-35L6-31Q2-22-1-13z", piel, 'stroke="' + n + '" stroke-width="1.6" stroke-linejoin="round"');
        q += S("M-10-31L-7-19 15-25", n, 7.6) + S("M-10-31L-7-19 15-25", piel, 5);
        // la cabeza, de perfil
        q += p("M-7-36V-44H2L3-36z", piel) + p("M-4-57Q6-60 8-54L8-51 11-47 8-46 8-43Q7-40 2-41L-4-43z", piel, 'stroke="' + n + '" stroke-width="1.3" stroke-linejoin="round"') + p("M7-55Q4-64-5-63-14-61-14-50L-13-38H-3L-2-50 2-54z", n);
        q += p("M2-51q3-2.500 5 0-2 1.800-5 0z", "#fffaf0") + K.C(4.6, -51, 1, n);
        return G("translate(" + x + " 92) scale(.93)", q);
      }
      return o + obrero(92, "#8f4526") + obrero(58, "#a9562f") + obrero(24, "#8f4526");
    }
  };

  L[8] = {
    que: "El búho de bronce de Fu Hao", tono: "#3f7f6a",
    dibujo: function (K) {
      var p = K.p, C = K.C, n = "#122a26", v = "#4f9a80", cl = "#86c6a6", os = "#2f6b5a", b = 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"', o = K.R(0, 0, 120, 120, "#a5352a"), fondo, x, y, q;
      // el meandro del fondo
      for (y = 0; y < 6; y++) for (x = 0; x < 6; x++) o += S("M" + (x * 22 - 2) + " " + (y * 22 + 14) + "v-12h13v9h-8v-4h3", "#8a2620", 2.2);
      fondo = o + p("M0 105H120V120H0z", "#4a1714");
      o = "";
      // la cola y las patas
      o += p("M50 80H70L74 106H46z", os, b);
      function mitad() {
        var m = p("M-4 76Q-30 74-29 88-28 98-25 101L-32 108H-8L-9 98z", v, b) + S("M-26 104v4M-20 103v5M-14 103v5", n, 1.8);
        m += p("M-8 40Q-36 42-37 66-37 84-22 92-10 86-8 70z", os, b);
        m += S("M-23 79Q-34 72-31 60-26 50-17 55-11 62-17 69-24 71-24 64", cl, 3.4);
        // el cuerno
        m += p("M-9 24Q-14 10-27 3-34 8-31 15-26 15-25 20-26 26-20 30z", v, b) + S("M-26 9Q-18 14-15 24", cl, 2.2);
        return m;
      }
      o += G("translate(60 0)", mitad()) + G("translate(60 0) scale(-1 1)", mitad());
      // el pecho
      o += p("M42 44H78Q82 70 74 88 60 98 46 88 38 70 42 44z", v, b) + S("M49 62Q60 72 71 62M49 72Q60 82 71 72M51 82Q60 90 69 82", n, 2.2) + S("M49 59Q60 69 71 59M49 69Q60 79 71 69", cl, 1.6);
      // la cabeza
      o += p("M36 30Q38 18 60 18T84 30Q88 46 78 54 60 60 42 54 32 46 36 30z", v, b);
      q = C(-13, 36, 9.5, cl, b) + C(-13, 36, 5.4, "#f2c65a", 'stroke="' + n + '" stroke-width="1.6"') + C(-13, 36, 2.5, n);
      o += G("translate(60 0)", q) + G("translate(60 0) scale(-1 1)", q);
      o += p("M54 30Q60 24 66 30L67 46Q65 58 60 64 55 58 53 46z", cl, b) + S("M60 31V54", n, 1.8) + S("M44 22Q60 16 76 22", cl, 2);
      return fondo + G("translate(60 108) scale(.94) translate(-60 -108)", o);
    }
  };

  L[9] = {
    que: "Una cabeza colosal olmeca en la selva", tono: "#4f7a3a",
    dibujo: function (K) {
      var p = K.p, n = "#2a2624", g = "#8d8680", cl = "#b9b1a6", os = "#5f5853", i, b = 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"', o = K.R(0, 0, 120, 120, "#1f4a35") + K.C(60, 42, 46, "#3d7a48") + K.C(60, 36, 30, "#79ab55");
      function hoja(x, y, r, s, c, d) { return G("translate(" + x + " " + y + ") rotate(" + r + ") scale(" + s + ")", p("M0 0Q-14-16 0-42 14-16 0 0z", c) + S("M0-2V-34M0-10l-5-6M0-10l5-6M0-20l-5-6M0-20l5-6", d, 1.5)); }
      for (i = 0; i < 9; i++) o += hoja(60 + (i - 4) * 9, 64, (i - 4) * 24, 1.35, i % 2 ? "#2f6b3c" : "#26583a", "#1a4230");
      o += p("M0 98H120V120H0z", "#4a3322");
      // el casco y la cara
      o += p("M30 52Q22 54 23 72 24 84 32 86zM90 52Q98 54 97 72 96 84 88 86z", os, b);
      o += p("M28 50Q28 14 60 14T92 50L93 76Q92 104 60 106 28 104 27 76z", g, b) + p("M78 20Q92 30 91 50L92 76Q91 102 62 105 84 92 82 60z", os, 'opacity=".55"');
      o += p("M28 50Q27 14 60 14T92 50Q60 40 28 50z", cl, b) + p("M26 52Q60 38 94 52L94 43Q60 29 26 43z", os, b) + p("M52 34.500h16v10.500h-16z", cl, b) + S("M60 14V33M44 18Q40 24 39 34M76 18Q80 24 81 34", n, 2);
      // el ceño, los ojos, la nariz ancha y la boca
      o += S("M34 57Q44 52 54 60M86 57Q76 52 66 60", n, 3.2) + p("M35 65Q44 57 53 66 44 72 35 65zM85 65Q76 57 67 66 76 72 85 65z", cl, 'stroke="' + n + '" stroke-width="2"') + K.C(45, 65.5, 2.8, n) + K.C(75, 65.5, 2.8, n);
      o += p("M55 58H65L67 70Q76 76 72 82 60 86 48 82 44 76 53 70z", cl, 'stroke="' + n + '" stroke-width="2.2" stroke-linejoin="round"') + p("M50 80q4-4 8 0zM62 80q4-4 8 0z", n);
      o += p("M40 92Q50 84 60 88 70 84 80 92 72 102 60 102 48 102 40 92z", cl, 'stroke="' + n + '" stroke-width="2.2" stroke-linejoin="round"') + S("M42 92Q60 96 78 92", n, 2.6);
      // las hojas de adelante
      o += hoja(10, 122, 12, 1.25, "#5f9a45", "#2f6b3c") + hoja(26, 124, 38, 0.9, "#7ab552", "#3d7a48") + hoja(0, 112, 34, 1, "#3d7a48", "#1f4a35");
      return o + hoja(112, 122, -14, 1.3, "#5f9a45", "#2f6b3c") + hoja(95, 124, -42, 0.9, "#7ab552", "#3d7a48") + hoja(120, 110, -36, 1, "#3d7a48", "#1f4a35");
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
