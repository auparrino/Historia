/*
 * Paisaje 15, la plaza de las ideas: una plaza europea entre Gutenberg y la
 * Revolución.  Una imprenta con los pliegos colgados a secar, un café con
 * gente que discute, un observatorio con el telescopio en la azotea y el
 * jardín a un costado; arriba, el globo de 1783.  El camino es un empedrado
 * con escarapelas y cada paso, un reloj de bolsillo.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[15] = {
    borde: "M0 0H430V332q-60-10-122-2t-132 2-106-4T0 330z",
    desde: 0.52,
    franja: 196,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1783), luz = "#ffd683", i, k, o,
        c = function (d, n) { return N ? n : d; },
        z = function (v) { return +v.toFixed(1); },
        M = function () { return [].map.call(arguments, function (v) { return v.toFixed ? z(v) : v; }).join(" "); },
        L = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" ' + (e || "")); },
        G = function (a, b, s, q) { return '<g transform="translate(' + M(a, b) + ") scale(" + s + ')">' + q + "</g>"; },
        B = function (a, b, w, h, f) { return R(a, b, w, h, f) + R(z(a + w * 0.8), b, z(w * 0.2), h, "#2a1020", 'opacity=".13"'); },
        os = c("#4a2f2a", "#1f1830"), pz = c("#9a8794", "#55507c"), blanco = c("#fffaf2", "#c3bbd6"), oro = c("#d3a744", "#c29c58"), piel = c("#dba886", "#8a6a74"),
        // una ventana: de noche, casi siempre prendida
        ve = function (a, b, w, h) { return R(a - 0.8, b - 0.8, w + 1.6, h + 1.6, blanco) + R(a, b, w, h, c("#6f87a6", rnd() > 0.3 ? luz : "#2a2850")) + L(M("M", a + w / 2, b, "v", h, "M", a, b + h / 2, "h", w), blanco, 0.6); };
      o = K.sky(N ? [[0, "#11142f"], [0.42, "#25264f"], [0.68, "#54406f"], [0.85, "#8a5a74"], [1, "#8a5a74"]] : [[0, "#c4d6ee"], [0.38, "#e9e6f2"], [0.62, "#fbeee4"], [0.82, "#fbdcc8"], [1, "#fbdcc8"]]);
      if (N) o += K.estrellas(rnd) + C(58, 214, 11, "#fdf1cf") + C(58, 214, 19, "#fdf1cf", 'opacity=".13"');
      else o += C(58, 222, 16, "#fff8e8") + C(58, 222, 27, "#fff8e8", 'opacity=".45"');
      // el globo de papel y tela de los Montgolfier, con su fuego de paja
      o += G(338, 104, 1, (N ? C(0, 2, 34, luz, 'opacity=".13"') : "") + p("M-5.5 21Q-20 8-20-5A20 20 0 0 1 20-5Q20 8 5.5 21z", c("#2f62a0", "#4a6cae")) + p("M-2 21Q-9 8-9-5-9-20 0-25 9-20 9-5 9 8 2 21z", c("#4a7fbd", "#6c8cc8")) +
        L("M-20-4q5 5 10 0t10 0 10 0 10 0", oro, 2) + L("M-17 6q4.3 4 8.5 0t8.5 0 8.5 0 8.5 0M-16-17q8 4 16 4t16-4", oro, 1.4) + [-13, 0, 13].map(function (a) { return C(a, -9.5, 2.4, c("#f0cd72", "#ffe2a0")); }).join("") +
        L("M-5 21l1 6M5 21l-1 6", os, 0.7) + R(-5.5, 27, 11, 4, c("#a8323a", "#8a3450"), 'rx="1"') + p("M-1.8 25q1.8-5 3.6 0z", "#ffb04a") + R(-4, 24, 1.6, 3, os) + R(2.6, 24, 1.6, 3, os));
      // la ciudad de atrás: la cúpula, las agujas
      var at = c("#cdbdd2", "#4b4272"), at2 = c("#b9a7c4", "#3f3866");
      o += p("M0 250h8v-9h14v5h12v-26l3-12 3 12v26h10v-8h16v3h6v-9q0-15 14-17 14 2 14 17v9h8v-4h14v7h12v24H0z", at) + p("M84.5 216v-6l1.5-5 1.5 5v6zM72 231h28v3H72zM86 215q14 2 14 17h-6q0-14-8-17z", at2);
      if (N) for (i = 0; i < 14; i++) o += R(z(4 + rnd() * 110), z(243 + rnd() * 10), 1.6, 2, luz, 'opacity=".8"');
      // el jardín: setos en dibujo, tejos podados y la fuente
      o += p("M0 260Q60 254 130 258V296H0z", c("#8fb07c", "#33505a")) + p("M0 264l46-4-30 12H0zM54 260l40-1 6 10-62 4zM0 278l30-4 76-1 8 10-60 5H0z", c("#6f9a68", "#28424e"));
      o += p("M46 260l8 0-28 30h-16z", c("#f0dfc0", "#5d5878")) + p("M0 272.5Q60 268 122 270V273.5Q60 272 0 276z", c("#f0dfc0", "#5d5878"));
      [[8, 272, 1], [30, 268, 0.8], [68, 268, 0.8], [102, 273, 1]].forEach(function (q) { o += G(q[0], q[1], q[2], '<ellipse cy="1" rx="9" ry="2" fill="#1a1a20" opacity=".18"/>' + R(-1, -3, 2, 4, os) + p("M-7-2Q-5-16 0-25 5-16 7-2z", c("#4c7c58", "#1f3b46")) + p("M0-25Q5-16 7-2H1Q3-14 0-25z", c("#376349", "#172f3a"))); });
      o += G(50, 280, 1, L("M0-12q-9-4-10 7M0-12q9-4 10 7M0-13v-5", c("#eef8fb", "#a9c0e6"), 1.5) + R(-1.5, -11, 3, 12, pz) + p("M-7-6h14l-3 3h-8zM-15 0h30l-3 6h-24z", c("#d9cdd2", "#7a7398")) + '<ellipse rx="15" ry="2.6" fill="' + c("#8fc0d2", "#4a6ca0") + '"/>');

      // la imprenta: madera y adobe; los pliegos se secan en la galería de arriba
      var teja = c("#a24a3c", "#5f3650");
      o += B(124, 228, 66, 64, c("#f6e6cc", "#7d7092")) + p("M120 230L157 196 194 230z", c("#f6e6cc", "#7d7092")) + L("M119 231L157 196 195 231", teja, 4.5);
      o += L("M128 229H186M140 229L157 212 174 229M157 203V229M124 256H190M125 230V291M189 230V291M125 256L134 246M189 256L180 246", c("#6b4434", "#2b2140"), 2.2);
      o += R(135, 233, 44, 19, c("#5b3d34", "#d9964e")) + L("M135 236Q157 239 179 236", blanco, 0.8);
      for (i = 0; i < 6; i++) o += G(137.5 + i * 7, 236.6 + [0, 0.6, 1, 1, 0.6, 0][i], 1, R(0, 0, 5.4, 9 + (i % 2), blanco) + L("M1.2 2.5h3M1.2 4.3h3M1.2 6.1h3", pz, 0.6));
      o += p("M131 291V268Q131 260 139 260H177Q184 260 184 268V291z", c("#4f342e", "#f0ad5a")) + R(133, 290, 50, 2, pz);
      // la prensa de tornillo, quien tira de la barra y quien arma los tipos
      o += L("M152 290V265M168 290V265", c("#b07a4c", "#5b3430"), 3) + L("M150 266H170M152 273H168M146 283H174", c("#c98f5a", "#6b3f38"), 2.4) + L("M160 267V277", os, 2) + R(154, 277, 12, 2.6, c("#8a5a3c", "#4b2c30")) + R(149, 279.6, 20, 1.8, blanco) + L("M160 274L176 271", os, 1.3);
      var gente = function (a, b, s, t, f, g, e) { // t: hombre, mujer, doctor con toga o chico; f, la ropa; g, el pelo o el sombrero
        var q = '<ellipse rx="5.5" ry="1.2" fill="#1a1020" opacity=".22"/>';
        if (t === "m") q += p("M-6.5 0Q-5-6-1.8-9H1.8Q5-6 6.5 0z", f) + p("M-2.6-8.5L-2.2-14h4.4L2.6-8.5z", f) + p("M-1.5-7L-3 0H3L1.5-7z", blanco, 'opacity=".55"') + C(0, -16.4, 2.1, piel) + p("M-2.6-16q-.5-3.6 2.6-3.6t2.6 3.6q-2.6-2-5.2 0z", g);
        else if (t === "d") q += p("M-4.5 0L-2.8-13.5q2.8-1.4 5.6 0L4.5 0z", f) + p("M-1-14H1L.8 0H-.8z", blanco, 'opacity=".5"') + C(0, -16.4, 2.1, piel) + p("M-3.6-17h7.2l-.8-2.6h-5.6z", g);
        else q += L("M-1.3 0V-5M1.3 0V-5", blanco, 1.5) + p("M-3.6-4.5L-2.7-13.5q2.7-1.4 5.4 0L3.6-4.5z", f) + L("M0-13V-6", blanco, 1) + C(0, -16.2, 2.1, piel) + (g ? p("M-4.2-17.2q4.2 1 8.4 0-1.5-1.2-2-3.2h-4.4q-.5 2-2 3.2z", g) : p("M-2.5-15.5q-.4-3.6 2.5-3.6t2.5 3.6l-.8 1q.3-3-1.7-3t-1.7 3z", blanco));
        return G(a, b, s, q + (e || ""));
      };
      var azul = c("#2f5a8c", "#3a5286"), bor = c("#8c2b48", "#7c3557"), ver = c("#4f7a5c", "#3c6060"), neg = c("#33292f", "#171328"), mos = c("#d3a744", "#a08050"), gris = c("#8b95a8", "#666a94"), br = function (d) { return L(d, piel, 1.3); };
      o += gente(178, 291, 0.95, "h", ver, neg, br("M-2-11l-3-3")) + gente(139, 291, 0.95, "d", bor, neg, R(3, -9, 6, 1.6, c("#c98f5a", "#6b3f38")) + br("M2-11l3 2"));

      // el café: piedra, mansarda de pizarra y toldo
      o += B(194, 226, 68, 66, c("#f3dfd6", "#756a94")) + p("M192 226L198 210H258L264 226z", c("#5d6c8c", "#35355f")) + L("M191 226.5H265M194 248.5H262", blanco, 1.8);
      [204, 223, 242].forEach(function (a) { o += R(a - 1, 213, 10, 11, blanco) + ve(a + 1, 215, 6, 8) + ve(a, 231, 8, 13) + L(M("M", a - 1, 246, "h10"), os, 1); });
      o += R(198, 264, 60, 28, c("#6a3b3a", "#4a2c4a"));
      for (i = 0; i < 5; i++) o += R(200 + i * 11.6, 267, 9.4, i === 2 ? 25 : 18, c("#dce6ea", luz)) + L(M("M", 204.7 + i * 11.6, 267, "v", i === 2 ? 25 : 18), c("#6a3b3a", "#4a2c4a"), 0.9);
      for (i = 0; i < 9; i++) o += p(M("M", 197 + i * 7, 256, "h7L", 200.5 + i * 7.9 - 9 + 7.9, 269, "q-3.95 4-7.9 0z"), i % 2 ? blanco : c("#a8323a", "#9a3a55"));

      // la casa de la librería, con frontón escalonado
      o += p("M266 292V216h6v-7h6v-7h6v-7h10v7h6v7h6v7h6V292z", c("#c77a5c", "#6f4468")) + p("M303 292V209h3v7h6V292z", "#2a1020", 'opacity=".16"') + L("M266 216h6v-7h6v-7h6v-7h10v7h6v7h6v7h6", blanco, 1.8);
      [[285.5, 206], [273, 224], [285.5, 224], [298, 224], [273, 245], [285.5, 245], [298, 245]].forEach(function (q) { o += ve(q[0], q[1], 7, 12); });
      o += R(270, 266, 24, 20, c("#2f4f46", "#25344a")) + R(272, 268, 20, 14, c("#f3e2bd", luz)) + R(298, 267, 9, 25, c("#2f4f46", "#25344a"));
      for (i = 0; i < 9; i++) o += R(273 + i * 2, 269 + (i % 3), 1.5, 5.5 - (i % 3), [bor, azul, ver, mos][i % 4]) + R(273 + i * 2, 276.5 + (i % 2), 1.5, 5 - (i % 2), [azul, mos, bor][i % 3]);

      // el observatorio: el salón de ventanas altas y, en la azotea, el anteojo
      var pi = c("#efe3da", "#857ba4"), la = c("#b0604c", "#64405f");
      o += B(316, 236, 88, 56, la) + R(313, 233, 94, 4, pi) + L("M318 238V291M402 238V291", pi, 4) + B(330, 174, 52, 60, la) + p("M330 174h11v60h-11z", "#fff", 'opacity=".1"') + L("M341 176V232M371 176V232M331.5 176V232M380.5 176V232", pi, 2.6) + R(326, 171, 60, 4, pi) + R(326, 205, 60, 2, pi);
      [[344.5, 180, 10, 21], [358, 180, 10, 21], [334.3, 181, 4.4, 20], [373.8, 181, 4.4, 20], [344.5, 212, 10, 15], [358, 212, 10, 15], [326, 245, 9, 15], [342, 245, 9, 15], [370, 245, 9, 15], [386, 245, 9, 15], [326, 269, 9, 14], [386, 269, 9, 14]].forEach(function (q) { o += ve(q[0], q[1], q[2], q[3]); });
      o += p("M351 292V271q9-12 18 0V292z", pi) + p("M354 292V273q6-7 12 0V292z", c("#4a2f2a", luz)) + L("M327 165H385M328 165V171M336 165V171M344 165V171M352 165V171M360 165V171M368 165V171M376 165V171M384 165V171", pi, 1.5);
      o += L("M360 170V150M354 171L360 156 366 171", os, 1.4) + L("M343 161L389 134", c("#7c3a32", "#b98a5c"), 3.6) + L("M339.5 163L344 160.4M385 136.4L390 133.4", oro, 4.4) + gente(334, 171, 0.95, "d", azul, neg, br("M2-12l4-1"));
      // la esfera armilar
      o += G(396, 224, 1, L("M0 9V6M-4 9H4", os, 1.6) + C(0, 0, 6.5, "none", 'stroke="' + oro + '" stroke-width="1.3"') + '<ellipse rx="6.5" ry="2.2" fill="none" stroke="' + oro + '" stroke-width="1.1" transform="rotate(-24)"/>' + L("M-3-7.5L3 7.5", oro, 1) + C(0, 0, 1.6, azul));
      // los tilos
      [[424, 292, 1], [300, 0, 0]].forEach(function (q) { if (q[2]) { o += L(M("M", q[0], q[1], "V", q[1] - 40), os, 4); for (i = 0; i < 22; i++) { var a = rnd() * 6.28, d = Math.sqrt(rnd()); o += C(z(q[0] + Math.cos(a) * d * 19), z(q[1] - 54 + Math.sin(a) * d * 25), z(9 - i * 0.2), c(["#4f7d55", "#6a9a62", "#8ab478"], ["#1f3f48", "#2c5054", "#3d6660"])[Math.floor(i / 8)]); } } });

      // la plaza, empedrada
      o += R(0, 289, 430, 53, c("#cdb9b9", "#423b60"));
      for (i = 0, k = 291; k < 342; k += 2.6 + i * 0.6, i++) o += p(M("M", -(i * 5) % 11, k + i * 0.25, "H430"), "none", 'stroke="' + c(i % 3 ? "#e9dcd6" : "#e1d1cc", i % 3 ? "#544d72" : "#4d466b") + '" stroke-width="' + z(2 + i * 0.52) + '" stroke-dasharray="' + M(5 + i * 0.9, 0.9, 7 + i, 0.9) + '"');
      // las mesas de la vereda
      [[206, 297], [232, 298], [256, 296]].forEach(function (q, j) {
        o += gente(q[0] - 7, q[1] - 1, 0.92, "h", [azul, mos, ver][j], j % 2 ? "" : neg, br("M2-11l4 1")) + (j < 2 ? gente(q[0] + 8, q[1] - 1, 0.92, j ? "h" : "d", [bor, gris][j], j ? neg : bor, br("M-2-11l-4 1")) : "") + L(M("M", q[0], q[1], "v-7"), os, 1.3) + '<ellipse cx="' + q[0] + '" cy="' + (q[1] - 7.5) + '" rx="6" ry="1.6" fill="' + blanco + '"/>' + R(q[0] - 2, q[1] - 10, 2, 2.4, azul) + (N ? C(q[0] + 2, q[1] - 11, 5, luz, 'opacity=".35"') : "") + R(q[0] + 1.5, q[1] - 11, 1, 3, c("#e8d9b8", "#fff2c8"));
      });
      // los faroles de aceite
      [194, 310].forEach(function (a) { o += L(M("M", a, 262, "h7v2"), os, 1.3) + p(M("M", a + 4.8, 264, "h4.4l-.8 6h-2.8z"), c("#f4e6b8", "#fff0c4")) + (N ? C(a + 7, 267, 11, luz, 'opacity=".3"') : ""); });
      // quien habla subido a un cajón, y la ronda que lo escucha
      o += R(300, 304, 12, 7, c("#a8754a", "#5b4056")) + gente(306, 304, 1.1, "h", bor, "", L("M2.5-12l6-5", piel, 1.4) + R(-7, -12, 4, 5, blanco) + br("M-2-12l-3 1"));
      o += gente(283, 311, 1.1, "m", mos, blanco) + gente(292, 316, 1.15, "h", azul, neg) + gente(322, 312, 1.1, "d", neg, neg) + gente(333, 316, 1.15, "m", azul, bor) + gente(313, 320, 1.2, "h", gris, neg) + gente(302, 321, 0.8, "h", ver, "");
      // la vendedora de hojas, el que lee, la que mira la luna con su anteojo
      o += gente(246, 318, 1.2, "m", ver, blanco, R(3, -12, 7, 5, blanco) + R(4, -13.5, 7, 5, blanco) + L("M5.5-12h4M5.5-10.5h4", pz, 0.6) + br("M2-12l3 2")) + gente(262, 315, 1.15, "h", neg, "", p("M2-13l7-1v6l-7 1z", blanco) + L("M3.5-11l4-.6M3.5-9.5l4-.6", pz, 0.6));
      o += gente(366, 314, 1.15, "m", bor, neg, p("M2-12l4-1.5 4 1.5v4l-4-1.5-4 1.5z", blanco)) + gente(384, 318, 1.2, "h", mos, neg, br("M2-12l5-3")) + gente(394, 319, 0.85, "m", azul, mos) + gente(182, 312, 1.1, "d", bor, bor, R(-6, -11, 4, 5, ver)) + gente(160, 310, 1.05, "m", gris, mos, br("M2-11l4 3") + p("M4-8h6l-1 5h-4z", mos));
      // un perro
      o += G(216, 322, 1, p("M-6-7H3l1-3 4 1.5 1 1.5-2.5 1L5-3v3H3.5V-3H-3.5v3H-5v-4l-3-4z", c("#a8754a", "#8a7284")));
      return o;
    },
    // un reloj de bolsillo: con la tapa cerrada, abierto y en plata
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2, r = h - 6, y = 3.5,
        m = ac ? ["#7a5514", "#d9a93f", "#f8dd92", "#fffaf0"] : ya ? ["#7a5514", "#cf9f3e", "#f3d58a", "#7d2440"] : ["#5d6472", "#b7bdc8", "#eef0f4", "#ffffff"],
        t = function (f, w, x) { return 'stroke="' + f + '" stroke-width="' + w + '" ' + (x || ""); };
      var o = K.C(0, y + 3.5, r + 1, "#1c0f14", 'opacity=".24"') + K.C(0, -r - 1.5, ac ? 6 : 4.5, "none", t(m[0], ac ? 5 : 4.2)) + K.C(0, -r - 1.5, ac ? 6 : 4.5, "none", t(m[1], ac ? 2.6 : 2)) + K.R(-3.5, -r - 1, 7, 7, m[1], t(m[0], 1.2) + 'rx="1.5"') +
        K.C(0, y, r, m[1], t(m[0], 2)) + K.C(0, y, r - 2.5, "none", t(m[2], 1.4)) + K.C(0, y, r - 5, m[3], t(m[0], 1.2));
      o += '<g transform="translate(0 ' + y + ')">' + K.rueda(r - (ya ? 8.5 : 9), ya ? 20 : 12, function (a, X, Y, i) {
        return ya ? K.C(X.toFixed(1), Y.toFixed(1), 1.1, m[2]) : '<path d="M-1.6-2.2V2.2' + (i % 3 ? "" : "M1.6-2.2V2.2") + '" transform="translate(' + X.toFixed(1) + " " + Y.toFixed(1) + ") rotate(" + (a * 57.3 + 90).toFixed(0) + ')" ' + t(ac ? "#3a2420" : "#5d6472", ac ? 1.5 : 1.2) + "/>";
      }) + "</g>";
      return { s: s, svg: o, color: ya ? "#ffe9c4" : ac ? "#7d2440" : "#244f7c", ico: ac ? 36 : 25, dy: y };
    },
    // adoquines, y una escarapela de tanto en tanto
    via: function (K, V, N) {
      var at = V.at, J = V.linea, rnd = K.azar(89), s, i, u, q, k = 0, d = ["", "", ""], T = N ? ["#77708f", "#696283", "#857d9c"] : ["#cdbfc4", "#bbaab3", "#ddd1d2"],
        o = V.trazo(N ? "#1c182c" : "#5c4a56", V.hw * 2 + 4) + V.trazo(N ? "#3a3450" : "#8d7a84", V.hw * 2);
      for (s = 4; s < V.len - 6; s += 9.3, k++) for (i = 0; i < 4; i++) {
        u = -13.8 + i * 9.2 + (k % 2 ? 2 : -2);
        d[Math.floor(rnd() * 3)] += "M" + J([at(s, u - 0.8), at(s, u + 0.8)]);
      }
      d.forEach(function (x, j) { o += '<path d="' + x + '" fill="none" stroke="' + T[j] + '" stroke-width="7.2" stroke-linecap="round"/>'; });
      // azul, blanco y rojo, de cinta plegada
      for (s = 190; s < V.len - 40; s += 139) {
        q = at(s, 0);
        o += '<g transform="translate(' + q[0].toFixed(1) + " " + q[1].toFixed(1) + ') rotate(18)">' + K.C(0, 2, 13, "#1c1020", 'opacity=".3"') + K.p("M-5 8L-8 21-4 18.5-1 21 0 9zM5 8L8 21 4 18.5 1 21 0 9z", N ? "#8f3040" : "#a8323a") +
          [[9.6, 3.6, N ? "#35598c" : "#244f7c", 14], [6.6, 2.8, N ? "#d8cfe0" : "#fbf6ef", 11], [3.4, 2.2, N ? "#a83c4c" : "#b8323a", 8]].map(function (v) { return K.C(0, 0, v[0], v[2]) + K.rueda(v[0], v[3], function (a, x, y) { return K.C(x.toFixed(1), y.toFixed(1), v[1], v[2]); }); }).join("") + K.C(0, 0, 2, N ? "#e0c080" : "#e8c878") + "</g>";
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
