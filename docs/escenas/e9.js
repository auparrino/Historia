/*
 * Paisaje 9, las cúpulas: una ciudad de ladrillo al amanecer, entre la sierra
 * y el desierto.  La cúpula turquesa y el gran arco, las torres que bajan el
 * viento a las casas, las bóvedas de barro del mercado; afuera, la fila de
 * pozos del qanat que trae el agua y una caravana que llega; adelante, un
 * patio con su fuente.  El camino es de azulejos de estrella y cruz, y cada
 * paso, un plato de cerámica vidriada.
 */
(function (root) {
  "use strict";
  // una estrella de n puntas: radio de afuera, radio de adentro, giro
  function estrella(r, q, n, g) {
    for (var d = "", i = 0; i < n * 2; i++) {
      var a = (i / n) * Math.PI + (g || 0), m = i % 2 ? q : r;
      d += (i ? "L" : "M") + (Math.cos(a) * m).toFixed(1) + " " + (Math.sin(a) * m).toFixed(1);
    }
    return d + "z";
  }
  (root.ESCENAS = root.ESCENAS || {})[9] = {
    borde: "M0 0H430V334q-70 6-140-1T140 334 0 330z",
    desde: 0.46,
    franja: 186,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(762), luz = "#ffcf72", i, o, x, y,
        c = function (d, n) { return N ? n : d; },
        la = c("#dca06c", "#6a5068"), laL = c("#f2c898", "#8a6c7e"), laS = c("#b3754a", "#473852"), osc = c("#5c3320", "#221a33"), ven = c("#5c3320", luz),
        tu = c("#1f9fa3", "#23707e"), tuL = c("#6fd0c6", "#4a9aa2"), tuS = c("#12707f", "#174a60"), az = c("#24528c", "#2c4480"), cr = c("#fbf1da", "#b4a6b8"), oro = c("#e0ae42", "#d0a050");
      o = K.sky(N ? [[0, "#0d1630"], [0.45, "#1f2c56"], [0.72, "#4c4470"], [1, "#8a5f72"]] : [[0, "#b4dbe2"], [0.36, "#e2ece0"], [0.58, "#fde2c4"], [0.74, "#f9bf9c"], [1, "#f3b48c"]]);
      o += N ? K.estrellas(rnd) + C(104, 212, 11, "#fdf1cf") + C(104, 212, 19, "#fdf1cf", 'opacity=".14"') : C(104, 226, 42, "#fff0c8", 'opacity=".4"') + C(104, 226, 17, "#fff6dc");
      // la sierra, todavía en sombra
      o += p("M0 246L22 232 40 236 66 218 84 230 108 224 132 236 160 216 186 230 214 210 246 228 284 214 330 234 430 206V282H0z", c("#b9a3bd", "#343a68"));
      o += p("M66 218L58 226 66 225 72 230 77 226zM160 216L150 225 158 224 166 228 173 223zM214 210L202 220 212 219 220 224 229 218z", c("#fff4ec", "#98a2cc"));
      o += p("M0 258Q40 240 90 248T190 246T300 244T430 248V290H0z", c("#d8a88a", "#433f66"));
      // el llano, con la huerta y los pozos del qanat en fila
      o += p("M0 264Q90 256 180 262T430 262V342H0z", c("#e9bd86", "#54466a")) + p("M0 284Q80 274 170 282T430 284V342H0z", c("#f3d2a0", "#665676"));
      for (i = 0; i < 7; i++) { x = 24 + i * 21 - i * i * 0.5; o += '<ellipse cx="' + x + '" cy="' + (256.5 + i * 1.1) + '" rx="' + (2 + i * 0.35) + '" ry="' + (0.9 + i * 0.13).toFixed(1) + '" fill="' + c("#f8dcb0", "#8c7890") + '"/><ellipse cx="' + x + '" cy="' + (256.3 + i * 1.1).toFixed(1) + '" rx="' + (1 + i * 0.2).toFixed(1) + '" ry=".7" fill="' + osc + '"/>'; }
      for (i = 0; i < 30; i++) o += C((150 + rnd() * 56).toFixed(0), (262 + rnd() * 7).toFixed(0), (2.4 + rnd() * 2).toFixed(1), c(["#6f9454", "#4f7a48", "#8aa860"][i % 3], ["#2c4a52", "#253d4c", "#3a5a5c"][i % 3]));

      // un arco apuntado (puerta, ventana)
      var arco = function (a, b, w, h, f) { return p("M" + (a - w / 2) + " " + b + "v" + -(h - w * 0.62) + "q0-" + w * 0.36 + " " + w / 2 + "-" + w * 0.62 + " " + w / 2 + " " + w * 0.26 + " " + w / 2 + " " + w * 0.62 + "v" + (h - w * 0.62) + "z", f); };
      var casa = function (a, b, w, h, t, k) {
        return (k % 3 ? "" : p("M" + (a + 2) + " " + (b - h) + "q" + (w / 2 - 2) + "-" + w * 0.62 + " " + (w - 4) + " 0z", laL) + p("M" + (a + w / 2) + " " + (b - h - w * 0.31) + "q" + w * 0.3 + " " + w * 0.06 + " " + (w / 2 - 2) + " " + w * 0.31 + "h-" + w * 0.2 + "z", laS, 'opacity=".6"')) +
          R(a, b - h, w, h, t) + R(a + w * 0.7, b - h, w * 0.3, h, laS, 'opacity=".55"') + R(a - 0.6, b - h - 1, w + 1.2, 1.8, laL) + arco(a + w * 0.32, b, 3.6, 7, k % 2 ? osc : ven) + (h > 12 ? arco(a + w * 0.55, b - h + 7, 2.2, 3.6, k % 4 ? ven : osc) : "");
      };
      // la torre de viento: las bocas altas y los palos que asoman
      var viento = function (a, b, w, h) {
        var q = R(a, b - h, w, h, la) + R(a + w * 0.66, b - h, w * 0.34, h, laS) + R(a - 1, b - h - 1, w + 2, 2, laL) + R(a - 1, b - h + 15, w + 2, 1.6, laL), j, n = w > 13 ? 4 : 3;
        for (j = 0; j < n; j++) q += arco(a + (j + 0.5) * (w / n), b - h + 14, w / n - 1.5, 11, osc);
        return q + p("M" + (a - 2.5) + " " + (b - h + 19) + "h" + (w + 5) + "M" + (a - 2.5) + " " + (b - h + 24) + "h" + (w + 5), "none", 'stroke="' + osc + '" stroke-width=".9"');
      };
      var cupula = function (a, b, r, f, l, s, n) {
        var q = p("M" + (a - r * 0.94) + " " + b + "C" + (a - r * 1.22) + " " + (b - r * 0.55) + " " + (a - r * 0.7) + " " + (b - r * 1.04) + " " + a + " " + (b - r * 1.46) + "C" + (a + r * 0.7) + " " + (b - r * 1.04) + " " + (a + r * 1.22) + " " + (b - r * 0.55) + " " + (a + r * 0.94) + " " + b + "z", f) +
          p("M" + a + " " + (b - r * 1.46) + "C" + (a + r * 0.7) + " " + (b - r * 1.04) + " " + (a + r * 1.22) + " " + (b - r * 0.55) + " " + (a + r * 0.94) + " " + b + "H" + (a + r * 0.36) + "C" + (a + r * 0.62) + " " + (b - r * 0.6) + " " + (a + r * 0.34) + " " + (b - r * 1.04) + " " + a + " " + (b - r * 1.46) + "z", s), k, d = "";
        for (k = -n; k <= n; k++) { var u = (k / n) * r * 0.82; d += "M" + (a + u).toFixed(1) + " " + b + "C" + (a + u * 1.3).toFixed(1) + " " + (b - r * 0.55) + " " + (a + u * 0.78).toFixed(1) + " " + (b - r) + " " + a + " " + (b - r * 1.42); }
        return q + p(d, "none", 'stroke="' + l + '" stroke-width=".9" opacity=".6"') + p("M" + (a - r * 0.72) + " " + (b - r * 0.2) + "C" + (a - r * 0.9) + " " + (b - r * 0.6) + " " + (a - r * 0.56) + " " + (b - r * 0.95) + " " + (a - r * 0.24) + " " + (b - r * 1.16), "none", 'stroke="' + l + '" stroke-width="' + r * 0.13 + '" stroke-linecap="round" opacity=".85"') +
          p("M" + a + " " + (b - r * 1.42) + "v-7", "none", 'stroke="' + oro + '" stroke-width="1.2"') + C(a, b - r * 1.46 - 1.5, 1.7, oro) + C(a, b - r * 1.46 - 5, 1.1, oro);
      };
      // una banda de azulejo
      var banda = function (a, b, w, h) { for (var q = R(a, b, w, h, az), j = 0; j < w / h - 0.6; j++) q += p("M" + (a + h * (j + 0.5)).toFixed(1) + " " + (b + 0.7) + "l" + h * 0.36 + " " + (h / 2 - 0.7) + "-" + h * 0.36 + " " + (h / 2 - 0.7) + "-" + h * 0.36 + "-" + (h / 2 - 0.7) + "z", j % 2 ? cr : tuL); return q; };

      // la ciudad de atrás
      o += viento(204, 262, 11, 46) + viento(412, 262, 15, 74);
      for (i = 0; i < 13; i++) o += casa(184 + i * 19 + rnd() * 4, 268, 15 + rnd() * 5, 12 + rnd() * 9, i % 2 ? la : laL, i);
      // la torre de ladrillo con su techo de cono
      o += R(271, 222, 14, 46, la) + R(280, 222, 5, 46, laS) + p("M274 268v-46M277.5 268v-46", "none", 'stroke="' + laS + '" stroke-width=".8"') + banda(270, 222, 16, 4) + p("M269 222L278 200 287 222z", tu) + p("M278 200L287 222H281z", tuS);
      o += cupula(238, 250, 15, la, laL, laS, 4) + R(223, 250, 30, 22, la) + R(244, 250, 9, 22, laS) + banda(223, 250, 30, 3.6) + arco(238, 272, 7, 13, ven);
      // la cúpula grande y el arco
      o += cupula(366, 220, 33, tu, tuL, tuS, 6) + R(336, 220, 60, 17, la) + R(376, 220, 20, 17, laS) + banda(335, 219, 62, 6);
      for (i = 0; i < 7; i++) o += arco(341 + i * 8.3, 236, 4, 8, N ? luz : osc);
      o += R(326, 236, 86, 46, la) + R(392, 236, 20, 46, laS) + R(325, 234.5, 88, 2.6, laL);
      for (i = 0; i < 4; i++) o += arco(352 + i * 15, 280, 10, 32, laS) + arco(352 + i * 15, 280, 6, 15, i % 2 ? ven : osc) + arco(352 + i * 15, 260, 4, 7, i % 2 ? osc : ven);
      o += R(292, 204, 46, 80, laL) + R(333, 204, 5, 80, laS) + banda(292, 204, 46, 5) + p("M296 284V212H334V284", "none", 'stroke="' + tu + '" stroke-width="3.2"') + p("M296 284V212H334V284", "none", 'stroke="' + cr + '" stroke-width="1" stroke-dasharray="2 3"');
      o += arco(315, 284, 30, 66, c("#a5653e", "#8a5a50")) + p("M300 237q0-11 15-19 15 8 15 19-4-4-7.5 0-3.7-5-7.5 0-3.8-5-7.5 0-3.5-4-7.5 0z", tu) + p("M303.7 241q3.8-5 7.5 0 3.8-5 7.6 0 3.7-5 7.5 0", "none", 'stroke="' + tuL + '" stroke-width="1.4"') + arco(315, 284, 12, 26, c("#4a2618", luz)) + (N ? C(315, 264, 15, luz, 'opacity=".2"') : "");

      // los cipreses y el muro del patio
      var cip = function (a, b, h) { return p("M" + a + " " + (b - h) + "q" + h * 0.15 + " " + h * 0.5 + " " + h * 0.1 + " " + h * 0.94 + "h-" + h * 0.2 + "q-" + h * 0.05 + "-" + h * 0.44 + " " + h * 0.1 + "-" + h * 0.94 + "z", c("#2f5f46", "#1c3a46")) + p("M" + a + " " + (b - h) + "q" + h * 0.15 + " " + h * 0.5 + " " + h * 0.1 + " " + h * 0.94 + "h-" + h * 0.07 + "q" + h * 0.03 + "-" + h * 0.5 + "-" + h * 0.03 + "-" + h * 0.94 + "z", c("#214634", "#142c38")); };
      o += cip(262, 290, 44) + cip(274, 290, 34) + cip(350, 290, 40) + cip(398, 290, 46);
      o += R(206, 278, 224, 18, la) + R(206, 277, 224, 2.4, laL);
      for (i = 0; i < 15; i++) o += arco(216 + i * 15, 296, 10, 14, laS) + (i % 3 === 1 ? arco(216 + i * 15, 296, 6, 10, N ? luz : tuS) : "");
      // el piso del patio, el estanque y el agua
      o += p("M206 295H430V342H168z", c("#f8e4c0", "#7c6c8a")) + p("M198 305H430M186 318H430M170 334H430M250 295L220 342M294 295L280 342M338 295L342 342M382 295L404 342", "none", 'stroke="' + c("#dcb98a", "#5d4f70") + '" stroke-width="1"');
      o += p("M262 316L282 305H358L380 316 358 329H282z", c("#c89a66", "#4a3d5a")) + p("M262 314L282 303H358L380 314 358 327H282z", cr) + p("M269 314L286 305.5H354L372 314 354 324.5H286z", tu) + p("M286 305.5H354L363 310H277z", tuS) + p("M290 317h16M326 320h18M338 313h14", "none", 'stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity="' + c(0.7, 0.35) + '"');
      if (N) o += p("M306 312h18l-3 10h-12z", luz, 'opacity=".28"');
      o += R(318.5, 301, 3.6, 14, cr) + p("M309 300h22.5q-3 6-11.2 6t-11.3-6z", c("#e6cfa4", "#8c8098")) + p("M307.5 299h26v1.8h-26z", cr) + p("M320.3 300q-3-13-11 1M320.3 300q3-13 11 1M320.3 300v-11M320.3 300q-5-17-17 11M320.3 300q5-17 17 11", "none", 'stroke="' + c("#e9fbfb", "#b9dce6") + '" stroke-width="1.2" stroke-linecap="round"');
      // la gente del patio: lee, conversa, lleva agua
      var gente = function (a, b, s, f, t, h, x) { return '<g transform="translate(' + a + " " + b + ") scale(" + s + ')"><ellipse cx="2" cy="0" rx="7" ry="1.5" fill="#2a1a10" opacity=".22"/>' + p("M-5.5 0L-4-15q4-3.5 8 0L6 0z", f) + p("M1-16.5q3 0 3 1.5L6 0H2z", "#000", 'opacity=".16"') + C(0, -19.5, 3, c("#b98058", "#7a5750")) + (h ? p("M-3.8-20q0-5 3.8-5t3.8 5q-3.8-2.4-7.6 0z", t) : p("M-3.6-19q-.4-5 3.6-5t3.8 5l2.5 13h-5.5l1-13q-3-2-5.3 0z", t)) + (x || "") + "</g>"; };
      o += gente(244, 312, 0.95, c("#a8402e", "#7a3646"), cr, 0, p("M3-12q4-1 4-5", "none", 'stroke="' + c("#a8402e", "#7a3646") + '" stroke-width="2.2" stroke-linecap="round"') + p("M4.5-17.5q-1-4 1.5-5v-2h3v2q2.5 1 1.5 5-3 2.4-6 0z", tu));
      o += p("M378 331l6-8h42l6 8z", c("#a8402e", "#6f3244")) + p("M382.5 329l3.5-4.5h40", "none", 'stroke="' + oro + '" stroke-width="1" stroke-dasharray="2 2"');
      [[392, az, cr, 1], [415, c("#4a7a4a", "#35584e"), oro, -1]].forEach(function (g) { o += '<g transform="translate(' + g[0] + " 327) scale(" + g[3] * 1.05 + ' 1.05)">' + p("M-7 0q-1-4 3-5l1-7q3-3 6 0l1.5 7q4 1 4 5z", g[1]) + C(0, -15.3, 2.9, c("#b98058", "#7a5750")) + p("M-3.7-16q0-4.6 3.7-4.6t3.7 4.6q-3.7-2-7.4 0z", g[2]) + p("M4-7l4-3 1.5 2.5-4 3z", g[3] > 0 ? cr : g[1]) + "</g>"; });
      // las palmeras
      var palma = function (a, b, h, s) {
        var q = p("M" + (a - 2 * s) + " " + b + "q" + 3 * s + "-" + h * 0.5 + " " + 1.2 * s + "-" + h + "h" + 2.2 * s + "q" + 0.6 * s + " " + h * 0.5 + " " + 1.6 * s + " " + h + "z", c("#8a5d3c", "#3c2c42")), k, g, u, v;
        for (k = 1; k < h / 5; k++) q += R(a - 1.3 * s, b - k * 5, 2.8 * s, 1, c("#5f3d28", "#271c32"));
        for (k = 0; k < 11; k++) { g = Math.PI * (0.93 + k * 0.114); u = Math.cos(g) * 17 * s; v = Math.sin(g) * 13 * s; q += p("M" + a + " " + (b - h) + "Q" + (a + u * 0.6).toFixed(1) + " " + (b - h + v * 1.25 - 2).toFixed(1) + " " + (a + u).toFixed(1) + " " + (b - h + v + 7 * s).toFixed(1) + "Q" + (a + u * 0.5).toFixed(1) + " " + (b - h + v * 0.6).toFixed(1) + " " + a + " " + (b - h + 1) + "z", c(["#4f8a4a", "#2f6b42", "#79a655"][k % 3], ["#2a5350", "#1b3a42", "#3f6d5c"][k % 3])); }
        return q + C(a - 2.5 * s, b - h + 3 * s, 2 * s, c("#c07a2c", "#7a5444")) + C(a + 2.5 * s, b - h + 3.6 * s, 2 * s, c("#a8602a", "#6a4840"));
      };
      o += palma(216, 300, 52, 0.95) + palma(230, 297, 38, 0.8) + palma(420, 318, 92, 1.15);

      // la caravana que llega
      var camello = function (a, b, s, f, g, m, k) {
        return '<g transform="translate(' + a + " " + b + ") scale(" + s + ')"><ellipse cx="6" cy=".3" rx="17" ry="1.8" fill="#2a1a10" opacity=".2"/>' + p("M-11-14l-1.5 14h2l2.5-13zM-6-13l1 13h2V-13zM7-13l-.5 13h2l1.5-13zM11-14l2.5 14h2L13.8-14z", g) +
          p("M-13-17C-14-22-9-23-6-23Q-2-32 3-23 8-23 10-20 13-16.5 15-21L16.8-28.5Q17.5-32 21-32L26-30Q27-28 25-27.5L21-27C21-20 19-12 12-12.5 2-11-9-12.5-13-13-13-17zM18-31l-.3-2.6 2.3 1.6z", f) + p("M-13-18q-3 2-2.5 7", "none", 'stroke="' + g + '" stroke-width="1.2" stroke-linecap="round"') +
          p("M-8-25q5-7 11 0l2 2v8q-7 3-14 0v-8z", m) + p("M-8.5-20q7 3 13.5 0M-8.5-17q7 3 13.5 0", "none", 'stroke="' + oro + '" stroke-width="1.1"') + (k ? p("M-5-28q-.5-8 3-8.5 3.5.5 3 8.5z", k) + C(-2, -38, 2.2, c("#b98058", "#7a5750")) + p("M-4.8-38.5q0-3.3 2.8-3.3t2.8 3.3q-2.8-1.4-5.6 0z", cr) : "") + "</g>";
      };
      x = c("#d9a468", "#7c6274"); y = c("#a8743f", "#54415a");
      o += camello(36, 288, 0.9, c("#c08a50", "#6a5266"), y, tuS, "") + camello(82, 289, 0.96, x, y, c("#a8402e", "#7a3646"), az) + camello(130, 290, 1, c("#e6bc84", "#8c7284"), y, az, "") +
        p("M58 263Q66 272 73 270M106 263Q116 273 121 270M155 263Q166 276 173 276", "none", 'stroke="' + osc + '" stroke-width=".8"') + gente(176, 291, 1, c("#4a7a4a", "#35584e"), cr, 1, p("M-4-15l-3 1M6-18L8 0", "none", 'stroke="' + osc + '" stroke-width="1.2"'));
      for (i = 0; i < 16; i++) { x = (rnd() * 180).toFixed(0); y = (300 + rnd() * 30).toFixed(0); o += p("M" + x + " " + y + "l-3-4M" + x + " " + y + "v-5.5M" + x + " " + y + "l3-4", "none", 'stroke="' + c("#a89256", "#42384f") + '" stroke-width="1.2" stroke-linecap="round"'); }
      return o;
    },
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2, r = h - 3, n = ac ? 12 : 10, tu = "#146a78", cr = "#fbf4e2", oro = "#d0a038", az = "#24528c",
        bo = ya ? tu : ac ? az : "#e9f0e4", m = ya ? "#8fd6cd" : ac ? "#f3cf74" : tu;
      // el borde del plato con su guarda de hojas y el fondo liso para el dibujo
      var o = K.C(0, 4, r, "#1c0f06", 'opacity=".24"') + K.C(0, 0, r, bo, 'stroke="' + (ya ? "#0d4a55" : ac ? "#173760" : tu) + '" stroke-width="2"') +
        K.rueda(r * 0.82, n, function (a, x, y, i) { return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (a * 57.3 + 90).toFixed(0) + ')">' + K.p("M0-" + r * 0.13 + "q" + r * 0.16 + " " + r * 0.13 + " 0 " + r * 0.26 + "q-" + r * 0.16 + "-" + r * 0.13 + " 0-" + r * 0.26 + "z", m) + K.C((r * 0.25).toFixed(1), 0, r * 0.045, ac ? "#7fd0c8" : m) + "</g>"; }) +
        K.p(estrella(r * 0.72, r * 0.6, ac ? 12 : 8, Math.PI / 8), ya ? "#1f9196" : ac ? cr : "#ffffff", 'stroke="' + (ya ? "#bfe8e0" : ac ? oro : tu) + '" stroke-width="' + (ac ? 2.5 : 1.6) + '" stroke-linejoin="round"') +
        K.p("M" + -r * 0.86 + " " + -r * 0.3 + "A" + r * 0.91 + " " + r * 0.91 + " 0 0 1 " + -r * 0.3 + " " + -r * 0.86, "none", 'stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"');
      return { s: s, svg: o, color: ya ? "#fff" : ac ? az : tu, ico: ac ? 37 : 25, dy: 0 };
    },
    via: function (K, V, N) {
      var at = V.at, n = Math.floor(V.len / 27), P = V.len / n, j = N ? "#9fb0b8" : "#f6f0de", tu = N ? "#1c5f6c" : "#1f8f98", az = N ? "#22396c" : "#24528c", oro = N ? "#a8843c" : "#d9aa42", cr = N ? "#a9a6b4" : "#fbf4e2", s, k, q, z, a, m, o, l = [[], []];
      o = V.trazo(N ? "#0c2630" : "#0f4652", V.hw * 2 + 5) + V.trazo(oro, V.hw * 2 + 1) + V.trazo(j, V.hw * 2 - 2) + V.trazo(tu, V.hw * 2 - 5);
      for (k = 0; k <= n; k++) {
        s = k * P; q = at(s, 0); z = at(s + 1, 0); a = Math.atan2(z[1] - q[1], z[0] - q[0]) * 57.3;
        // la estrella de ocho, entera en el medio y partida contra los bordes
        o += '<g transform="translate(' + q[0].toFixed(1) + " " + q[1].toFixed(1) + ") rotate(" + a.toFixed(1) + ')">' + K.p(estrella(14, 10.6, 8), k % 2 ? cr : az, 'stroke="' + j + '" stroke-width="1.3"') + K.p(estrella(8.5, 4.2, 8, Math.PI / 8), k % 2 ? az : oro) + K.C(0, 0, 2.1, k % 2 ? oro : cr) +
          (k < n ? K.p("M" + P / 2 + "-16l4.5 5-4.5 5-4.5-5zM" + P / 2 + " 16l4.5-5-4.5-5-4.5 5z", oro) + K.p("M" + P / 2 + "-5l3 5-3 5-3-5z", cr) : "") + "</g>";
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
