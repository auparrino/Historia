/*
 * Paisaje 7, el Índico cuando entra el monzón: de un lado las nubes cargadas,
 * del otro todavía el sol.  Un dhow cosido, de vela triangular, llega a la
 * costa del sur de la India; en tierra, un templo de piedra con sus pisos que
 * se achican, los cocoteros y los arrozales recién inundados.  El camino es
 * una tela estampada con flores y cada paso, un loto.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[7] = {
    borde: "M0 0H430V326Q388 338 330 331T214 332 104 328 0 335z",
    desde: 0.6,
    franja: 190,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1010), luz = "#ffcb6e", i, j, o, x, y,
        c = function (d, n) { return N ? n : d; },
        g = function (x, y, s, d) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + d + "</g>"; },
        l = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "")); };
      var pi = c("#dcae78", "#7f6b84"), piS = c("#b07e50", "#544663"), piL = c("#f3d3a0", "#a08aa0"), osc = c("#4f2f22", "#1d1a30"), rojo = c("#b8481f", "#7f4038"), ind = c("#1d5f86", "#33587f"), oro = c("#e0a02a", "#c09a52"), cre = c("#fdf2da", "#b7b0c6"), piel = c("#8a5638", "#5c4046"), ve = c(["#2f7a52", "#58a063", "#8cc06c"], ["#1d4448", "#2f6058", "#4b7f68"]), nu = c(["#5f6f86", "#76879b", "#93a3b1", "#b9c3c8"], ["#171b38", "#20264a", "#2c345e", "#3d4674"]);
      o = K.sky(N ? [[0, "#0e1430"], [0.45, "#20294f"], [0.7, "#4a4668"], [1, "#7a5f68"]] : [[0, "#bcdbe2"], [0.36, "#ecebd6"], [0.66, "#fde6b8"], [1, "#f6c080"]]);
      if (N) o += K.estrellas(rnd) + C(84, 210, 12, "#fdf1cf") + C(84, 210, 20, "#fdf1cf", 'opacity=".14"');
      else o += C(84, 212, 36, "#fff3cc", 'opacity=".5"') + C(84, 212, 19, "#fffae6");
      // el mar, claro del lado del sol y oscuro bajo la tormenta
      var fun = function (id, f, v) { return '<linearGradient id="e7-' + id + '" ' + (v ? 'x2="0" y2="1"' : "") + '><stop stop-color="' + f + '" stop-opacity="0"/><stop offset="1" stop-color="' + f + '"/></linearGradient>'; };
      o += "<defs>" + fun("mar", c("#2f6f7d", "#152b4c")) + fun("ll", nu[0]) + "</defs>" + R(0, 236, 430, 106, c("#4f9f9c", "#27456c")) + R(0, 236, 430, 7, c("#a9cfb6", "#48618c")) + R(130, 236, 220, 106, "url(#e7-mar)") + R(350, 236, 80, 70, c("#2f6f7d", "#152b4c")) + p("M0 312Q70 304 150 318V342H0z", c("#f0d29a", "#7a6478")) + l("M0 311Q70 303 150 317", c("#eefaf0", "#8fa3c4"), 1.6, 'opacity=".7"');
      // la lluvia, lejos, y las nubes del monzón
      o += p("M326 126L278 238H430V126z", "url(#e7-ll)", 'opacity="' + c(0.6, 0.8) + '"');
      for (i = 0; i < 26; i++) { x = 300 + rnd() * 134; y = 140 + rnd() * 62; o += l("M" + x.toFixed(0) + " " + y.toFixed(0) + "l-6 20", nu[3], 0.9, 'opacity=".5"'); }
      o += p("M176 0Q232 14 282 15T330 40V0z", nu[3]) + p("M236 0Q278 6 306 22T340 50V0z", nu[2]);
      [[[316, 30, 20], [336, 22, 28], [366, 18, 36], [404, 30, 46], [436, 50, 46]], [[326, 56, 18], [348, 52, 26], [380, 58, 34], [418, 78, 40]], [[326, 84, 15], [346, 84, 21], [376, 94, 28], [414, 110, 33]], [[334, 110, 13], [352, 112, 17], [378, 118, 21], [410, 132, 24], [432, 138, 24]]].forEach(function (m, k) { m.forEach(function (b) { o += C(b[0], b[1], b[2], nu[3 - k]); }); });
      o += p("M321 112Q317 126 332 130T372 137 430 148V112z", nu[0]);
      if (N) o += l("M338 132l-8 22 9-2-15 34 5 0-9 22", "#e6ebff", 1.3);
      for (i = 0; i < 40; i++) { x = i % 3 ? rnd() * 300 : 84 - 14 + rnd() * 20; y = 240 + i * 1.25; o += R(x.toFixed(0), y.toFixed(1), (5 + rnd() * 16).toFixed(0), (0.8 + i / 60).toFixed(1), i % 3 ? c("#bfe0cd", "#5c78a4") : c("#fff1c6", "#fbe6b4"), 'rx=".7" opacity="' + c(0.6, 0.5) + '"'); }

      // enfrente, una estupa blanca entre palmas
      o += p("M-4 241Q20 228 52 231T130 241z", c("#6d9a78", "#2b4560")) + R(40, 226, 30, 6, c("#f3e2c4", "#8a88aa")) + p("M43 226Q42 211 55 211T67 226z", c("#fffaf0", "#b9b9d2")) + p("M60 212.5Q67 216 67 226H58Q63 219 60 212.5z", c("#dccdb4", "#8585a8")) + R(52, 207.5, 6, 4, c("#f3e2c4", "#a3a2c0")) + p("M53 207.5L55 197 57 207.5z", oro);
      var palma = function (x, y, h, q, s) {
        var a = x + q, b = y - h, d = l("M" + x + " " + y + "Q" + (x + q * 0.15) + " " + (y - h * 0.55) + " " + a + " " + b, c("#8a6a4c", "#3b3048"), 2.6 * s) + l("M" + x + " " + y + "Q" + (x + q * 0.15) + " " + (y - h * 0.55) + " " + a + " " + b, c("#6b4e38", "#2a2238"), 2.6 * s, 'stroke-dasharray=".6 3.4" stroke-linecap="butt"');
        [[-20, -4, 0], [-17, 8, 0], [-10, 15, 0], [20, -3, 0], [17, 9, 0], [9, 16, 0], [-14, -11, 1], [13, -11, 1], [-5, -15, 2], [5, -14, 2], [-19, 2, 1], [19, 3, 1]].forEach(function (f) { var u = f[0] * s, v = f[1] * s, e = "M" + a + " " + b + "Q" + (a + u * 0.55).toFixed(1) + " " + (b + v * 0.6 - 7 * s).toFixed(1) + " " + (a + u).toFixed(1) + " " + (b + v + 3 * s).toFixed(1); d += p(e, "none", 'stroke="' + ve[f[2]] + '" stroke-width="' + 5.5 * s + '" stroke-dasharray="' + 1.5 * s + " " + 0.7 * s + '"') + l(e, ve[f[2]], 1.5 * s); });
        return d + C(a - 2 * s, b + 2 * s, 1.9 * s, c("#b98a3e", "#6b5650")) + C(a + 2 * s, b + 2.2 * s, 1.9 * s, c("#8a9a3e", "#4b6050"));
      };
      o += palma(30, 236, 22, -3, 0.5) + palma(84, 238, 20, 4, 0.5) + palma(92, 239, 15, 3, 0.42);

      // la costa
      o += p("M262 290Q276 268 306 264T430 258V300H262z", c("#9db068", "#3a5258")) + p("M232 294Q262 276 300 280T430 274V306H226z", c("#e6c184", "#6a5870"));
      o += palma(296, 272, 50, -9, 0.95) + palma(306, 270, 36, 5, 0.8);
      // el templo: el basamento, el muro con nichos, los pisos, la cúpula
      o += '<ellipse cx="366" cy="284" rx="66" ry="5" fill="#1a1420" opacity=".2"/>';
      o += R(300, 255, 42, 27, piS) + R(296, 251, 48, 5, piL) + R(296, 255, 48, 1.6, piS) + p("M308 282V262h8v20zM324 282V262h8v20z", N ? luz : osc);
      for (i = 0; i < 5; i++) o += R(298 + i * 9.6, 256, 3, 26, pi) + R(297 + i * 9.6, 256, 5, 2, piL);
      o += R(330, 276, 76, 8, pi) + R(326, 281, 84, 4, piL) + R(392, 276, 14, 5, piS) + R(333, 250, 70, 26, pi) + R(388, 250, 15, 26, piS);
      for (i = 0; i < 6; i++) o += R((335 + i * 12).toFixed(1), 250, 2.2, 26, i > 4 ? pi : piL);
      o += p("M340 276v-13q3.5-5 7 0v13zM377 276v-13q3.5-5 7 0v13z", osc) + p("M358 276v-16q5-6 10 0v16z", N ? luz : osc) + [343.5, 380.5].map(function (a) { return p("M" + (a - 1.7) + " 275l.5-6.5h2.4l.5 6.5z", oro) + C(a, 267, 1.3, oro); }).join("");
      for (i = 0; i < 8; i++) {
        var w = 74 - i * 6.7, b = 250 - i * 9.3, a = 368 - w / 2, n = 7 - Math.floor(i / 1.6);
        o += R(a + 2, (b - 9.3).toFixed(1), w - 4, 9.3, i % 2 ? pi : c("#d09c66", "#75627c")) + R((a + w * 0.78).toFixed(1), (b - 9.3).toFixed(1), (w * 0.22 - 2).toFixed(1), 9.3, piS) + R(a.toFixed(1), (b - 2.2).toFixed(1), w, 2.2, piL);
        for (j = 0; j < n; j++) { x = a + 1 + (w - 2) * (j + 0.5) / n; var m = j === (n - 1) / 2, h = (w / n) * (m ? 0.42 : 0.33); o += p("M" + (x - h).toFixed(1) + " " + (b - 2.2).toFixed(1) + "v-3q" + h.toFixed(1) + " -" + (m ? 6 : 4) + " " + (2 * h).toFixed(1) + " 0v3z", j > n * 0.75 ? piS : m ? c("#e9b978", "#96809a") : piL) + R((x - 0.8).toFixed(1), (b - 5).toFixed(1), 1.6, 2.8, N && (i + j) % 3 === 0 ? luz : j % 2 ? rojo : ind); }
      }
      o += R(357, 171, 22, 5, pi) + p("M355 172Q352 160 361 156T375 156 381 172z", piL) + p("M371 154.5Q384 158 381 172H374Q377 162 371 154.5z", piS) + p("M364 171v-6q4-5 8 0v6z", rojo) + l("M356 171.5H380", piS, 1.2) + p("M366 155q-1.5-3 .8-4.5L368 145l1.2 5.5q2.3 1.5.8 4.5z", oro);
      // el mástil dorado y las lámparas
      o += R(317.3, 226, 1.4, 26, oro) + p("M318.7 227h8l-2.5 3 2.5 3h-8z", rojo);
      if (N) [[312, 272], [328, 272], [363, 270], [338, 279], [398, 279]].forEach(function (f) { o += C(f[0], f[1], 9, luz, 'opacity=".24"') + C(f[0], f[1], 1.5, "#fff0c4"); });
      o += palma(416, 284, 66, 4, 1.15) + palma(425, 286, 42, -3, 0.9);

      // los barcos: uno lejos, el otro entrando
      var dhow = function (x, y, s, det) {
        return g(x, y, s, '<ellipse cx="0" cy="1" rx="52" ry="3.5" fill="#0a2430" opacity=".28"/>' + l("M8-8L15-66", c("#6b4528", "#33273f"), 2.6) + (det ? l("M15-64L-44-16M15-64L36-10", c("#7a5c40", "#3b3450"), 0.7) : "") +
          p("M49-19L-33-95Q-46-52-35-21 4-13 49-19z", cre) + p("M49-19L-33-95Q-41-64-38.5-40-2-30 49-19z", "#fff", 'opacity="' + c(0.45, 0.12) + '"') + l("M28.5-38Q4-32-12-18M7-58Q-12-44-25-19.5M-14-77Q-28-58-36-32", c("#d9c49c", "#8b84a4"), 0.9) + l("M53-15L-36-98", c("#7c5233", "#3b2d44"), 2.3) +
          (det ? g(-30, -13, 0.95, gente(0, 0, 1, rojo, cre, 1)) + g(-8, -9, 0.95, gente(0, 0, 1, ind, oro, 0)) + R(-22, -14, 9, 6, c("#d9b070", "#7f6b70")) + R(14, -13, 12, 6, c("#c99a5c", "#75616a")) + R(18, -17, 8, 5, c("#e3c48c", "#8a7680")) : "") +
          p("M-50-23L-38-22Q-34-12-10-9T36-11L66-22Q56-4 34 2H-28Q-44-2-50-23z", c("#8a5230", "#4b3548")) + p("M-50-23L-38-22Q-34-12-10-9T36-11L66-22 62-17Q40-6 10-4.5T-36-10Q-42-13-48.5-19z", c("#c78a50", "#7b5f6c")) + (det ? l("M-42-9Q-20 0 10-1T56-12", c("#f3dcae", "#a594a0"), 1, 'stroke-dasharray="1.5 2"') + l("M-36-3Q-10 3 20 2T46-4", c("#f3dcae", "#a594a0"), 1, 'stroke-dasharray="1.5 2"') + l("M-50-22l-1 22", c("#6b4528", "#33273f"), 2.2) + l("M-54 5q20 4 44 1M0 7q26 2 62-4", "#fff", 1.2, 'opacity="' + c(0.7, 0.35) + '"') : ""));
      };
      var gente = function (x, y, s, a, b, m) {
        return g(x, y, s, l("M-1.4-5L-1.8 0M1.4-5L1.8 0", piel, 1.5) + p("M-2.6-9L-2.3-12.5Q0-14 2.3-12.5L2.6-9z", piel) + p("M-2.7-9.5H2.7L3.2-3.5H-3.2z", a) + C(0.2, -15.5, 2.1, piel) + p("M-2.3-16q.3-3 2.7-2.8 2.4.3 2.2 2.8z", b) + (m ? l("M2-11.5L6-9", piel, 1.3) : ""));
      };
      o += dhow(142, 249, 0.3) + dhow(204, 288, 0.98, 1);
      if (N) o += C(160, 262, 11, luz, 'opacity=".26"') + C(160, 262, 1.8, "#fff0c4") + R(152, 292, 16, 1.3, luz, 'rx=".6" opacity=".5"');

      // los arrozales: parcelas inundadas, bordes de pasto, plantines
      o += p("M118 342Q150 306 226 300T430 292V342z", c("#8fae5a", "#35504f"));
      [["M226 305L318 300 306 311 192 316z", 6, 200, 306, 104], ["M330 299L430 296V308L320 310z", 5, 330, 299, 96], ["M184 319L302 314 286 330 142 335z", 6, 166, 320, 126], ["M316 313L430 311V328L302 330z", 6, 314, 315, 112], ["M140 338L430 332V344H130z", 1, 150, 340, 1]].forEach(function (q, k) {
        o += p(q[0], k % 2 ? c("#a9c9b4", "#4a5f80") : c("#cfe0c0", "#5b6888")) + p(q[0], "#fff", 'opacity="' + c(0.18, 0.05) + '"');
        for (i = 0; i < q[1] * 2; i++) for (j = 0; j < 13; j++) { x = q[2] + 14 + (j + (i % 2) / 2) * (q[4] - 24) / 13 - i * 1.8; y = q[3] + 3 + i * (k > 1 ? 1.1 : 0.75); if (i % 2 === 0 && !(k === 2 && j < 6)) o += l("M" + x.toFixed(1) + " " + y.toFixed(1) + "l-1.2-2.6m1.2 2.6l1.2-2.8", ve[(i / 2 + j) % 2 + 1], 0.8); }
      });
      // quienes trasplantan, y el arado con sus búfalos
      var planta = function (x, y, s, a, b) { return g(x, y, s, l("M-3-6L-3.5 0M0-6L.5 0", piel, 1.6) + p("M-5-3.5Q-6-11-1-12L2-10.5 2.5-3z", a) + p("M-4-10.5Q0-14.5 6-10.5L5-8Q0-10-3-7.5z", b) + l("M5-9.5L7-3", piel, 1.4) + C(7.8, -10.3, 2.1, piel) + C(6.8, -12, 1.5, c("#241812", "#15121f")) + l("M7-3l1.5-2.5M7-3l-.5-3", ve[2], 1)); };
      o += planta(272, 310, 0.95, rojo, oro) + planta(290, 309, 0.95, ind, cre) + planta(346, 307, 0.9, oro, rojo) + planta(384, 325, 1.15, c("#8a3a5c", "#64385a"), cre) + planta(408, 323, 1.15, ind, oro);
      var bufalo = function (x, y) { return g(x, y, 1, l("M-8-6V0M-5-6V0M5-6V0M8-6V0", c("#3d3a40", "#25233a"), 1.9) + p("M-11-11Q-11-15-5-14.5L6-15Q10-15.5 12-13L17-12.5 18-9.5 13-8.5Q10-5 5-5.5H-7Q-11-6-11-11z", c("#57525a", "#3a3652")) + l("M12-13.5Q9-18 4.5-17.5M14-13.5Q14-18 10-19.5", c("#cfc4b4", "#8c86a0"), 1.3) + l("M-11-11q-2 3-1.5 6", c("#3d3a40", "#25233a"), 1)); };
      o += bufalo(246, 323) + bufalo(235, 328) + l("M238 313L212 322l-6 5M212 322l-3-9", c("#7c5233", "#3b2d44"), 1.5) + gente(203, 329, 1.1, cre, rojo, 1);
      return o;
    },

    // un loto: la hoja debajo, dos vueltas de pétalos y el centro
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2, n = ac ? 12 : 10,
        q = ya ? ["#8f2f3a", "#c2455a", "#e58a94", "#a32f42"] : ac ? ["#b8481f", "#ec8f2f", "#ffc65c", "#fff6dc"] : ["#b98a92", "#f6d8d6", "#fff6f0", "#fffdf8"],
        pet = function (r0, r1, w, f, b, g0) { return K.rueda(1, n, function (a) { return K.p("M0 " + r0 + "C" + w + " " + (r0 + (r1 - r0) * 0.3) + " " + w * 0.9 + " " + (r1 - (r1 - r0) * 0.25) + " 0 " + r1 + "C" + -w * 0.9 + " " + (r1 - (r1 - r0) * 0.25) + " " + -w + " " + (r0 + (r1 - r0) * 0.3) + " 0 " + r0 + "z", f, 'stroke="' + b + '" stroke-width="1.4" stroke-linejoin="round" transform="rotate(' + (a * 57.3 + g0).toFixed(1) + ')"'); }); };
      var o = K.C(0, 4, h - 2, "#1c0f06", 'opacity=".24"') + K.C(0, 0, h - 5, ya ? "#1f5a3c" : "#2f7a52") + pet(h * 0.25, h + 1, h * 0.34, q[1], q[0], 180 / n) + pet(h * 0.25, h - 4, h * 0.3, q[2], q[0], 0) +
        K.C(0, 0, h * 0.58, q[3], 'stroke="' + q[0] + '" stroke-width="1.6"') + K.C(0, 0, h * 0.58 - 3, "none", 'stroke="' + (ya ? "#ffd9a0" : "#e0a02a") + '" stroke-width="1.8" stroke-linecap="round" stroke-dasharray=".1 3.7"');
      return { s: s, svg: o, color: ya ? "#fff6e6" : ac ? "#9c3a16" : "#1d5f86", ico: ac ? 34 : 23, dy: 0 };
    },

    // la tela: fondo de índigo, una guía que ondula, flores rojas y amarillas
    via: function (K, V, N) {
      var at = V.at, hw = V.hw, ind = N ? "#1f4468" : "#1b527c", cr = N ? "#c9bda8" : "#fbf0d8", ro = N ? "#964028" : "#bf4a22", am = N ? "#b98a3a" : "#e8ab3a", ve = N ? "#5b8a68" : "#7fb47e", P = 46, a = [], s, i, k, o, q, h = "", F = "",
        u = function (s) { return Math.sin(s / P * 2 * Math.PI) * 6; },
        fila = function (v, f, w, x) { for (a = [], s = 0; s <= V.len; s += 9) a.push(at(s, v)); return '<path d="M' + V.linea(a) + '" fill="none" stroke="' + f + '" stroke-width="' + w + '" ' + (x || "") + "/>"; };
      o = V.trazo(N ? "#4a1e16" : "#6b2412", hw * 2 + 4) + V.trazo(ro, hw * 2 + 1) + V.trazo(cr, hw * 2 - 9) + V.trazo(ind, hw * 2 - 11.5);
      [-1, 1].forEach(function (z) { o += fila(z * 17.1, cr, 3, 'stroke-linecap="round" stroke-dasharray=".1 6.5"'); });
      for (s = 0; s <= V.len; s += 4) a.push(at(s, u(s)));
      for (a = [], s = 0; s <= V.len; s += 4) a.push(at(s, u(s)));
      o += '<path d="M' + V.linea(a) + '" fill="none" stroke="' + ve + '" stroke-width="1.8"/>';
      for (s = P / 4, i = 0; s < V.len - 6; s += P / 2, i++) {
        k = i % 2 ? 1 : -1;
        // la flor, en el hueco de cada vuelta, con su tallo y dos hojas
        q = at(s, k * 4.6).map(function (v) { return v.toFixed(1); });
        h += "M" + V.linea([at(s - 11, u(s - 11)), at(s - 5, k * 1.5), at(s, k * 4)]);
        F += '<g transform="translate(' + q[0] + " " + q[1] + ')"><circle r="3.9" fill="none" stroke="' + (i % 2 ? cr : am) + '" stroke-width="4.4" stroke-linecap="round" stroke-dasharray=".1 4"/><circle r="2.7" fill="' + ro + '"/><circle r="1" fill="' + (i % 2 ? am : cr) + '"/></g>';
        [[s + 9, u(s + 9), 5], [s + 14.5, u(s + 14.5), -5]].forEach(function (b) { F += '<path d="M' + V.linea([at(b[0], b[1]), at(b[0] + 2, b[1] + b[2] * 0.75), at(b[0] + 6, b[1] + b[2] * 1.1), at(b[0] + 4.5, b[1] + b[2] * 0.3)]) + 'z" fill="' + ve + '" stroke="' + ve + '" stroke-width="1" stroke-linejoin="round"/>'; });
      }
      return o + '<path d="' + h + '" fill="none" stroke="' + ve + '" stroke-width="1.5"/>' + F;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
