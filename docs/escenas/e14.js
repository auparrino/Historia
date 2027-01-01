/*
 * Paisaje 14, el galeón: un puerto fortificado del Caribe, hacia 1650.
 * La ciudad detrás de su muralla, un galeón que sale, los cañaverales y el
 * ingenio, con sus hornos que no paraban de noche; en el muelle, las cajas
 * de azúcar.  El camino es una soga sobre la cubierta y cada paso, una
 * moneda de plata cortada a mano.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[14] = {
    borde: "M0 0H430V327q-54 12-116 4t-128 3-104-2T0 334z",
    desde: 0.5,
    franja: 184,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1654), luz = "#ffcf72", i, j, o, x, y,
        c = function (d, n) { return N ? n : d; },
        z = function (v) { return +v.toFixed(1); },
        M = function () { return [].map.call(arguments, function (v) { return v.toFixed ? z(v) : v; }).join(" "); },
        G = function (a, b, s, q) { return '<g transform="translate(' + M(a, b) + ") scale(" + s + ')">' + q + "</g>"; },
        L = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" ' + (e || "")); };
      o = K.sky(N ? [[0, "#0d1730"], [0.4, "#1c2b52"], [0.6, "#3f426f"], [0.7, "#77597a"], [1, "#77597a"]] : [[0, "#a8d2e4"], [0.36, "#dcebe6"], [0.56, "#fbefd2"], [0.69, "#f9d7a8"], [1, "#f9d7a8"]]);
      if (N) o += K.estrellas(rnd) + C(342, 112, 11, "#fdf1cf") + C(342, 112, 19, "#fdf1cf", 'opacity=".13"');
      // las nubes de los alisios, con la base chata
      var nube = function (a, b, s) { return G(a, b, s, p("M-26 0q-4-8 5-9 2-10 13-8 7-8 15 0 11-2 12 8 9 1 6 9z", c("#fffaf0", "#413f6b")) + p("M-26 0q0-4 6-4 20 2 44-1 4 1 1 5z", c("#f6dcc0", "#373660"))); };
      o += nube(28, 222, 0.8) + nube(238, 224, 0.8);
      // el mar: la línea del horizonte y la bahía
      o += '<defs><linearGradient id="e14-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c("#8cc4c0", "#56507a") + '"/><stop offset=".25" stop-color="' + c("#3f9aa6", "#2c3d6b") + '"/><stop offset="1" stop-color="' + c("#1f6d88", "#172749") + '"/></linearGradient></defs>' + R(0, 232, 430, 110, "url(#e14-mar)");
      // el cerro de atrás, con su convento
      o += p("M222 240Q262 226 290 206T336 184 384 200 430 196V250H222z", c("#7fa37a", "#2c3c5a")) + p("M336 184Q350 186 384 200T430 196V250H300Q350 226 336 184z", c("#658c69", "#25324e"));
      var teja = c("#b5563a", "#5a3a4c"), cal = c("#fbf1dc", "#8b86a6"), calS = c("#dccbad", "#686488"), os = c("#5b3a2a", "#2a2236"), rojo = c("#b5382c", "#8a3c4c"), piel = c("#4a2d1e", "#1d1624"), lino = c("#f3e3c2", "#9a93b0"), oro = c("#e3b050", "#9a7a52"), vl = c("#5b3a2a", luz), are = c("#eed6a4", "#58546e"), tabla = c("#a57a4c", "#54425a"), ve = c("#fbf0d6", "#a9a2be");
      // un cuerpo de edificio, con su costado en sombra
      var B = function (a, b, w, h, f) { return R(z(a), z(b), w, z(h), f || cal) + R(z(a + w * 0.74), z(b), z(w * 0.26), z(h), "#3a1c10", 'opacity=".17"'); };
      o += B(326, 177, 17, 8) + B(329, 170, 4, 8) + p("M324 178l3-4h14l3 4zM328 170l3-4 3 4z", teja);
      // la costa del ingenio: la loma y los cañaverales en tablones
      o += p("M0 262V232Q34 218 70 226T140 246L178 260 150 264z", c("#8fae62", "#2c4650"));
      o += p("M0 232Q34 218 70 226L54 238 0 246zM76 228Q110 236 138 247L112 250 62 240z", c("#a9c46c", "#375760")) + p("M0 249L52 241 84 247 40 260H0z", c("#77994f", "#243d48"));
      for (i = 0; i < 16; i++) o += L(i < 9 ? M("M", 2 + i * 7, 245 - i, "L", 14 + i * 6, 226 - i * 0.2) : M("M", 9 + i * 7, 230 + i * 1.2, "L", 19 + i * 7, 213 + i * 2), c("#7c9c50", "#274049"), 0.9);
      // el ingenio: la casa de calderas con sus chimeneas, la rueda y la casa de purgar
      for (i = 0; i < 3; i++) {
        x = 64 + i * 9;
        o += R(x, 226, 3.6, 14, c("#a8674a", "#54394e")) + L("M" + (x + 2) + " 224q-3-7-12-8t-15-7-15-5", c("#8b7f7c", "#a39ab8"), 4.5 - i * 0.6, 'opacity=".28"') + (N ? C(x + 1.8, 226, 3, "#ff9a3c", 'opacity=".7"') : "");
      }
      o += B(58, 242, 34, 12) + B(96, 245, 28, 10) + p("M55 243l5-8h30l5 8zM93 246l4-6h25l5 6z", teja);
      for (i = 0; i < 4; i++) o += p("M" + (61 + i * 6) + " 254v-5a2 2 0 0 1 4 0v5z", c("#6b2f20", i % 3 ? "#ff9a3c" : luz)) + R(99 + i * 5, 248, 2, 2.6, c("#6b4a38", i % 2 ? luz : "#2b2440"));
      o += C(51, 249, 6.5, "none", 'stroke="' + os + '" stroke-width="1.5"') + L("M51 242.5V255.5M44.5 249H57.5M46.5 244.5L55.5 253.5M55.5 244.5L46.5 253.5", os, 0.9);
      // quienes cortan la caña
      [[14, 254], [24, 256], [33, 253]].forEach(function (q) { o += G(q[0], q[1], 0.95, p("M-1.4 0l.5-5h2l.5 5z", lino) + C(0, -6.4, 1.3, piel) + L("M1-4l3-2.5", piel, 0.9)); });
      o += p("M0 258Q60 252 120 256T180 261Q120 268 0 266z", are);

      // la ciudad, en tres filas
      var casa = function (a, b, w, h, f, bal) {
        var q = B(a, b - h, w, h, f) + p(M("M", a - 1.5, b - h + 0.5, "l3-5h", w - 3, "l3 5z"), teja) + L(M("M", a - 1, b - h + 0.5, "h", w + 2), c("#8c3d28", "#3f2a3c"), 0.9), k;
        for (k = 2; k < w - 3; k += 5.2) q += R(z(a + k), z(b - h + 3), 2.4, 4, c("#5b3a2a", rnd() > 0.45 ? luz : "#2b2440"));
        return q + (bal ? L(M("M", a + 1, b - h + 7, "h", w * 0.7), os, 2) + L(M("M", a + 1, b - h + 2.3, "h", w * 0.7), os, 0.8) : "");
      };
      var col = function (k) { return c(["#f9ecd0", "#e9b04f", "#c9604a", "#fdf6e6", "#e6a58e", "#9dbfc4", "#edc673"], ["#7f7a9c", "#7a6478", "#6c4660", "#8b86a6", "#775c7c", "#566a8c", "#7d6a7c"])[k % 7]; };
      for (i = 0; i < 9; i++) o += casa(272 + i * 17.5, 226 - (i % 3) * 2, 15, 13 + rnd() * 5, col(i + 3));
      // la catedral: la nave, la torre y la cúpula
      o += B(330, 202, 44, 32) + p("M327 203l6-7h38l6 7z", teja) + C(345, 207, 2.4, vl) + p("M352 197q0-13 10-15 10 2 10 15z", c("#e3a548", "#6d5570")) + p("M362 182q10 2 10 15h-5q0-10-5-15z", c("#bf7f30", "#50405e")) + R(361, 176, 2, 6, cal);
      o += B(374, 168, 16, 66) + B(376, 157, 12, 11) + L("M373 185H391M373 168H391", calS, 2) + p("M375 157q7-12 14 0z", teja) + L("M382 151v-7M380 146.5h4", c("#5b3a2a", "#c9c0dc"), 1);
      o += p("M378 181v-6a2.8 2.8 0 0 1 5.6 0v6zM379.5 166v-4a1.8 1.8 0 0 1 3.6 0v4z", vl);
      for (i = 0; i < 9; i++) o += casa(262 + i * 19, 238 - (i % 2) * 2, 17, 14 + rnd() * 4, col(i * 2 + 1), i % 2);
      for (i = 0; i < 8; i++) o += casa(254 + i * 22.5, 248, 20, 12 + rnd() * 5, col(i * 3), i % 3 === 0);
      var palma = function (a, b, h, s, t) {
        var q = L(M("M", a, b, "q", t, -h * 0.5, t * 0.8, -h), c("#8a6a4a", "#2c2438"), 2.1 * s), k, g, X = a + t * 0.8, Y = b - h;
        for (k = 0; k < 9; k++) {
          g = Math.PI * (0.93 + k * 0.1425); var u = Math.cos(g) * 17 * s, v = Math.sin(g) * 11 * s;
          q += p(M("M", X, Y, "Q", X + u * 0.7, Y + v * 1.35, X + u, Y + v + 9 * s, "Q", X + u * 0.55, Y + v * 0.6, X, Y, "z"), c(["#4c7c48", "#6a9a50", "#3c6840"], ["#223c48", "#2e4f54", "#1b303e"])[k % 3]);
        }
        return q + C(X - 1.5 * s, Y + 2 * s, 1.5 * s, os) + C(X + 1.5 * s, Y + 2.4 * s, 1.5 * s, os);
      };
      // la muralla: el lienzo, el cordón, las troneras, la puerta y los dos baluartes con su garita
      var pi = c("#dcc08e", "#64607f"), piS = c("#b3925f", "#454464"), piL = c("#eed9ae", "#7f7a98");
      o += p("M290 272V246H430V272z", pi) + R(290, 245, 140, 2, piL) + R(290, 254, 140, 1.3, piS);
      o += p("M336 272l1.5-22-2.5 0 11-6 11 6h-2.5l1.5 22z", piL) + p("M341 272v-10a5 5 0 0 1 10 0v10z", vl);
      o += p("M232 274L242 242H284L292 274zM402 274l6-32h24v32z", pi) + p("M268 242H284L292 274H272z", piS) + L("M241 247H285M239 255H287M407 247H430", piL, 1.4);
      [246, 255, 264].forEach(function (a) { o += R(a, 242, 4.5, 4, os) + R(a - 2.5, 243.2, 6, 1.6, c("#3a3532", "#15121e")); });
      [240, 410].forEach(function (a) { o += G(a, 242, 1, p("M-4 0l1.5 6h5l1.5-6z", piS) + R(-3.6, -9, 7.2, 9.5, pi) + R(1, -9, 2.6, 9.5, piS) + p("M-4.8-9q4.8-8 9.6 0z", piL) + R(-1, -6, 1.4, 3.5, vl)); });
      // la playa al pie, y la espuma
      o += p("M226 274Q300 270 430 272V278Q330 280 226 277z", are) + L("M222 279Q320 282 430 279", "#fff", 1.2, 'opacity="' + c(0.65, 0.25) + '"');
      for (i = 0; i < 26; i++) { y = 268 + rnd() * 52; o += R(z(rnd() * 420), z(y), z(8 + rnd() * 20), 1.2, c("#d9f0e6", "#8d92c0"), 'rx=".6" opacity="' + z(0.25 + rnd() * 0.25) + '"'); }
      if (N) for (i = 0; i < 9; i++) o += R(z(342 + rnd() * 4), 282 + i * 2.4, 7, 1.2, luz, 'opacity=".4" rx=".6"');

      // el galeón: sale hacia el mar abierto, con el viento de popa
      var ma = c("#6b4428", "#2c2036"), veS = c("#dcc59c", "#77708f");
      var vela = function (a, t, b, w, v) { // a: el palo; de t a b; w y v, el ancho arriba y abajo
        var m = (t + b) / 2;
        return p(M("M", a - w, t, "Q", a - v - 11, m, a - v - 2, b, "Q", a - 4, b - 5, a + v - 2, b, "Q", a + w - 7, m, a + w, t, "z"), ve) + p(M("M", a + w - 6, t, "Q", a + w - 13, m, a + v - 9, b - 1.5, "L", a + v - 2, b, "Q", a + w - 7, m, a + w, t, "z"), veS) + L(M("M", a - w - 1.5, t, "H", a + w + 1.5), ma, 1.5);
      };
      o += '<g transform="translate(183 298)"><ellipse cx="0" cy="4" rx="56" ry="4" fill="' + c("#0f3d52", "#0b1428") + '" opacity=".45"/>';
      o += L("M-41-19L-68-36M-26-20V-84M2-14V-100M28-26V-74", ma, 2) + L("M-68-36L-26-82M-60-31L-26-58M-26-84L2-70M2-100L28-54M28-74L50-36M-26-60L-40-20M2-66L-14-14M2-66L14-16M-26-60L-15-18", piel, 0.6);
      o += vela(-26, -56, -25, 12, 14) + vela(-26, -80, -58, 8, 11) + vela(2, -66, -22, 15, 17) + vela(2, -95, -68, 9, 14);
      o += p("M12-40L42-78Q36-56 46-36Q28-36 12-40z", ve) + p("M42-78Q36-56 46-36L39-36Q32-52 42-78z", veS) + L("M10-37L44-80", ma, 1.4);
      o += p("M2-100q-7-3-13 0t-12-1q6 4 12 4t13-1z", rojo) + p("M-26-84q-5-2-9 0t-8-1q4 3 8 3t9 0z", rojo) + L("M51-32V-54", os, 1) + p("M51-54q-7-2-15 1v10q8-3 15-1z", ve) + L("M50-53l-13 9M37-52l13 7", rojo, 1.3);
      // el casco
      o += p("M-40-15L-62-19-64-22-43-22zM-40 4Q-46-5-45-24H-20L-19-14H10L11-23H30L31-31L53-35Q50-14 42 4z", ma) + p("M-43-5Q0 2 47-9L42 4H-40z", c("#54331d", "#21182b"));
      o += p("M-45-24H-20L-20-19.5H-45zM11-23H30L31-31 53-35 52-28 32-24 31-17.5H11z", teja) + L("M-44.5-19.5H-20M11-17.5H31L52-26M-19-14H10", oro, 1.3) + L("M-44-11Q0-4 49-15M-43-5Q0 2 47-9", tabla, 1);
      for (i = 0; i < 7; i++) o += R(-35 + i * 10.5, [-10.6, -9.8, -9.2, -9, -9.8, -11, -12.2][i], 3.6, 3.4, c("#24150e", i % 3 ? "#120d1a" : luz));
      for (i = 0; i < 3; i++) o += R(35 + i * 5, -25.5 - i * 0.9, 3, 4, vl, 'rx=".8"');
      o += p("M52.5-38h3.6l-.6 4h-2.4z", c("#e3b050", "#fff0c4")) + (N ? C(54.3, -36, 7, luz, 'opacity=".35"') : "") + L("M-64-22q-3-3-1-5", oro, 1.8);
      // la tripulación
      o += L("M-11-15v-3M-5-15v-3M5-15v-3M17-24v-3M24-24v-3M38-33v-3", c("#3f6480", "#7d7592"), 2.2) + L("M-11-19.5v0M5-19.5v0M17-28.5v0M38-37.5v0M-5-19.5v0M24-28.5v0", piel, 2.2);
      o += L("M-50 3Q-43 7-36 3Q-28 0-20 4T0 4 20 4 42 3 62 5", "#fff", 1.6, 'opacity="' + c(0.85, 0.4) + '"') + "</g>";

      // en el muelle
      var gente = function (a, b, t, f, e) { // t: camisa; f: calzón; e: lo que lleva
        return G(a, b, 0.95, '<ellipse rx="5" ry="1.2" fill="#2a1a10" opacity=".25"/>' + p("M-2.8-7h5.6l1 7H1.3L0-4.5-1.3 0h-2.5z", f) + p("M-3.2-6L-2.8-13q2.8-1.5 5.6 0L3.2-6z", t) + C(0, -15.8, 2.2, piel) + e);
      };
      var caja = function (a, b, w, h) { return B(a, b - h, w, h, c("#c99a5c", "#6b5264")) + L(M("M", a, b - h + 1, "h", w, "M", a + w * 0.3, b, "v", -h), os, 0.8); };
      o += p("M244 342Q270 322 318 315T430 306V342z", are) + p("M262 342Q300 326 350 321T430 316V342z", c("#dfbd82", "#4a4661"));
      o += p("M306 308h2.5v12h-2.5zM322 308h2.5v12h-2.5zM338 308h2.5v12h-2.5zM354 308h2.5v12h-2.5zM370 308h2.5v12h-2.5z", os);
      o += p("M298 307H372L388 314H306z", tabla) + p("M306 314H388V317H306z", c("#6b4428", "#2c2036")) + L("M304 310H378M310 307l5 7M326 307l5 7M342 307l6 7M358 307l9 7", os, 0.7);
      o += caja(340, 311, 11, 7) + caja(351, 311, 11, 7) + caja(345, 304, 11, 7);
      o += gente(313, 312, lino, os, caja(-5, -18, 10, 6) + L("M-2.8-12l-1-6M2.8-12l1-6", piel, 1.3));
      o += gente(329, 313, calS, os, L("M2.5-11l4 2", piel, 1.3));
      // el escribano que anota la carga, con capa y sombrero
      o += G(376, 318, 1, p("M-2.5-6h2v6h-2zM.6-6h2v6h-2z", lino) + p("M-4.5-4L-3-14q3-1.5 6 0L4.5-4z", c("#2f3f52", "#1c2136")) + C(0, -16.8, 2.4, c("#d6a07c", "#6d5058")) + p("M-5.5-17.8q5.5 1.5 11 0l-2.5-1q-.5-3.4-3-3.4t-3 3.4z", c("#2a2220", "#14101c")) + p("M-7-12.5l4.5-1 1 5-4.5 1z", c("#fffaf0", "#c9c0dc")));
      // las palmas
      o += palma(392, 334, 92, 1.5, 14) + palma(424, 336, 64, 1.2, -6);
      // las cañas de este lado
      for (i = 0; i < 34; i++) {
        x = rnd() * 124 - 4; y = 342 - rnd() * 6; var h = 30 + rnd() * 18 - x * 0.1, t = (rnd() - 0.5) * 8, v = c(["#7fa04e", "#99b85e", "#5f8444"][i % 3], ["#2c4a4e", "#3a5e5a", "#213a44"][i % 3]);
        o += L(M("M", x, y, "l", t, -h), c(i % 2 ? "#b9b25e" : "#9c8f4a", "#46535a"), 1.9);
        for (j = 1; j < 5; j++) o += G(x + t * (0.34 + j * 0.16), y - h * (0.34 + j * 0.16), 1, p(j % 2 ? "M0 0q-5-10-14-5 8-2 14 7z" : "M0 0q5-10 14-5-8-2-14 7z", v));
        if (i % 6 === 0) o += L(M("M", x + t, y - h, "l1-10"), c("#e9d2c0", "#8f86a4"), 2.6, 'opacity=".85"');
      }
      return o;
    },
    // una macuquina: la moneda cortada a martillo, con las puntas de su cruz
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2 - 2, r = K.azar(k.length * 971 + k.charCodeAt(0) * 37), a = [], i,
        m = ac ? ["#7c4f12", "#e0aa3c", "#f9dc8c", "#fff3cf"] : ya ? ["#14293a", "#2f5670", "#6f95a8", "#244a63"] : ["#6c6a66", "#c9c6bd", "#eceae2", "#fbfaf5"],
        t = function (f, w, x) { return 'stroke="' + f + '" stroke-width="' + w + '" ' + (x || ""); };
      for (i = 0; i < 10; i++) a.push(h * (0.86 + r() * 0.14));
      var borde = function (e, f, x) {
        return K.p("M" + a.map(function (v, j) { j = j * 0.6283 - 1.2; return (Math.cos(j) * v * e).toFixed(1) + " " + (Math.sin(j) * v * e).toFixed(1); }).join("L") + "z", f, 'stroke-linejoin="round" ' + (x || ""));
      };
      // la leyenda queda a medias: el cospel nunca alcanzaba
      var o = '<g transform="translate(0 3)" opacity=".28">' + borde(1, "#1c0f06") + "</g>" + borde(0.97, m[1], t(m[0], 2.4)) + borde(0.9, "none", t(m[2], 1.3)) +
        K.C(0, 0, h * 0.75, "none", t(m[0], ac ? 5.5 : 4, 'stroke-dasharray="1.6 3.1 2.8 2.6 1 2.4 4 3" opacity=".5"'));
      for (i = 0; i < 4; i++) o += K.p("M" + -h * 0.2 + " " + -h * 0.8 + "H" + h * 0.2 + "M0 " + -h * 0.8 + "V" + -h * 0.6, "none", t(m[0], ac ? 4 : 3, 'transform="rotate(' + i * 90 + ')"'));
      o += K.C(0, 0, h * 0.62, m[3], t(m[0], 1.8)) + K.C(0, 0, h * 0.54, "none", t(ac ? "#d99f38" : m[2], 1.2, 'stroke-dasharray=".1 3" stroke-linecap="round"'));
      return { s: s, svg: o, color: ya ? "#f7efd9" : ac ? "#8f3a28" : "#3c3a38", ico: ac ? 36 : 25, dy: 0 };
    },
    // las tablas de la cubierta, calafateadas, y la soga encima
    via: function (K, V, N) {
      var at = V.at, J = V.linea, rnd = K.azar(77), s, i, t, a, j, q, d = "", g = "", T = N ? ["#6a4c3a", "#5d4234", "#745543"] : ["#c0935f", "#b08352", "#cba270"],
        o = V.trazo(N ? "#150e10" : "#3f2918", V.hw * 2 + 4) + V.trazo(T[0], V.hw * 2);
      for (s = 0, i = 0; s < V.len - 15; s += 15, i++) {
        t = Math.floor(rnd() * 3);
        if (t) o += '<path d="M' + J([at(s, -19), at(s, 19), at(s + 15, 19), at(s + 15, -19)]) + 'z" fill="' + T[t] + '"/>';
        d += "M" + J([at(s, -19), at(s, 19)]);
        [-15.5, 15.5].forEach(function (u) { q = at(s + 7.5, u); g += K.C(q[0].toFixed(1), q[1].toFixed(1), 1.3, N ? "#1c1214" : "#5a3b22"); });
      }
      o += '<path d="' + d + '" stroke="' + (N ? "#21161a" : "#54371f") + '" stroke-width="1.8" fill="none"/>' + g;
      o += V.trazo("#1b1008", 17, 'opacity=".28" transform="translate(1 3)"') + V.trazo(N ? "#3a2a1c" : "#7a5426", 15) + V.trazo(N ? "#b0905e" : "#ebd2a0", 12);
      for (s = 2, d = ""; s < V.len - 12; s += 8) {
        for (a = [], j = 0; j <= 5; j++) { t = j / 5; a.push(at(s + 10 * (t * t * (3 - 2 * t)), -6 + 12 * t)); }
        d += "M" + J(a);
      }
      return o + '<path d="' + d + '" fill="none" stroke="' + (N ? "#4c3722" : "#8f6530") + '" stroke-width="1.9"/>';
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
