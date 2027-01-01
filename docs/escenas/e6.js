/*
 * Paisaje 6, Roma hacia el año 120: una calle de barrio con sus casas de
 * alquiler, la panadería y la taberna; al fondo, el foro con sus colores y el
 * acueducto que trae el agua de la fuente.  El camino es una vía de basalto
 * con las huellas de los carros; cada paso, un medallón de mosaico.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[6] = {
    borde: "M0 0H430V332L352 328 268 333 176 328 92 333 0 329z",
    desde: 0.5,
    franja: 192,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(117), luz = "#ffcf78", i, j, o, x, y,
        u1 = function (v) { return v.toFixed(1); }, c = function (d, n) { return N ? n : d; },
        g = function (x, y, s, d) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + d + "</g>"; },
        l = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "")); };
      var mar = c("#fdf6e8", "#a5a7c6"), marS = c("#d9c8ae", "#666a90"), rojo = c("#9c3035", "#6e3045"), azul = c("#2f5d8a", "#33568c"), teja = c("#c2613a", "#67404f"), tejaS = c("#96432a", "#472c40"), oro = c("#d9a23a", "#c29c58"), osc = c("#4a2c22", "#1e1a30"), piel = c("#b57a52", "#73535a"), mad = c("#7a4c2c", "#3b2b3c"), est = c("#b98658", "#7a5a5c"), tc = c("#efcf9f", "#82708c"), ocr = c("#e0a33a", "#96744e"), lin = c("#fdf3de", "#b9b4cb"), cru = c("#f0d3a0", "#a394a4");
      o = K.sky(N ? [[0, "#10142f"], [0.45, "#232a54"], [0.7, "#4d4570"], [1, "#8a5f6c"]] : [[0, "#afd0e4"], [0.42, "#e6ebe2"], [0.68, "#fcebd0"], [1, "#f4cda0"]]);
      if (N) o += K.estrellas(rnd) + C(96, 206, 11, "#fdf1cf") + C(96, 206, 18, "#fdf1cf", 'opacity=".14"');
      else o += C(96, 208, 30, "#fff4d8", 'opacity=".5"') + C(96, 208, 16, "#fffaec");
      // las colinas, con pinos de copa chata
      o += p("M0 240Q44 222 92 230T190 224 320 232V290H0z", c("#b7a8bd", "#393f69")) + p("M0 256Q70 238 140 246T320 242V296H0z", c("#a3ad80", "#2f3f5a"));
      [[118, 244, 1], [132, 246, 0.8], [272, 240, 1], [286, 241, 0.8], [298, 239, 1.1]].forEach(function (t) { o += g(t[0], t[1], t[2], R(-0.8, -14, 1.6, 15, c("#6b4a34", "#2a2238")) + p("M-10-13Q-9-20 0-20T10-13Q0-10.5-10-13z", c("#56733f", "#213c42")) + p("M-7-16Q-4-20 2-19.5 0-17-7-16z", c("#7f9a58", "#345654"))); });
      // el acueducto
      var ta = c("#e0b583", "#6a5a78"), tb = c("#b98658", "#473d5c");
      o += R(0, 222, 262, 4, tc) + R(0, 226, 262, 3, tb);
      for (i = 0; i < 17; i++) { x = 250 - i * 15.5; o += p("M" + (x - 3) + " 229H" + (x + 12.5) + "V238Q" + (x + 11.5) + " 232 " + (x + 6.5) + " 232T" + (x + 1.5) + " 238V272H" + (x - 3) + "z", ta) + R(x - 0.5, 237, 2, 35, tb) + R(x - 3.8, 237, 6, 1.4, tc); }

      // el foro: la basílica, la columna, el templo pintado, el arco
      o += R(112, 244, 78, 34, c("#f3dfbd", "#7d7b9f")) + p("M106 245L118 234H184L194 245z", teja) + R(108, 244, 86, 2.4, mar);
      for (i = 0; i < 9; i++) o += p("M" + (114.5 + i * 8.4) + " 260v-5.5q2.7-4.5 5.4 0V260z", N && i % 3 ? luz : c("#7c5a4a", "#3c3a60")) + p("M" + (114.5 + i * 8.4) + " 278v-9q2.7-5 5.4 0V278z", c("#63392c", N && i % 2 ? "#e0a35c" : "#2c2748")) + R(u1(120.6 + i * 8.4), 247, 1.7, 31, mar);
      o += R(112, 261.5, 78, 2.2, rojo) + R(112, 263.7, 78, 1, mar);
      o += R(268, 248, 34, 32, mar) + R(266, 246, 38, 2.5, mar) + p("M278 280v-15q6-8 12 0V280z", c("#8fa3a8", "#3a3a62")) + p("M279 246v-5h3l1-3 2 3h5v5z", oro) + R(273, 250, 24, 2.5, rojo);
      o += R(198, 264, 62, 14, mar) + p("M206 278L210 264H248L252 278z", c("#fff", "#b9bbd6")) + l("M209 267.5H249M208.5 271H249.5M207.5 274.5H250.5", marS, 0.8) + R(202, 236, 54, 28, c("#9c4438", "#c98d58")) + R(224, 243, 10, 21, c("#5c2a22", luz));
      for (i = 0; i < 6; i++) { x = 202.5 + i * 9.9; o += R(x, 238, 3.6, 26, mar) + R(u1(x + 2.5), 238, 1.1, 26, marS) + R(x - 0.8, 235.5, 5.2, 3, oro) + R(x - 0.7, 262.5, 5, 1.6, mar); }
      o += R(199, 229, 60, 6.6, mar) + R(199, 230.5, 60, 3.2, rojo);
      for (i = 0; i < 11; i++) o += C(202 + i * 5.4, 232.1, 1, oro);
      o += p("M196 229L229 212 262 229z", mar) + p("M203 227.5L229 214.5 255 227.5z", azul) + [[212, 3], [217, 5], [223, 7], [229, 10], [235, 7], [241, 5], [246, 3]].map(function (f) { return R(f[0] - 1.1, 227.5 - f[1], 2.2, f[1], oro, 'rx="1.1"') ; }).join("") + p("M226 212q3-9 6 0zM194.5 229q1.7-6 3.4 0zM260 229q1.7-6 3.4 0z", oro);
      o += R(189.5, 226, 4, 52, mar) + R(187.5, 274, 8, 4, marS) + R(188, 224, 7, 2.5, mar) + p("M190 224l.4-7.5q1.3-1.5 2.4 0l.5 7.5zM191.5 214.5a1.3 1.3 0 1 0 .1 0z", oro);
      if (N) [[206, 262], [252, 262]].forEach(function (f) { o += C(f[0], f[1], 8, luz, 'opacity=".25"') + C(f[0], f[1], 1.6, "#fff0c4"); });

      // la calle, en fuga hacia el foro
      o += p("M-4 292L176 277H282L434 300V342H-4z", c("#dcc39a", "#5b5272")) + p("M204 277H254L340 342H84z", c("#57545c", "#242340"));
      for (i = 0, y = 279.5; y < 341; i++, y += 2.2 + (y - 277) * 0.115) {
        var t = (y - 277) / 65, a = 204 - 120 * t, b = 254 + 86 * t, w = 5 + t * 15, h = 1 + t * 3.6;
        for (x = a + (i % 2) * w * 0.45; x < b - w * 0.95; x += w) o += p("M" + u1(x + w * 0.1) + " " + u1(y - h * (0.5 + rnd() * 0.4)) + "L" + u1(x + w * (0.6 + rnd() * 0.25)) + " " + u1(y - h) + " " + u1(x + w * 0.92) + " " + u1(y) + " " + u1(x + w * 0.6) + " " + u1(y + h * 0.9) + " " + u1(x + w * 0.14) + " " + u1(y + h * 0.7) + "z", c(["#85828a", "#9a969a", "#767380"][Math.floor(rnd() * 3)], ["#4a486a", "#565376", "#403e60"][Math.floor(rnd() * 3)]));
      }
      o += l("M219 279L150 342M240 279L276 342", c("#3b3840", "#171630"), 2.2, 'opacity=".55"') + p("M254 277L340 342H346L258.5 277zM204 277L84 342H77L199.5 277z", c("#f5e6c8", "#857da0"));

      // una casa de alquiler: pisos, ventanas con postigos, arcos de ladrillo
      var piso = function (x, y, w, n, v, k) {
        for (var q = "", m = 0, d = w / n; m < n; m++) { var a = x + d * m + d / 2 - 3, on = N && (m * 3 + k) % 4 < 2; q += R(a, y + 7, 6, 10, on ? luz : osc) + (k % 2 ? R(a - 2.8, y + 7, 2.4, 10, v) + R(a + 6.4, y + 7, 2.4, 10, v) : l("M" + (a - 1) + " " + (y + 6.8) + "q4-4 8 0", v, 1.5)) + R(a - 1, y + 17, 8, 1.3, c("#fff3dc", "#9a93b0")) + (on && m % 2 ? C(a + 3, y + 13, 1.4, "#7a4a3a") + R(a + 1.3, y + 14, 3.4, 3, "#7a4a3a") : ""); }
        return q;
      };
      var balcon = function (x, y, w, k) {
        for (var q = R(x, y, w, 2.2, mad), m = 0; m <= w / 3.6; m++) q += R(u1(x + m * 3.6), y - 7, 0.9, 7, mad);
        q += R(x - 0.5, y - 8, w + 1, 1.3, mad) + l("M" + (x + 4) + " " + (y + 7) + "l5-5M" + (x + w - 4) + " " + (y + 7) + "l-5-5", mad, 1.3);
        for (m = 0; m < 3; m++) q += R(x + 5 + m * (w - 12) / 2.4, y - 2.5, 4, 2.6, teja) + C(x + 7 + m * (w - 12) / 2.4, y - 4.2, 2.7, c(["#5e7344", "#7f9a58"][(m + k) % 2], ["#2c4a48", "#3e625a"][(m + k) % 2])) + (m === k % 3 ? C(x + 6 + m * (w - 12) / 2.4, y - 5, 1, c("#c8434a", "#93485c")) : "");
        return q;
      };
      o += R(-4, 212, 62, 86, c("#eebf86", "#6a5775")) + R(46, 212, 12, 86, c("#cf9a62", "#4c3f5e")) + p("M-6 213L2 203H52L62 213z", teja) + R(-4, 268, 62, 30, rojo) + piso(-4, 214, 50, 3, c("#b5653c", "#5a3c52"), 2) + piso(-4, 239, 50, 3, c("#5e7344", "#35505a"), 1) + balcon(4, 262, 40, 1) + R(6, 274, 12, 24, osc) + R(26, 274, 14, 24, N ? "#e0a35c" : osc);

      // la de ladrillo, más baja, a la derecha
      var la = c("#c87a4e", "#6b4657"), laS = c("#a85c38", "#4f3549");
      o += R(384, 176, 50, 130, la);
      for (i = 0; i < 24; i++) o += p("M" + (386 + (i % 2) * 6) + " " + u1(179.5 + i * 3.4) + "H434", "none", 'stroke="' + laS + '" stroke-dasharray="5 7" opacity=".55"');
      o += p("M380 177L388 166H434V177z", teja) + R(380, 176.5, 54, 2, tejaS) + R(382, 236, 52, 3, c("#f3dfbd", "#8a82a0"));
      [184, 212, 238].forEach(function (b, m) { o += piso(384, b, 48, 2, c("#f0d3a0", "#8a7890"), 2 + m * 2); });
      // la alta: revoque claro, zócalo rojo, balcones
      var re = c("#f7e3bb", "#7d7394"), reS = c("#dbbd8c", "#5a5278");
      o += R(310, 154, 74, 152, re) + R(374, 154, 10, 152, reS) + p("M304 155L313 142H381L390 155z", teja) + R(304, 154, 86, 2.4, tejaS);
      for (i = 0; i < 13; i++) o += l("M" + u1(308 + i * 6.3) + " 153L" + u1(315.5 + i * 5.2) + " 143", tejaS, 0.8);
      [[158, "#b5653c", "#5a3c52", 2], [182, "#5e7344", "#35505a", 1], [207, "#b5653c", "#5a3c52", 4], [234, "#2f5d8a", "#33568c", 3]].forEach(function (f) { o += piso(310, f[0], 64, 4, c(f[1], f[2]), f[3]) + R(310, f[0] - 1, 74, 1.5, c("#e6c48e", "#6b6286")); });
      o += balcon(304, 205, 46, 0) + balcon(330, 232, 48, 1);
      o += l("M350 197q16 6 32-9", c("#8a6a4a", "#35345a"), 0.7) + R(354, 198.5, 6, 7, rojo) + R(362, 199, 5, 8, mar) + R(369, 197, 5, 6, azul);
      // la planta baja: la panadería y la taberna
      o += R(310, 260, 124, 46, c("#a5363a", "#5c2f48")) + R(308, 258, 126, 3, c("#fbecd0", "#9a93b0"));
      o += p("M315 302V270q20-9 40 0V302z", c("#4c2a20", N ? "#a8603c" : "#2a1e30")) + p("M333 300V285q0-9 9.5-9T352 285V300z", c("#c98a5c", "#9a6450")) + p("M337.5 297v-7q0-5 5-5t5 5v7z", "#ffb04a") + p("M339.5 297q0-5 3-8 3 3 3 8z", "#fff0b0") + C(342.5, 291, N ? 22 : 12, "#ffb04a", 'opacity=".25"') + R(315, 275, 16, 1.4, est) + R(315, 282, 16, 1.4, est);
      var pan = function (x, y, s) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 3.3 * s + '" ry="' + 1.9 * s + '" fill="' + c("#dd9a4c", "#d0904e") + '"/>' + l("M" + (x - 2.2 * s) + " " + (y - 0.6 * s) + "l" + 4.4 * s + " " + 1.2 * s + "M" + (x + 2.2 * s) + " " + (y - 0.6 * s) + "l" + -4.4 * s + " " + 1.2 * s, c("#96562a", "#8a5638"), 0.7); };
      for (i = 0; i < 4; i++) o += pan(317.5 + (i % 2) * 7.5, i < 2 ? 273.2 : 280.2, 0.95);
      o += R(360, 268, 10, 38, N ? "#e0a35c" : osc);
      o += p("M379 302V270q23-9 46 0V302z", c("#4c2a20", N ? "#a8603c" : "#2a1e30")) + R(380, 276, 44, 1.4, est);
      for (i = 0; i < 7; i++) o += p("M" + (382 + i * 6) + " 276q-1-4 .8-5.5V268h1.8v2.5q1.8 1.5.8 5.5z", c(i % 2 ? "#c9784a" : "#e0a878", "#8a5a5c"));
      o += p("M311 262H358L362 270.5H307z", mar) + R(307, 269.5, 55, 1.2, marS) + p("M376 262H430V270.5H372z", ocr) + R(372, 269.5, 58, 1.2, c("#b87c22", "#6e5444"));
      if (N) [[366, 264], [402, 281], [322, 289]].forEach(function (f) { o += C(f[0], f[1], 10, luz, 'opacity=".3"') + C(f[0], f[1], 1.7, "#fff0c4"); });

      // la gente, de túnica; el manto, cuando hay
      var gente = function (x, y, s, a, b, m, v) {
        return g(x, y, s, '<ellipse cx="1" cy="0" rx="5.5" ry="1.2" fill="#1a1a20" opacity=".25"/>' + (m === 1 ? p("M-3.8 0L-2.8-11Q0-13.5 2.8-11L4 0z", a) + p("M-3.3-9.5Q0-12.5 3-11L4.2-3.5Q-1-4.5-3.3-9.5z", b) + p("M-3.6-4Q1-6 4-2L4 0H-2z", b) : l("M-1.4-5L-2 0M1.4-5L2 0", piel, 1.6) + p("M-3.3-4L-2.7-11.5Q0-13.5 2.7-11.5L3.3-4z", a) + R(-2.9, -8.2, 5.8, 1.1, b)) + C(0.2, -14.9, 2.2, piel) + p("M-2.1-15q0-3 2.5-2.9 2.4.2 2 2.8-2-1.3-4.5.1z", v || c("#3a2418", "#221a2c")) + (m === 2 ? l("M2.3-10.8L6.5-9", piel, 1.4) : ""));
      };
      o += gente(326, 305, 0.95, lin, mad, 2);
      // el mostrador con los panes
      o += R(310, 293, 26, 13, c("#f3e2c4", "#8f87a8")) + R(308.5, 291, 29, 2.8, mar) + pan(314, 289.6, 1.1) + pan(322, 289.6, 1.1) + pan(330, 289.6, 1.1) + pan(318, 286.4, 1.1);
      o += R(386, 292, 34, 14, c("#d9a06a", "#6f5068")) + R(384, 290, 38, 2.8, mar) + gente(397, 291, 0.85, c("#c9784a", "#7f5560"), mar);
      o += p("M300 306H434V310H298z", c("#fdf0d4", "#9a93b0")) + R(298, 309.5, 136, 3, c("#c4a67c", "#575072"));
      o += gente(302, 316, 1.1, c("#5e7344", "#47605c"), cru, 2) + gente(374, 316, 1.15, c("#fff8ea", "#b9b4cb"), c("#f0dcc0", "#9d97b4"), 1, c("#8c8078", "#6b6680")) + gente(388, 317, 1.15, c("#c98a3a", "#8d6c58"), rojo, 2);

      // el burro con los sacos de trigo
      o += g(262, 322, 1, '<ellipse cx="0" cy="0" rx="15" ry="2" fill="#1a1a20" opacity=".3"/>' + l("M-9-9L-9.5 0M-6-9L-5.5 0M7-9L6.5 0M10-9L11 0", c("#85705f", "#4a4462"), 2) + p("M-12-15Q-12-19-7-19H7Q11-19 13-23L16-27Q19-28 22-23.5L23-21.5Q22-19.5 19-20.5L16-20.5Q14-9 9-8.5H-8Q-12-9-12-15z", c("#b3987e", "#6b6382")) + p("M15.5-26.5L13.5-33 18-27.5zM17.5-27L18-33.5 20-26.5z", c("#927a66", "#544d6c")) + C(19, -24.5, 0.8, "#1c1210") + p("M-8-21Q-9-10-5-9T0-20zM1-20Q0-9 5-9T9-21z", c("#f0dcb0", "#9a8ea4")) + p("M-7-23Q1-26 8-23L8-19Q1-21-7-19z", c("#e0c48c", "#857a94"))) + gente(288, 323, 1.1, c("#b5653c", "#75485a"), lin, 0);

      // la fuente del barrio
      o += g(176, 318, 1, '<ellipse cx="1" cy="1" rx="25" ry="3.5" fill="#1a1a20" opacity=".22"/>' + R(-4, -31, 11, 18, mar) + R(4, -31, 3, 18, marS) + R(-5.5, -33, 14, 2.8, mar) + C(0.6, -24.5, 1.6, c("#a9854a", "#8a7560")) + p("M-22-14H24V0H-22z", c("#efe0c4", "#8f8dae")) + R(14, -14, 10, 14, marS) + l("M-7-13V-1M6-13V-1", marS, 0.9) + p("M-23-16H25V-13H-23z", mar) + p("M-19-15.5H21l-1 1.8H-18z", c("#5fa9bd", "#4f74a8")) + l("M0-24q-5 1-6 9", c("#d9f1f4", "#a9c4e4"), 1.5));
      o += gente(148, 321, 1.2, c("#2f5d8a", "#3f5a8c"), cru, 1) + g(148.4, 298.5, 1, p("M-1.5-7h3v1.5q3 1.2 2.5 3.5L1.5 1h-3L-4-2q-.5-2.5 2.5-3.5z", c("#c9784a", "#86586a"))) + l("M150.5 308q4-3 1-9", piel, 1.4) + gente(209, 319, 0.8, ocr, rojo, 2);
      return o;
    },

    // un medallón de teselas blancas y negras
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2 - 1, n = ac ? 20 : 14, neg = "#25211f", bl = "#fbf5ea", roj = "#8c2f3a", C = K.C, r, o,
        fila = function (r, f, w) { var m = Math.round(2 * Math.PI * r / 3.9), q = 2 * Math.PI * r / m; return C(0, 0, r, "none", 'stroke="' + f + '" stroke-width="' + (w || 3) + '" stroke-dasharray="' + (q - 0.75).toFixed(2) + ' .75"'); };
      o = C(0, 4, h, "#1c0f06", 'opacity=".26"') + C(0, 0, h + 0.5, ya ? "#6b625b" : "#8f8579") + fila(h - 1.3, ac ? roj : neg) + fila(h - 4.9, bl);
      var a = h - 6.8, b = h - (ac ? 15.5 : 12.5), w = Math.PI / n;
      o += C(0, 0, a, bl) + K.rueda(1, n, function (t) { return K.p("M" + [[a, -w], [a, w], [b, 0]].map(function (v) { return (Math.cos(t + v[1]) * v[0]).toFixed(1) + " " + (Math.sin(t + v[1]) * v[0]).toFixed(1); }).join("L") + "z", neg); });
      o += C(0, 0, b + 0.5, ya ? neg : "#cfc6b8") + fila(b - 1.2, ac ? "#d9a23a" : neg, 2.8);
      for (r = b - 4.6; r > 2; r -= 3.7) o += fila(r, ya ? "#3a3532" : ac ? "#fffaf0" : bl, 3.1);
      o += C(0, 0, b - 4, ya ? "#2b2725" : ac ? "#fffaf0" : bl, 'opacity="' + (ya ? 0.75 : 0.72) + '"');
      return { s: s, svg: o, color: ya ? "#fff6e0" : ac ? roj : "#3a3532", ico: ac ? 36 : 25, dy: 0 };
    },

    // losas de basalto encajadas, los cordones claros y las dos huellas
    via: function (K, V, N) {
      var at = V.at, hw = V.hw, rnd = K.azar(312), P = 15, s, i, j, q, o, t = N ? ["#55525f", "#67636f", "#4a4754", "#77727c"] : ["#7f7b84", "#98939a", "#6d6a75", "#aba6a8"], d = ["", "", "", ""], br = "", a,
        cj = [-1, -0.36, 0.3, 1], corte = function (i) { return cj.map(function (u, m) { return [(rnd() - 0.5) * (m % 3 ? 4 : 1.5) + (m === 1 ? 4 : m === 2 ? -4 : 0) * (i % 2 ? 1 : -1), u * (hw - 3.5) + (m % 3 ? (rnd() - 0.5) * 4 : 0)]; }); }, A, B;
      o = V.trazo(N ? "#1c1a22" : "#3b3840", hw * 2 + 4);
      A = corte(0);
      for (s = 0, i = 1; s < V.len - P; s += P, i++, A = B) {
        B = corte(i);
        for (j = 0; j < 3; j++) {
          q = [[A[j], 0, 1, 1], [A[j + 1], 0, 1, -1], [B[j + 1], P, -1, -1], [B[j], P, -1, 1]].map(function (v) { return at(s + v[0][0] + v[1] + v[2] * 1.4, v[0][1] + v[3] * 1.4); });
          d[Math.floor(rnd() * 4)] += "M" + V.linea(q) + "z";
        }
      }
      d.forEach(function (v, m) { o += '<path d="' + v + '" fill="' + t[m] + '" stroke="' + t[m] + '" stroke-width="1" stroke-linejoin="round"/>'; });
      [-8.5, 8.5].forEach(function (u) { a = []; for (s = 0; s <= V.len; s += 10) a.push(at(s, u + Math.sin(s / 37) * 0.8)); o += '<path d="M' + V.linea(a) + '" fill="none" stroke="' + (N ? "#1d1b24" : "#3b3840") + '" stroke-width="3.8" opacity=".62"/>'; });
      [-hw + 0.5, hw - 0.5].forEach(function (u) { a = []; for (s = 0; s <= V.len; s += 9) a.push(at(s, u)); o += '<path d="M' + V.linea(a) + '" fill="none" stroke="' + (N ? "#a89c8c" : "#ecdcc0") + '" stroke-width="4.2" stroke-dasharray="19 1.4"/>'; });
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
