/*
 * Paisaje 5, el mar del medio: un puerto del Mediterráneo hacia el 500 a. C.
 * Un barco fenicio de carga llega con el ojo pintado en la proa y ánforas en
 * la cubierta; lejos, un trirreme a remo; en el promontorio, un templo con
 * sus colores.  El camino es un mosaico de guijarros con olas y cada paso,
 * un ánfora vista desde arriba.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[5] = {
    borde: "M0 0H430V331Q380 340 318 331T196 331 84 333 0 327z",
    desde: 0.56,
    franja: 184,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(814), luz = "#ffd07a", i, j, o, x, y,
        c = function (d, n) { return N ? n : d; },
        g = function (x, y, s, d) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + d + "</g>"; },
        l = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "")); };
      var mar = c("#fdf4e3", "#a3a8c6"), marS = c("#dcc7a5", "#686e94"), rojo = c("#b2412b", "#7d3f48"), azul = c("#1d5a86", "#34598c"), teja = c("#bd6139", "#6b4150"), osc = c("#4a3222", "#1d1b33"), piel = c("#a5683f", "#6d4b50");
      o = K.sky(N ? [[0, "#0b1632"], [0.45, "#1c2c57"], [0.7, "#46507f"], [1, "#6a6088"]] : [[0, "#a8d2e6"], [0.4, "#dcebe7"], [0.66, "#fdf0d6"], [1, "#f9d6a6"]]);
      if (N) o += K.estrellas(rnd) + C(112, 212, 11, "#fdf1cf") + C(112, 212, 19, "#fdf1cf", 'opacity=".14"');
      else o += C(112, 216, 31, "#fff5d8", 'opacity=".5"') + C(112, 216, 17, "#fffaea");
      // las islas y el mar
      o += p("M-4 238Q14 222 34 224T62 232 88 238zM176 238Q204 216 226 221T262 214 310 226V238z", c("#b3a9c8", "#333f6d")) + p("M214 238Q240 226 268 229T330 232V240H214z", c("#8e9fae", "#2a3862"));
      o += R(0, 237, 430, 105, c("#4f9fb8", "#22406e")) + R(0, 237, 430, 9, c("#8cc4cc", "#3e5a8a")) + R(0, 268, 430, 74, c("#35879f", "#1b3560")) + p("M0 300Q110 292 240 300T430 300V342H0z", c("#26718f", "#152b52"));
      for (i = 0; i < 48; i++) { y = 241 + i * 1.9 + rnd() * 3; x = i % 3 ? rnd() * 300 - 10 : 112 - 16 + rnd() * 22 - i * 0.25; o += R(x.toFixed(0), y.toFixed(1), (5 + rnd() * (i % 3 ? 15 : 22)).toFixed(0), (0.8 + i / 60).toFixed(1), i % 3 ? c("#a9d8da", "#5572a6") : c("#fff3cf", "#fbe6b4"), 'rx=".7" opacity="' + c(0.6, 0.5) + '"'); }
      // el trirreme, a remo, con su espolón y su popa curva
      var remos = "";
      for (i = 0; i < 17; i++) remos += "M" + (-32 + i * 3.7).toFixed(1) + " -5l-4 9";
      o += g(70, 261, 0.94, R(-52, 2, 104, 2, "#0b2536", 'rx="1" opacity=".25"') + p("M-44-9Q-54-14-53-25-52-32-45-31-49-27-47-21-45-15-36-13L36-12Q42-12 43-21l3.500.5Q46-9 45-5L56-1.500V1L40 3H-32Q-42 0-44-9z", c("#3a2a26", "#151c36")) + p("M-36-13L36-12V-8.500H-38z", c("#a9432c", "#6b3b4b")) + l("M-34-5.500H38", c("#d9a95c", "#7b6a7c"), 1) + p("M45-5L56-1.500V1L44 1.500z", c("#c99a3c", "#a98c5c")) + C(38, -8.6, 2, "#fff8e8") + C(38.4, -8.6, 0.9, "#14202c") + l(remos, c("#e3c48c", "#8b86a4"), 0.9) + l("M-46-30q-6-3-10 0M-46-29q-6 0-8 3", c("#c9783c", "#7d5a62"), 1.3) + [-28, -20, -11, -2, 7, 16, 25].map(function (a, k) { return R(a, -17, 2.2, 4.5, k % 2 ? c("#f5e6c8", "#a8a4bd") : rojo) + C(a + 1.1, -18, 1.1, piel); }).join(""));
      if (N) o += C(26, 234, 1.5, luz) + C(26, 234, 6, luz, 'opacity=".25"');

      // el promontorio
      o += p("M262 262L274 238 290 226 297 211 310 207H430V300H262z", c("#c9a06e", "#47466a")) + p("M297 211L306 222 300 238 312 246 322 232 318 207H310zM346 207L352 222 372 226 384 207zM274 238L284 244 280 258 266 256z", c("#a97d50", "#393a5e"));
      for (i = 0; i < 20; i++) o += p("M0 0q-5-1-4-4 1-4 5-4 5 0 5 4 0 4-6 4z", c(["#7f9358", "#98a86a", "#65794a"][i % 3], ["#2b4452", "#35505a", "#243b4a"][i % 3]), 'transform="translate(' + (i < 7 ? 276 + i * 4 : 318 + rnd() * 112).toFixed(0) + " " + (i < 7 ? 248 - i * 4 + rnd() * 9 : 214 + rnd() * 16).toFixed(0) + ') scale(.8)"');
      // el templo: el frente al mar, el costado en sombra
      o += R(316, 183, 72, 22, c("#8a4f39", "#c98f58")) + p("M334 164L353 176 404 179.500 388 168z", teja) + l("M340 168L394 172M346 172L399 176", c("#9a4727", "#4f3044"), 0.7) + p("M353 176L402 179.500V184.500L353 182.500z", marS);
      for (i = 0; i < 9; i++) o += R((356 + i * 5.3).toFixed(1), 183, 2.5, 21, marS) + R((354.5 + i * 5.3).toFixed(1), (177.6 + i * 0.33).toFixed(1), 1.6, 3.8, azul);
      o += R(331, 187, 7, 18, c("#542e20", luz));
      for (i = 0; i < 6; i++) o += p("M" + (316.4 + i * 6.7).toFixed(1) + " 205l.5-21h2.800l.5 21z", mar) + R((315.9 + i * 6.7).toFixed(1), 182.6, 4.8, 2, mar) + R((319 + i * 6.7).toFixed(1), 185, 0.9, 20, marS);
      o += R(314.500, 176, 40, 7, mar);
      for (i = 0; i < 12; i++) o += R((315.8 + i * 3.25).toFixed(1), 177.3, 2, 3.9, i % 2 ? rojo : azul);
      o += p("M312.500 176L334.500 163 356.500 176z", mar) + p("M319 174.800L334.500 165.800 350 174.800z", rojo) + [[326, 3], [330, 5], [334.5, 7], [339, 5], [343, 3]].map(function (f) { return R(f[0] - 1, 174.8 - f[1], 2, f[1], c("#fbe3bd", "#c9b89c"), 'rx="1"'); }).join("") + p("M333 163q1.500-6 3 0zM311 176q1.500-4 3 0zM355 176q1.500-4 3 0z", c("#d39a2e", "#c4a05a"));
      o += p("M314 204H404V206.500H312zM310 206.500H408V209H309z", mar) + p("M354 204H404V209H354z", marS);

      // las casas: cal, techo plano, toldos
      var casa = function (x, b, w, h, k) {
        var f = c(["#fffaf0", "#fbf1de", "#f3d9ae", "#fffdf6"][k % 4], ["#8087ad", "#757ba3", "#77688a", "#8a91b5"][k % 4]), s = c(["#d5ccc4", "#d9c8ae", "#cfa873", "#d9d2cb"][k % 4], ["#50567f", "#4b5079", "#4d4467", "#565c86"][k % 4]), v = N && k % 3 ? luz : c("#5a4636", "#25264a");
        return R(x, b - h, w, h, f) + R(x + w * 0.72, b - h, w * 0.28, h, s) + R(x - 0.8, b - h - 1.6, w + 1.6, 2.6, c("#fff", "#a0a6c8")) + R(x + w * 0.72, b - h + 1, w * 0.28 + 0.8, 1, c("#b9aca0", "#3f4570")) + R(x + 3, b - h + 4.5, 2.6, 3.2, v) + R(x + w * 0.5, b - h + 4.5, 2.6, 3.2, k % 2 ? v : c("#5a4636", "#25264a")) +
          (k % 3 === 1 ? p("M" + (x + 2) + " " + (b - 7) + "h9l2 4h-13z", k % 2 ? rojo : azul) : "") + p("M" + (x + 4) + " " + b + "v-6q2-2.500 4 0v6z", N && k % 4 === 2 ? luz : c("#7c5336", "#2b2444"));
      };
      o += casa(300, 244, 20, 17, 0) + casa(326, 241, 22, 18, 2) + casa(352, 238, 19, 16, 1) + casa(376, 240, 24, 20, 3) + casa(403, 238, 28, 17, 2);
      o += casa(286, 262, 19, 15, 1) + casa(308, 263, 24, 20, 3) + casa(336, 259, 18, 17, 0) + casa(357, 262, 26, 22, 1) + casa(386, 260, 20, 17, 0) + casa(409, 262, 24, 21, 3);
      o += l("M314 241q7 4 11 0", c("#8a6a4a", "#35345a"), 0.7) + casa(292, 286, 26, 20, 3) + casa(321, 285, 19, 16, 2) + casa(343, 286, 27, 23, 4) + casa(373, 285, 21, 17, 1) + casa(397, 287, 34, 24, 0);
      // una parra y una escalera de afuera
      o += p("M370 286h4v-3.500h3v-3.500h3v-3.500h3V286z", c("#ece2d2", "#6a7099")) + C(322, 268, 4, c("#6f8a48", "#2c4a4c")) + C(327, 266.500, 4.500, c("#86a058", "#37585a")) + C(333, 267.500, 4, c("#6f8a48", "#2c4a4c"));
      // el muelle
      o += R(248, 285, 182, 6, c("#f0dcb6", "#736d8e")) + R(248, 291, 182, 11, c("#c3a273", "#494768"));
      for (i = 0; i < 15; i++) o += R(250 + i * 12.5 - (i % 2) * 3, i % 2 ? 291 : 296.5, 0.9, 5.5, c("#96784e", "#33335a"));
      o += R(248, 296, 182, 0.9, c("#96784e", "#33335a")) + R(244, 301.500, 186, 2, c("#c9e9e6", "#5d79a8"), 'opacity=".6"');
      // ánforas, gente que carga y una bolsa de sal
      var anf = function (x, y, s, f, r) { return '<g transform="translate(' + x + " " + y + ") rotate(" + (r || 0) + ") scale(" + s + ')">' + p("M-1.500-12h3v2.500q4.500 1.500 3.800 5.500Q4.500-1 .6 0h-1.200Q-4.500-1-5.300-4-6-8-1.500-9.500z", f) + l("M-1.500-11q-3.500.5-3.200 3M1.500-11q3.500.5 3.200 3", f, 1) + "</g>"; };
      var gente = function (x, y, s, a, b, m, v) {
        return g(x, y, s, '<ellipse cx="1" cy="0" rx="5.500" ry="1.200" fill="#1a1a20" opacity=".22"/>' + (m ? l("M-1.500-5L-2.500 0M1.500-5L2.500 0", piel, 1.7) + p("M-3.300-4L-2.700-11.500Q0-13.500 2.700-11.500L3.300-4z", a) : p("M-3.600 0L-2.700-11Q0-13.500 2.700-11L3.800 0z", a)) + p("M-2.900-7.500H3v1.500H-3z", b) + C(0.3, -14.9, 2.2, piel) + p("M-2-15.200q0-2.800 2.500-2.700 2.400.3 2 2.700-2-1.300-4.500 0z", v || c("#3a2418", "#221a2c")) + (m === 2 ? l("M2-11L5-15", piel, 1.4) + anf(3, -12.5, 0.85, c("#c9784a", "#86586a"), -75) : m === 3 ? l("M2.300-10.500L6-8.500", piel, 1.4) : ""));
      };
      [[262, 0], [269, 1], [276, 2], [266, 3], [273, 4]].forEach(function (a) { o += anf(a[0], a[1] > 2 ? 288.5 : 286.5, 1, c(["#c9784a", "#b5653a", "#dc9a68"][a[1] % 3], ["#86586a", "#6f475c", "#9a7080"][a[1] % 3])); });
      o += gente(288, 289, 0.95, c("#f5e6c8", "#a8a4bd"), rojo, 2) + gente(301, 288.5, 0.95, azul, c("#e3b25a", "#a08a68"), 3) + gente(334, 289, 0.95, c("#e3b25a", "#a08a68"), c("#8a3f5c", "#63405f")) + gente(342, 289.5, 0.9, c("#fbf3e2", "#b3b3cc"), azul, 3) + gente(386, 289.5, 0.95, c("#8a3f5c", "#6b4766"), c("#f5e6c8", "#a8a4bd"), 2);
      if (N) [[254, 281], [316, 279], [392, 280]].forEach(function (f) { o += R(f[0] - 0.6, f[1], 1.2, 8, "#221a2c") + C(f[0], f[1] - 2, 11, luz, 'opacity=".22"') + p("M" + (f[0] - 2) + " " + f[1] + "q0-4 2-6.500 2 2.500 2 6.500z", "#ffb04a") + R(f[0] - 4, 305, 8, 1.3, luz, 'opacity=".6" rx=".6"') + R(f[0] - 2.5, 309, 6, 1.2, luz, 'opacity=".4" rx=".6"'); });

      // el barco fenicio: casco panzón, cabeza de caballo, vela a rayas
      var cas = c("#9a5a30", "#543a50"), cla = c("#c98a4c", "#7f5f6c"), vela = "", pur = c("#8a3156", "#673254"), cre = c("#fdf1d8", "#b5b1c9");
      for (i = 0; i < 9; i++) { var v = function (k) { return [-31 + k * 7.3, -33 + k * 7.55, -27 + k * 6.9]; }, a = v(i), b = v(i + 1); vela += p("M" + a[2].toFixed(1) + " -78Q" + (a[2] - 5).toFixed(1) + " -56 " + a[1].toFixed(1) + " " + (-34 + Math.abs(i - 4.5) * 0.7).toFixed(1) + "L" + b[1].toFixed(1) + " " + (-34 + Math.abs(i - 3.5) * 0.7).toFixed(1) + "Q" + (b[2] - 5).toFixed(1) + " -56 " + b[2].toFixed(1) + " -78z", i % 2 ? pur : cre); }
      o += g(196, 306, 0.98, '<ellipse cx="0" cy="2" rx="60" ry="4" fill="#07202e" opacity=".3"/>' + l("M4-82L-46-22M4-82L52-24M4-82L30-18", c("#7a5c40", "#2b2748"), 0.8) +
        [-22, -14, -6, 12, 20, 28].map(function (a, k) { return anf(a, -11, 0.95, c(k % 2 ? "#dc9a68" : "#c9784a", k % 2 ? "#9a7080" : "#86586a")); }).join("") + R(2, -82, 3.4, 72, c("#6b4528", "#33273f")) + g(38, -16, 0.95, gente(0, 0, 1, c("#f5e6c8", "#a8a4bd"), pur, 3, pur)) + g(-34, -14, 0.95, gente(0, 0, 1, azul, c("#e3b25a", "#a08a68"), 0, rojo)) +
        p("M-50-22Q-47-4-30 1-14 5 4 5 30 5 42-2 54-10 54-26 54-38 46-44 42-46 40-42 44-43 46-38 48-30 42-23 24-12 0-12-28-12-44-21-50-27-52-36-54-44-60-45L-66-41.500Q-68-44-66-47L-58-54-57-58-54-54Q-46-50-45.500-38-45-30-50-22z", cas) +
        p("M-50-20Q-28-10 0-10 26-10 46-22L49-20Q28-6 0-6-30-6-50-16z", cla) + l("M-44-6Q-20 1 2 1T46-7", c("#7a4322", "#3b2a42"), 1) + l("M-38-1Q-16 4 6 3.500T38 0", c("#7a4322", "#3b2a42"), 0.8) + p("M-50-44Q-44-36-50-25L-47-24Q-41-36-47-47z", c("#3a241a", "#221a2c")) + C(-58.5, -49.5, 0.9, "#1c1210") +
        '<ellipse cx="-36" cy="-7.500" rx="6" ry="3.600" fill="#fffaf0" stroke="' + c("#1c1a22", "#12121f") + '" stroke-width="1.100"/>' + C(-36.8, -7.5, 2.3, azul) + C(-36.8, -7.5, 1, "#10141c") + l("M44-20L58 4", c("#d9ae70", "#8b7080"), 2) + p("M54-4l7 9-4 1.500-6-7z", c("#d9ae70", "#8b7080")) + R(-34, -80, 74, 2.6, c("#6b4528", "#33273f"), 'rx="1.300"') + vela + l("M-31.500-56Q2-50 34-56", c("#b89a72", "#6b6486"), 0.7) + p("M5-82v-7l10 2.500-10 3z", rojo) + l("M-58 3q14 5 32 4M-18 9q20 3 46-1M36 6q12 1 22-3", "#fff", 1.2, 'opacity="' + c(0.7, 0.35) + '"'));
      if (N) o += C(238, 273, 9, luz, 'opacity=".25"') + C(238, 273, 1.8, "#fff0c4");

      // la orilla de acá, con los olivos
      o += p("M178 342Q232 322 300 320T430 306V342z", c("#d3a568", "#4f4660")) + p("M214 342Q280 330 340 328T430 318V342z", c("#e6c286", "#655873"));
      var olivo = function (x, y, s, z) {
        var r = K.azar(z), q = '<ellipse cx="3" cy="1" rx="30" ry="3.500" fill="#1a1a10" opacity=".2"/>' + p("M-8 2C-3-6-9-12-4-20-9-27-17-29-20-38L-15-40C-11-33-5-34 0-28 4-35 9-38 14-46L19-43C13-35 8-30 6-22 10-14 5-7 11 2z", c("#7c6248", "#3a3448")) + l("M-1 0C2-8-3-14 1-24", c("#584432", "#282538"), 2);
        [["#5f7a4a", "#223e42"], ["#8ba272", "#3a5c58"], ["#bccaa2", "#67877f"]].forEach(function (v, k) {
          [[-21, -43, 14], [-7, -53, 16], [13, -52, 16], [25, -41, 12], [2, -41, 13]].forEach(function (b) {
            if (!k) { q += C(b[0], b[1], b[2], c(v[0], v[1])); return; }
            for (var d = "", j = 0; j < 11; j++) { var a = r() * 6.28, m = Math.sqrt(r()) * b[2] * 1.05, h = r() * 2.4 - 1.2; d += "M" + (b[0] + Math.cos(a) * m).toFixed(1) + " " + (b[1] + Math.sin(a) * m - k * 1.6).toFixed(1) + "l" + (4.5 * Math.cos(h)).toFixed(1) + " " + (4.5 * Math.sin(h)).toFixed(1); }
            q += l(d, c(v[0], v[1]), 2.3);
          });
        });
        return g(x, y, s, q);
      };
      o += olivo(398, 330, 1, 77) + olivo(330, 328, 0.56, 31);
      // una cabra que anda por ahí
      o += g(296, 331, 0.8, p("M-7-9Q-8-12-4-12H5L8-17 12-15.500 10.500-12 8-10 7-6H-6z", c("#fbf1de", "#aaa8bf")) + l("M-5-7V0M-3-7V0M4-7V0M6-7V0", c("#c9b08a", "#74708c"), 1.3) + l("M8.500-16.500q-1-4-4-4.500M-7-11l-2-2.500", c("#6b5138", "#3a3450"), 1.1));
      return o;
    },

    // un ánfora desde arriba: el hombro con sus franjas, las dos asas, la boca
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2, C = K.C, m = h * 0.6,
        f = ya ? "#b0532f" : ac ? "#d9962e" : "#e7c9a0", b = ya ? "#7c3419" : ac ? "#8a4b12" : "#a9794c", d = ya ? "#f0cfa4" : ac ? "#fff0cb" : "#8a5a32", az = "#1d5a86";
      var asa = function (q) { return '<path d="M' + q * (m - 2) + " -4.500H" + q * (h + 2) + "q" + q * 6 + " 4.500 0 9H" + q * (m - 2) + 'z" fill="' + f + '" stroke="' + b + '" stroke-width="2" stroke-linejoin="round"/>' + '<path d="M' + q * (m + 2) + " -1H" + q * (h + 1) + '" stroke="#fff" stroke-opacity=".4" stroke-width="1.600" stroke-linecap="round"/>'; };
      var o = C(0, 4, h - 1, "#1c0f06", 'opacity=".26"') + C(0, 0, h - 2, f, 'stroke="' + b + '" stroke-width="2"') + C(0, 0, h - 5.5, "none", 'stroke="' + d + '" stroke-width="1.800"') +
        K.rueda(h - 9.2, ac ? 26 : 18, function (a, x, y) { return C(x.toFixed(1), y.toFixed(1), ac ? 1.7 : 1.4, d); }) +
        '<path d="M' + -(h - 5) * 0.62 + " " + -(h - 5) * 0.68 + "A" + (h - 5) + " " + (h - 5) + " 0 0 1 " + (h - 5) * 0.2 + " " + -(h - 5) * 0.97 + '" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2.500" stroke-linecap="round"/>' + asa(1) + asa(-1) +
        C(0, 1.5, m + 1.5, "#1c0f06", 'opacity=".3"') + C(0, 0, m + 0.5, f, 'stroke="' + b + '" stroke-width="2"') + C(0, 0, m - 2.5, ya ? az : ac ? "#fffaf0" : "#fdf6e8", 'stroke="' + b + '" stroke-width="1.400"');
      return { s: s, svg: o, color: ya ? "#fff6e0" : ac ? "#a33d1c" : az, ico: ac ? 33 : 23, dy: 0 };
    },

    // guijarros: hileras de piedritas redondas y, encima, la ola que no corta
    via: function (K, V, N) {
      var at = V.at, hw = V.hw, rnd = K.azar(333), o, u, s, k, j, a, P = 31, d = "", e = "",
        os = N ? ["#2c4d6c", "#365c7e", "#274562"] : ["#2a5f85", "#356f97", "#235274"], cl = N ? "#c4bfae" : "#fbf4e2", oc = N ? "#a8743c" : "#d79a4a",
        fila = function (u, w, f, paso, x) { for (a = [], s = 0; s <= V.len; s += 9) a.push(at(s, u)); return '<path d="M' + V.linea(a) + '" fill="none" stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-dasharray=".1 ' + paso + '" ' + (x || "") + "/>"; };
      o = V.trazo(N ? "#101c2a" : "#163a54", hw * 2 + 4);
      for (u = -11, k = 0; u <= 11; u += 4.4, k++) o += fila(u, 4.2, os[k % 3], 4.8 + (k % 2) * 0.4, 'stroke-dashoffset="' + (k * 2.1).toFixed(1) + '"');
      // la ola
      for (s = 2; s < V.len - P; s += P) {
        a = [];
        for (j = 0; j <= 8; j++) a.push(at(s + j * P * 0.085, 9 - Math.pow(j / 8, 1.6) * 15));
        for (j = 1; j <= 13; j++) { var t = -2.2 + j * 0.42, r = 7.6 - j * 0.42; a.push(at(s + P * 0.74 + Math.cos(t) * r, -0.4 + Math.sin(t) * r)); }
        d += "M" + V.linea(a);
        a = [at(s + P * 0.02, 9), at(s + P * 0.34, 9.6), at(s + P * 0.66, 9.6), at(s + P, 9)];
        d += "M" + V.linea(a);
      }
      o += '<path d="' + d + '" fill="none" stroke="' + cl + '" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><path d="' + d + '" fill="none" stroke="' + cl + '" stroke-width="4.300" stroke-linecap="round" stroke-dasharray=".1 4.500"/>';
      o += fila(15.8, 4.6, cl, 5) + fila(-15.8, 4.6, cl, 5) + fila(hw + 0.4, 3.8, oc, 4.6) + fila(-hw - 0.4, 3.8, oc, 4.6);
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
