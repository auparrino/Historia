/*
 * Paisaje 3, los grandes ríos: el Éufrates en Ur, hacia el 2000 a. C.  El
 * zigurat del dios Luna con sus tres escalinatas (y de noche, la luna
 * creciente, que era la suya), las casas de adobe, los canales que salen del
 * río, la cebada en siega, una casa de juncos como las de los sellos y una
 * barca de juncos con ánforas.  El camino es una tira de barro escrita en
 * cuneiforme; los pasos, tablillas redondas de las que usaban los escolares.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[3] = {
    borde: "M0 0H430V330q-66 8-128 1t-152 2T0 328z",
    desde: 0.6,
    franja: 192,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(2112), luz = "#ffcb6b", i, j, o, x, y,
        c = function (d, n) { return N ? n : d; },
        L = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "")); },
        E = function (x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (e || "") + "/>"; },
        en = function (x, y, s, q) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + (s < 0 ? " " + -s : "") + ')">' + q + "</g>"; },
        fuego = function (x, y, s) { return en(x, y, s, (N ? C(0, -5, 13, "#ffb04a", 'opacity=".25"') : "") + p("M-3 0h6l-1.2-3h-3.6z", c("#5a3a24", "#2a1c2c")) + p("M-2.4-3q-1.6-4 2.2-8 3.8 4 2.4 8z", "#ff9a3c") + p("M-1.2-3q-.6-2.5 1.2-5 1.8 2.5 1.1 5z", "#fff0b8")); };
      o = K.sky(N ? [[0, "#0e1736"], [0.48, "#22305e"], [0.68, "#4a4673"], [0.76, "#7c5a74"]] : [[0, "#b2d8e0"], [0.34, "#e6ecd8"], [0.56, "#fbe7bf"], [0.74, "#f5cb92"]]);
      o += N ? K.estrellas(K.azar(4)) + p("M66 190A17 17 0 1 0 90 206 14.5 14.5 0 1 1 66 190z", "#fdf1cf", 'transform="translate(0 7)"') : C(76, 208, 33, "#fff3d0", 'opacity=".5"') + C(76, 208, 18, "#fffaea");
      if (!N) [[126, 186, 50], [160, 194, 32], [18, 182, 36]].forEach(function (n) { o += R(n[0], n[1], n[2], 4, "#fff", 'rx="2" opacity=".55"'); });
      o += K.pajaro(150, 212, 0.6, c("#8a6a50", "#8d9ac4")) + K.pajaro(168, 218, 0.45, c("#8a6a50", "#8d9ac4")) + K.pajaro(136, 220, 0.4, c("#8a6a50", "#8d9ac4"));

      // la llanura: franjas de cebada y huerta, con los canales entre medio
      o += p("M0 236Q140 231 430 236V300H0z", c("#cdb276", "#4a4766"));
      o += L("M0 236Q140 231 260 234", c("#8f9a5a", "#3a4a5c"), 2.6, 'stroke-dasharray="1 4 6 3 2 5"');
      var fr = [["#e2b94e", "#7a6c62"], ["#86a050", "#3e5a58"], ["#edcb6a", "#8a7a68"], ["#a9b45c", "#50685c"], ["#d9a93e", "#6e6058"], ["#7a9648", "#38524f"]];
      for (i = 0; i < 9; i++) { x = 128 + (i - 4.5) * 15; y = 128 + (i - 4.5) * 64; o += p("M" + x + " 239h13.5L" + (y + 54) + " 272H" + y + "z", c(fr[i % 6][0], fr[i % 6][1])); }
      for (i = 0; i < 10; i++) { x = 127 + (i - 4.5) * 15; y = 123 + (i - 4.5) * 64; o += p("M" + x + " 239h1.4L" + (y + 9) + " 272H" + y + "z", c("#5aa0ae", "#3c5f92")); }
      o += p("M0 249.5H300V251.5H0z", c("#5aa0ae", "#3c5f92")) + p("M0 251.5H300V252.5H0z", c("#a8854a", "#34304a"));

      // palmeras datileras
      var palma = function (x, y, s, z) {
        var v = [c("#4f7a3c", "#2b4648"), c("#739a4c", "#3f6259"), c("#9ab85e", "#5c8070")], q = E(3, 0, 11, 2, "#2a1a10", 'opacity=".2"') + p("M-2.6 0Q-1.5-22 .5-44L3.5-44Q2.5-20 2.8 0z", c("#8a5f3a", "#3a2c40")), k;
        for (k = 0; k < 8; k++) q += L("M" + (-2 + k * 0.3).toFixed(1) + " " + -(3 + k * 5) + "q2.2 1.6 4.4 0", c("#5f3d24", "#261c30"), 1);
        [[-22, 2], [-25, -9], [-19, -20], [-8, -27], [6, -27], [18, -20], [25, -9], [22, 2], [-12, 8], [13, 8]].forEach(function (h, k) {
          var a = h[0], b = h[1] + z, d = Math.abs(a) * 0.5 + 9;
          q += p("M2-45Q" + (a * 0.55).toFixed(1) + " " + (-45 + b - d * 0.55).toFixed(1) + " " + (a + 2) + " " + (-45 + b + 5) + "Q" + (a * 0.5).toFixed(1) + " " + (-45 + b * 0.8 - d * 0.1).toFixed(1) + " 2-43z", v[k > 7 ? 0 : k % 2 ? 1 : 2 - (k % 3 ? 0 : 2)]);
        });
        return en(x, y, s, q + E(-2, -39, 2.4, 4, c("#b5622a", "#7a4a48")) + E(5.5, -39, 2.4, 4, c("#c9782f", "#8a5a50")));
      };
      o += palma(204, 250, 0.42, 1) + palma(216, 252, 0.52, 0) + palma(250, 254, 0.62, 2) + palma(236, 251, 0.4, 0) + palma(12, 256, 0.66, 0) + palma(30, 257, 0.52, 2);

      // el zigurat: tres cuerpos en talud, con sus contrafuertes y desagües
      o += '<g transform="translate(346 268)">';
      var cuerpo = function (a, b, y0, y1, f, s, n) {   // media base, media cima
        var q = p("M" + -a + " " + y0 + "L" + -b + " " + y1 + "H" + b + "L" + a + " " + y0 + "z", f), k, u, w;
        for (k = 0; k < n; k++) { u = -1 + (k * 2 + 1) / n; w = a / n * 0.5; q += p("M" + (u * a - w / 2).toFixed(1) + " " + y0 + "L" + (u * b - w / 2).toFixed(1) + " " + (y1 + 3) + "h" + w.toFixed(1) + "L" + (u * a + w / 2).toFixed(1) + " " + y0 + "z", s); }
        return q + R(-b - 1, y1 - 2.5, b * 2 + 2, 3.6, c("#f2d6a4", "#9a86a0")) + R(-b - 1, y1 + 1, b * 2 + 2, 1.3, "#2a140a", 'opacity=".25"') + p("M" + a * 0.45 + " " + y0 + "L" + b * 0.45 + " " + y1 + "H" + b + "L" + a + " " + y0 + "z", "#2a140a", 'opacity=".13"');
      };
      o += R(-15, -105, 30, 19, c("#2f6f9a", "#3c68a0")) + R(7, -105, 8, 19, c("#235577", "#2c4c7c")) + R(-17, -107.5, 34, 3.5, c("#f2d6a4", "#9a86a0"));
      for (i = 0; i < 6; i++) o += p("M" + (-16 + i * 5.7) + " -107v-3.5h3.4v3.5z", c("#f2d6a4", "#9a86a0")) + R(-13.5 + i * 5, -102, 1.3, 15, c("#7fb4cc", "#6f97c4"));
      o += p("M-3.5-86v-9q3.5-4 7 0v9z", c("#3a1f14", luz));
      o += cuerpo(37, 34, -66, -86, c("#d08a58", "#7a5c74"), c("#b87044", "#664a66"), 7) + cuerpo(60, 56, -42, -66, c("#b9603c", "#6c4a66"), c("#9c4a2c", "#563a58"), 11) + cuerpo(94, 86, 2, -42, c("#dca468", "#86687c"), c("#c4864c", "#705470"), 15);
      for (i = 0; i < 7; i++) for (j = 0; j < 2; j++) o += R(-78 + i * 26 - j * 5, -30 + j * 15, 3, 1.3, c("#8a5230", "#43304c"));
      o += p("M-94 2L-93-3H93L94 2z", c("#5f3a28", "#33243c"));
      // las escalinatas: dos pegadas al muro y una al frente, que se juntan en la puerta
      o += p("M-90 3V-3L-11-43H-5V-34L-76 3z", c("#f2d6a4", "#a892a8")) + p("M90 3V-3L11-43H5V-34L76 3z", c("#e3bf88", "#927c96"));
      for (i = 0; i < 15; i++) { x = -84 + i * 5.2; y = -6 - i * 2.5; o += L("M" + x.toFixed(1) + " " + (y + 1) + "v" + 6.5 + "M" + (-x).toFixed(1) + " " + (y + 1) + "v6.5", c("#b98a58", "#665070"), 0.9); }
      o += p("M-15 10L-6-42H6L15 10z", c("#fbe6bd", "#bba4b4")) + p("M-15 10L-6-42H-4L-11 10zM15 10L6-42H4L11 10z", c("#d9ae74", "#7f6886"));
      for (i = 0; i < 16; i++) { y = 9 - i * 3.3; x = 11 - i * 0.44; o += L("M" + (-x).toFixed(1) + " " + y.toFixed(1) + "h" + (x * 2).toFixed(1), c("#c99a62", "#7a6482"), 0.9); }
      o += p("M-10-42V-54H10V-42z", c("#e8c08a", "#9a82a0")) + R(-11.5, -56, 23, 3, c("#fbe6bd", "#bba4b4")) + p("M-4-42v-6q4-5 8 0v6z", c("#3a1f14", luz)) + p("M-4.5-66L-3.5-86H3.5L4.5-66z", c("#fbe6bd", "#bba4b4"));
      for (i = 0; i < 6; i++) o += R(-4, -69 - i * 3.2, 8, 0.8, c("#c99a62", "#7a6482"));
      o += fuego(-52, -68.5, 0.7) + fuego(52, -68.5, 0.7) + fuego(-15, -44, 0.6) + fuego(15, -44, 0.6);
      // los que suben con ofrendas
      for (i = 0; i < 6; i++) { x = [-3, 4, -2, 3, -50, 44][i]; y = [4, -5, -16, -27, -18, -15][i]; j = 1 - i * 0.07; o += en(x, y, j, p("M-1.8 0l.4-5h2.8l.4 5z", c("#fffaf0", "#cfc0cc")) + R(-1.4, -7.5, 2.8, 3, c("#9a6040", "#6b4a52")) + C(0, -8.8, 1.4, c("#9a6040", "#6b4a52"))); }
      o += "</g>";

      // las casas de adobe, de azotea
      var casa = function (x, y, w, h, k) {
        var q = R(x, y - h, w, h, c(["#eccd98", "#dcae74", "#f5deb0", "#cf9c62"][k % 4], ["#7c667e", "#6a5570", "#8a748a", "#5e4a66"][k % 4])) + R(x + w * 0.74, y - h, w * 0.26, h, "#2a140a", 'opacity=".14"') + R(x - 0.8, y - h - 1.6, w + 1.6, 2.4, c("#fbe9c4", "#9c869c")) + R(x + 3, y - 6, 3.4, 6, c("#5f3a28", k % 2 ? luz : "#2a1e34"));
        for (var a = 0; a < (w - 10) / 6; a++) q += R(x + 9 + a * 6, y - h + 4, 2, 2.4, c("#5f3a28", rnd() > 0.35 ? luz : "#2a1e34"));
        return q;
      };
      for (i = 0; i < 9; i++) o += casa(244 + i * 22 - (i > 3 ? -18 : 0), 277 + (i % 2) * 2, 17 + rnd() * 5, 10 + rnd() * 6, i);
      o += palma(262, 280, 0.66, 1) + palma(408, 280, 0.6, 0) + palma(312, 282, 0.5, 2);
      for (i = 0; i < 6; i++) o += casa(232 + i * 20 + (i > 3 ? 62 : 0), 285 - (i % 2), 15 + rnd() * 5, 8 + rnd() * 5, i + 2);

      // el río
      o += p("M0 270Q70 266 150 272T300 283 430 285V326Q300 330 190 322T0 308z", c("#3f94a6", "#2a4678")) + p("M0 270Q70 266 150 272T300 283 430 285V289Q300 288 200 281T0 276z", c("#8cc6c4", "#4f6ba0"));
      o += L("M28 284h34M90 290h26M150 283h20M296 300h34M350 294h40M270 309h24M372 308h30M130 302h22", c("#fff", "#a9bce0"), 1.4, 'opacity="' + c(0.6, 0.45) + '"');
      if (N) o += L("M70 276h16M66 281h20M72 286h14", "#fdf1cf", 1.6, 'opacity=".7"') + L("M340 290h12M336 295h20M342 300h10", luz, 1.7, 'opacity=".5"');

      // la gente: faldellín de lana y el torso al aire; ellas, el hombro descubierto
      var piel = c("#9a5f3c", "#7c5660"), lana = c("#fff6e2", "#c9bac8"), pelo = c("#2a1812", "#1d1626");
      var gente = function (x, y, s, m, ex) { return en(x, y, s, E(0, 0.3, 6, 1.2, "#2a1a10", 'opacity=".22"') + L("M-1.5-4V-.5M1.7-4V-.5", piel, 1.8) + p("M-2.6-15H2.6L2.4-9H-2.4z", piel) + p(m ? "M-2.8-9.5L-2.7-15 2.7-12 3.8-3H-3.8z" : "M-2.7-10H2.7L3.7-4H-3.7z", m && m !== 1 ? m : lana) + C(0.3, -17.5, 2.5, piel) + (m ? p("M-2.4-17Q-2.6-20.5.4-20.4 3.2-20 2.8-18-.2-18.8-.8-14.5-3-14.5-2.4-17z", pelo) : "") + ex); };
      // la barca de juncos: las puntas levantadas, las ataduras, las ánforas y el botador
      var jun = c("#d9ac54", "#8f7a6c"), jo = c("#a87a30", "#5e4c58");
      o += E(212, 305, 47, 3, "#0c2c3a", 'opacity=".3"') + p("M164 278Q166 297 184 300H240Q258 297 261 276L265 277Q264 303 243 306H181Q161 303 160 279z", jo) + p("M163 279Q168 296 185 297.5H239Q256 295 261.5 277L264 279Q262 300 242 303H182Q164 300 161 280z", jun);
      for (i = 0; i < 12; i++) o += L("M" + (172 + i * 7.2) + " " + (i === 0 || i === 11 ? 292 : 297.5) + "l-1 7", jo, 1.2);
      o += C(162.5, 277.5, 2.3, jo) + C(263, 276, 2.3, jo);
      for (i = 0; i < 4; i++) o += p("M" + (196 + i * 8.5) + " 298q-4-6-1.2-10v-2.5h3.6v2.5q2.8 4-1.2 10z", c(i % 2 ? "#b5622f" : "#cf8a4c", i % 2 ? "#6e4650" : "#8a6068")) + R(194 + i * 8.5, 285, 5.2, 1.2, c("#8a4522", "#4f3240"));
      o += gente(182, 298, 1.15, 0, L("M2-14L6.5-15", piel, 1.7) + L("M9-27L1 6", c("#7a522c", "#4a3644"), 1.3)) + gente(238, 298, 1.08, 1, L("M-2-13L-5.5-11", piel, 1.7));
      if (N) o += fuego(254, 290, 0.75);

      // la orilla de acá: la casa de juncos, el cigoñal y la siega
      o += p("M0 298Q90 302 180 313T330 314 430 306V342H0z", c("#a9853f", "#4a3c50")) + p("M118 342Q130 318 196 317.5 290 322 306 342z", c("#e5bd54", "#85725e"));
      o += p("M326 342Q338 322 430 316V342z", c("#c29a50", "#584858"));
      for (i = 0; i < 90; i++) { x = 122 + rnd() * 178; y = 322 + rnd() * 16; if (y < 318 + Math.abs(x - 208) * 0.16) y += 8; o += L("M" + x.toFixed(0) + " " + y.toFixed(0) + "q.5-4 " + (rnd() * 3 - 1).toFixed(1) + "-8", c(["#c4922e", "#f6dc8c", "#dba93c"][i % 3], ["#5c4c4c", "#a8946e", "#705e54"][i % 3]), 1.4); }
      o += E(388, 320, 42, 3.5, "#2a1a10", 'opacity=".2"') + p("M352 319V300Q353 281 387 280 421 281 422 300V319z", jun) + p("M400 281Q421 283 422 300V319H404V300Q404 288 400 281z", jo, 'opacity=".55"');
      for (i = 0; i < 5; i++) { x = 13 + i * 5; o += L("M" + (387 - 34.5 + i * 7) + " 319V" + (300 - i) + "Q" + (387 - 34 + i * 7) + " " + (284 - i * 0.5) + " 387 " + (281 - i * 0.3) + "M" + (387 + 34.5 - i * 7) + " 319V" + (300 - i) + "Q" + (387 + 34 - i * 7) + " " + (284 - i * 0.5) + " 387 " + (281 - i * 0.3), i ? jo : c("#f0cd7c", "#b09a82"), i ? 1 : 2.6); }
      o += palma(425, 322, 0.84, 1);
      o += p("M378 319v-15q9-12 18 0v15z", c("#4a2c1a", N ? "#ffb85a" : "")) + L("M378 319v-15q9-12 18 0v15", c("#f0cd7c", "#b09a82"), 2);
      // el cigoñal que sube el agua al canal
      o += L("M311 322V298M317 322V298M311 300h6", c("#7a522c", "#3c2c3c"), 1.8) + L("M299 288L330 305", c("#7a522c", "#3c2c3c"), 1.7) + C(330.5, 306, 3.2, c("#8a5f3a", "#54404c")) + L("M299 288V307", c("#7a522c", "#8a7480"), 0.9) + p("M296 307h6l-1 5h-4z", c("#5f3a28", "#33243c"));
      o += gente(294, 324, 1.05, 0, L("M1.5-14L4.5-16", piel, 1.7));
      // segadores con hoces de barro y gavillas
      o += gente(150, 326, 1.15, 0, L("M2-13.5L6-10", piel, 1.7) + L("M6-10q5-1 4.5 4", c("#8a4522", "#d0b8b0"), 1.3)) + gente(176, 329, 1.15, c("#c8673a", "#8c5a5e"), L("M2-13L6-11.5", piel, 1.7) + p("M4-6l3-9 4 1-2 9z", c("#f0cd7c", "#b09a82"))) + gente(228, 328, 1.12, 0, L("M-2-13.5L-6-10", piel, 1.7) + L("M-6-10q-5-1-4.5 4", c("#8a4522", "#d0b8b0"), 1.3));
      [[196, 326], [206, 328], [252, 328]].forEach(function (a) { o += p("M" + (a[0] - 3) + " " + a[1] + "l1.5-5-3-7q4.5-2.5 9 0l-3 7 1.5 5z", c("#f0cd7c", "#b09a82")) + R(a[0] - 1.8, a[1] - 6, 3.6, 1.3, jo); });
      return o;
    },

    // una tablilla redonda de escolar, con su ronda de cuñas
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 94 : 68, h = s / 2 - 1, i, a, r, o = "";
      var T = ya ? ["#5a2a14", "#9c4f2a", "#b9683c", "#7d3a1c", "#e0a070"] : ac ? ["#143c50", "#1f6378", "#2f7f92", "#fff2d4", "#f0c256"] : ["#8a6036", "#d9b584", "#ebcfa4", "#fbf3e0", "#9a6a3a"];
      var disco = function (e, f, x) {
        var q = [];
        for (i = 0; i < 40; i++) { a = i / 40 * 6.2832; r = h - 2 - e + Math.sin(a * 2 + 1) * 0.9 + Math.sin(a * 5) * 0.5; q.push((Math.cos(a) * r).toFixed(1) + " " + (Math.sin(a) * r).toFixed(1)); }
        return K.p("M" + q.join("L") + "z", f, x);
      };
      o = disco(0, "#1c0f06", 'opacity=".26" transform="translate(0 4.5)"') + disco(0, T[0]) + '<g transform="translate(0 -1)">' + disco(1.5, T[1]) + "</g>" + disco(4, T[2], ac ? "" : 'opacity=".55"');
      if (ac) o += K.C(0, 0, h - 4, "none", 'stroke="#f0c256" stroke-width="1.8"');
      o += K.rueda(h - (ac ? 12 : 9.5), ac ? 18 : 14, function (n, x, y, j) { return '<path d="M-3.2-4.4H3.2L0 .2zM0-1V5" transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (n * 57.3 + (j % 3 ? 90 : 45)).toFixed(0) + ") scale(" + (ac ? 1 : 0.78) + ')" fill="' + T[4] + '" stroke="' + T[4] + '" stroke-width="1.3" stroke-linecap="round"/>'; });
      o += K.C(0, 0, h - (ac ? 19 : 15.5), T[3], 'stroke="' + (ac ? "#f0c256" : T[0]) + '" stroke-width="' + (ac ? 2.4 : 1.3) + '"');
      return { s: s, svg: o, color: ya ? "#ffe6c8" : ac ? "#9a4a1c" : "#1d5a6e", ico: ac ? 35 : 23, dy: 0 };
    },

    // una tira de barro: los renglones marcados y las cuñas adentro
    via: function (K, V, N) {
      var rnd = K.azar(3300), s, j, q, r, g = "", h = "", u, osc = N ? "#3c2618" : "#8a5428", o = V.trazo(N ? "#3a2416" : "#95602f", V.hw * 2 + 4) + V.trazo(N ? "#8a6242" : "#cf9f68", V.hw * 2) + V.trazo(N ? "#9a7250" : "#dcb27e", V.hw * 2 - 7);
      var pt = function (a, b) { var v = V.at(a, b); return v[0].toFixed(1) + " " + v[1].toFixed(1); };
      for (s = 6; s < V.len; s += 30) {
        h += "M" + pt(s, -15.5) + "L" + pt(s, 15.5);
        for (j = 0; j < 6; j++) {
          u = s + 8.5 + (j > 2 ? 12.5 : 0); q = V.at(u, -10 + (j % 3) * 10); r = V.at(u + 3, -10 + (j % 3) * 10);
          g += '<path d="' + ["M-5-3.2V3.2L0 0zM-2 0H6.5", "M-5-3.2V3.2L0 0zM-2 0H6.5", "M-3-4L-3 4 1.5 0z", "M-6-3V0.8L-2.5-1zM-4-1H5M-6 1.2V4.8L-2.5 3zM-4 3H5"][Math.floor(rnd() * 4)] + '" transform="translate(' + q[0].toFixed(1) + " " + q[1].toFixed(1) + ") rotate(" + (Math.atan2(r[1] - q[1], r[0] - q[0]) * 57.3 + [0, 90, 0, 90, 45][Math.floor(rnd() * 5)]).toFixed(0) + ')"/>';
        }
      }
      return o + '<path d="' + h + '" stroke="' + (N ? "#6a4830" : "#b5824c") + '" stroke-width="1.5" stroke-linecap="round"/><g fill="' + osc + '" stroke="' + osc + '" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">' + g + "</g>";
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
