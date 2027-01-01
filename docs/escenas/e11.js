/*
 * Paisaje 11, el borde del desierto: el Níger donde se juntan el Sahara y la
 * sabana.  Por la duna llega una caravana con las placas de sal de
 * las minas del norte; en la otra orilla, el mercado y la mezquita de barro,
 * con las vigas que sirven de andamio cada vez que se la vuelve a revocar; en
 * el río, las piraguas de los pescadores.  El camino es una tela de barro
 * (bogolan) y cada paso, una calabaza grabada a fuego.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[11] = {
    borde: "M0 0H430V333q-70 7-150 0T120 332 0 334z",
    desde: 0.52,
    franja: 190,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1324), luz = "#ffc766", i, j, o, x, y,
        c = function (d, n) { return N ? n : d; }, li = function (f, w) { return 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round"'; },
        ad = c("#d98f58", "#76506a"), adL = c("#eeb47c", "#96708a"), adS = c("#ad6636", "#4c3452"), osc = c("#5a2f1c", "#231a32"), ven = c("#5a2f1c", luz),
        ro = c("#a4451f", "#80404a"), az = c("#27507c", "#2e4274"), oc = c("#dca233", "#b08442"), cr = c("#fbf3df", "#c0b2c4"), ve = c("#5d7a35", "#3a5650"), pi = c("#4a2a1c", "#2a1c2a"),
        te = [az, oc, cr, ro, ve, c("#6f93b4", "#54689a")], ho = c(["#4f7438", "#6f9146", "#90aa58"], ["#223e46", "#2f5250", "#44685c"]);
      o = K.sky(N ? [[0, "#12123a"], [0.45, "#2a2a5c"], [0.7, "#5c4070"], [1, "#a0605c"]] : [[0, "#bcdcd8"], [0.34, "#ecebcf"], [0.58, "#fbdfae"], [1, "#f4b878"]]);
      o += N ? K.estrellas(rnd) + C(38, 208, 11, "#fdf1cf") + C(38, 208, 19, "#fdf1cf", 'opacity=".14"') : C(226, 214, 36, "#fff4cc", 'opacity=".5"') + C(226, 214, 18, "#fffae4");
      // las dunas: la cara de sol y la de sombra, partidas por la cresta
      o += p("M0 236Q50 214 104 224T210 236 330 222 430 232V290H0z", c("#eeb880", "#5d4470"));
      o += '<g transform="translate(0 9)">' + p("M0 258Q44 250 84 226 104 214 122 212 150 236 214 250T330 262V300H0z", c("#f2bd74", "#75527a")) + p("M122 212Q150 236 214 250T330 262V276H190Q150 262 142 244T122 212z", c("#cf8c4c", "#4c3660"));
      o += p("M14 262Q56 250 92 230M30 268Q72 258 110 236M60 270Q96 260 122 244", "none", li(c("#dca05c", "#64466e"), 1.2) + ' opacity=".8"');
      o += p("M0 270Q70 252 150 262T330 262V300H0z", c("#e3a564", "#5c4268"));

      // la caravana de la sal: dos placas atadas de cada lado
      var camello = function (a, b, s, f, g, k) {
        return '<g transform="translate(' + a + " " + b + ") scale(" + s + ')"><ellipse cx="2" cy=".4" rx="16" ry="1.6" fill="#2a1a10" opacity=".2"/>' + p("M-11-14l-1.5 14h1.8l2.7-13zM-6-13l.8 13h1.9l.5-13zM7-13l-.5 13h1.9l1.5-13zM11-14l2.5 14h1.9L13.8-14z", g) +
          p("M-13-17C-14-22-9-23-6-23Q-2-32 3-23 8-23 10-20 13-16.5 15-21L16.8-28.5Q17.5-32 21-32L26-30Q27-28 25-27.5L21-27C21-20 19-12 12-12.5 2-11-9-12.5-13-13-13-17zM18-31l-.3-2.6 2.3 1.6z", f) + p("M-13-18q-3 2-2.5 7", "none", li(g, 1.2)) +
          (k ? p("M-5.5-24q0-10 3.5-10.5 4 .5 3.5 10.5z", k) + C(-2, -37.5, 2.6, k) + p("M-.5-38.5h2.2v1.4h-2.2z", pi) + p("M-8-25q6-4 11 0v5h-11z", ro) : p("M-9-26h6.5l1 12.5h-6.5zM-1-26h6.5l1 12.5H0z", cr) + p("M-2.5-26l1 12.5h-1.6l-1-12.5zM5.5-26l1 12.5H4.9l-1-12.5z", c("#cfc4ae", "#8a7c98")) + p("M-9-22h15.5M-8.3-17h15", "none", li(c("#8a5a34", "#4a3448"), 0.9))) + "</g>";
      };
      x = c("#c98c54", "#7f5f70"); y = c("#9a643a", "#553e54");
      [[18, 258, 0.6], [38, 250.5, 0.62], [59, 241, 0.64], [81, 228.5, 0.66]].forEach(function (q, k) { o += camello(q[0], q[1] + 1, q[2], k % 2 ? x : c("#e8cfa6", "#a08a9c"), k % 2 ? y : c("#b8925e", "#6a5468"), ""); });
      o += camello(106, 217, 0.68, x, y, az) + "</g>";

      // la otra orilla, con palmeras y casas de adobe
      o += p("M150 272Q210 258 280 262T430 256V296H130z", c("#d99a5c", "#54395e"));
      var palma = function (a, b, h, s) {
        for (var q = p("M" + a + " " + b + "q" + 2 * s + "-" + h * 0.5 + " 0-" + h, "none", li(c("#7d5236", "#35253c"), 2.4 * s)), k = 0; k < 9; k++) { var g = Math.PI * (0.95 + k * 0.1375), u = Math.cos(g) * 13 * s, v = Math.sin(g) * 10 * s; q += p("M" + a + " " + (b - h) + "q" + (u * 0.6).toFixed(1) + " " + (v * 1.3 - 1).toFixed(1) + " " + u.toFixed(1) + " " + (v + 5 * s).toFixed(1) + " " + (-u * 0.5).toFixed(1) + " " + (-v * 0.4 - 4 * s).toFixed(1) + " " + (-u).toFixed(1) + " " + (-v - 5 * s).toFixed(1) + "z", ho[k % 3]); }
        return q;
      };
      o += palma(196, 268, 36, 0.9) + palma(207, 269, 26, 0.75);
      var casa = function (a, b, w, h, k) {
        var q = R(a, b - h, w, h, k % 2 ? adL : ad) + R(a + w * 0.72, b - h, w * 0.28, h, adS) + p("M" + (a + w * 0.28) + " " + b + "v-8h4v8z", k % 3 ? ven : osc) + R(a + w * 0.56, b - h + 4, 2.2, 3, ven), m;
        for (m = 0; m < w / 5; m++) q += p("M" + (a + m * 5) + " " + (b - h + 0.5) + "l1.2-3 1.2 3z", k % 2 ? adL : ad) + (m ? R(a + m * 5 - 1.5, b - h + 2.5, 1.6, 1, osc) : "");
        return q;
      };
      [[160, 274, 20, 13], [178, 272, 17, 17], [212, 273, 22, 15], [232, 271, 18, 20], [248, 273, 20, 14], [412, 272, 24, 20]].forEach(function (q, k) { o += casa(q[0], q[1], q[2], q[3], k); });

      // la mezquita: la plataforma, el muro de costado, el frente con sus contrafuertes y las tres torres
      var viga = function (a, b, n, d) { for (var q = "", k = 0; k < n; k++) q += R((a + k * d).toFixed(1), b, 1.5, 3.2, osc); return q; };
      var punta = function (a, b, w, h) { return p("M" + (a - w) + " " + b + "q" + w * 0.3 + "-" + h * 0.9 + " " + w + "-" + h + " " + w * 0.7 + " " + h * 0.1 + " " + w + " " + h + "z", ad) + p("M" + a + " " + (b - h) + "q" + w * 0.7 + " " + h * 0.1 + " " + w + " " + h + "h-" + w * 0.7 + "z", adS); };
      o += p("M262 282l6-9h152l8 9v6H258z", adL) + R(258, 281, 172, 7, adS);
      o += p("M284 222L266 228V274L284 276z", adS) + p("M284 222L266 228v2l18-5z", ad) + punta(270, 228, 3, 7) + punta(279, 225, 3, 7);
      o += R(284, 222, 124, 54, ad) + R(284, 222, 124, 2.5, adL);
      for (i = 0; i < 13; i++) { x = 289 + i * 9.5; o += R(x - 2.5, 219, 5, 57, adL) + R(x + 1, 219, 1.7, 57, adS) + punta(x, 220, 2.8, 9); }
      for (i = 0; i < 2; i++) o += viga(286.5, 234 + i * 15, 13, 9.5);
      // una torre que se afina, con sus hileras de vigas y el huevo de avestruz en la punta
      var torre = function (a, b, w, h, n) {
        var t = b - h, q = p("M" + (a - w) + " " + b + "L" + (a - w * 0.72) + " " + t + "h" + w * 1.44 + "L" + (a + w) + " " + b + "z", ad) + p("M" + (a + w * 0.4) + " " + b + "L" + (a + w * 0.3) + " " + t + "h" + w * 0.42 + "L" + (a + w) + " " + b + "z", adS) + p("M" + (a - w) + " " + b + "L" + (a - w * 0.72) + " " + t + "h" + w * 0.24 + "L" + (a - w * 0.66) + " " + b + "z", adL), k;
        q += punta(a - w * 0.5, t + 1, 2.6, 7) + punta(a + w * 0.5, t + 1, 2.6, 7) + punta(a, t + 1, w * 0.4, w * 1.5) + '<ellipse cx="' + a + '" cy="' + (t - w * 1.5 - 1) + '" rx="1.7" ry="2.4" fill="' + cr + '"/>';
        for (k = 0; k < n; k++) q += viga(a - w * 0.62, t + 7 + k * 9.5, 4, w * 0.37) + R((a - w * 0.8 - 2.5).toFixed(1), t + 7.5 + k * 9.5, 3.5, 1.3, osc) + R((a + w * 0.78).toFixed(1), t + 7.5 + k * 9.5, 3.5, 1.3, osc);
        return q;
      };
      o += torre(306, 276, 11, 72, 5) + torre(386, 276, 11, 72, 5) + torre(346, 276, 13.5, 86, 6);
      [[320, 1], [332.5, 0], [360, 0], [372, 1]].forEach(function (q) { o += p("M" + (q[0] - 2.5) + " 276v-14q2.5-5 5 0v14z", q[1] ? ven : osc); });
      o += p("M341.5 276v-13q4.5-7 9 0v13z", ven) + p("M344.5 244q1.5-3 3 0v6h-3zM304.5 250q1.5-3 3 0v6h-3zM384.5 250q1.5-3 3 0v6h-3z", ven);
      if (N) o += C(346, 270, 17, luz, 'opacity=".2"');

      // el mercado: toldos, esteras, canastos y vasijas
      o += p("M170 290Q260 274 430 282V300H150z", c("#eab878", "#6b4a66"));
      [[228, 286, ro], [252, 288, az], [202, 288, oc]].forEach(function (q) { o += p("M" + (q[0] - 8) + " " + q[1] + "v-12M" + (q[0] + 8) + " " + q[1] + "v-13", "none", li(osc, 1)) + p("M" + (q[0] - 10.5) + " " + (q[1] - 11) + "l3-3.5h15.5l3 3q-10 2.5-21.5.5z", q[2]); });
      if (N) [[228, 281], [252, 283], [202, 283]].forEach(function (q) { o += C(q[0], q[1], 9, "#ffb04a", 'opacity=".28"') + C(q[0], q[1], 1.6, "#fff0c4"); });
      // gente: de pie, con su tela; x, lo que lleva
      var gente = function (a, b, s, f, t, x) { return '<g transform="translate(' + a + " " + b + ") scale(" + s + ')"><ellipse cx="1.5" cy="0" rx="6.5" ry="1.3" fill="#2a1a10" opacity=".22"/>' + p("M-5 0L-3.5-14.5q3.5-3 7 0L5 0z", f) + p("M1-16q2.5.3 2.5 1.5L5 0H1.5z", "#000", 'opacity=".16"') + C(0, -18.5, 2.7, pi) + (t ? p("M-3-18.5q-.3-4.3 3-4.3t3 4.3q-3-1.8-6 0z", t) : "") + (x || "") + "</g>"; };
      var cala = p("M-4-22.5q4 5 8 0z", oc), brazo = function (f) { return p("M3-13l2.5-4-1.5-4", "none", li(f, 1.5)); };
      for (i = 0; i < 9; i++) o += gente(206 + i * 9 + (i > 5 ? 32 + i * 5 : 0), 287 + (i * 5) % 4, 0.56, te[(i * 2 + 1) % 6], i % 3 ? "" : te[i % 4], i % 4 === 1 ? cala : "");
      for (i = 0; i < 7; i++) o += p("M" + (216 + i * 9) + " 292q-2.5-4 0-5h3q2.5 1 0 5z", [ro, oc, adS][i % 3]);
      o += p("M284 291h9v-5h-9zM295 291h7v-4h-7z", cr);

      // el Níger
      o += p("M0 282Q70 274 150 286T300 296 430 294V342H0z", c("#4f97a8", "#2c3a6c")) + p("M0 282Q70 274 150 286T300 296 430 294V297Q300 300 210 293T0 286z", c("#a9d2cc", "#56588c"));
      if (N) for (i = 0; i < 18; i++) o += R([346, 320, 372, 224, 252][i % 5] - 4 + rnd() * 3, 298 + i * 1.3, 5 + rnd() * 5, 1.1, "#ffbf6a", 'rx=".5" opacity=".6"');
      for (i = 0; i < 26; i++) o += R((rnd() * 420).toFixed(0), (297 + rnd() * 34).toFixed(0), (8 + rnd() * 22).toFixed(0), 1.2, c("#e6f4ee", "#8f86b0"), 'rx=".6" opacity=".45"');
      // piraguas de tablas cosidas, con el que empuja la pértiga y el que tira la red
      var pira = function (a, b, s, f, x) { return '<g transform="translate(' + a + " " + b + ") scale(" + s + ')">' + R(-30, 5, 62, 1.8, "#000", 'opacity=".16" rx=".9"') + x + p("M-38-7q12 7 38 7T40-8Q32 5 18 6H-18Q-32 5-38-7z", f) + p("M-38-7q12 7 38 7T40-8l-3 4.5Q20 3 0 3T-35-3z", c("#e9bf84", "#a47c78")) + p("M-16 1.5v3M0 2v3.5M15 1.5v3", "none", li(osc, 0.8)) + "</g>"; };
      var per = gente(-26, 0, 1, az, cr, p("M6-28L8 12", "none", li(c("#7d5236", "#3c2a42"), 1.3)) + brazo(pi));
      o += pira(196, 306, 0.62, adS, per + gente(4, 2, 0.9, oc, ro) + gente(18, 2, 0.9, cr, ""));
      o += pira(286, 322, 1, c("#8a4a28", "#4c3048"), gente(-24, 0, 1.1, ro, "", p("M6-30L8 14", "none", li(c("#7d5236", "#3c2a42"), 1.3)) + brazo(pi)) + p("M-12 1q0-8 5-9h8q5 1 5 9z", c("#d8b070", "#7c5c66")) + p("M-10-4h14M-8-7h10", "none", li(c("#a8783c", "#54404e"), 0.8)) + gente(24, 0, 1.1, ve, oc, p("M3-13l6-2M3-11l6 1", "none", li(pi, 1.5))));
      o += p("M322 307q18-16 38-6 10 8 4 20-16 6-30 0-12-5-12-14z", c("#fff8e6", "#cfc4dc"), 'opacity=".28"') + p("M322 307q18-16 38-6 10 8 4 20-16 6-30 0-12-5-12-14zM322 307Q342 306 364 321M322 307q20-8 42 4M322 307q12 4 20 16M328 302q10 8 10 20M341 298q6 10 10 25M352 298q8 10 12 23", "none", li(c("#fffaf0", "#cfc4dc"), 0.8));
      // el baobab de esta orilla, pelado como en la seca, y unas matas
      o += p("M366 342Q372 320 396 314T430 308V342z", c("#c67c42", "#4a3050"));
      var tr = c("#8c6a58", "#382a42"), trL = c("#b08c74", "#5a465e"), trS = c("#6a4c40", "#271d32");
      o += '<g transform="translate(9 1)">' + p("M384 322Q402 314 400 284 398 262 404 248L412 230 418 228 420 246 430 226V324Q406 318 384 322z", tr) + p("M420 246L430 226V322H418Q426 280 420 246z", trS) + p("M406 312Q410 284 406 262M414 314Q418 290 413 264", "none", li(trL, 1.3));
      o += p("M406 250Q400 236 386 232M394 236Q390 226 380 222M414 232Q404 216 392 208M402 218Q400 206 404 198M418 230Q420 212 416 198M424 234Q428 214 430 206", "none", li(tr, 3.4)) + p("M386 232l-9-2M386 232l-7 5M380 222l-4-6M392 208l-8-2M392 208l-1-9M404 198l-4-7M404 198l5-7M416 198l-4-7M416 198l6-8", "none", li(tr, 1.7));
      for (i = 0; i < 24; i++) { j = [[377, 229], [378, 237], [376, 215], [384, 206], [391, 199], [400, 191], [409, 191], [422, 190]][i % 8]; o += '<ellipse cx="' + (j[0] + rnd() * 10 - 5).toFixed(0) + '" cy="' + (j[1] + rnd() * 6 - 4).toFixed(0) + '" rx="5" ry="3" fill="' + ho[i % 3] + '"/>'; }
      o += p("M386 234v9M398 214v10", "none", li(trS, 0.8)) + C(386, 246, 2.6, c("#c0a468", "#6e5c60")) + C(398, 227, 2.6, c("#c0a468", "#6e5c60")) + "</g>";
      return o + K.pajaro(262, 196, 0.5, c("#8a6a54", "#9a8fb8")) + K.pajaro(276, 202, 0.4, c("#8a6a54", "#9a8fb8"));
    },
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2 - 2, n = ac ? 16 : 12, r = h * 0.93, a0 = Math.PI / n,
        ca = ya ? "#a4451f" : ac ? "#dca233" : "#f3dcae", os = ya ? "#5e230d" : ac ? "#4a2410" : "#9a6a3c", gr = ya ? "#f4c98a" : ac ? "#4a2410" : "#9a6a3c";
      var P = function (a, q) { return (Math.cos(a) * q).toFixed(1) + " " + (Math.sin(a) * q).toFixed(1); };
      // la calabaza, apenas despareja y con su cabito; el grabado va en dos guardas
      var o = '<g transform="translate(0 4)" opacity=".25">' + K.C(0, 0, r, "#1c0f06") + "</g>" + K.p("M-4 " + (-r + 3) + "q-1-5 2-7l5 1q-2 3 0 6z", os) + K.C(0, 0, r, os) + K.C(0, 0, r - 2, ca) +
        K.rueda(1, n, function (a, x, y, i) { return K.p("M" + P(a - a0, r * 0.7) + "L" + P(a, r * 0.9) + "L" + P(a + a0, r * 0.7), ac && i % 2 ? "#a4451f" : ac ? os : "none", 'stroke="' + gr + '" stroke-width="' + (ac ? 1 : 1.6) + '" stroke-linejoin="round"') + K.C((Math.cos(a + a0) * r * 0.86).toFixed(1), (Math.sin(a + a0) * r * 0.86).toFixed(1), ac ? 1.7 : 1.3, gr); }) +
        K.C(0, 0, r * 0.66, ya ? "#8a3616" : ac ? "#fff2cf" : "#fffaec", 'stroke="' + gr + '" stroke-width="' + (ac ? 2.5 : 1.8) + '"') + K.p("M" + P(3.5, r * 0.8) + "A" + r * 0.8 + " " + r * 0.8 + " 0 0 1 " + P(4.3, r * 0.8), "none", 'stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".3"');
      return { s: s, svg: o, color: ya ? "#fff3dc" : ac ? "#7a2f10" : "#6a3c1a", ico: ac ? 36 : 25, dy: 0 };
    },
    via: function (K, V, N) {
      var at = V.at, J = V.linea, os = N ? "#2a1a1e" : "#3a2417", cl = N ? "#bfa58e" : "#f0d9ad", oc = N ? "#7a4a2c" : "#a4612a", o = V.trazo(N ? "#150d10" : "#21130b", V.hw * 2 + 5) + V.trazo(cl, V.hw * 2) + V.trazo(os, V.hw * 2 - 3) + V.trazo(oc, V.hw * 2 - 12) + V.trazo(os, V.hw * 2 - 14), s, k = 0, m, u, d = "", f = "", z = [[], []];
      var l = function (a) { return "M" + J(a.map(function (v) { return at(s + v[0], v[1]); })); };
      // las dos guardas de dientes del borde, corridas
      for (s = 0, k = 0; s < V.len; s += 5, k++) { z[0].push(at(s, k % 2 ? 13.5 : 16.5)); z[1].push(at(s, k % 2 ? -13.5 : -16.5)); }
      d += "M" + J(z[0]) + "M" + J(z[1]);
      // y en el medio, los dibujos de a uno: rombos, zigzag, cruces con puntos, peine
      for (s = 4, k = 0; s < V.len - 30; s += 34, k++) {
        m = k % 4;
        if (m === 0) { d += l([[2, 0], [13, -10], [24, 0], [13, 10], [2, 0]]) + l([[7.5, 0], [13, -5], [18.5, 0], [13, 5], [7.5, 0]]); f += l([[11, 0], [13, -2], [15, 0], [13, 2]]) + "z"; }
        else if (m === 1) for (u = 0; u < 3; u++) d += l([[2 + u * 7, -10], [8 + u * 7, -5], [2 + u * 7, 0], [8 + u * 7, 5], [2 + u * 7, 10]]);
        else if (m === 2) { d += l([[5, -8], [21, 8]]) + l([[21, -8], [5, 8]]); [[13, -7], [13, 7], [4.5, 0], [21.5, 0]].forEach(function (v) { f += l([[v[0] - 2, v[1]], [v[0], v[1] - 2], [v[0] + 2, v[1]], [v[0], v[1] + 2]]) + "z"; }); }
        else { d += l([[2, 0], [25, 0]]); for (u = 0; u < 5; u++) d += l([[3.5 + u * 5, -9], [3.5 + u * 5, 9]]); }
        d += l([[29.5, -11], [29.5, 11]]);
      }
      return o + K.p(d, "none", 'stroke="' + cl + '" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"') + K.p(f, cl);
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
