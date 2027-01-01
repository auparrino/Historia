/*
 * Paisaje 10, el castillo y la aldea: la Europa campesina en tiempo de
 * cosecha.  El castillo encalado en la loma y, abajo, lo que lo sostenía: los
 * campos abiertos en franjas, el molino de viento, la iglesia, las casas de
 * paja y la gente que siega con hoz, ata y emparva.  El camino es un piso de
 * baldosas esmaltadas, y cada paso, un escudo.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[10] = {
    borde: "M0 0H430V330q-60 8-130 2t-140 2T0 332z",
    desde: 0.5,
    franja: 196,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1215), luz = "#ffcf72", i, j, o, x, y,
        c = function (d, n) { return N ? n : d; }, li = function (f, w) { return 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round"'; },
        cal = c("#f7edd8", "#8d8ba6"), calS = c("#d3c3a6", "#5c5b7c"), pi = c("#b9ad98", "#56587a"), teja = c("#b0492f", "#6a3c4c"), tejaS = c("#8a3423", "#4a2b40"), pz = c("#5d6c7e", "#39436a"), pzS = c("#424e60", "#293154"),
        paja = c("#d3a55a", "#6e5c64"), pajaS = c("#a87c3c", "#4c4054"), osc = c("#4a3022", "#1f1a30"), ven = c("#4a3022", luz), mad = c("#6e4a2e", "#392c3e"), tr = c("#eebb4c", "#9c7f5e"), trL = c("#f8d67c", "#bda078"), trS = c("#c9922e", "#6e5850"),
        bo = c(["#55774a", "#3f6340", "#6f8f55"], ["#22394c", "#1a2e42", "#2f4a56"]);
      o = K.sky(N ? [[0, "#0f1733"], [0.5, "#25325e"], [0.78, "#4b4a78"], [1, "#6d5f80"]] : [[0, "#a9cfe4"], [0.4, "#dbe9e6"], [0.66, "#f9f0d6"], [1, "#f6dfae"]]);
      o += N ? K.estrellas(rnd) + C(52, 214, 12, "#fdf1cf") + C(52, 214, 20, "#fdf1cf", 'opacity=".14"') : C(52, 216, 34, "#fff6d8", 'opacity=".55"') + C(52, 216, 17, "#fffbea");
      if (!N) [[96, 206, 54], [128, 212, 44], [226, 200, 46], [18, 196, 30]].forEach(function (n) { o += '<rect x="' + n[0] + '" y="' + n[1] + '" width="' + n[2] + '" height="5" rx="2.5" fill="#fff" opacity=".75"/>'; });
      // las lomas de atrás y el bosque
      o += p("M0 240Q60 220 130 234T270 226 430 216V290H0z", c("#a9bfa8", "#33446c")) + p("M0 250Q70 236 150 246T300 240 430 236V290H0z", c("#8fac80", "#2b3c5c"));
      var copa = function (a, b, r, k) { return C(a, b, r, bo[k]) + C(a - r * 0.3, b - r * 0.3, r * 0.5, bo[2], 'opacity=".45"'); };
      for (i = 0; i < 26; i++) o += copa(i * 9 + Math.round(rnd() * 5), 247 - Math.round(Math.sin(i / 3) * 3 - rnd() * 3), 5 + Math.round(rnd() * 5) / 2, i % 2);

      // la loma del castillo
      o += p("M254 282Q286 262 304 230T346 198H402Q420 206 430 214V290z", c("#93ad62", "#37506a")) + p("M402 198Q420 206 430 214V290H372Q404 250 388 222T376 198z", c("#728f4c", "#283d58"));
      o += p("M306 232l10-20 14-10 8 6-8 12 4 10-14 6zM388 226l12-4 14 12-6 10-14-4z", pi) + p("M316 212l14-10 8 6-8 12z", c("#d4c9b2", "#747696"));
      o += p("M262 284Q318 274 352 254T352 226 384 212", "none", li(c("#efdcae", "#7f7c96"), 3.4));
      // una torre con sus matacanes: con techo de cono (t, lo que sube) o con almenas
      var alme = function (a, b, w) { for (var q = "", n = Math.round(w / 6), u = w / (n * 2 - 1), k = 0; k < n; k++) q += R(a + k * 2 * u, b - 3.4, u, 3.6, k > n * 0.6 ? calS : cal); return q; };
      var torre = function (a, b, w, h, t) {
        var q = R(a, b - h, w, h, cal) + R(a + w * 0.62, b - h, w * 0.38, h, calS) + R(a - 1.5, b - h - 4, w + 3, 6, cal) + R(a + w * 0.62, b - h - 4, w * 0.38 + 1.5, 6, calS), k, y = b - h - 4;
        for (k = 0; k < w / 3.4; k++) q += R((a - 0.6 + k * 3.4).toFixed(1), y + 4.6, 1.5, 2.4, osc, 'opacity=".55"');
        q += t ? p("M" + (a - 2.6) + " " + y + "L" + (a + w / 2) + " " + (y - t) + " " + (a + w + 2.6) + " " + y + "z", pz) + p("M" + (a + w / 2) + " " + (y - t) + "L" + (a + w + 2.6) + " " + y + "h-" + w * 0.5 + "z", pzS) : alme(a - 1.5, y, w + 3);
        return q + R(a + w * 0.34, b - h + 7, 1.9, 5, ven) + (h > 30 ? R(a + w * 0.34, b - h + 20, 1.9, 5, osc) : "");
      };
      var bandera = function (a, b, f, s) { return p("M" + a + " " + b + "v-11", "none", li(osc, 1)) + p("M" + (a + 0.4) + " " + (b - 11) + "q5-2.5 8 0t" + 6 * s + " 0l-3 3 3 3q-3 2-6 0t-8 0z", f); };
      // el castillo: la sala con sus ventanas, la torre del homenaje, el muro y la puerta
      o += torre(338, 206, 13, 32, 15) + R(350, 182, 48, 26, cal) + R(350, 182, 48, 3, calS) + p("M347 183L353 168H395L401 183z", teja) + p("M353 168h42l1.5 4H351.5z", tejaS);
      for (i = 0; i < 4; i++) o += p("M" + (356 + i * 10.4) + " 198v-7a2.2 2.2 0 0 1 4.4 0v7z", i % 3 === 1 ? osc : ven);
      o += bandera(376, 146, c("#a8321f", "#a04a44"), 0.9) + p("M365 148l4-7h14l4 7z", pz) + torre(364, 200, 24, 48, 0);
      o += R(330, 204, 84, 18, cal) + R(330, 218, 84, 4, calS) + alme(330, 204, 84) + torre(322, 224, 14, 26, 0) + torre(408, 226, 15, 32, 15) + torre(360, 224, 10, 20, 0) + torre(381, 224, 10, 20, 0) + p("M371.5 223v-9q4-6 8 0v9z", N ? luz : osc) + p("M373.5 223v-11M375.5 223v-12M377.5 223v-11M371.5 216h8", "none", li(mad, 0.7));

      // los campos en franjas, con su curva de arado
      o += p("M0 262Q80 248 170 258T300 276L430 268V342H0z", c("#a9bd6e", "#3c5468"));
      var fr = [c("#edc263", "#8f7a66"), c("#8fae54", "#41606a"), c("#f4d68a", "#a48e78"), c("#b58a5a", "#5c4c60"), c("#e2b04c", "#806c60"), c("#7f9e4c", "#385562"), c("#c79d6c", "#6a586a"), c("#f0cb74", "#98826e")];
      for (i = 0; i < 12; i++) {
        x = i * 17 - 22;
        o += p("M" + (x * 0.7 + 42) + " 257Q" + (x * 0.9 + 30) + " 270 " + (x * 1.3 - 6) + " 296h19Q" + (x * 0.9 + 46) + " 270 " + (x * 0.7 + 53) + " 257z", fr[i % 8]) + p("M" + (x * 0.7 + 47) + " 257.5Q" + (x * 0.9 + 38) + " 270 " + (x * 1.3 + 4) + " 295", "none", li(c("#7a5a2c", "#2a2c48"), 0.8) + ' stroke-dasharray="4 3" opacity=".4"');
      }
      // quien ara el barbecho con sus bueyes
      var buey = function (a, b, f) { return p("M" + a + " " + b + "v-7q0-2.5 3-2.5h9l3-1.5 3.5 1.5.5 3-3 .5-2.5-.5q-.5 2-1.5 2.5v4h-1.5v-4h-7v4z", f) + p("M" + (a + 15) + " " + (b - 10.5) + "l.5-2M" + (a + 17) + " " + (b - 10) + "l1.5-1.5", "none", li(cal, 0.8)); };
      o += '<g transform="translate(74 276)">' + p("M-9-7l10 6 24-5M-3-3l-2 3", "none", li(mad, 1.3)) + buey(9, -1.5, c("#6b3a22", "#3a2838")) + buey(6, 0, c("#b0683c", "#5e4450")) + p("M-15 0l1.5-9h4l1.5 9zM-11-8l4 1", c("#34558a", "#3e4e7a")) + C(-11.5, -11.5, 2, c("#e0a884", "#8a6a70")) + "</g>";

      // el molino de viento, de los que giran enteros sobre un poste
      o += p("M166 268q18-12 40 0z", c("#8ea558", "#36506a")) + p("M186 262l-7 5M186 262l7 5M186 250v17", "none", li(mad, 2.2)) + R(178, 234, 17, 19, c("#a9794c", "#5a4656")) + R(189, 234, 6, 19, mad) + p("M175.5 235l11-9 11 9z", pajaS) + R(190.5, 242, 2.6, 4, ven);
      for (i = 0; i < 4; i++) o += '<g transform="translate(183 238) rotate(' + (24 + i * 90) + ')">' + p("M.4-6h5v-17h-5z", c("#fbf3df", "#a5a2b8")) + p("M0 0V-23", "none", li(osc, 1.3)) + p("M.4-6h5v-17h-5M.4-10h5M.4-14h5M.4-18h5", "none", li(mad, 0.7)) + C(0, 0, 1.8, osc) + "</g>";

      // la aldea: casas de entramado con techo de paja
      var casa = function (a, b, w, h, k) {
        var t = h * 0.95, hu = k % 2 ? "" : p("M" + (a + w * 0.7) + " " + (b - h - t) + "q-3-6 2-10t4-11", "none", 'stroke="' + c("#9a9a96", "#9a9ab8") + '" stroke-width="2.2" stroke-linecap="round" opacity=".4"');
        return hu + R(a, b - h, w, h, c(["#f3e3c2", "#e9d2a6"][k % 2], ["#7d7690", "#6c6682"][k % 2])) + R(a + w * 0.72, b - h, w * 0.28, h, "#000", 'opacity=".12"') + p("M" + (a + w * 0.33) + " " + (b - h) + "v" + h + "M" + (a + w * 0.66) + " " + (b - h) + "v" + h + "M" + a + " " + (b - h * 0.5) + "h" + w + "M" + a + " " + b + "l" + w * 0.33 + "-" + h * 0.5, "none", li(mad, 1)) +
          p("M" + (a - 3) + " " + (b - h + 2) + "L" + (a + w * 0.18) + " " + (b - h - t) + "H" + (a + w * 0.82) + "L" + (a + w + 3) + " " + (b - h + 2) + "z", paja) + p("M" + (a - 3) + " " + (b - h + 2) + "l1.5-3h" + (w + 3) + "l1.5 3zM" + (a + w * 0.16) + " " + (b - h - t + 1.6) + "h" + w * 0.68 + "l-.5-2h-" + w * 0.64 + "z", pajaS) + R(a + w * 0.42, b - h * 0.72, 3, h * 0.72, osc) + R(a + w * 0.74, b - h * 0.84, 3, 3, ven);
      };
      var arbol = function (a, b, r, k) { return R(a - 1, b - r, 2, r, mad) + copa(a, b - r * 1.7, r, k) + copa(a + r * 0.7, b - r * 1.3, r * 0.7, 1 - k); };
      o += arbol(214, 284, 7, 0) + arbol(338, 282, 8, 1) + arbol(408, 286, 9, 0) + casa(222, 284, 20, 9, 0) + casa(306, 282, 19, 9, 1) + casa(356, 284, 22, 10, 0);
      // la iglesia: la nave, el ábside y la torre
      o += R(262, 266, 34, 20, cal) + R(262, 283, 34, 3, calS) + p("M259 267l5-10h30l4 10z", teja) + p("M262 286v-14q-8 0-8 6v8z", calS) + p("M262 272l-9 6 1-5q3-4 8-4z", tejaS);
      for (i = 0; i < 3; i++) o += p("M" + (265 + i * 7) + " 279v-5a1.5 1.5 0 0 1 3 0v5z", ven);
      o += R(286, 238, 15, 48, cal) + R(296, 238, 5, 48, calS) + R(285, 237, 17, 1.8, calS) + R(285, 255, 17, 1.3, calS) + p("M284 238L293.5 216 303 238z", pz) + p("M293.5 216L303 238h-7z", pzS) + p("M293.5 217v-7M291.3 212.5h4.4", "none", li(osc, 1.1)) + p("M288.5 251v-6a1.9 1.9 0 0 1 3.8 0v6zM293.2 251v-6a1.9 1.9 0 0 1 3.8 0v6z", osc) + p("M290 286v-9q3.3-5 6.6 0v9z", N ? luz : mad);
      o += casa(326, 289, 24, 11, 0) + casa(374, 292, 25, 12, 1) + casa(232, 292, 23, 11, 1) + arbol(208, 292, 8, 1);
      o += p("M260 289.5h66M260 291.5h66M263 287v6m10-6v6m10-6v6m10-6v6m10-6v6m10-6v6m10-6v6", "none", li(mad, 1));

      // el trigal de adelante: lo que falta segar y el rastrojo
      o += p("M0 296Q110 286 214 297T430 290V342H0z", c("#f3d488", "#8a7670"));
      for (i = 0; i < 60; i++) { x = (rnd() * 430).toFixed(0); y = (302 + rnd() * 34).toFixed(0); o += p("M" + x + " " + y + "v-3m2.5 3v-3m2.5 3v-3", "none", 'stroke="' + trS + '" stroke-width=".9" opacity=".7"'); }
      o += p("M322 342Q318 316 336 303 384 292 430 294V342z", tr) + p("M322 342Q318 316 336 303l10-2Q332 318 338 342z", trS);
      for (i = 0; i < 44; i++) { j = 'transform="translate(' + (328 + rnd() * 102).toFixed(0) + " " + (300 + i * 0.8 + rnd() * 4).toFixed(0) + ')"'; o += p("M0 9Q0 3 1.5-1", "none", li(trS, 0.9) + j) + p("M.8 0Q-.6-4 3.4-6 4.6-2.5.8 0z", trL, j); }
      if (!N) o += [[344, 312], [392, 304], [372, 322], [412, 316]].map(function (f) { return C(f[0], f[1], 1.7, "#c8402c"); }).join("");
      // las gavillas paradas
      var gavilla = function (a, b, s) { return '<g transform="translate(' + a + " " + b + ") scale(" + s + ')"><ellipse cx="2" cy="0" rx="9" ry="1.6" fill="#2a1a10" opacity=".2"/>' + p("M-7 0Q-3-8-8-17q4-3 8-3t8 3Q3-8 7 0z", tr) + p("M1 0Q1-9 2-20q4 0 6 3Q3-8 7 0z", trS) + p("M-6.5-17l2 8M-2-19l.5 10M3-19l-1 10", "none", li(trL, 1.1)) + p("M-3.6-8.5q3.6 1.5 7.2 0", "none", li(pajaS, 2)) + "</g>"; };
      o += gavilla(160, 306, 0.8) + gavilla(174, 308, 0.85) + gavilla(167, 311, 0.9);
      // la gente: g(x, y, escala, mirada, ropa, tocado, agachada, lo que lleva)
      var gente = function (a, b, s, m, f, t, ag, x) {
        var cu = c("#e3aa84", "#8c6a70");
        return '<g transform="translate(' + a + " " + b + ") scale(" + s * m + " " + s + ')"><ellipse cx="1" cy="0" rx="8" ry="1.5" fill="#2a1a10" opacity=".22"/>' + (ag ? p("M-4 0l.5-9h3l.5 9zM0 0l0-9h3l1 9z", c("#7a5a3c", "#43364a")) + p("M-4.5-7Q-6-15 1-17l8-2 2 5-6 3v5z", f) + C(12, -18, 2.8, cu) + (t ? p("M7.5-18.5l8.5-3-2.5-2.5q-3-1-4 1.5z", tr) : p("M9-17q-.5-4.5 3.5-4.5 2.5.5 2.5 2.5l-4 .5-1 3z", cal)) + p("M7-15l4 7", "none", li(f, 2.6)) :
          (t ? p("M-3 0l.5-8h2.3l.2 8zM.6 0l.2-8H3l.5 8z", c("#7a5a3c", "#43364a")) + p("M-4.5-6L-3-16q3-2.5 6 0l1.5 10z", f) : p("M-5.5 0L-3-16q3-2.5 6 0L6 0z", f) + p("M1 0l0-10h2.5L5.5 0z", cal, 'opacity=".8"')) + C(0, -19.5, 2.8, cu) + (t ? p("M-5-20h10l-2-1.5q-.5-3-3-3t-3 3z", tr) : p("M-3.3-17.5q-1-5.5 3.3-5.5t3.3 5l-2.3-1.5-2.5 0-.3 3z", cal))) + (x || "") + "</g>";
      };
      var az = c("#34558a", "#3a4c7c"), ro = c("#a53a2a", "#7c3a46"), ve = c("#5b7d48", "#3c5a58"), hoz = p("M11-8q7 0 6 7-1.5-4-6-4.5z", c("#8c949c", "#c9d0e0"));
      o += gente(296, 318, 1.05, 1, az, 1, 1, hoz) + gente(312, 329, 1.1, 1, ro, 0, 1, hoz) + gente(266, 313, 0.95, -1, ve, 0, 0, p("M1-13l7 3", "none", li(ve, 2.4))) + gavilla(256, 314, 0.8) + gente(236, 327, 1.05, 1, ro, 1, 0, p("M4-25L9 0", "none", li(mad, 1.3)) + p("M1-13l5-3", "none", li(ro, 2.4)));
      if (N) o += '<g transform="translate(14 6)">' + C(190, 316, 24, "#ff9d3c", 'opacity=".16"') + C(190, 316, 12, "#ffb347", 'opacity=".28"') + p("M183 320l14-2.5M183 317.5l14 2.5", "none", li("#3a2422", 2)) + p("M185 318q-1-5 3-10 1 3 2 4 0-5 2-7 5 6 4 13z", "#ff8a2b") + p("M188 318q0-4 2.5-6 3 3 2 6z", "#ffe08a") + "</g>";
      return o + K.pajaro(224, 222, 0.5, c("#5c5a50", "#8d96bc"));
    },
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2 - 3, ro = "#8f3327", oro = "#d9ad42", piz = "#4c5560", cr = "#fbf4e0";
      var esc = function (e) { var w = h * 0.9 - e, t = -h + e, m = h * 0.1, b = h - e * 1.25; return "M" + -w + " " + t + "H" + w + "V" + m + "Q" + w + " " + h * 0.66 + " 0 " + b + "Q" + -w + " " + h * 0.66 + " " + -w + " " + m + "z"; };
      var o = '<g transform="translate(0 4)" opacity=".25">' + K.p(esc(-1), "#1c0f06") + "</g>" + K.p(esc(0), st ? "#5f1f17" : piz) + K.p(esc(2), st ? oro : cr) + K.p(esc(ac ? 6 : 4.5), st ? ro : piz) + K.p(esc(ac ? 8 : 6), ya ? "#a8402f" : ac ? ro : "#fffaf0");
      // el jefe del escudo: almenas; en el que toca, el campo de oro
      if (ac) {
        o += '<g transform="translate(0 3)">' + K.C(0, 0, h * 0.6, "#fff3d2", 'stroke="' + oro + '" stroke-width="2.5"') + "</g>";
        [[-0.62, -0.72], [0.62, -0.72], [0, 0.78]].forEach(function (v) { o += K.rueda(3.3, 5, function (a, x, y) { return K.C(v[0] * h + x, v[1] * h + y, 2.3, oro); }) + K.C(v[0] * h, v[1] * h, 1.9, ro); });
      } else {
        var w = h * 0.9 - 6, t = -h + 6, u = (w * 2) / 7, d = "M" + -w + " " + t + "H" + w + "v4", i;
        for (i = 0; i < 7; i++) d += "h-" + u.toFixed(2) + "v" + (i % 2 ? 3.5 : -3.5) * (i === 6 ? 0 : 1);
        o += K.p(d + "z", ya ? oro : piz);
      }
      return { s: s, svg: o, color: ya ? "#fff3d2" : ac ? ro : "#3d4650", ico: ac ? 34 : 25, dy: ac ? 3 : 2 };
    },
    via: function (K, V, N) {
      var at = V.at, J = V.linea, ro = N ? "#6a2f2a" : "#a04a30", cr = N ? "#b5a48c" : "#f0d9a4", ve = N ? "#2f4a3a" : "#4e7040", ne = N ? "#2c2a34" : "#3c3a40", am = N ? "#9a7a3a" : "#d6a544", s, k, d = "", b = { r: "", v: "", n: "", a: "" }, P = 38,
        o = V.trazo(N ? "#1c1216" : "#4a2a1e", V.hw * 2 + 5) + V.trazo(ro, V.hw * 2);
      var pa = function (s, l) { return "M" + J(l.map(function (v) { return at(s + v[0], v[1]); })); };
      var arc = function (s, x, y, r, a0, a1) { for (var l = [], i = 0; i <= 8; i++) { var a = a0 + (a1 - a0) * i / 8; l.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } return pa(s, l); };
      for (s = 0, k = 0; s < V.len - 10; s += P + 10, k++) {
        // la baldosa grande, de barro con dibujo de arcilla blanca: una rosa o cuatro hojas en su rueda
        d += arc(s, 19, 0, 15.5, 0, Math.PI * 2);
        if (k % 2) for (var i = 0; i < 4; i++) { var a = i * Math.PI / 2 + Math.PI / 4, u = Math.cos(a), v = Math.sin(a); b.a += pa(s, [[19, 0], [19 + u * 6 - v * 4, v * 6 + u * 4], [19 + u * 12.5, v * 12.5], [19 + u * 6 + v * 4, v * 6 - u * 4]]) + "z"; }
        else for (i = 0; i < 6; i++) { a = i * Math.PI / 3; d += arc(s, 19 + Math.cos(a) * 7.5, Math.sin(a) * 7.5, 4, a - 1.9, a + 1.9); }
        b.r += arc(s, 19, 0, 2.6, 0, Math.PI * 2) + "z";
        [[1, -18], [37, -18], [1, 18], [37, 18]].forEach(function (q) { var e = q[0] < 9 ? 1 : -1, f = q[1] < 0 ? 1 : -1; b.r += pa(s, [q, [q[0] + 6 * e, q[1]], [q[0], q[1] + 6 * f]]) + "z"; });
        // la hilera de baldositas esmaltadas
        for (i = 0; i < 4; i++) { var y0 = -19 + i * 9.5; b[(i + k) % 2 ? "v" : "n"] += pa(s + P, [[0, y0], [5, y0], [5, y0 + 9.5], [0, y0 + 9.5]]) + "z"; b[(i + k) % 2 ? "n" : "v"] += pa(s + P, [[5, y0], [10, y0], [10, y0 + 9.5], [5, y0 + 9.5]]) + "z"; }
        b.j = (b.j || "") + pa(s + P, [[0, -19], [0, 19]]) + pa(s + P, [[10, -19], [10, 19]]);
      }
      return o + K.p(b.n, ne) + K.p(b.v, ve) + K.p(d, "none", 'stroke="' + cr + '" stroke-width="2.2"') + K.p(b.a, cr) + K.p(b.r, cr) + K.p(b.j, "none", 'stroke="' + am + '" stroke-width="1.5"');
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
