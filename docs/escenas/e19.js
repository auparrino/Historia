/*
 * Paisaje 19, la ciudad partida de la posguerra: de un lado, los cines, las
 * vidrieras y el neón; del otro, los monoblocks, la torre de televisión y la
 * franja vigilada; en el medio, el muro pintado, con la tarima desde donde la
 * gente miraba para el otro lado.  Arriba pasa un satélite.  El camino es la
 * calle con su línea y cada paso, un disco de vinilo.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[19] = {
    borde: "M0 0H430V334q-60-10-126-3t-126 2-102-4T0 332z",
    desde: 0.46,
    franja: 186,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1961), i, j, o, q, x, y, luz = "#ffd98a",
        c = function (d, n) { return N ? n : d; },
        f1 = function (v) { return v.toFixed(1); },
        L = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "")); },
        osc = c("#3b4048", "#10131f"), hor = c("#c9ccca", "#4a4f66"), hos = c("#a2a8aa", "#31364b"), ne = c("#26303a", "#14182a"), bl = c("#fffdf6", "#d5d3e6"), pie = c("#c99a7c", "#7d6570"), rr = c("#b2352a", "#8a3c48"), rue = function (a, b, s, f) { return C(a, b, s, "#16181d") + C(a, b, s * 0.4, f); };
      o = K.sky(N ? [[0, "#0b1024"], [0.42, "#1c2447"], [0.62, "#3d3763"], [0.74, "#7a4f6c"], [1, "#7a4f6c"]] : [[0, "#c5d9e4"], [0.4, "#dde7e9"], [0.62, "#f2ead9"], [0.74, "#f6d9bd"], [1, "#f6d9bd"]]);
      if (N) o += K.estrellas(rnd);
      else [[176, 192, 44], [200, 178, 34]].forEach(function (n) { o += R(n[0], n[1], n[2], 5, "#fff", 'rx="2.5" opacity=".6"'); });
      // el satélite
      o += L("M296 22Q392 46 436 132", c("#1f5688", "#b9c6ec"), 1, 'stroke-dasharray=".5 5" opacity=".6"') + '<g transform="translate(401 77) rotate(28)">' + L("M3-3L-24-13M4-1L-27-4M4 1L-27 4M3 3L-24 13", c("#5d6a76", "#aab6cc"), 1.1) + C(5, 0, 6.4, c("#8d9aa6", "#aab6cc")) + C(3.8, -1.6, 4.2, "#eef3f8") + "</g>";
      // la torre de televisión
      var tv = c("#b7bdc2", "#474d68");
      o += p("M348.5 252L350.7 138h4.6L357.5 252z", tv) + p("M352 120L352.6 52h.8L354 120z", c("#e9e6e0", "#8d8fa8"));
      for (i = 0; i < 4; i++) o += R(351.8, 58 + i * 14, 2.4, 7, c("#b2352a", "#a8403c"));
      o += R(350.8, 116, 4.4, 8, tv) + C(353, 131, 9.5, c("#cfd6da", "#646b89")) + p("M344 134.5a9.5 9.5 0 0 0 18 0z", c("#9aa4ab", "#3d4360")) + R(343.6, 129.5, 18.8, 3, c("#55626d", luz)) + C(353, 52, 1.5, c("#b2352a", "#ff6a5a")) + (N ? C(353, 52, 5, "#ff6a5a", 'opacity=".3"') : "");
      var ant = function (a, b, h) { var s = "M" + a + " " + b + "v-" + h, k; for (k = 0; k < 3; k++) s += "M" + (a - 3.5 + k * 0.7) + " " + (b - h + 0.8 + k * 2) + "h" + (7 - k * 1.4); return L(s, c("#56606a", "#1d2136"), 0.8); };
      // los monoblocks: paneles, ventanas iguales, balcones de color
      var mono = function (a, t, w, f, s, col) {
        var h = 254 - t, s0 = R(a, t, w, h, f) + R(a + w - 7, t, 7, h, s) + R(a - 1, t - 2, w + 1, 2.5, s), b, k, n = Math.floor((w - 9) / 6.5);
        for (b = 0; b < h / 7 - 1; b++) {
          for (k = 0; k < n; k++) {
            var bal = (k + 1) % 4 === 0, u = f1(a + 2 + k * 6.5), v = t + 3 + b * 7;
            s0 += R(u, v, 4.4, 3.7, N ? (rnd() > 0.6 ? (rnd() > 0.7 ? "#b9d4f0" : luz) : "#20243a") : "#6f8392") + (bal ? R(f1(a + 1.4 + k * 6.5), v + 2, 5.6, 2.4, col[b % col.length]) : "");
          }
          s0 += R(a, t + 8 + b * 7, w - 7, 0.5, s, 'opacity=".7"');
        }
        return s0;
      };
      o += mono(196, 212, 40, c("#d3d4d0", "#3e4259"), c("#b2b6b5", "#2c3045"), [c("#9fb0a8", "#4a5660")]) + mono(312, 200, 30, c("#c9ccca", "#3a3e55"), c("#a8adae", "#292d42"), [c("#b9a37e", "#5c5458")]) +
        mono(240, 188, 66, c("#e4e1d8", "#4c5069"), c("#bfc0bb", "#33374e"), [c("#d08a4e", "#7d5650"), c("#e0b45a", "#8a6f58")]) + mono(364, 178, 74, c("#dcdcd6", "#474b64"), c("#b6b9b7", "#30344a"), [c("#5f92a6", "#3f5c78"), c("#8ab0b0", "#4d6a80")]);
      o += ant(206, 210, 10) + ant(226, 210, 8) + ant(252, 186, 13) + ant(272, 186, 9) + ant(292, 186, 12) + ant(324, 198, 9) + ant(378, 176, 12) + ant(398, 176, 9) + ant(416, 176, 14);
      // del otro lado, la franja de arena y su segundo muro
      o += R(0, 250, 430, 92, c("#8f959b", "#262a40")) + p("M196 244L460 274V300L196 254z", c("#dccfae", "#565069")) + p("M196 247.5L430 264V255.5L200 246z", hos);
      // la garita, las luces de la franja y quien vigila
      o += p("M307 268l1.5-28h8L318 268z", hor) + p("M313.5 268l.5-28h2.5L318 268z", hos) + R(303.5, 228, 18, 12, c("#dfe0db", "#5a5f78")) + R(304.5, 230, 16, 5, c("#4d5c68", luz)) + R(302.5, 226, 20, 2.4, hos) + (N ? p("M312 224L214 246 250 262z", "#fff4d0", 'opacity=".2"') : "");
      [[226, 250, 16], [262, 254, 20], [352, 264, 30], [404, 270, 36]].forEach(function (l) { o += L("M" + l[0] + " " + l[1] + "v-" + l[2] + "q0-3 4-3", c("#6d747a", "#15182a"), 1.2) + C(l[0] + 4.5, l[1] - l[2] - 2.5, 1.6, c("#f7f1dc", "#ffe6a6")) + (N ? C(l[0] + 4.5, l[1] - l[2] - 2.5, 6, "#ffe6a6", 'opacity=".25"') + p("M" + (l[0] + 3) + " " + (l[1] - l[2] - 2) + "h3l7 " + (l[2] + 4) + "h-17z", "#ffe6a6", 'opacity=".13"') : ""); });

      // el muro en fuga: m(u, v): el panel u, la altura v (0 a 1)
      var m = function (u, v) { var z = 1 + u * 0.06; return [150 + 280 / z, 236 + (107 - 64 * v) / z]; },
        T = function (a) { return "M" + a.map(function (k) { var w = m(k[0], k[1]); return f1(w[0]) + " " + f1(w[1]); }).join("L"); },
        pinta = function (a, f) { return p(T(a) + "z", f); },
        raya = function (a, f, w) { return L(T(a), f, w); };
      o += p("M0 250H172L432 343H0z", c("#8f959b", "#262a40")) + p("M172 250L432 343H318L186 268z", c("#c3c6c2", "#3b4059")) + pinta([[0, 0], [80, 0], [80, 1], [0, 1]], c("#e9e7e0", "#6b6f8a"));
      // lo que fueron pintando
      o += pinta([[0, 0], [5.5, 0], [5.5, 1], [0, 1]], c("#1f5688", "#2c4f86")) + pinta([[5.5, 0], [13, 0], [13, 1], [5.5, 1]], c("#f0c24a", "#a88a58")) + pinta([[13, 0], [22, 0], [22, 1], [13, 1]], c("#d9573f", "#8f4854")) + pinta([[22, 0], [33, 0], [33, 1], [22, 1]], c("#58a08a", "#3f6e78")) + pinta([[44, 0], [60, 0], [60, 1], [44, 1]], c("#e08ba0", "#8d5f80"));
      // una paloma sobre el azul
      o += pinta([[0.1, 0.56], [0.2, 0.66], [0.28, 0.69], [0.36, 0.62], [0.42, 0.66], [0.44, 0.88], [0.52, 0.97], [0.56, 0.86], [0.66, 0.9], [0.64, 0.78], [0.74, 0.78], [0.68, 0.62], [0.8, 0.52], [1, 0.54], [0.94, 0.45], [1, 0.36], [0.8, 0.38], [0.6, 0.27], [0.4, 0.28], [0.24, 0.4], [0.2, 0.55]].map(function (k) { return [5.3 - k[0] * 5, k[1] - 0.04]; }), bl) + raya([[4.9, 0.52], [4.6, 0.36], [4.9, 0.3], [4.6, 0.36], [4.1, 0.28]], c("#9fd08a", "#7d9f8a"), 1.8) + raya([[3.3, 0.62], [2.5, 0.52], [1.9, 0.6]], c("#1f5688", "#2c4f86"), 1.4);
      // PAZ, en letras de aerosol
      var letra = function (u, ps) { return ps.map(function (k) { return [u - k[0] * 1.9, 0.3 + k[1] * 0.46]; }); };
      [[ne, 5.6], [bl, 3]].forEach(function (t) { o += raya(letra(12.3, [[0, 0], [0, 1], [0.9, 1], [1, 0.75], [0.9, 0.5], [0, 0.5]]), t[0], t[1]) + raya(letra(10, [[0, 0], [0.5, 1], [1, 0]]), t[0], t[1]) + raya(letra(10, [[0.2, 0.38], [0.8, 0.38]]), t[0], t[1]) + raya(letra(7.8, [[0, 1], [0.9, 1], [0, 0], [0.9, 0]]), t[0], t[1]); });
      for (q = [], i = 0; i < 24; i++) { x = i / 24 * 6.283; q.push([17.5 - 3 * Math.pow(Math.sin(x), 3), 0.52 + 0.022 * (13 * Math.cos(x) - 5 * Math.cos(2 * x) - 2 * Math.cos(3 * x) - Math.cos(4 * x))]); }
      o += pinta(q, c("#fff6ea", "#d8c9d6")) + pinta(q.map(function (k) { return [17.5 + (k[0] - 17.5) * 0.6, 0.54 + (k[1] - 0.54) * 0.6]; }), c("#7d1f2c", "#5a2540"));
      // la puerta pintada, con cielo del otro lado
      o += pinta([[24, 0], [30.5, 0], [30.5, 0.86], [24, 0.86]], c("#fffaf0", "#c9c6d8")) + pinta([[24.8, 0], [29.8, 0], [29.8, 0.8], [24.8, 0.8]], c("#7cc0e4", "#4f74b0")) + pinta([[24.8, 0], [29.8, 0], [29.8, 0.24], [24.8, 0.3]], c("#4f9150", "#35605a")) + raya([[26, 0.56], [28.5, 0.56]], "#fff", 2);
      o += raya([[35, 0.3], [37, 0.7], [39, 0.3], [41, 0.7], [43, 0.3]], c("#b2352a", "#a84c58"), 2);
      // las juntas y el caño
      for (i = 0; i < 44; i += i < 16 ? 2 : 4) o += raya([[i, 0], [i, 0.96]], c("#9a9890", "#3d415a"), 0.5);
      o += raya([[-1, 1], [80, 1]], c("#b9bcb8", "#8186a2"), 2.2) + raya([[-1, 1.05], [30, 1.05]], c("#f7f6f0", "#a9aec8"), 1.3) + raya([[-1, 1.04], [4, 1.04]], c("#b9bcb8", "#8186a2"), 2.4);
      // la sombra del muro y la vereda
      o += p("M" + m(80, 0).map(f1).join(" ") + "L430 343H362L190 256z", "#000", 'opacity="' + c(0.16, 0.28) + '"');

      // los comercios
      var vid = function (a, w, f) { return R(a, 259, w, 18, c("#2f4450", f)) + (N ? "" : p("M" + (a + 2) + " 277l6-18h4l-6 18z", "#fff", 'opacity=".28"')); };
      var vent = function (a, t, n, m2, dx, dy, w, h) { var s = "", k, b; for (b = 0; b < m2; b++) for (k = 0; k < n; k++) s += R(f1(a + k * dx), t + b * dy, w, h, N ? (rnd() > 0.5 ? luz : "#2a2b46") : "#7790a0"); return s; };
      var ltr = 'text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" ';
      var cart = function (a, b, w, h, t, f, g, e) { return (N ? '<rect x="' + (a - 5) + '" y="' + (b - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="8" fill="' + g + '" opacity=".22"/>' : "") + R(a, b, w, h, f, 'rx="1.5"' + (N ? ' stroke="' + g + '" stroke-width="1"' : "")) + '<text x="' + (a + w / 2) + '" y="' + (b + h / 2 + (e || 8) * 0.36) + '" ' + ltr + 'font-size="' + (e || 8) + '" textLength="' + (w - 5) + '" lengthAdjust="spacingAndGlyphs" fill="' + c("#fffaf0", g) + '">' + t + "</text>"; };
      o += R(0, 206, 56, 74, c("#e9d3b4", "#4a3f5c")) + R(-1, 203, 58, 4, c("#c9ac88", "#342c48")) + vent(5, 212, 5, 2, 10, 13, 5.5, 8);
      o += R(56, 209, 58, 71, c("#b9ccd2", "#36415e")) + R(55, 206, 60, 4, c("#90a7af", "#262f49"));
      for (j = 0; j < 3; j++) for (i = 0; i < 7; i++) o += R(59 + i * 7.7, 214 + j * 10.5, 6.4, 7, N ? (rnd() > 0.45 ? "#cfe3f2" : "#2b3554") : (i + j) % 3 ? "#7fa0ad" : "#94b4bf");
      o += R(114, 212, 62, 68, c("#d98f70", "#593c55")) + R(113, 209, 64, 4, c("#b26c50", "#3d2a40")) + R(168, 212, 8, 68, "#000", 'opacity=".14"') + vent(119, 217, 5, 2, 10, 12, 5.5, 8);
      o += ant(12, 203, 8) + ant(44, 203, 7) + ant(126, 209, 10) + ant(164, 209, 8);
      o += L("M72 206v-4M98 206v-4", osc, 1.2) + cart(66, 191, 38, 11, "RADIO", c("#1f5688", "#14203c"), "#7fd0ff", 9);
      o += vid(4, 21, "#ffe2a0") + vid(29, 23, "#ffcf8a") + R(0, 250, 56, 7, rr) + R(0, 257, 56, 2, c("#f4e3c2", "#ffe9b0")) + vid(60, 15, "#e6f2ff") + vid(78, 15, "#fff0cf") + vid(96, 15, "#e6f2ff") + vid(118, 24, "#ffd7b0") + vid(146, 20, "#ffbfa0");
      o += R(66, 264, 3, 9, c("#d98f70", "#a04a5c")) + C(67.5, 262.5, 1.4, pie) + R(84, 264, 3, 9, c("#e0b45a", "#4a7a70")) + C(85.5, 262.5, 1.4, pie) + R(99, 268, 9, 6, c("#c9b28c", "#4b4a5c")) + R(100.5, 269, 5, 4, c("#a9c4cf", "#7fb0e0"));
      [122, 130, 138].forEach(function (a) { o += rue(a, 268, 3, c("#e0b45a", "#d06a4a")); });
      for (i = 0; i < 8; i++) o += p("M" + (115 + i * 7.5) + " 253h7.5v4.5q-3.7 3-7.5 0z", i % 2 ? c("#fbf3e2", "#a89ab0") : c("#3c7056", "#2c5a58"));
      o += cart(2, 214, 11, 34, "", c("#7d1f2c", "#2c1428"), "#ff6f7d") + ["C", "I", "N", "E"].map(function (l, k) { return '<text x="7.5" y="' + (222 + k * 7.7) + '" ' + ltr + 'font-size="7.5" fill="' + c("#fff3d6", "#ffb3ba") + '">' + l + "</text>"; }).join("");
      o += cart(118, 242, 34, 9.5, "DISCOS", c("#26303a", "#1a1630"), "#ffb54a", 7) + cart(156, 236, 19, 10, "BAR", c("#3c7056", "#12302f"), "#7dffc0", 7.5);
      // la vereda y el reflejo del neón
      o += p("M0 278H182L210 286 0 289z", c("#cfd0cb", "#454a63")) + p("M0 289L210 286v2L0 291.5z", c("#9da2a3", "#2c3046"));
      if (N) [[20, "#ffcf8a"], [84, "#9fd4ff"], [132, "#ffb54a"], [163, "#7dffc0"]].forEach(function (r) { o += '<ellipse cx="' + r[0] + '" cy="297" rx="12" ry="5" fill="' + r[1] + '" opacity=".22"/>'; });
      for (i = 0; i < 6; i++) o += p("M" + (100 + i * 30) + " " + (311 + i * 3.4) + "l18 2 1 2.4-19-2z", c("#f3f0e6", "#a7abc4"));

      // la gente
      var per = function (a, b, s, f, g, t, l, h) { return '<g transform="translate(' + a + " " + b + ") scale(" + s + ')"><ellipse cx="1" cy="0" rx="5.5" ry="1.2" fill="#10131c" opacity=".25"/>' + (t ? R(-2.7, -9, 2.3, 9, g) + R(0.5, -9, 2.3, 9, g) + R(-3.2, -16, 6.4, 8, f, 'rx="1.6"') : R(-1.9, -4, 1.5, 4, pie) + R(0.7, -4, 1.5, 4, pie) + p("M-2.8-15q2.8-2 5.6 0L4.6-4h-9.2z", f)) + L(l, f, 1.9) + C(0, -18.7, 2.5, pie) + p("M-2.7-18.3q-.4-3.5 2.7-3.5t2.7 2.6q-2.4-.2-3-1-.4 1.4-2.4 1.9z", h) + "</g>"; };
      o += per(186, 285, 0.66, rr, 0, 0, "M2-13l4 5", "#3a2a22") + per(194, 286, 0.68, c("#3e5668", "#35435f"), osc, 1, "M-2-13l-3 5", "#6a4a2c") + per(108, 284, 0.62, c("#3c7056", "#3a5f62"), osc, 1, "M2-13l3 4", "#2a211c");
      // la tarima para mirar por encima
      var ma = c("#9b7447", "#3b3448"), mo = c("#6f5233", "#282338");
      o += L("M268 310V274L292 312V276L268 310", mo, 1.5) + p("M258 272l28 2 9 3-28-2z", ma) + L("M254 312L264 274M262 313L271 275", mo, 1.3) + L("M255 308h8M257 301h8M259 294h8M261 287h8", ma, 1.3);
      o += per(272, 274, 0.78, c("#c98a3a", "#8a6650"), 0, 0, "M2-13l5-3", "#7a5a34") + per(283, 275, 0.8, c("#56657a", "#46557a"), osc, 1, "M2-13l5-5", "#2a211c") + L("M258 272v-9l28 2 9 3v9M286 274v-9", ma, 1.3);
      // quien pinta, con su tarro
      o += per(322, 326, 1.12, c("#2a6a8c", "#3b5c86"), c("#4a4f5c", "#1c2034"), 1, "M2-14l8-4", "#8a5a2c") + R(332, 303, 3.6, 1.4, mo) + C(336.5, 303, 1.6, c("#f0c24a", "#c9a860")) + R(311, 322, 5, 5, c("#b9bcb8", "#767b96"));
      // un escarabajo
      o += '<g transform="translate(176 316)">' + '<ellipse cx="24" cy="1" rx="27" ry="2.6" fill="#10131c" opacity=".3"/>' + p("M-1-4q-1-8 8-9 5-9 17-9t17 9q8 1 8 9-1 3-4 3H2q-3 0-3-3z", c("#4f97ac", "#3b6b88")) + p("M10-13q4-6.5 12-6.7V-13zM24-19.7q9 .2 12.5 6.7H24z", c("#e3eef0", "#1e2740")) + p("M-1-4q0-7 7-7t8 8M33-3q1-8 8-8t8 7", "none", 'stroke="' + c("#3a7a8e", "#2b526e") + '" stroke-width="1.6"') + rue(7, -2, 4.6, hor) + rue(41, -2, 4.6, hor) + C(48, -8, 1.5, "#fff4cf") + (N ? p("M49-9l34-5q5 9 3 15z", "#fff4cf", 'opacity=".22"') : "") + "</g>";
      return o;
    },
    nodo: function (K, k, st) {
      // el disco: negro por escuchar, de oro el que suena, colorado el escuchado
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, r = s / 2 - 3, f = ya ? "#a52e25" : ac ? "#e2ac34" : "#1e242b", su = ya ? "#7d1f1a" : ac ? "#b98319" : "#3d4750", i, o = K.C(0, 3, r, "#10131c", 'opacity=".28"') + K.C(0, 0, r, f);
      for (i = 0; i < (ac ? 5 : 3); i++) o += K.C(0, 0, r - 2.5 - i * (ac ? 3 : 2.8), "none", 'stroke="' + su + '" stroke-width="1.1"');
      [-52, 128].forEach(function (a) { o += K.p("M0 0L" + (r - 1) * 0.94 + " " + -(r - 1) * 0.34 + "A" + (r - 1) + " " + (r - 1) + " 0 0 1 " + (r - 1) * 0.94 + " " + (r - 1) * 0.34 + "z", "#fff", 'opacity="' + (ac ? 0.4 : 0.2) + '" transform="rotate(' + a + ')"'); });
      o += K.C(0, 0, r * 0.62, ya ? "#7a1d18" : "#fbf6e8") + K.C(0, 0, r * 0.62 - 2.2, "none", 'stroke="' + (ya ? "#e9b4a8" : ac ? "#b2352a" : "#1f5688") + '" stroke-width="' + (ac ? 2 : 1.3) + '"');
      return { s: s, svg: o, color: ya ? "#fff3e4" : ac ? "#a52e25" : "#1f5688", ico: ac ? 32 : 22, dy: 0 };
    },
    via: function (K, V, N) {
      var at = V.at, J = V.linea, s, d = "", q, m, o = V.trazo(N ? "#14161f" : "#6f757a", V.hw * 2 + 7) + V.trazo(N ? "#5d6377" : "#d3d3cc", V.hw * 2 + 4) + V.trazo(N ? "#14161f" : "#8d9294", 27) + V.trazo(N ? "#262a38" : "#4b5157", 25);
      // las losas de las dos veredas
      for (s = 4; s < V.len; s += 11) d += "M" + J([at(s, -20.5), at(s, -13.5)]) + "M" + J([at(s + 5, 13.5), at(s + 5, 20.5)]);
      o += '<path d="' + d + '" stroke="' + (N ? "#3a3f52" : "#a3a6a3") + '" stroke-width="1.2" fill="none"/>';
      // la línea pintada
      for (s = 9; s < V.len - 12; s += 25) { for (m = [], q = 0; q <= 13; q += 3.25) m.push(at(s + q, 0)); o += '<path d="M' + J(m) + '" stroke="' + (N ? "#c9a55a" : "#f2c14a") + '" stroke-width="3" fill="none"/>'; }
      // un paso de cebra, cada tanto
      for (s = 118; s < V.len; s += 300) for (m = -9.5; m < 11; m += 4.75) o += '<path d="M' + J([at(s, m), at(s + 12, m)]) + '" stroke="' + (N ? "#b9bdcc" : "#f6f4ec") + '" stroke-width="2.6"/>';
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
