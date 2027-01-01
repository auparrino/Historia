/*
 * Paisaje 8, China en tiempos de los Tang: la puerta de una ciudad amurallada
 * y su torre de columnas rojas; detrás, montañas de tinta en la niebla; el
 * puente de Zhaozhou (605), de arco bajo y ojos en los hombros, los sauces y
 * una caravana que llega.  El camino es una cinta de seda con nubes; cada
 * paso, un espejo de bronce.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[8] = {
    borde: "M0 0H430V333Q350 325 262 331T112 330 0 326z",
    desde: 0.46,
    franja: 192,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(605), luz = "#ffcd74", i, j, o, x, y,
        u1 = function (v) { return v.toFixed(1); }, c = function (d, n) { return N ? n : d; },
        g = function (x, y, s, d) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + d + "</g>"; },
        l = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "")); };
      var rojo = c("#b0352c", "#853b45"), cal = c("#fbf3e1", "#a9abc4"), tj = c("#4f5f66", "#232a48"), tjL = c("#7d8f92", "#3f4870"), la = c("#c2ab8b", "#57587c"), laS = c("#9c8468", "#3d3e62"), laL = c("#dccaa9", "#73759a"), osc = c("#3d2a24", "#181830"), oro = c("#cf9f3c", "#bd9a58"), piel = c("#c48a60", "#7d5a5e"), ve = c(["#6d9460", "#8fb274", "#b3cb8c"], ["#264a4c", "#36605a", "#4f7c6c"]), nie = c("#f8f2e2", "#5c6288"), az = c("#2d5570", "#3c5a84"), cue = c("#7c5a3a", "#3b3048"), lin = c("#f0dcae", "#a39ab0"), mad = c("#6b4a34", "#251f38"), ca1 = c("#8a6a44", "#4a3e52"), jad = c("#4b7560", "#3f6660"), oli = c("#6b7f5a", "#4a6664"), ocr = c("#d9a24a", "#9c7c58"), ven = c("#5c7f62", "#9c6a48");
      // la tinta: cada montaña se desvanece hacia abajo, en la niebla
      var tinta = function (id, f, a) { return '<linearGradient id="e8-' + id + '" x2="0" y2="1"><stop offset=".1" stop-color="' + f + '" stop-opacity="' + a + '"/><stop offset=".95" stop-color="' + f + '" stop-opacity="0"/></linearGradient>'; };
      o = K.sky(N ? [[0, "#0f1732"], [0.45, "#202c52"], [0.72, "#454d78"], [1, "#686488"]] : [[0, "#c3d8da"], [0.4, "#e8eadc"], [0.68, "#f9eed6"], [1, "#f5d9b2"]]);
      o += "<defs>" + tinta("a", c("#8fa3ad", "#56628f"), N ? 1 : 0.75) + tinta("b", c("#64808c", "#3c4a78"), 1) + tinta("c", c("#41606c", "#2b3a6a"), 1) + "</defs>";
      if (N) o += K.estrellas(rnd) + C(104, 200, 12, "#fdf1cf") + C(104, 200, 20, "#fdf1cf", 'opacity=".14"');
      else o += C(104, 204, 30, "#fff6dc", 'opacity=".55"') + C(104, 204, 16, "#f0a070", 'opacity=".8"');
      o += p("M-10 262L8 232 20 216 30 206 38 214 52 222 64 232 84 238 110 262zM96 262L128 234 146 222 158 208 168 206 178 218 196 224 214 238 250 262zM196 262L232 224 246 204 256 192 266 196 276 184 288 178 298 190 312 200 330 226 360 262z", "url(#e8-a)");
      o += p("M262 268L290 214 302 188 310 160 320 146 328 148 336 132 346 124 354 134 362 158 372 168 380 190 400 214 430 236V268zM-10 268V236L10 240 34 248 70 268z", "url(#e8-b)");
      o += p("M340 262L372 208 384 176 392 150 400 138 410 142 416 128 424 120 434 126V262z", "url(#e8-c)");
      // las pinceladas de la roca
      o += l("M346 126Q338 146 344 168T336 200M355 138Q354 156 364 176M322 150Q312 172 314 190M288 182Q278 198 280 212M258 196Q250 208 250 218M424 124Q410 150 416 176M402 142Q392 164 396 186M164 210Q154 220 156 230M30 210Q24 220 26 228", c("#2f4a56", "#18224a"), 1.4, 'opacity=".4"');
      // pinos en las cornisas
      [[310, 160], [318, 148], [392, 150], [414, 130]].forEach(function (t) { o += l("M" + t[0] + " " + t[1] + "l-1.5-7", c("#3d4a44", "#161d3c"), 1.1) + p("M" + (t[0] - 8) + " " + (t[1] - 6) + "q6-5 13-1-6 2.5-13 1zM" + (t[0] - 5) + " " + (t[1] - 9.5) + "q5-4 9-1-4 2-9 1z", c("#3f5d52", "#1c2c4a")); });
      // los bancos de niebla
      [[250, 214, 90, 7], [330, 196, 70, 5], [-20, 232, 130, 7], [110, 238, 130, 8], [290, 232, 150, 10], [380, 176, 60, 5], [136, 243, 120, 6], [276, 219, 80, 5]].forEach(function (b) { o += R(b[0], b[1], b[2], b[3], nie, 'rx="' + b[3] / 2 + '" opacity="' + c(0.6, 0.32) + '"'); });

      // la orilla de enfrente, el río y su reflejo
      o += p("M-4 256Q60 244 140 250T290 250V282H-4z", c("#a9ba86", "#37506a")) + p("M-4 262Q80 254 170 259T290 262V284H-4z", c("#c9c68f", "#465a70"));
      o += R(0, 284, 430, 58, c("#6ea4a6", "#28426c")) + p("M-4 268Q70 262 150 266T300 274Q270 290 240 300T120 342H-4z", c("#8fbab4", "#33507c")) + p("M-4 290Q80 282 200 292T150 330L120 342H-4z", c("#6ea4a6", "#28426c"));
      for (i = 0; i < 22; i++) o += R((rnd() * 210).toFixed(0), u1(270 + i * 1.7), (6 + rnd() * 18).toFixed(0), 1.1, c("#e8f2e4", "#6f88b4"), 'rx=".5" opacity=".6"');

      // los sauces
      var sauce = function (x, y, s, z) {
        var r = K.azar(z), q = l("M0 0Q-3-12 1-22T-4-38M1-20Q6-30 11-36", c("#6b5444", "#2b2640"), 3.4);
        [0, 1, 2].forEach(function (k) {
          for (var d = "", a = 0; a < 15; a++) { var u = -19 + a * 2.7 + r() * 2, t = -46 - Math.sqrt(Math.max(0, 1 - Math.pow((u - 1) / 24, 2))) * 11 + k * 3 + r() * 3; d += "M" + u1(u * 0.55) + " " + u1(t + 5) + "Q" + u1(u * 1.15) + " " + u1(t - 3) + " " + u1(u * 1.2) + " " + u1(t + 14) + "T" + u1(u * 1.25 + r() * 2 - 1) + " " + u1(t + 26 + r() * 20); }
          q += l(d, ve[k], 1.7);
        });
        return g(x, y, s, q);
      };
      o += sauce(38, 264, 0.8, 41) + sauce(76, 262, 0.62, 52);
      // un barquito con su techo de estera
      o += g(66, 282, 0.9, p("M-20-3Q0 3 22-4L17 2H-14z", mad) + p("M-7-2.5q0-8 7-8t8 7.5z", c("#c9a86c", "#6f6478")) + l("M15-2V-13M15-9L24 2", mad, 1) + C(15, -11, 1.8, piel) + p("M11-11.5l4-3.5 4 3.5z", c("#e3cb94", "#8d8296")));

      // el puente de Zhaozhou
      o += p("M104 276Q184 240 272 272V288H258Q186 250 126 290H104z", c("#e6d9bf", "#8385a6")) + p("M126 290Q186 250 258 288L254 288Q186 256 131 290z", c("#a89878", "#54567c")) +
        [[133, 277, 4.5], [144, 269.5, 3.2], [242, 275, 4.5], [230.5, 268, 3.2]].map(function (a) { return p("M" + (a[0] - a[2]) + " " + (a[1] + a[2]) + "v-" + a[2] * 0.6 + "a" + a[2] + " " + a[2] + " 0 0 1 " + a[2] * 2 + " 0v" + a[2] * 0.6 + "q-" + a[2] + "-" + a[2] * 0.3 + " -" + 2 * a[2] + " 0z", c("#7fa9a6", "#2e4873")); }).join("") + l("M104 276Q184 240 272 272", cal, 2);
      for (i = 0; i <= 15; i++) { var t = i / 15, u = 1 - t; x = u * u * 104 + 2 * u * t * 184 + t * t * 272; y = u * u * 276 + 2 * u * t * 240 + t * t * 272; o += R(u1(x - 0.8), u1(y - 6.5), 1.6, 6.5, cal); }
      o += l("M104 271Q184 235 272 267", cal, 1.3);

      // la gente: bata cruzada y pelo recogido
      var gente = function (x, y, s, a, b, m) {
        return g(x, y, s, '<ellipse cx="1" cy="0" rx="5" ry="1.1" fill="#1a1a20" opacity=".22"/>' + p("M-3.6 0L-2.7-11.5Q0-13.5 2.7-11.5L3.8 0z", a) + l("M-1.8-12L1.5-8.5M1.8-12L-.5-9.5", "#fff", 0.8, 'opacity=".7"') + R(-3, -8.2, 6, 1.3, b) + C(0.2, -15, 2.1, piel) + p("M-2-15.5q.2-2.6 2.3-2.5t2.1 2.5q-2-1-4.4 0z", "#1d1a22") +
          (m === 1 ? p("M-2.2-16.5h4.6l-1-3.5h-2.4z", "#1d1a22") : m === 2 ? p("M-2.4-16L.8-22 2.7-16z", b) : m === 3 ? l("M-8-12H9", ca1, 1.1) + l("M-7-12v4M8-12v4", ca1, 0.7) + p("M-10-8h6l-1 4h-4zM5-8h6l-1 4H6z", c("#c9a86c", "#7f7288")) : C(0.4, -18.3, 1.2, "#1d1a22")) + (m === 2 ? l("M2.4-10.5L7-8.5", piel, 1.3) : ""));
      };
      o += gente(178, 258, 0.72, az, cal, 3) + gente(206, 258.5, 0.72, rojo, oro, 1);

      // la muralla: el paño, el baluarte de la puerta, la torre
      o += p("M268 268Q300 262 434 264V342H92Q180 322 218 301 246 285 268 268z", c("#e3cf9f", "#5b5a78"));
      var almenas = function (x, y, n) { for (var q = "", m = 0; m < n; m++) q += R(x + m * 8, y - 5, 5.5, 5.5, la) + R(x + m * 8, y - 5, 5.5, 1.1, laL) + R(x + m * 8 + 2, y - 3, 1.3, 1.8, osc); return q; };
      o += p("M268 276L272 242H434V284H268z", la) + R(271, 242, 164, 2, laL) + almenas(272, 242, 6) + almenas(401, 242, 4) + l("M271 252H318M270 262H316M402 252H434M402 262H434M270 270H316", laS, 0.7, 'stroke-dasharray="9 2" opacity=".7"');
      o += p("M278 280L282 236H302L306 280z", laL) + p("M298 236H302L306 280H300z", laS) + almenas(281.5, 236, 3);
      // la torre de la puerta
      var techo = function (x, y, w, h, v) {
        var a = x - w / 2, b = x + w / 2, q = p("M" + (a - 1) + " " + (y - 3) + "Q" + (a + 7) + " " + (y - 1) + " " + (a + v) + " " + (y - h) + "H" + (b - v) + "Q" + (b - 7) + " " + (y - 1) + " " + (b + 1) + " " + (y - 3) + "L" + (b - 2) + " " + (y + 1.5) + "Q" + x + " " + (y - 1) + " " + (a + 2) + " " + (y + 1.5) + "z", tj), m, n = Math.round(w / 6);
        for (m = 1; m < n; m++) q += l("M" + u1(a + v + (w - 2 * v) * m / n) + " " + (y - h + 1) + "L" + u1(a + 4 + (w - 8) * m / n) + " " + (y - 1.2), tjL, 0.8);
        return q + R(a + v - 1, y - h - 1.5, w - 2 * v + 2, 2.4, tjL);
      };
      o += p("M318 284L324 232H396L402 284z", laL) + p("M386 232H396L402 284H390z", laS) + R(322, 231, 76, 2.4, cal) + almenas(324, 231, 9) + l("M323 242H388M322 252H388M321 262H388M320 272H389", la, 0.8, 'stroke-dasharray="10 2"');
      o += p("M348 284V262Q360 248 372 262V284z", la) + p("M351 284V263Q360 252.5 369 263V284z", N ? "#e0a45e" : osc) + p("M351 284V263Q353 260 355.5 258.5V284zM369 284V263Q367 260 364.5 258.5V284z", c("#7c2a24", "#5c2c3a")) + R(350, 247, 20, 5, az) + R(352, 248.7, 16, 1.4, oro);
      o += R(330, 205, 60, 21, N ? "#e3a862" : cal) + R(328, 222, 64, 4, rojo) + R(330, 205, 60, 2.6, rojo);
      for (i = 0; i < 7; i++) o += R(330 + i * 9.6, 205, 2.4, 20, rojo) + (i < 6 ? R(333.4 + i * 9.6, 211, 5.2, 8, ven) + R(335.7 + i * 9.6, 211, 0.7, 8, rojo) : "");
      o += techo(360, 205, 82, 12, 13);
      for (i = 0; i < 7; i++) o += p("M" + (328 + i * 9.6) + " 205l1.2-2.8h4.4l1.2 2.8z", oro);
      o += R(338, 179, 44, 14, N ? "#e3a862" : cal) + R(336, 190, 48, 2.6, rojo) + R(338, 179, 44, 2, rojo);
      for (i = 0; i < 6; i++) o += R(338 + i * 8.4, 179, 2.1, 13, rojo) + (i < 5 ? R(341.3 + i * 8.4, 183, 4.2, 5.5, ven) : "");
      o += techo(360, 180, 70, 15, 16) + p("M342 164q-4-2-2-6 3 1 4.5 5zM378 164q4-2 2-6-3 1-4.5 5z", tjL);
      // los estandartes y los faroles
      [[316, 231, rojo], [393, 226, rojo], [292, 231, az], [416, 237, c("#c2973f", "#9c8258")]].forEach(function (f) { o += R(f[0], f[1] - 24, 1, 24, osc) + p("M" + (f[0] + 1) + " " + (f[1] - 23) + "q5 2 9 0v8q-5 2-9 0z", f[2]); });
      if (N) [[344, 260], [376, 260], [334, 212], [386, 212]].forEach(function (f) { o += C(f[0], f[1], 9, luz, 'opacity=".28"') + R(f[0] - 1.7, f[1] - 2, 3.4, 4.4, "#ff9a5a", 'rx="1.5"') + C(f[0], f[1], 1, "#fff0c4"); });
      else o += [[344, 260], [376, 260]].map(function (f) { return R(f[0] - 1.7, f[1] - 2, 3.4, 4.4, rojo, 'rx="1.5"') + R(f[0] - 0.3, f[1] - 5, 0.6, 3, osc); }).join("");

      // el camino que entra por la puerta
      o += p("M351 284H369Q372 298 340 308T170 342H290Q392 322 396 300T369 284z", c("#f4e6c2", "#7f7a92")) + gente(338, 292, 0.85, oli, rojo, 1) + gente(386, 292, 0.85, az, rojo, 1) + l("M343 293V272M391 293V272", osc, 0.9) + p("M342 272l1-4 1 4zM390 272l1-4 1 4z", c("#c9ced0", "#a9b0cc"));
      o += sauce(414, 306, 0.95, 77) + gente(402, 308, 1, c("#d98a5a", "#8d5f62"), oli, 0);

      // la caravana: camellos de dos jorobas con sus fardos
      var camello = function (x, y, s, f, h, m) {
        return g(x, y, s, '<ellipse cx="1" cy="0" rx="17" ry="2.2" fill="#2a1a10" opacity=".22"/>' + l("M-10-13L-11.5-6-10.5 0M-7-12L-5.5-6-7 0M8-13L7-6 8 0M11-13L13-6 12 0", h, 2.3) + p("M-14-15Q-15-21-10-22-9-28-5-28T0-22Q3-23 4-28 8-30 10-25 11-22 14-21 18-20 19-26L20-33Q21-37 25-37L30-35.5Q31-33 28-32.5L24-32Q24-22 22-18 19-12 11-12H-9Q-13-12-14-15z", f) + p("M14-20Q20-15 23-25 23-17 19-13.5 15-13 14-20zM-8-27.5q3-2 5 0l-1 3h-3zM5-28.5q3-1.5 5 1l-1 2.5H6z", h) + C(26, -35, 0.8, "#1c1210") +
          p("M-4-22Q0-24 4-22L8-13Q2-9-6-13z", m) + '<ellipse cx="1" cy="-22" rx="5.5" ry="2.6" fill="' + lin + '"/>' + l("M-1-24v4M3-24v4", m, 0.9));
      };
      var ca = c("#c98f56", "#6d566a"), cb = c("#8f5d36", "#4a3a54"), cd = c("#b57a48", "#614c62");
      o += camello(182, 330, 0.9, ca, cb, rojo) + camello(224, 325, 0.84, cd, cb, az) + camello(262, 319, 0.78, ca, cb, jad) + l("M205 297Q210 304 213 308M246 294Q251 300 253 304", cue, 0.8);
      o += gente(303, 318, 1.05, jad, ocr, 2) + l("M283 292Q292 302 297 307", cue, 0.8) + gente(158, 333, 1.15, ocr, rojo, 2);
      // pastos de este lado
      for (i = 0; i < 18; i++) { x = (300 + rnd() * 130).toFixed(0); y = (318 + rnd() * 10).toFixed(0); o += l("M" + x + " " + y + "l-2-5M" + x + " " + y + "v-6.5M" + x + " " + y + "l2-5", ve[i % 2], 1.1); }
      return o;
    },

    // un espejo de bronce de ocho lóbulos, con nubes en relieve
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2 - 1, C = K.C,
        f = ya ? "#4b7560" : ac ? "#d2a244" : "#d9d3bd", b = ya ? "#27473a" : ac ? "#85571a" : "#8b846c", r = ya ? "#a9cfb2" : ac ? "#fff0bd" : "#ffffff",
        flor = function (h, f, x) { var q = "", i, a, n = 8, w = Math.PI / n; for (i = 0; i < n; i++) { a = i * 2 * w; var z = function (t, d) { return (Math.sin(t) * d).toFixed(1) + " " + (-Math.cos(t) * d).toFixed(1); }; q += (i ? "" : "M" + z(a - w, h * 0.9)) + "C" + z(a - w * 0.85, h * 1.03) + " " + z(a - w * 0.3, h * 0.97) + " " + z(a, h * 1.03) + "C" + z(a + w * 0.3, h * 0.97) + " " + z(a + w * 0.85, h * 1.03) + " " + z(a + w, h * 0.9); } return K.p(q + "z", f, x || ""); };
      var o = '<g transform="translate(0 4)" opacity=".26">' + flor(h, "#1c0f06") + "</g>" + flor(h, f, 'stroke="' + b + '" stroke-width="2"') + flor(h - 4.5, "none", 'stroke="' + r + '" stroke-width="1.3"');
      o += K.rueda(h * 0.765, 8, function (a, x, y) { return '<path d="M-4.5 1.8Q-5-1.5-2-1.3-1.5-4 1-3 3.5-3 3-.6 5.5-.5 4.5 1.8z" transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (a * 57.3 + 90).toFixed(0) + ") scale(" + (ac ? 1.35 : 0.95) + ')" fill="' + r + '" stroke="' + b + '" stroke-width=".9"/>'; });
      o += C(0, 0, h * 0.6, b) + C(0, 0, h * 0.6 - 1.8, ya ? "#2f5646" : ac ? "#fff8e6" : "#fbf9f0", 'stroke="' + r + '" stroke-width="1.2"');
      return { s: s, svg: o, color: ya ? "#fff6e0" : ac ? "#ab2f2a" : "#2d5570", ico: ac ? 35 : 24, dy: 0 };
    },

    // la cinta de seda: el brillo de la tela y una nube tras otra
    via: function (K, V, N) {
      var at = V.at, hw = V.hw, se = N ? "#87302f" : "#b0332d", sl = N ? "#9c4440" : "#c8524a", so = N ? "#6b2427" : "#8f2522", or = N ? "#b08f4e" : "#dcb25c", cr = N ? "#cfc2aa" : "#fbf1dc", ve = N ? "#5d8272" : "#86b09a", s, a, i, k, o, d = "",
        fila = function (v, f, w, x) { for (a = [], s = 0; s <= V.len; s += 9) a.push(at(s, v)); return '<path d="M' + V.linea(a) + '" fill="none" stroke="' + f + '" stroke-width="' + w + '" ' + (x || "") + "/>"; };
      o = V.trazo(so, hw * 2 + 3) + V.trazo(se, hw * 2 + 0.5);
      // el reflejo, que va y viene
      for (s = 0; s < V.len - 60; s += 64) { a = []; for (i = 0; i <= 10; i++) a.push(at(s + i * 6, -13 + i * 1.5)); for (i = 10; i >= 0; i--) a.push(at(s + i * 6 + 15, -13 + i * 2.6)); d += "M" + V.linea(a) + "z"; }
      o += '<path d="' + d + '" fill="' + sl + '" opacity=".55"/>' + fila(hw - 2.6, or, 1.8) + fila(-hw + 2.6, or, 1.8);
      // las nubes: tres copos, un rulo adentro de cada uno y una cola larga
      for (s = 26, k = 0; s < V.len - 20; s += 42, k++) {
        var f = [cr, or, ve][k % 3], z = k % 2 ? -1 : 1, q = function (x, y) { return at(s + x, (y + 1.5) * z); }, bola = function (x, y, r) { var b = q(x, y); return K.C(b[0].toFixed(1), b[1].toFixed(1), r, f); };
        o += '<path d="M' + V.linea([q(-20, 7), q(-10, 1.5), q(9, 1.5), q(20, 4.2), q(9, 6.2), q(-10, 6.4)]) + 'z" fill="' + f + '" stroke="' + f + '" stroke-width="1.2" stroke-linejoin="round"/>' + bola(-7, 0.5, 4.6) + bola(0.5, -4, 6.2) + bola(8, 0.5, 4.4);
        d = "";
        [[-7, 0.8, 2.6], [0.5, -3.6, 3.8], [8, 0.8, 2.5]].forEach(function (b) { for (a = [], i = 0; i <= 8; i++) { var t = -3 + i * 0.66, m = b[2] * (1 - i * 0.085); a.push(q(b[0] + Math.cos(t) * m, b[1] + Math.sin(t) * m)); } d += "M" + V.linea(a); });
        o += '<path d="' + d + '" fill="none" stroke="' + se + '" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>';
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
