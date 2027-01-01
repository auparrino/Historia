/*
 * Paisaje 20, Buenos Aires del siglo XX: al fondo, la avenida con el Obelisco
 * y los colectivos; adelante, la Plaza de Mayo con la Pirámide, los pañuelos
 * pintados en el piso y las Madres dando la vuelta, mientras llega una columna
 * con bombos.  Jacarandás en flor.  El camino es la vereda de vainillas y cada
 * paso, una chapa de colectivo fileteada.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[20] = {
    borde: "M0 0H430V335q-50 5-112 2t-122 1-110-4T0 336z",
    desde: 0.5,
    franja: 196,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1936), i, j, o, x, y, luz = "#ffd98a",
        c = function (d, n) { return N ? n : d; },
        f1 = function (v) { return v.toFixed(1); },
        L = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "")); },
        osc = c("#3a3a44", "#14132a"), bla = c("#fffdf8", "#dcd9ee");
      o = K.sky(N ? [[0, "#12122e"], [0.42, "#2a2656"], [0.62, "#59407a"], [0.76, "#b0657a"], [1, "#b0657a"]] : [[0, "#c9dcf0"], [0.4, "#e4e6f4"], [0.62, "#f6ebe6"], [0.76, "#fbdcc8"], [1, "#fbdcc8"]]);
      if (N) o += K.estrellas(rnd) + C(398, 84, 9, "#fdf3d6");
      // los edificios de la avenida
      var edif = function (a, t, w, f, s, e) {
        var q = R(a, t, w, 272 - t, f) + R(a + w * 0.78, t, w * 0.22, 272 - t, s) + R(a - 1.5, t - 3, w + 3, 3.5, s), k, b, n = Math.floor((w * 0.78 - 3) / 7);
        for (b = 0; b < (256 - t) / 9 - 0.5; b++) for (k = 0; k < n; k++) q += R(f1(a + 3 + k * 7), t + 4 + b * 9, 4, 5.2, N ? (rnd() > 0.5 ? luz : "#262348") : "#8093ad") + (e && k % 2 ? R(f1(a + 2 + k * 7), t + 8.5 + b * 9, 6, 1.4, s) : "");
        return q + R(a + 2, 262, w * 0.78 - 4, 10, N ? "#ffc98a" : "#56606e");
      };
      var cup = function (a, t, w) { return R(a - w / 2, t - 7, w, 7, c("#f3e9da", "#67598a")) + p("M" + (a - w / 2) + " " + (t - 7) + "q0-" + w * 0.9 + " " + w / 2 + "-" + w + "q" + w / 2 + " " + w * 0.1 + " " + w / 2 + " " + w + "z", c("#7fa9a8", "#3f6178")) + p("M" + a + " " + (t - 7 - w) + "q" + w / 2 + " " + w * 0.1 + " " + w / 2 + " " + w + "h-" + w * 0.25 + "z", c("#5f8a8c", "#2e4a62")) + R(a - 0.6, t - 15 - w, 1.2, 8, c("#5f8a8c", "#2e4a62")); };
      [[0, 212, 30, 0], [70, 206, 24, 1], [132, 216, 26, 0], [176, 208, 26, 1], [226, 218, 28, 0], [292, 212, 30, 1]].forEach(function (b) { o += R(b[0], b[1], b[2], 60, c(b[3] ? "#d3d3e6" : "#dcd9e6", b[3] ? "#473a6e" : "#51417a")); });
      o += edif(-4, 222, 38, c("#f0e0cb", "#574a7a"), c("#d8c4ac", "#40365f"), 1) + edif(36, 217, 34, c("#e3dfea", "#4d4678"), c("#c6c0d4", "#39325c")) + cup(50, 215, 15) + edif(72, 226, 40, c("#f2d2bf", "#67476f"), c("#dbb39e", "#4b3357"), 1) + edif(114, 214, 32, c("#ece6dc", "#544a7c"), c("#cfc7bb", "#3d355f"), 1) + edif(148, 228, 36, c("#dfe4ee", "#484476"), c("#c0c8d8", "#343158")) + edif(186, 222, 34, c("#f4e6cf", "#5b4d7c"), c("#dac8ad", "#433863"), 1) + cup(200, 220, 13) + edif(222, 226, 34, c("#e9d3c8", "#624a73"), c("#cdb3a6", "#47345a"));
      o += edif(300, 224, 32, c("#e6e1ea", "#4d4678"), c("#c9c3d4", "#39325c"), 1) + edif(376, 214, 30, c("#f3dcc6", "#5f4a76"), c("#dabfa6", "#45355c"), 1) + edif(404, 200, 34, c("#e4e6ef", "#4a4678"), c("#c5c8d8", "#37325c")) + cup(419, 198, 15);
      // carteles de la avenida, prendidos de noche
      [[78, 214, 26, 9, "#2a6aa0", "#7fc4ff"], [152, 217, 22, 8, "#a13c5c", "#ff8fb4"], [302, 213, 24, 8, "#d6a034", "#ffd27a"]].forEach(function (k) { o += (N ? R(k[0] - 4, k[1] - 4, k[2] + 8, k[3] + 8, k[5], 'rx="6" opacity=".22"') : "") + R(k[0], k[1], k[2], k[3], c(k[4], "#1d1a3c"), 'rx="1"') + L("M" + (k[0] + 4) + " " + (k[1] + k[3] * 0.38) + "h" + (k[2] - 8) + "M" + (k[0] + 4) + " " + (k[1] + k[3] * 0.72) + "h" + (k[2] - 13), c("#fff6e4", k[5]), 1.3) + R(k[0] + 3, k[1] + k[3], 1, 4, osc) + R(k[0] + k[2] - 4, k[1] + k[3], 1, 4, osc); });
      // el Obelisco
      o += p("M343.5 268L347.6 106 353 92 358.4 106 362.5 268z", c("#fbf7ee", "#efe3d2")) + p("M355 268L354.6 106 353 92 358.4 106 362.5 268z", c("#d8d0c6", "#a892a8")) + R(350, 109, 1.8, 2.6, osc) + R(355.6, 109, 1.4, 2.6, osc) + R(351, 262, 4, 6, osc) + p("M338 268h30l3 4h-36z", c("#e6ded0", "#8d7c98"));
      // la calzada, con los colectivos
      o += R(0, 270, 430, 22, c("#8e90a2", "#2a2748")) + R(0, 269, 430, 2.5, c("#d9d5dc", "#544c78"));
      for (i = 0; i < 12; i++) o += R(i * 38 + 4, 284, 16, 1.4, c("#f5f2ec", "#8f88b6"));
      var cole = function (a, b, s, f, g, t) {
        var q = '<g transform="translate(' + a + " " + b + ") scale(" + s + ' 1)"><g>' + p("M-2 0h66v2H-2z", "#000", 'opacity=".22"'), k;
        q += p("M0-2V-17q0-5 6-5H44q5 0 6.5 5L52-11l8 1.5q3 .5 3 4V-2z", f) + p("M0-15V-17q0-5 6-5H44q5 0 6.5 5l.6 2z", g) + p("M0-8.5H62.5l.5 2H0z", g) + L("M4-7.5q4-2.5 7 0t7 0 7 0 7 0 7 0 7 0", c("#fff2cf", "#d9c49a"), 0.8);
        for (k = 0; k < 5; k++) q += R(3 + k * 7.4, -17, 6, 6, N ? luz : "#4b5b70", 'rx="1"') + (k % 2 ? "" : C(6 + k * 7.4, -12.8, 1.5, c("#d9a688", "#6d4a4c")) + R(4.3 + k * 7.4, -11.7, 3.4, 1.2, osc));
        return q + p("M42-17h5.5l2.5 6H42z", N ? "#ffe9b8" : "#a9c3d6") + R(39.5, -16, 1.8, 13, osc) + R(40, -21.5, 8, 3.2, c("#fff8e6", "#ffe6a8"), 'rx=".8"') + '<text x="44" y="-18.9" font-family="Helvetica,Arial,sans-serif" font-size="3.2" font-weight="700" text-anchor="middle" fill="#2a2030">' + t + "</text>" + [13, 53].map(function (w) { return C(w, -1.5, 4, "#1a1a22") + C(w, -1.5, 1.7, c("#d9dbe2", "#8f8cab")); }).join("") + C(62.5, -6, 1.5, "#fff3cc") + (N ? p("M63-7l24-2v9l-24-3z", "#fff3cc", 'opacity=".25"') : "") + "</g></g>";
      };
      o += cole(283, 281, 1, c("#2a6aa0", "#234a7c"), c("#f6f0e2", "#a9a2c0"), "60") + cole(150, 283, 1, c("#b2343a", "#7a2c46"), c("#f0c860", "#a88a5c"), "29") + cole(372, 283, 1, c("#3f7350", "#2c5350"), c("#f6f0e2", "#a9a2c0"), "152");
      // la plaza: baldosa colorada, cantero y pasto
      o += R(0, 291, 430, 52, c("#d9a58c", "#4c3a5c")) + R(0, 290, 430, 3, c("#efe6dc", "#6f6390"));
      for (i = 0; i < 5; i++) o += R(0, 296 + i * i * 2.2, 430, 0.8, c("#c58c72", "#3b2d4c"));
      for (i = -9; i < 10; i++) o += p("M" + (262 + i * 22) + " 293L" + (262 + i * 46) + " 342", "none", 'stroke="' + c("#c58c72", "#3b2d4c") + '" stroke-width=".8"');
      o += '<ellipse cx="258" cy="311" rx="132" ry="20" fill="' + c("#e9c3ae", "#5d4a6c") + '"/>' + '<ellipse cx="258" cy="307" rx="52" ry="6" fill="' + c("#d9a58c", "#4c3a5c") + '"/>';
      // los pañuelos pintados alrededor de la Pirámide
      [[150, 315, 0.85], [172, 321, 0.95], [200, 324, 1], [230, 325.5, 1.05], [261, 326, 1.05], [292, 324.5, 1], [320, 321, 0.95], [154, 303, 0.7], [330, 300.5, 0.65]].forEach(function (k) {
        o += '<g transform="translate(' + k[0] + " " + k[1] + ") scale(" + k[2] + " " + k[2] * 0.68 + ')">' + p("M0-9.5C8-9.5 9.5-2 9 5.5 6.5 8.5 3.5 7.5 1.8 6L6.5 11.5 2.5 10.5 0 7.5-2.5 10.5-6.5 11.5-1.8 6C-3.5 7.5-6.5 8.5-9 5.5-9.5-2-8-9.5 0-9.5z", c("#fffefb", "#e6e2f4")) + p("M0-4.5C4-4.5 5-1 4.6 2 3.5 4.5 1.5 5 0 5S-3.5 4.5-4.6 2C-5-1-4-4.5 0-4.5z", c("#e0b09a", "#5d4a6c")) + "</g>";
      });
      // la Pirámide de Mayo, con su reja y la figura de la Libertad
      var pb = c("#fdfaf3", "#e9e0ea"), ps = c("#d3ccc4", "#9a8cab");
      o += '<g transform="translate(-4 -9)">' + R(241, 309, 42, 6, pb) + R(270, 309, 13, 6, ps) + R(245, 304, 34, 5, pb) + R(269, 304, 10, 5, ps) + R(249, 284, 26, 20, pb) + R(267, 284, 8, 20, ps) + R(247, 282, 30, 3, ps) + R(252, 288, 12, 11, c("#e9e3da", "#b6a9c4")) + C(258, 293.5, 3.4, c("#e0b54a", "#c9a05a")) + p("M252.5 282L257 238H267L271.5 282z", pb) + p("M263.8 282L263.4 238H267L271.5 282z", ps) + R(255, 235.5, 14, 3, ps);
      o += p("M258.5 235.5q-.6-9 1-13 2-2.5 4.6 0 2 5 1.4 13z", pb) + p("M262.4 235.5v-14l1.7 1q2 5 1.4 13z", ps) + C(261.9, 218.6, 2.2, pb) + L("M259.6 225l-4.4 3", pb, 1.5) + L("M265.8 235.5L267.4 214", ps, 1) + '<ellipse cx="256" cy="230.5" rx="2" ry="3.2" fill="' + ps + '"/>';
      for (i = 0; i < 17; i++) o += R(237 + i * 3.1, 308, 0.8, 9, osc);
      o += R(236.5, 309.5, 51, 0.9, osc) + "</g>";
      // la gente
      var piel = c("#c9977a", "#7d6072"), per = function (a, b, s, f, g, t, l, h, pa) {
        return '<g transform="translate(' + a + " " + b + ") scale(" + s + ')"><ellipse cx="1" cy="0" rx="5.5" ry="1.2" fill="#1a1428" opacity=".28"/>' + (t ? R(-2.7, -9, 2.3, 9, g) + R(0.5, -9, 2.3, 9, g) + R(-3.3, -16, 6.6, 8, f, 'rx="1.6"') : R(-2, -4, 1.6, 4, piel) + R(0.6, -4, 1.6, 4, piel) + p("M-3-15q3-2 6 0L4.4-3.5h-8.8z", f)) + L(l, f, 2) + C(0, -18.7, 2.5, piel) +
          (pa ? p("M-3.2-15.4q-.6-7 3.2-7 3.4 0 3.1 3.3-2.2-1.2-3 .5-.3 1.7 1 2.6l-1 1zM.3-16.6l2.6.2-.2 2.4z", bla) + p("M.3-18.4q.4-2 2.6-1.4l-.2-1.2q-2.7-.4-2.8 2.2z", osc) : p("M-2.7-18.3q-.4-3.5 2.7-3.5t2.7 2.6q-2.4-.2-3-1-.4 1.4-2.4 1.9z", h)) + "</g>";
      };
      // las Madres, en ronda
      [[178, 311, "#5d6f8c", "M2-13l3 5"], [199, 315, "#7a5a6c", "M2-13l5-2"], [222, 317, "#6c7d62", "M-2-13l-3 5"], [296, 316, "#4f6a80", "M-2-13l-4 4"], [316, 311, "#85566a", "M2-13l3 5"]].forEach(function (k, n) { o += per(k[0], k[1], 0.98, c(k[2], ["#4f5c8a", "#6c5680", "#566e70", "#765e6c", "#465a86", "#70507c"][n]), 0, 0, k[3], 0, 1); });
      o += R(204.5, 297, 6, 8, bla, 'rx=".5"') + C(207.5, 300, 1.5, osc) + p("M205.5 304q2-3.5 4 0z", osc);
      // la columna que llega con bombos y banderas
      o += L("M352 296L350 330M414 294L416 330", c("#8a6a46", "#4a3a50"), 1.4) + p("M352 296q30 7 62-2l.6 12q-32 9-63.2 2z", c("#8fc4ea", "#5f86b8")) + p("M351.7 300q31 7 62.7-2l.2 4q-32 9-63.1 2z", bla);
      for (i = 0; i < 9; i++) o += per(346 + i * 10 + rnd() * 3, 322 + (i % 2) * 2, 0.86, c(["#c8643c", "#e6e0d4", "#4f7a9c", "#d6a034", "#7d5a86"][i % 5], ["#7a4650", "#8c86a4", "#3b527c", "#8f7450", "#543f6c"][i % 5]), osc, 1, i % 3 ? "M-2-13l-3 5M2-13l3 5" : "M2-14l4-7", ["#2f2420", "#5a3d28", "#1f1c22"][i % 3]);
      var bombo = function (a, b, s, f, h) { return per(a, b, s, f, c("#3f5876", "#25304e"), 1, "M2-14l5-6", h) + '<g transform="translate(' + (a - 5 * s) + " " + (b - 11 * s) + ") scale(" + s + ')">' + '<ellipse cx="2.5" cy="0" rx="6" ry="7.4" fill="' + c("#2a6aa0", "#284a7c") + '"/><ellipse cx="0" cy="0" rx="5.6" ry="7.2" fill="' + c("#fbf4e4", "#cfc8dc") + '" stroke="' + c("#a13c5c", "#7c3556") + '" stroke-width="1.3"/>' + L("M12-9L4-3", osc, 1.1) + C(3.6, -2.6, 1.5, c("#e6dccb", "#a99fb8")) + "</g>"; };
      o += bombo(346, 332, 1.12, c("#fffaf0", "#b3acc6"), "#2f2420") + bombo(374, 335, 1.18, c("#d9573f", "#84445a"), "#1f1c22") + bombo(404, 334, 1.16, c("#6fa8d6", "#4d6c9c"), "#5a3d28");
      // las palomas
      [[134, 319], [126, 323], [118, 316]].forEach(function (k) { o += p("M" + k[0] + " " + k[1] + "q-4 0-6-2.5 4 .5 5-1.5 2-1.5 3.5-.5l1-1.8 1.6.3q.4 3-1.6 4.8z", c("#7d8496", "#6a6690")); });
      // los jacarandás: el tronco oscuro, la copa violeta y la alfombra de flores
      var ja = function (a, b, r, n) {
        var q = L("M" + a + " " + b + "q2-" + r * 0.7 + " 0-" + r * 1.1 + "M" + (a + 0.5) + " " + (b - r * 0.8) + "q" + r * 0.2 + "-" + r * 0.5 + " " + r * 0.6 + "-" + r * 0.8 + "M" + a + " " + (b - r) + "q-" + r * 0.1 + "-" + r * 0.4 + "-" + r * 0.55 + "-" + r * 0.6, c("#5a4650", "#1c1634"), r * 0.13), t = [c("#7f5fc0", "#43307c"), c("#9a7cd8", "#5e469e"), c("#b79bea", "#7d62be"), c("#d6c2f7", "#a58cdc")], k, g, d;
        for (k = 0; k < n; k++) { g = rnd() * 6.283; d = Math.sqrt(rnd()); var l = Math.min(3, Math.floor(k / n * 3.8)); q += '<ellipse cx="' + f1(a + Math.cos(g) * d * r * 1.1 - l * 0.8) + '" cy="' + f1(b - r * 1.75 + Math.sin(g) * d * r * 0.52 - l * r * 0.08) + '" rx="' + f1(r * (0.34 - l * 0.085)) + '" ry="' + f1(r * (0.24 - l * 0.06)) + '" fill="' + t[l] + '"/>'; }
        for (k = 0; k < r; k++) q += R(f1(a + (rnd() - 0.5) * r * 2.4), f1(b - 1 + rnd() * r * 0.24), 2.2, 1.2, t[1 + k % 2], 'rx=".6"');
        return q;
      };
      o += ja(112, 300, 24, 46) + ja(20, 304, 34, 60) + ja(420, 303, 30, 56);
      return o;
    },
    nodo: function (K, k, st) {
      // la chapa: el filete, con sus volutas y sus hojas de acanto
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, e = s / 66, f = ya ? "#8a2f4d" : ac ? "#2a6aa0" : "#f8efdc", b = ya ? "#5a1a30" : ac ? "#153c60" : "#2a6aa0", g = ya ? "#e8b95a" : ac ? "#ffd06a" : "#d6a034", h = ya ? "#f4a9bd" : ac ? "#ff9fb8" : "#a13c5c", o,
        fo = "M0-28Q7-30 11-25 20-27 24-20 30-15 27-8 31 0 27 8 30 15 24 20 20 27 11 25 7 30 0 28-7 30-11 25-20 27-24 20-30 15-27 8-31 0-27-8-30-15-24-20-20-27-11-25-7-30 0-28z", vo = "M-4-24.5Q-14-26-19.5-19-24-12-19-10.5-15-10.5-16-14.5-19-15-18.5-12.5M-21-7.5Q-25-3-24.5 0";
      o = '<g transform="scale(' + e.toFixed(3) + ')">' + K.p(fo, "#1a1428", 'opacity=".28" transform="translate(0 3)"') + K.p(fo, b) + K.p(fo, f, 'transform="scale(.925)"');
      [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(function (m) { o += '<g transform="scale(' + m.join(" ") + ')">' + K.p(vo, "none", 'stroke="' + g + '" stroke-width="2" stroke-linecap="round"') + K.p("M-10-24.5q-1 4-5 4.5 1-3.5 5-4.5zM-22.5-5q3.5 0 4 3.5-3.5 0-4-3.5z", h) + "</g>"; });
      o += K.C(0, 0, 15.5, ya ? "#6d2039" : "#fffaf0", 'stroke="' + g + '" stroke-width="1.6"') + "</g>";
      return { s: s, svg: o, color: ya ? "#ffeccb" : ac ? "#8a2f4d" : "#1f5688", ico: ac ? 32 : 23, dy: 0 };
    },
    via: function (K, V, N) {
      var at = V.at, J = V.linea, rnd = K.azar(1947), s, m, u, k = 0, q, d = "", e = "", w = "", o = V.trazo(N ? "#4b4760" : "#a7a4a6", V.hw * 2 + 8) + V.trazo(N ? "#2c2940" : "#7d7a7e", V.hw * 2 + 1) + V.trazo(N ? "#8a7c6a" : "#f0dfae", V.hw * 2 - 1);
      // tres vainillas por hilera, con los bastones cruzados de una a otra; algunas más gastadas
      for (s = 0; s < V.len - 13; s += 12.4, k++) {
        d += "M" + J([at(s, -18.5), at(s, 18.5)]);
        for (m = 0; m < 3; m++) {
          q = -18.5 + m * 12.4;
          if (rnd() > 0.74) w += "M" + J([at(s, q), at(s, q + 12.4), at(s + 12.4, q + 12.4), at(s + 12.4, q)]) + "z";
          for (u = 1; u < 4; u++) e += "M" + ((k + m) % 2 ? J([at(s + 2, q + u * 3.1), at(s + 10.4, q + u * 3.1)]) : J([at(s + u * 3.1, q + 2), at(s + u * 3.1, q + 10.4)]));
        }
      }
      o += '<path d="' + w + '" fill="' + (N ? "#7a6c5e" : "#e3cb92") + '"/><path d="' + e + '" stroke="' + (N ? "#6a5d52" : "#cdb277") + '" stroke-width="1.4" stroke-linecap="round" fill="none"/>';
      [-6.2, 6.2].forEach(function (u) { for (m = [], s = 0; s <= V.len; s += 6) m.push(at(s, u)); d += "M" + J(m); });
      o += '<path d="' + d + '" stroke="' + (N ? "#4f463f" : "#a8935f") + '" stroke-width="1" fill="none"/>';
      // el cordón de granito, con sus juntas
      for (d = "", s = 10; s < V.len; s += 31) d += "M" + J([at(s, -23), at(s, -19.5)]) + "M" + J([at(s, 19.5), at(s, 23)]);
      o += '<path d="' + d + '" stroke="' + (N ? "#2c2940" : "#7d7a7e") + '" stroke-width="1.4"/>';
      // las flores que cayeron
      for (s = 30; s < V.len; s += 16 + rnd() * 30) { q = at(s, (rnd() - 0.5) * 42); o += '<path transform="translate(' + q[0].toFixed(1) + " " + q[1].toFixed(1) + ") rotate(" + (rnd() * 360).toFixed(0) + ')" d="M0 4.5L-1.5-1Q-4-3-2-4.5 0-3.5 0-5 2-5 2.3-3.6 4-2.5 1.5-1z" fill="' + (N ? "#8468c4" : ["#8a66cc", "#a586e0"][k++ % 2]) + '"/>'; }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
