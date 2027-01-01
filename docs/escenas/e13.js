/*
 * Paisaje 13, las canoas: el Pacífico de los que lo poblaron entero.  Una
 * canoa doble con su vela de estera, en garra de cangrejo, llega con gente,
 * plantas y animales a una isla volcánica rodeada de arrecife; la guían la
 * nube que se queda sobre el cerro, los pájaros que vuelven a tierra y las
 * estrellas (arriba, el anzuelo de Maui, que es nuestro Escorpión).  En el
 * islote, una mujer golpea corteza para hacer tapa.  El camino es esa tela
 * entre olas, y cada paso, un anzuelo de hueso.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[13] = {
    borde: "M0 0H430V334q-36-8-72 0t-72 0-72 0-72 0-72 0T0 332z",
    desde: 0.46,
    franja: 196,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1280), luz = "#ffcf72", i, o, x, y,
        c = function (d, n) { return N ? n : d; }, li = function (f, w) { return 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"'; },
        ma = c("#8a5630", "#4e3a4c"), maL = c("#b97d48", "#7a5c68"), maS = c("#5c3620", "#2c2236"), es = c("#e3bd7c", "#a48c86"), esL = c("#f3d9a2", "#c4ac9e"), esS = c("#c08f4e", "#76606c"), pi = c("#9a5f3c", "#5e4048"), pe = c("#2a1a14", "#181222"),
        ta = [c("#f4e6c8", "#b4a6ac"), c("#b0503a", "#84424c"), c("#dda53a", "#a8824c"), c("#7c4a2c", "#54384a")], ho = c(["#3f9460", "#2e7a52", "#7bb85e"], ["#22505a", "#1a3e4e", "#3a7068"]), es2 = c("#fffdf4", "#b8c8e4");
      o = K.sky(N ? [[0, "#07122e"], [0.4, "#10284e"], [0.62, "#245070"], [0.74, "#4a7484"], [1, "#4a7484"]] : [[0, "#8fcbe0"], [0.34, "#c3e5e4"], [0.56, "#f3f0d8"], [0.73, "#fcdcb4"], [1, "#fcdcb4"]]);
      // el cielo que se sabe de memoria
      if (N) {
        o += [96, 78, 60, 42, 24].map(function (w) { return p("M290-20Q330 60 450 110", "none", li("#9db8e0", w) + ' opacity=".035"'); }).join("") + K.estrellas(rnd);
        for (i = 0; i < 50; i++) o += C((rnd() * 430).toFixed(0), (rnd() * 225).toFixed(0), (0.4 + rnd() * 0.5).toFixed(1), "#dfe9ff", 'opacity=".7"');
      }
      // el Escorpión como sale en el sudeste, con la cabeza arriba: las estrellas en su lugar
      var an = [[318, 34], [329, 30], [343, 29], [341, 47], [344, 54], [352, 60], [376, 71], [391, 73], [408, 74], [412, 89], [411, 110], [399, 118], [395, 114], [387, 107]];
      o += p("M318 34L341 47 329 30M341 47L343 29M341 47L" + an.slice(4).join("L"), "none", li("#fff", 0.7) + ' stroke-dasharray="1 3" opacity=".55"');
      an.forEach(function (q, k) { o += C(q[0], q[1], k === 4 ? 2.4 : 1.5, k === 4 && N ? "#ffc8a0" : "#fff", 'opacity="' + c(0.85, 1) + '"') + (N && k % 4 === 0 ? C(q[0], q[1], 5, "#fff", 'opacity=".15"') : ""); });
      if (!N) o += C(70, 246, 44, "#fff2c8", 'opacity=".55"') + C(70, 246, 20, "#fffbe8");

      // el mar de afuera
      o += R(0, 246, 430, 96, c("#3d9db4", "#1b4a6c")) + R(0, 246, 430, 5, c("#8fd0d0", "#3c7088"));
      if (!N) o += p("M48 251h44l10 4H38zM34 258h72l4 3H30zM50 264h40l6 3H44z", "#fff4d0", 'opacity=".75"');

      // la isla: un volcán viejo, gastado en agujas y valles
      o += '<g transform="translate(6 0)">' + p("M222 250Q246 244 262 232T290 212L304 190 314 194 324 168 332 146 340 152 347 139 356 150 362 172 374 180 384 176 396 200 430 220V252H222z", c("#5fa98a", "#1f4c5e"));
      o += p("M347 139L356 150 362 172 374 180 384 176 396 200 430 220V252H352Q366 226 354 204T347 139zM332 146L340 152 338 176 346 200 336 226 344 250H312Q328 228 322 208T332 146zM304 190L314 194 310 212 318 230 306 250H282Q302 230 304 190z", c("#3f8a74", "#173c50"));
      o += p("M332 146L326 176 330 192M347 139L344 166 352 186M384 176L380 204 390 222M304 190L296 212 300 226M290 212L278 232M400 206L402 228", "none", li(c("#9fd2a4", "#3c7480"), 1.6) + ' opacity=".8"') + p("M348 204q2 8 1 14t1 20", "none", li(c("#e4fbf4", "#a8c8dc"), 1.3));
      // la nube que marca la tierra de lejos
      o += p("M300 166q-2-8 8-8 4-9 14-6 8-8 18-2 12-5 18 3 12-2 12 7 10 0 9 7-40 5-79-1z", c("#fff", "#6d86a6"), 'opacity="' + c(0.9, 0.75) + '"') + "</g>";
      // la costa, con las casas y los cocoteros
      o += p("M214 253Q250 244 330 246T430 244V258H206z", c("#2e7a5a", "#163c4a")) + p("M208 256Q300 249 430 251V261Q300 263 208 256z", c("#f8e7bc", "#8a8494"));
      var coco = function (a, b, dx, h, s) {
        for (var u = a + dx, v = b - h, q = p("M" + a + " " + b + "Q" + (a + dx * 0.1) + " " + (b - h * 0.6) + " " + u + " " + v, "none", li(c("#8f6a4a", "#3c3048"), 2.6 * s)), k = 0; k < 10; k++) {
          var g = Math.PI * (0.9 + k * 0.133), X = Math.cos(g) * 20 * s, Y = Math.sin(g) * 13 * s;
          q += p("M" + u + " " + v + "q" + (X * 0.55).toFixed(1) + " " + (Y * 1.3 - s).toFixed(1) + " " + X.toFixed(1) + " " + (Y + 9 * s).toFixed(1) + " " + (-X * 0.4).toFixed(1) + " " + (-Y * 0.3 - 5 * s).toFixed(1) + " " + (-X).toFixed(1) + " " + (-Y - 9 * s).toFixed(1) + "z", ho[k % 3]);
        }
        return q + C(u - 2 * s, v + 2.6 * s, 1.9 * s, maL) + C(u + 2 * s, v + 3 * s, 1.9 * s, ma);
      };
      [[236, 4, 15], [248, -3, 19], [286, 4, 20], [296, -4, 16], [338, 5, 21], [348, -3, 17]].forEach(function (q) { o += coco(q[0], 254, q[1], q[2], 0.42); });
      var casa = function (a, b, w) { return R(a - w * 0.4, b - 5, w * 0.8, 5, N ? luz : maS) + p("M" + (a - w * 0.38) + " " + b + "v-5M" + (a - w * 0.13) + " " + b + "v-5M" + (a + w * 0.13) + " " + b + "v-5M" + (a + w * 0.38) + " " + b + "v-5", "none", li(ma, 1)) + p("M" + (a - w * 0.56) + " " + (b - 4) + "q" + w * 0.14 + "-9 " + w * 0.36 + "-11h" + w * 0.4 + "q" + w * 0.22 + " 2 " + w * 0.36 + " 11z", esS) + p("M" + (a - w * 0.2) + " " + (b - 15) + "h" + w * 0.4, "none", li(esL, 1.6)); };
      o += casa(266, 256, 20) + casa(317, 255, 26) + casa(371, 255, 18);
      // la laguna, clara, y la rompiente del arrecife
      o += p("M196 260Q300 262 430 259V291Q380 290 320 282T196 262z", c("#7fd6c8", "#2f7a8c")) + p("M214 264Q300 267 430 264M262 273Q340 278 430 275", "none", li(c("#c8f2e4", "#5aa4ac"), 1.4) + ' stroke-dasharray="16 9 5 11"');
      for (i = 0; i < 46; i++) { x = i / 45; y = 260 + 31 * Math.sqrt(x) - 1.5 * x; o += '<ellipse cx="' + (190 + x * 242).toFixed(0) + '" cy="' + (y + rnd() * 1.6).toFixed(1) + '" rx="' + (3 + rnd() * 3.5).toFixed(1) + '" ry="' + (1 + rnd() * 1.1).toFixed(1) + '" fill="' + es2 + '" opacity="' + (i % 3 ? 0.95 : 0.6) + '"/>'; }

      // gente: torso al aire y tela de corteza; f, la tela; m, lo que hace
      var gente = function (a, b, s, f, m, x) { return '<g transform="translate(' + a + " " + b + ") scale(" + s + ')">' + p(m === "s" ? "M-4 0q-1-4 3-5h4q5 1 5 5z" : "M-3.5 0l.3-8h6.4l.3 8h-3l-.5-5-.5 5z", m === "s" ? f : pi) + (m === "s" ? "" : p("M-3.8-4l.6-5h6.4l.6 5z", f)) + p("M-3.3-" + (m === "s" ? 4 : 8) + "l-.5-7.5h7.6l-.5 7.5z", pi) + (m === "m" ? p("M-3.6-7l-.2-6h7.6l-.2 6z", f) : "") + '<g transform="translate(0 ' + (m === "s" ? 4 : 0) + ')">' + C(0, -19, 2.9, pi) + p("M-3.2-18.5q-.5-4.5 3.3-4.5t3.1 3.5q-2.4-1-4.2-.5-.3 2-2.2 1.5z" + (m === "m" ? "M-3.3-20q-1.5 5-.5 8l2 0v-6z" : ""), pe) + "</g>" + (x || "") + "</g>"; };
      var br = function (d) { return p(d, "none", li(pi, 1.9)); };

      // una canoa: dos cascos, la cubierta, el reparo de palma y la vela
      var garra = function (f) {
        return p("M26-10Q-6-44 8-98 14-70 34-62 56-60 70-84 74-44 26-10z", es) + p("M26-10Q-6-44 8-98 10-82 16-74 12-40 26-10z", esL) + p("M26-10Q72-46 70-84 64-72 56-66 54-36 26-10z", esS) +
          p("M26-10Q14-44 21-70M26-10Q27-42 31-63.5M26-10Q38-38 42-63M5-62Q34-44 68-60M4-44Q28-28 58-38", "none", li(esS, 0.8) + ' opacity=".8"') + p("M26-10Q-8-44 8-98M26-10Q76-46 70-84", "none", li(ma, 2)) + p("M8-98q-7-3-11 1M70-84q7-4 10 0", "none", li(f, 1.8));
      };
      // otra, más lejos
      o += '<g transform="translate(116 262) scale(.34)">' + p("M-26-4q20 6 52 5t52-8q-6 13-20 14h-66q-14-2-18-11z", ma) + garra(ta[1]) + "</g>";
      // el oleaje de altura
      for (i = 0; i < 40; i++) { x = (rnd() * 420).toFixed(0); y = (i < 18 ? 262 + rnd() * 36 : 300 + rnd() * 30).toFixed(0); if (x < 190 || y > 297) o += p("M" + x + " " + y + "q5-4 10 0t10 0", "none", li(c("#a6dade", "#5088a4"), 1.3) + ' opacity=".65"'); }
      o += p("M0 312Q60 300 120 311T240 311 360 309 430 306V342H0z", c("#2583a0", "#153c5e"));

      o += '<g transform="translate(176 309)">';
      o += p("M-54-12q12 10 40 10.5H62Q84-3 92-16q2 14-12 19H-34q-16-4-20-15z", maS);
      // el palo, la vela y las cuerdas
      o += p("M26-4L30-66M30-62L-40-8M30-62L74-8", "none", li(maS, 1.3)) + garra(ta[1]);
      o += R(-34, -7, 104, 3.2, maL) + p("M-30-4v6M-10-4v6M12-4v6M34-4v6M56-4v6", "none", li(maS, 1.8));
      // el reparo, con luz adentro, y la carga: cocos, brotes de taro y una gallina
      o += p("M-18-7q0-13 14-13t14 13z", esS) + p("M-18-7q0-13 14-13t14 13M-12-7q1-11 8-13M4-7q-1-11-8-13", "none", li(esL, 1.1)) + p("M-7-7v-4q3-4 6 0v4z", N ? luz : maS) + (N ? C(-4, -9, 9, luz, 'opacity=".22"') : "");
      o += C(54, -9, 2, ma) + C(58, -9, 2, maL) + C(56, -12, 2, ma) + p("M46-7q-1-6-5-8 5-1 5.5 4 0-7 4-8 0 5-3 7.5z", ho[2]);
      // quien lleva el remo del timón, los que viajan y quien mira el cielo y señala
      o += p("M-28-22L-62 6l-5 1 1-5z", maL) + gente(-27, -7, 0.95, ta[0], "", br("M2-14L-2-10M-2-14l-4 2"));
      o += gente(18, -7, 0.9, ta[3], "s", br("M3-9l4 3")) + gente(30, -7, 0.9, ta[2], "m") + gente(66, -7, 1, ta[0], "", br("M3-14.5L12-20M-2-14l-3 6"));
      // el casco de este lado, con sus proas talladas
      o += p("M-64-11q12 11 42 11.5H56Q84-2 98-20q3 15-14 24-5 4-14 4H-38q-20-3-26-19z", ma) + p("M-64-11q12 11 42 11.5H56Q84-2 98-20l.3 4Q86 1 56 4H-24Q-54 3-63-8z", maL) + p("M-28 6.5l3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3", "none", li(esL, 1)) + p("M98-20q-5-2-3-7 4 1 3 7zM-64-11q-5-4-2-9 4 3 2 9z", maS) + "</g>";
      // la espuma que abre
      o += p("M100 317q18-7 34-1 22 7 50 1t50 0 28-4q14 2 22-3-4 10-20 11H130q-22 2-30-4z", c("#2f8fab", "#1a466a")) + p("M118 317q12-5 24 0t24 0 24 0 24 0 24 0 24-2M272 312q8 1 14-4", "none", li(es2, 1.7));

      // el islote, con sus cocoteros y quien hace la tela
      o += '<g transform="translate(-4 -7)">' + p("M318 352Q340 318 378 313T440 308V352z", c("#f9e9c0", "#8e8898")) + p("M318 352Q340 318 378 313T440 308", "none", li(es2, 2.4)) + p("M352 352Q372 326 440 322V352z", c("#ecd39c", "#746e82"));
      o += coco(408, 322, -14, 92, 1.15) + coco(418, 325, 8, 66, 0.95);
      o += p("M396 325q3-9 7-10-1 5 1 9 2-8 7-9-1 6-2 10z", ho[0]) + R(362, 327, 20, 3.4, maL, 'rx="1.7"') + p("M338 336l8-8h15l-5 8z", maS) + p("M342 334l4-4M346 334l4-4M350 334l4-4M354 334l4-4", "none", li(ta[0], 1.2)) + R(361, 325, 14, 2, ta[0]) + gente(384, 331, 1.05, ta[1], "s", br("M-2-10l-6 1") + p("M-7-9l-7-3", "none", li(maS, 2.2)));
      if (N) o += '<g transform="translate(54 -6)">' + C(343, 333, 15, "#ff9d3c", 'opacity=".2"') + p("M339 335q-1-4 2.5-8 3 2 4.5 3 1 3-.5 5z", "#ff8a2b") + p("M341 335q0-3 1.5-4.5 2 2 1.5 4.5z", "#ffe08a") + "</g>";
      o += "</g>";
      // un gaviotín blanco y una fragata, que de tarde vuelven a tierra
      o += p("M0 0Q-9-9-20-7-12-3-6 1L-12 6-4 4 2 4 9 2 5-1Q8-9 18-13 6-12 0 0z", c("#fff", "#c4d0e4"), 'transform="translate(276 222) scale(.62)"') + p("M0 0Q-9-9-20-7-12-3-6 1L-12 6-4 4 2 4 9 2 5-1Q8-9 18-13 6-12 0 0z", c("#fff", "#c4d0e4"), 'transform="translate(258 212) scale(.42)"');
      o += p("M0 0Q-8-7-24-3-13-8-3-6L1-7 5-6Q14-10 24-8 12-6 5 0L3 7 6 14 1 9-3 14-1 7z", c("#33424e", "#0a1830"), 'transform="translate(404 142) scale(.62) rotate(-8)"');
      return o;
    },
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2 - 2, i, a, r, A = [], B = [], q = function (a, r) { return (Math.cos(a) * r * h).toFixed(1) + " " + (Math.sin(a) * r * h).toFixed(1); },
        fo = ya ? "#2e7a62" : ac ? "#0f6482" : "#8fc0c4", hu = ya ? "#f2e6c6" : ac ? "#f5d78e" : "#fffaea", li = ya ? "#164a3c" : ac ? "#08394c" : "#8a7350", so = ac ? "#b0503a" : li;
      // el anzuelo: la caña a la izquierda, la curva abajo y la punta que vuelve para adentro
      for (i = 0; i <= 30; i++) {
        a = -Math.PI * (0.6 + 1.37 * i / 30); r = i > 18 ? (i - 18) / 12 : 0;
        A.push(q(a, 0.95)); B.unshift(q(a, 0.67 + r * 0.1));
      }
      var o = K.C(0, 4, h, "#1c0f06", 'opacity=".24"') + K.C(0, 0, h, li) + K.C(0, 0, h - 1.8, fo) + K.p("M" + q(-2.02, 0.99) + "L" + A.join("L") + "Q" + q(-0.3, 0.98) + " " + q(-0.72, 0.84) + "Q" + q(-0.3, 0.8) + " " + q(-0.02, 0.62) + "L" + B.join("L") + "L" + q(-1.72, 0.66) + "L" + q(-1.66, 0.97) + "z", hu, 'stroke="' + li + '" stroke-width="1.3" stroke-linejoin="round"');
      // la atadura, y el brillo del hueso
      for (i = 0; i < 4; i++) o += K.p("M" + q(-2 - i * 0.1, 0.97) + "L" + q(-2 - i * 0.1, 0.64), "none", 'stroke="' + so + '" stroke-width="' + (ac ? 2.4 : 1.7) + '" stroke-linecap="round"');
      o += K.p("M" + q(-1.68, 0.82) + "Q" + q(-1.3, 0.98) + " " + q(-0.95, 0.8), "none", 'stroke="' + so + '" stroke-width="1.8" stroke-linecap="round"');
      o += K.C(0, 0, h * 0.59, ya ? "#1f6a54" : ac ? "#fffaea" : "#ffffff", 'stroke="' + (ya ? hu : li) + '" stroke-width="' + (ac ? 2 : 1.3) + '"');
      return { s: s, svg: o, color: ya ? "#fff6dc" : ac ? "#a2442f" : "#0f5a74", ico: ac ? 35 : 24, dy: 0 };
    },
    via: function (K, V, N) {
      var at = V.at, J = V.linea, mar = N ? "#124058" : "#1a7894", es = N ? "#7fa4b4" : "#e9f7f2", te = N ? "#a8947e" : "#f0dcb2", ma = N ? "#4a2c26" : "#6e3a22", oc = N ? "#8a5a34" : "#c47f3a", s, k, u, d = "", f = "", g = "", z = [[], []], t;
      var o = V.trazo(N ? "#07202e" : "#0b4256", V.hw * 2 + 5) + V.trazo(mar, V.hw * 2 + 1) + V.trazo(ma, 25) + V.trazo(te, 22);
      var l = function (a) { return "M" + J(a.map(function (v) { return at(s + v[0], v[1]); })); };
      // las olas de los dos bordes
      for (s = 0; s < V.len; s += 2) { u = Math.abs(Math.sin(s / 11 * Math.PI)) * 4; z[0].push(at(s, 18.5 - u)); z[1].push(at(s, -18.5 + u)); }
      // los paños de la tapa: hojas del árbol del pan, triángulos enfrentados, redes
      for (s = 0, k = 0; s < V.len - 26; s += 28, k++) {
        t = k % 3;
        d += l([[0, -11], [0, 11]]) + l([[2.5, -11], [2.5, 11]]);
        if (t === 0) for (u = 0; u < 4; u++) { var a = u * Math.PI / 2 + Math.PI / 4, x = Math.cos(a), y = Math.sin(a); f += l([[15.2, 0], [15.2 + x * 6 - y * 4, y * 6 + x * 4], [15.2 + x * 13.5, y * 13.5], [15.2 + x * 6 + y * 4, y * 6 - x * 4]]) + "z"; }
        else if (t === 1) for (u = -1; u < 2; u++) { f += l([[5, u * 7 - 3.5], [15, u * 7], [5, u * 7 + 3.5]]) + "z"; g += l([[25.5, u * 7 - 3.5], [15.5, u * 7], [25.5, u * 7 + 3.5]]) + "z"; }
        else { for (u = 0; u < 4; u++) d += l([[5 + u * 5, -10], [10 + u * 5, 0], [5 + u * 5, 10]]); g += l([[21, 0], [25.5, -5], [25.5, 5]]) + "z"; }
      }
      return o + K.p(d, "none", 'stroke="' + ma + '" stroke-width="1.5" stroke-linejoin="round"') + K.p(f, ma) + K.p(g, oc) + K.p("M" + J(z[0]) + "M" + J(z[1]), "none", 'stroke="' + es + '" stroke-width="1.7" stroke-linejoin="round"');
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
