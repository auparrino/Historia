/*
 * Paisaje 14, el galeón: un puerto fortificado del Caribe, hacia 1650.
 * A la derecha, la ciudad detrás de su muralla; en la bahía, un galeón que
 * sale con el viento de popa; a la izquierda, los cañaverales y el ingenio
 * con sus hornos, que no paraban de noche.  En el muelle, las cajas de
 * azúcar.  El camino es una soga sobre la cubierta y cada paso, una moneda
 * de plata cortada a mano.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[14] = {
    borde: "M0 0H430V327q-54 12-116 4t-128 3-104-2T0 334z",
    desde: 0.5,
    franja: 184,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1654), luz = "#ffcf72", i, j, o, x, y,
        c = function (d, n) { return N ? n : d; },
        L = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" ' + (e || "")); };
      o = K.sky(N ? [[0, "#0d1730"], [0.4, "#1c2b52"], [0.6, "#3f426f"], [0.7, "#77597a"], [1, "#77597a"]] : [[0, "#a8d2e4"], [0.36, "#dcebe6"], [0.56, "#fbefd2"], [0.69, "#f9d7a8"], [1, "#f9d7a8"]]);
      if (N) o += K.estrellas(rnd) + C(216, 214, 11, "#fdf1cf") + C(216, 214, 19, "#fdf1cf", 'opacity=".14"');
      // las nubes de los alisios, con la base chata
      var nube = function (a, b, s) { return '<g transform="translate(' + a + " " + b + ") scale(" + s + ')" opacity="' + c(0.85, 0.3) + '">' + p("M-26 0q-4-8 5-9 2-10 13-8 7-8 15 0 11-2 12 8 9 1 6 9z", c("#fffaf0", "#8f86ac")) + p("M-26 0q0-4 6-4 20 2 44-1 4 1 1 5z", c("#f3cfae", "#5b5680")) + "</g>"; };
      o += nube(28, 222, 0.8) + nube(128, 228, 0.9) + nube(246, 226, 0.8) + nube(405, 128, 0.9);
      // el mar: la línea del horizonte y la bahía
      o += '<defs><linearGradient id="e14-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c("#8cc4c0", "#56507a") + '"/><stop offset=".25" stop-color="' + c("#3f9aa6", "#2c3d6b") + '"/><stop offset="1" stop-color="' + c("#1f6d88", "#172749") + '"/></linearGradient></defs>' + R(0, 232, 430, 110, "url(#e14-mar)");
      // el cerro de atrás, con su convento
      o += p("M222 240Q262 226 290 206T336 184 384 200 430 196V250H222z", c("#7fa37a", "#2c3c5a")) + p("M336 184Q350 186 384 200T430 196V250H300Q350 226 336 184z", c("#658c69", "#25324e"));
      o += R(326, 177, 17, 8, c("#fbf1dc", "#8b86a6")) + R(338, 177, 5, 8, c("#d8c6a8", "#605c80")) + p("M324 178l3-4h14l3 4z", c("#b5563a", "#5a3a4c")) + R(329, 170, 4, 8, c("#fbf1dc", "#8b86a6")) + p("M328 170l3-4 3 4z", c("#b5563a", "#5a3a4c")) + R(335, 180, 1.6, 2, c("#6b4a38", luz));
      // la costa del ingenio: la loma y los cañaverales en tablones
      o += p("M0 262V232Q34 218 70 226T140 246L178 260 150 264z", c("#8fae62", "#2c4650"));
      o += p("M0 232Q34 218 70 226L54 238 0 246zM76 228Q110 236 138 247L112 250 62 240z", c("#a9c46c", "#375760")) + p("M0 249L52 241 84 247 40 260H0z", c("#77994f", "#243d48"));
      for (i = 0; i < 9; i++) o += L("M" + (2 + i * 7) + " " + (245 - i) + "L" + (14 + i * 6) + " " + (226 - i * 0.2), c("#7c9c50", "#274049"), 0.9);
      for (i = 0; i < 7; i++) o += L("M" + (72 + i * 7) + " " + (241 + i * 1.2) + "L" + (82 + i * 7) + " " + (231 + i * 2), c("#7c9c50", "#274049"), 0.9);
      // el ingenio: la casa de calderas con sus chimeneas, la rueda y la casa de purgar
      var teja = c("#b5563a", "#5a3a4c"), cal = c("#fbf1dc", "#8b86a6"), calS = c("#d8c6a8", "#605c80");
      for (i = 0; i < 3; i++) {
        x = 64 + i * 9;
        o += R(x, 226, 3.6, 14, c("#a8674a", "#54394e")) + L("M" + (x + 2) + " 224q-3-7-12-8t-15-7-15-5", c("#8b7f7c", "#a39ab8"), 4.5 - i * 0.6, 'opacity="' + c(0.3, 0.22) + '"') + (N ? C(x + 1.8, 226, 3, "#ff9a3c", 'opacity=".7"') : "");
      }
      o += R(58, 242, 34, 12, cal) + R(84, 242, 8, 12, calS) + p("M55 243l5-8h30l5 8z", teja) + R(96, 245, 28, 10, cal) + R(117, 245, 7, 10, calS) + p("M93 246l4-6h25l5 6z", teja);
      for (i = 0; i < 4; i++) o += p("M" + (61 + i * 6) + " 254v-5a2 2 0 0 1 4 0v5z", c("#6b2f20", i % 3 ? "#ff9a3c" : luz)) + R(99 + i * 5, 248, 2, 2.6, c("#6b4a38", i % 2 ? luz : "#2b2440"));
      o += C(51, 249, 6.5, "none", 'stroke="' + c("#5f4430", "#2a2236") + '" stroke-width="1.5"') + L("M51 242.500V255.500M44.500 249H57.500M46.500 244.500L55.500 253.500M55.500 244.500L46.500 253.500", c("#5f4430", "#2a2236"), 0.9);
      // quienes cortan la caña
      [[14, 254], [24, 256], [33, 253]].forEach(function (q, k) { o += p("M" + (q[0] - 1.4) + " " + q[1] + "l.5-5h2l.5 5z", c(k % 2 ? "#f3e3c2" : "#c9b48e", "#8d86a2")) + C(q[0], q[1] - 6.4, 1.2, c("#4a2d1e", "#1f1828")) + L("M" + (q[0] + 1) + " " + (q[1] - 4) + "l3-2.500", c("#4a2d1e", "#1f1828"), 0.9); });
      o += p("M0 258Q60 252 120 256T180 261Q120 268 0 266z", c("#e9cf9c", "#4c4a68"));

      // la ciudad, en tres filas
      var casa = function (a, b, w, h, f, bal) {
        var q = R(a, b - h, w, h, f) + R(a + w * 0.74, b - h, w * 0.26, h, "#3a1c10", 'opacity=".16"') + p("M" + (a - 1.5) + " " + (b - h + 0.5) + "l3-5h" + (w - 3) + "l3 5z", teja) + L("M" + (a - 1) + " " + (b - h + 0.5) + "h" + (w + 2), c("#8c3d28", "#3f2a3c"), 0.9), k, n = Math.floor(w / 5.4);
        for (k = 0; k < n; k++) q += R((a + 2 + k * 5.2).toFixed(1), b - h + 3, 2.4, 4, c("#5b3a2a", rnd() > 0.45 ? luz : "#2b2440"));
        return q + (bal ? R(a + 1, b - h + 6, w * 0.7, 2.2, c("#6f4a2e", "#2f2438")) + R(a + 1, b - h + 2, w * 0.7, 0.8, c("#6f4a2e", "#2f2438")) : "");
      };
      var f = ["#f9ecd0", "#e9b04f", "#c9604a", "#fdf6e6", "#e6a58e", "#9dbfc4", "#edc673"], fn = ["#7f7a9c", "#7a6478", "#6c4660", "#8b86a6", "#775c7c", "#566a8c", "#7d6a7c"];
      var col = function (k) { return c(f[k % 7], fn[k % 7]); };
      for (i = 0; i < 9; i++) o += casa(272 + i * 17.5, 226 - (i % 3) * 2, 15, 13 + rnd() * 5, col(i + 3));
      // la catedral: la nave, la torre y la cúpula
      o += R(330, 202, 44, 32, cal) + R(362, 202, 12, 32, calS) + p("M327 203l6-7h38l6 7z", teja) + C(345, 207, 2.4, c("#5b3a2a", luz)) + p("M352 197q0-13 10-15 10 2 10 15z", c("#e3a548", "#6d5570")) + p("M362 182q10 2 10 15h-5q0-10-5-15z", c("#bf7f30", "#50405e")) + R(361, 176, 2, 6, cal);
      o += R(374, 168, 16, 66, cal) + R(385, 168, 5, 66, calS) + R(372.500, 184, 19, 2, calS) + R(372.500, 167, 19, 2.400, calS) + R(376, 157, 12, 11, cal) + R(384, 157, 4, 11, calS) + p("M375 157q7-12 14 0z", teja) + L("M382 151v-7M380 146.500h4", c("#5b3a2a", "#c9c0dc"), 1);
      o += p("M378 181v-6a2.800 2.800 0 0 1 5.600 0v6zM379.500 166v-4a1.800 1.800 0 0 1 3.600 0v4z", c("#5b3a2a", luz)) + R(379.500, 194, 3, 5, c("#5b3a2a", "#2b2440"));
      for (i = 0; i < 9; i++) o += casa(262 + i * 19, 238 - (i % 2) * 2, 17, 14 + rnd() * 4, col(i * 2 + 1), i % 2);
      for (i = 0; i < 8; i++) o += casa(254 + i * 22.500, 248, 20, 12 + rnd() * 5, col(i * 3), i % 3 === 0);
      // las palmas de adentro
      var palma = function (a, b, h, s, t) {
        var q = L("M" + a + " " + b + "q" + t + "-" + h * 0.5 + " " + t * 0.8 + "-" + h, c("#8a6a4a", "#2c2438"), 2.1 * s), k, g, X = a + t * 0.8, Y = b - h;
        for (k = 0; k < 9; k++) { g = Math.PI * (0.93 + k * 0.1425); var u = Math.cos(g) * 17 * s, v = Math.sin(g) * 11 * s; q += p("M" + X + " " + Y + "Q" + (X + u * 0.7).toFixed(1) + " " + (Y + v * 1.35).toFixed(1) + " " + (X + u).toFixed(1) + " " + (Y + v + 9 * s).toFixed(1) + "Q" + (X + u * 0.55).toFixed(1) + " " + (Y + v * 0.6).toFixed(1) + " " + X + " " + Y + "z", c(["#4c7c48", "#6a9a50", "#3c6840"][k % 3], ["#223c48", "#2e4f54", "#1b303e"][k % 3])); }
        return q + C(X - 1.5 * s, Y + 2 * s, 1.5 * s, c("#a8742f", "#3a2a3a")) + C(X + 1.5 * s, Y + 2.4 * s, 1.5 * s, c("#8c5c28", "#3a2a3a"));
      };
      o += palma(316, 246, 30, 0.62, 3) + palma(262, 246, 26, 0.55, -2);
      // la muralla: el lienzo, el cordón, las troneras, la puerta y los dos baluartes con su garita
      var pi = c("#dcc08e", "#64607f"), piS = c("#b3925f", "#454464"), piL = c("#eed9ae", "#7f7a98");
      o += p("M290 272V246H430V272z", pi) + R(290, 245, 140, 2, piL) + R(290, 254, 140, 1.300, piS);
      for (i = 0; i < 46; i++) o += R((292 + rnd() * 136).toFixed(0), (257 + Math.floor(rnd() * 5) * 2.8).toFixed(1), 4, 0.8, piS, 'opacity=".6"');
      o += p("M336 272l1.500-22h17l1.500 22z", piL) + p("M335 250l11-6 11 6z", piL) + p("M341 272v-10a5 5 0 0 1 10 0v10z", c("#5b3a2a", luz));
      o += p("M232 274L242 242H284L292 274z", pi) + p("M268 242H284L292 274H272z", piS) + p("M402 274l6-32h24v32z", pi) + p("M240.500 247H285.500M238 255H287M406.500 247H430", "none", 'stroke="' + piL + '" stroke-width="1.400"');
      [[246, 3], [255, 3], [264, 3]].forEach(function (q) { o += R(q[0], 242, 4.5, 4, c("#6f5436", "#2b2440")) + R(q[0] - 2.500, 243.200, 6, 1.600, c("#3a3532", "#15121e")); });
      [[240, 242], [410, 242]].forEach(function (q) { o += p("M" + (q[0] - 4) + " " + q[1] + "l1.500 6h5l1.500-6z", piS) + R(q[0] - 3.600, q[1] - 9, 7.200, 9.500, pi) + R(q[0] + 1, q[1] - 9, 2.600, 9.500, piS) + p("M" + (q[0] - 4.800) + " " + (q[1] - 9) + "q4.800-8 9.600 0z", piL) + R(q[0] - 1, q[1] - 6, 1.400, 3.500, c("#3a2a20", luz)); });
      o += L("M288 246V222", c("#5b3a2a", "#2a2236"), 1) + p("M288 222q-6 2-13-1v8q7 3 13 1z", c("#fdf6e6", "#b9b0c8")) + L("M287 223.500l-11 5M276 222.500l11 6", c("#b5382c", "#8a3c4c"), 1.1);
      // la playa al pie, y la espuma
      o += p("M226 274Q300 270 430 272V278Q330 280 226 277z", c("#eed9ae", "#57546f")) + L("M222 279Q320 282 430 279", "#fff", 1.2, 'opacity="' + c(0.65, 0.25) + '"');
      for (i = 0; i < 26; i++) { y = 268 + rnd() * 52; o += R((rnd() * 420).toFixed(0), y.toFixed(1), (8 + rnd() * 20).toFixed(0), 1.2, c("#d9f0e6", "#8d92c0"), 'rx=".6" opacity="' + (0.25 + rnd() * 0.25).toFixed(2) + '"'); }
      if (N) for (i = 0; i < 9; i++) o += R(216 - 7 + rnd() * 6, 240 + i * 4, 6 + rnd() * 8, 1.300, "#fdf1cf", 'opacity=".4" rx=".6"') + R((342 + rnd() * 4).toFixed(1), 282 + i * 2.400, 7, 1.200, luz, 'opacity=".4" rx=".6"');

      // el galeón: sale hacia el mar abierto, con el viento de popa
      var ma = c("#6b4428", "#2c2036"), mo = c("#54331d", "#21182b"), ve = c("#fbf0d6", "#a9a2be"), veS = c("#dcc59c", "#77708f"), jar = c("#4a3020", "#191322");
      var vela = function (a, t, b, w, v) { // a: el palo; de t a b; w y v, el ancho arriba y abajo
        return p("M" + (a - w) + " " + t + "Q" + (a - v - 11) + " " + (t + b) / 2 + " " + (a - v - 2) + " " + b + "Q" + (a - 4) + " " + (b - 5) + " " + (a + v - 2) + " " + b + "Q" + (a + w - 7) + " " + (t + b) / 2 + " " + (a + w) + " " + t + "z", ve) + p("M" + (a + w - 6) + " " + t + "Q" + (a + w - 13) + " " + (t + b) / 2 + " " + (a + v - 9) + " " + (b - 1.500) + "L" + (a + v - 2) + " " + b + "Q" + (a + w - 7) + " " + (t + b) / 2 + " " + (a + w) + " " + t + "z", veS) + L("M" + (a - w - 1.500) + " " + t + "H" + (a + w + 1.500), ma, 1.500);
      };
      o += '<g transform="translate(196 298)"><ellipse cx="0" cy="4" rx="56" ry="4" fill="' + c("#0f3d52", "#0b1428") + '" opacity=".45"/>';
      o += L("M-41-19L-68-36M-26-20V-84M2-14V-100M28-26V-74", ma, 2) + L("M-68-36L-26-82M-60-31L-26-58M-26-84L2-70M2-100L28-54M28-74L50-36M-26-60L-40-20M2-66L-14-14M2-66L14-16M-26-60L-15-18", jar, 0.6);
      o += vela(-26, -56, -25, 12, 14) + vela(-26, -80, -58, 8, 11) + vela(2, -66, -22, 15, 17) + vela(2, -95, -68, 9, 14) + vela(-58, -32, -20, 6, 7);
      // la mesana latina
      o += p("M12-40L42-78Q36-56 46-36Q28-36 12-40z", ve) + p("M42-78Q36-56 46-36L39-36Q32-52 42-78z", veS) + L("M10-37L44-80", ma, 1.400);
      // las banderas y el gallardete
      o += p("M2-100q-7-3-13 0t-12-1q6 4 12 4t13-1z", c("#b5382c", "#8a3c4c")) + p("M-26-84q-5-2-9 0t-8-1q4 3 8 3t9 0z", c("#b5382c", "#8a3c4c")) + L("M51-32V-54", jar, 1) + p("M51-54q-7-2-15 1v10q8-3 15-1z", c("#fdf6e6", "#b9b0c8")) + L("M50-53l-13 9M37-52l13 7", c("#b5382c", "#8a3c4c"), 1.300);
      // el casco
      o += p("M-40-15L-62-19-64-22-43-22zM-40 4Q-46-5-45-24H-20L-19-14H10L11-23H30L31-31L53-35Q50-14 42 4z", ma) + p("M-43-5Q0 2 47-9L42 4H-40z", mo);
      o += p("M-45-24H-20L-20-19.500H-45zM11-23H30L31-31 53-35 52-28 32-24 31-17.500H11z", c("#b5563a", "#6b3446")) + L("M-44.500-19.500H-20M11-17.500H31L52-26M-19-14H10", c("#e3b050", "#9a7a52"), 1.300) + L("M-44-11Q0-4 49-15M-43-5Q0 2 47-9", c("#a57a4c", "#4b3a50"), 1);
      for (i = 0; i < 7; i++) o += R(-35 + i * 10.500, -9.500 + Math.abs(i - 2.800) * -0.7 + (i > 4 ? -0.6 : 0.8), 3.600, 3.400, c("#24150e", i % 3 ? "#120d1a" : luz));
      for (i = 0; i < 3; i++) o += R(35 + i * 5, -25.500 - i * 0.9, 3, 4, c("#3a2418", luz), 'rx=".8"');
      o += p("M52.500-38h3.600l-.6 4h-2.400z", c("#e3b050", "#fff0c4")) + (N ? C(54.300, -36, 7, luz, 'opacity=".35"') : "") + L("M-64-22q-3-3-1-5", c("#e3b050", "#9a7a52"), 1.800);
      [-12, -5, 4, 17, 24, 38].forEach(function (a, k) { var b = a < 10 ? -14 : a < 30 ? -23 : -32; o += R(a, b - 4, 1.800, 4, c(["#2f4f6b", "#8f3a28", "#e6d3aa"][k % 3], "#7d7592")) + C(a + 0.9, b - 5, 1, c("#8a5a3c", "#3a2a34")); });
      o += L("M-50 3Q-43 7-36 3Q-28 0-20 4T0 4 20 4 42 3 62 5", "#fff", 1.600, 'opacity="' + c(0.85, 0.4) + '"') + "</g>";

      // el bote que lleva las cajas
      var gente = function (a, b, s, t, z, e) { // t: camisa; z: calzón; e: lo que lleva
        return '<g transform="translate(' + a + " " + b + ") scale(" + s + ')"><ellipse rx="5" ry="1.200" fill="#2a1a10" opacity=".25"/>' + p("M-2.800-7h5.600l1 7H1.300L0-4.500-1.300 0h-2.500z", z) + p("M-3.200-6L-2.800-13q2.800-1.500 5.600 0L3.200-6z", t) + C(0, -15.800, 2.200, c("#4a2d1e", "#1d1624")) + (e || "") + "</g>";
      };
      var caja = function (a, b, w, h) { return R(a, b - h, w, h, c("#c99a5c", "#6b5264")) + R(a + w * 0.72, b - h, w * 0.28, h, c("#a3743c", "#4f3c50")) + L("M" + a + " " + (b - h + 1) + "h" + w + "M" + (a + w * 0.3) + " " + b + "v-" + h, c("#7d5528", "#35283c"), 0.8); };
      o += '<g transform="translate(276 303)">' + p("M-21-5H22L17 2H-15z", c("#8f5a34", "#3b2b40")) + L("M-21-5H22", c("#e0b070", "#7a627a"), 1.300) + caja(-4, -4, 9, 6) + caja(5, -4, 9, 6) + p("M-14-4l.8-7h3.600l1.200 7z", c("#f3e3c2", "#9a93b0")) + C(-11.400, -12.800, 1.900, c("#4a2d1e", "#1d1624")) + L("M-9-9L-19 3", c("#5f4430", "#211a2c"), 1) + "</g>";
      // la orilla de acá, el muelle y su gente
      o += p("M244 342Q270 322 318 315T430 306V342z", c("#efd6a2", "#5b5671")) + p("M262 342Q300 326 350 321T430 316V342z", c("#dfbd82", "#4a4661"));
      for (i = 0; i < 5; i++) o += R(306 + i * 13, 308, 2.400, 12, c("#5f4430", "#211a2c"));
      o += p("M298 307H372L388 314H306z", c("#a57a4c", "#54425a")) + p("M306 314H388V317H306z", c("#6b4a2c", "#2c2238")) + L("M304 310H378M310 307l5 7M326 307l5 7M342 307l6 7M358 307l9 7", c("#7d5834", "#3c2e46"), 0.7);
      o += caja(340, 311, 11, 7) + caja(351, 311, 11, 7) + caja(345, 304, 11, 7);
      o += gente(313, 312, 0.95, c("#f3e3c2", "#9a93b0"), c("#8c7a5c", "#4b4560"), caja(-5, -18, 10, 6) + L("M-2.800-12l-1-6M2.800-12l1-6", c("#4a2d1e", "#1d1624"), 1.300));
      o += gente(329, 313, 0.95, c("#c9b48e", "#7d7592"), c("#e6d3aa", "#857d9a"), L("M2.500-11l4 2", c("#4a2d1e", "#1d1624"), 1.300));
      // el escribano que anota la carga, con capa y sombrero
      o += '<g transform="translate(376 318)"><ellipse rx="6" ry="1.400" fill="#2a1a10" opacity=".25"/>' + R(-2.500, -6, 2, 6, c("#e6d3aa", "#857d9a")) + R(0.6, -6, 2, 6, c("#e6d3aa", "#857d9a")) + p("M-4.500-4L-3-14q3-1.500 6 0L4.500-4z", c("#2f3f52", "#1c2136")) + C(0, -16.800, 2.400, c("#d6a07c", "#6d5058")) + p("M-5.500-17.800q5.500 1.500 11 0l-2.500-1q-.5-3.400-3-3.400t-3 3.400z", c("#2a2220", "#14101c")) + p("M-7-12.500l4.500-1 1 5-4.500 1z", c("#fffaf0", "#c9c0dc")) + "</g>";
      // barriles, y la palma grande
      [[402, 326], [412, 328], [407, 320]].forEach(function (q) { o += p("M" + (q[0] - 4) + " " + q[1] + "q-1.500-5 0-10h8q1.500 5 0 10z", c("#a06a3c", "#4b374a")) + L("M" + (q[0] - 4.500) + " " + (q[1] - 2.500) + "h9M" + (q[0] - 4.500) + " " + (q[1] - 7.500) + "h9", c("#4a3020", "#1f1828"), 1); });
      o += palma(392, 334, 92, 1.5, 14) + palma(424, 336, 64, 1.2, -6);
      // las cañas de este lado
      for (i = 0; i < 34; i++) {
        x = rnd() * 124 - 4; y = 342 - rnd() * 6; var h = 30 + rnd() * 18 - x * 0.1, t = (rnd() - 0.5) * 8, v = c(["#7fa04e", "#99b85e", "#5f8444"][i % 3], ["#2c4a4e", "#3a5e5a", "#213a44"][i % 3]);
        o += L("M" + x.toFixed(1) + " " + y.toFixed(1) + "l" + t.toFixed(1) + "-" + h.toFixed(1), c(i % 2 ? "#b9b25e" : "#9c8f4a", "#46535a"), 1.9);
        for (j = 0; j < 4; j++) { var X = x + t * (0.5 + j * 0.16), Y = y - h * (0.5 + j * 0.16), d = j % 2 ? 1 : -1; o += p("M" + X.toFixed(1) + " " + Y.toFixed(1) + "q" + d * 5 + "-10 " + d * 14 + "-5q-" + (d > 0 ? 8 : -8) + "-2-" + (d > 0 ? 14 : -14) + " 7z", v); }
        if (i % 6 === 0) o += L("M" + (x + t).toFixed(1) + " " + (y - h).toFixed(1) + "l1-10", c("#e9d2c0", "#8f86a4"), 2.6, 'opacity=".85"');
      }
      return o;
    },
    // una macuquina: la moneda cortada a martillo, con las puntas de su cruz
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2 - 2, n = 13, r = K.azar(k.length * 971 + k.charCodeAt(0) * 37),
        m = ac ? ["#7c4f12", "#e0aa3c", "#f9dc8c", "#fff3cf"] : ya ? ["#14293a", "#2f5670", "#6f95a8", "#244a63"] : ["#6c6a66", "#c9c6bd", "#eceae2", "#fbfaf5"], i, a = [], e;
      for (i = 0; i < n; i++) a.push((i % 3 ? 0.97 : 0.9) + r() * 0.03);
      var borde = function (z, f, x) {
        return K.p("M" + a.map(function (v, j) { var t = (j / n) * 6.283 - 1.2; return (Math.cos(t) * h * v * z).toFixed(1) + " " + (Math.sin(t) * h * v * z).toFixed(1); }).join("L") + "z", f, 'stroke-linejoin="round" ' + (x || ""));
      };
      var o = '<g transform="translate(0 3)" opacity=".28">' + borde(1, "#1c0f06") + "</g>" + borde(0.97, m[1], 'stroke="' + m[0] + '" stroke-width="2.400"') + borde(0.9, "none", 'stroke="' + m[2] + '" stroke-width="1.300"');
      // la leyenda, a medias: el cospel nunca alcanzaba
      e = h * 0.76;
      o += K.C(0, 0, e.toFixed(1), "none", 'stroke="' + m[0] + '" stroke-width="' + (ac ? 5.5 : 4) + '" stroke-dasharray="1.6 3.1 2.800 2.600" opacity=".55"');
      o += K.rueda(h * 0.66, 4, function (t) { return '<path d="M' + -h * 0.2 + " " + -h * 0.9 + "H" + h * 0.2 + "M0 " + -h * 0.9 + "V" + -h * 0.6 + '" transform="rotate(' + (t * 57.3).toFixed(0) + ')" fill="none" stroke="' + m[0] + '" stroke-width="' + (ac ? 4 : 3) + '"/>'; });
      o += K.C(0, 0, (h * 0.62).toFixed(1), m[3], 'stroke="' + m[0] + '" stroke-width="1.800"') + K.C(0, 0, (h * 0.54).toFixed(1), "none", 'stroke="' + (ac ? "#d99f38" : m[2]) + '" stroke-width="1.200" stroke-dasharray=".1 3" stroke-linecap="round"');
      return { s: s, svg: o, color: ya ? "#f7efd9" : ac ? "#8f3a28" : "#3c3a38", ico: ac ? 36 : 25, dy: 0 };
    },
    // las tablas de la cubierta, calafateadas, y la soga encima
    via: function (K, V, N) {
      var at = V.at, J = V.linea, rnd = K.azar(77), s, i, t, a, j, q, d = "", e = "", g = "", T = N ? ["#6a4c3a", "#5d4234", "#745543"] : ["#c0935f", "#b08352", "#cba270"],
        o = V.trazo(N ? "#150e10" : "#3f2918", V.hw * 2 + 4) + V.trazo(T[0], V.hw * 2);
      for (s = 0, i = 0; s < V.len - 15; s += 15, i++) {
        t = Math.floor(rnd() * 3);
        if (t) o += '<path d="M' + J([at(s, -19), at(s, 19), at(s + 15, 19), at(s + 15, -19)]) + 'z" fill="' + T[t] + '"/>';
        d += "M" + J([at(s, -19), at(s, 19)]);
        [-15.5, 15.5].forEach(function (u) { q = at(s + 7.5, u); g += K.C(q[0].toFixed(1), q[1].toFixed(1), 1.3, N ? "#1c1214" : "#5a3b22"); });
        e += "M" + J([at(s + 5, -12), at(s + 5.500, 11)]);
      }
      o += '<path d="' + e + '" stroke="' + (N ? "#4a3429" : "#9a7044") + '" stroke-width=".9" fill="none" opacity=".7"/><path d="' + d + '" stroke="' + (N ? "#21161a" : "#54371f") + '" stroke-width="1.800" fill="none"/>' + g;
      o += V.trazo("#1b1008", 17, 'opacity=".28" transform="translate(1 3)"') + V.trazo(N ? "#3a2a1c" : "#7a5426", 15) + V.trazo(N ? "#b0905e" : "#ebd2a0", 12);
      for (s = 2, d = "", e = ""; s < V.len - 12; s += 8) {
        for (a = [], j = 0; j <= 5; j++) { t = j / 5; a.push(at(s + 10 * (t * t * (3 - 2 * t)), -6 + 12 * t)); }
        d += "M" + J(a);
        e += "M" + J([at(s + 7, -3.5), at(s + 9.500, -0.5), at(s + 11, 2)]);
      }
      return o + '<path d="' + e + '" fill="none" stroke="' + (N ? "#8c6e44" : "#cfa968") + '" stroke-width="1.100"/><path d="' + d + '" fill="none" stroke="' + (N ? "#4c3722" : "#8f6530") + '" stroke-width="1.900"/>';
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
