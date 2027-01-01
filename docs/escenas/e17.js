/*
 * Paisaje 17, el río y la pampa: el Río de la Plata, color de león, visto
 * desde la barranca, hacia 1800.  Una sumaca que llega, una carreta con dos
 * yuntas de bueyes, el rancho y el ombú, un jinete y, en el horizonte, los
 * toldos de una familia pampa.  El camino es una faja tejida a telar, de
 * guarda escalonada, y cada paso, la rastra de plata de un tirador.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[17] = {
    borde: "M0 0H430V326q-66 12-134 5t-142 0-98 1T0 334z",
    desde: 0.46,
    franja: 202,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1810), luz = "#ffcb6b", i, j, k, o,
        c = function (d, n) { return N ? n : d; },
        z = function (v) { return +v.toFixed(1); },
        M = function () { return [].map.call(arguments, function (v) { return v.toFixed ? z(v) : v; }).join(" "); },
        L = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" ' + (e || "")); },
        G = function (a, b, s, q) { return '<g transform="translate(' + M(a, b) + ") scale(" + s + ')">' + q + "</g>"; },
        os = c("#4a2f20", "#1c1826"), mad = c("#8a5c38", "#3f3040"), cue = c("#b98a58", "#5e4a58"), paja = c("#d9b56a", "#6d5c6a"), lino = c("#fbf3e0", "#b5aec4"), rojo = c("#a8392a", "#7c3644"), azul = c("#2b5a82", "#36507c"), piel = c("#b07a54", "#6b4c50"),
        som = function (a, r) { return '<ellipse cx="' + a + '" cy="0" rx="' + r + '" ry="1.8" fill="#1c1408" opacity=".24"/>'; };
      o = K.sky(N ? [[0, "#0b1230"], [0.42, "#1a2650"], [0.62, "#3a3f6c"], [0.7, "#7a5c74"], [1, "#7a5c74"]] : [[0, "#8fc4e2"], [0.3, "#c9e2ea"], [0.5, "#f1eedb"], [0.66, "#fbdba8"], [0.7, "#f8cc96"], [1, "#f8cc96"]]);
      if (N) {
        // la Cruz del Sur y sus dos punteros
        o += K.estrellas(rnd) + C(58, 214, 12, "#fdf1cf") + C(58, 214, 21, "#fdf1cf", 'opacity=".14"');
        [[386, 60, 2.2], [394, 102, 2.5], [409, 78, 1.7], [373, 84, 2.2], [402, 90, 1.1], [349, 118, 2.3], [327, 129, 2.6]].forEach(function (q) { o += C(q[0], q[1], q[2], "#fff") + C(q[0], q[1], q[2] * 2.4, "#cfe0ff", 'opacity=".18"'); });
      } else o += C(58, 216, 17, "#fff6dc") + C(58, 216, 30, "#fff6dc", 'opacity=".45"');
      // el cielo enorme: cirros altos y una fila de cúmulos sobre la llanura
      if (!N) o += p("M306 62q40-16 96-12 30 2 40-4v8q-40 12-136 8zM336 84q36-9 100-4v5q-60-2-100-1zM150 30q50-12 110-6-50 2-110 6z", "#fff", 'opacity=".5"');
      var nube = function (a, b, s) { return G(a, b, s, p("M-34 0q-8-10 4-13 0-12 14-12 5-13 20-8 14-4 17 8 15 0 14 12 10 3 6 13z", c("#fffaf0", "#474a78")) + p("M-34 0q-4-6 2-8 18 5 34 1t38 0q4 2 1 7z", c("#f3d3b2", "#3a3d68"))); };
      o += nube(206, 232, 0.6) + nube(292, 236, 0.95) + nube(252, 238, 0.6) + nube(122, 234, 0.42);
      // el río
      var rio = c("#c9a06c", "#4a4468");
      o += '<defs><linearGradient id="e17-rio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c("#e6c592", "#7d6680") + '"/><stop offset=".4" stop-color="' + rio + '"/><stop offset="1" stop-color="' + c("#ab7c4c", "#2c2c4e") + '"/></linearGradient></defs>' + R(0, 234, 246, 72, "url(#e17-rio)");
      for (i = 0; i < 34; i++) { k = 237 + rnd() * 50; o += R(z(rnd() * 236 - 10), z(k), z(5 + (k - 234) * 0.5 + rnd() * 10), 1.1, c("#f6e0b4", "#a092b4"), 'rx=".5" opacity="' + c(0.6, 0.35) + '"'); }
      if (N) for (i = 0; i < 12; i++) o += R(z(50 + rnd() * 8), 237 + i * 3.6, z(7 + rnd() * 9), 1.4, "#fdf1cf", 'rx=".7" opacity=".5"');
      // un barco lejos, y la sumaca que llega
      o += p("M178 235h11l-2 2.5h-7z", os) + p("M182.5 234V225q-4 4-4 9zM184 234V223q5 5 5 11z", lino);
      o += G(118, 262, 1, '<ellipse cx="1" cy="2.5" rx="30" ry="2.4" fill="' + c("#7c5430", "#1c1c38") + '" opacity=".45"/>' + L("M-10-8V-47M10-8V-42M-25-10L-40-18M-38-17L-10-44L10-40M10-40L26-9", os, 0.7) + L("M-10-8V-46M10-8V-42M-25-9.5L-40-17", os, 1.5) +
        p("M-17-44H-3Q-5-36-1-29H-19Q-21-37-17-44zM-20-28H0Q-2-19 1-12H-22Q-24-21-20-28z", lino) + p("M-7-44h4Q-5-36-1-29h-4Q-9-37-7-44zM-4-28h4Q-2-19 1-12h-4Q-6-21-4-28z", c("#dcc498", "#837c98")) + p("M11-38L22-33 29-12H11z", lino) + p("M19-34.5l3 1.5 7 21h-5z", c("#dcc498", "#837c98")) + p("M-13-40L-37-17-16-12q-3-14 3-28z", lino, 'opacity=".92"') +
        L("M-20-44.5H-1M-23-28.5H3M10-38.5L23-33M10-11.5H30", os, 1.1) + p("M-28-10H31L27 1Q24 3 20 3H-18Q-25 1-28-10z", mad) + p("M-26-4Q0 0 29-4L27 1Q24 3 20 3H-18Q-24 1-26-4z", os) + L("M-28-9.5H31", c("#e0b064", "#8a7466"), 1.3) + p("M26-10l6-1v6h-4z", mad) + (N ? C(27, -13, 1.6, luz) + C(27, -13, 6, luz, 'opacity=".3"') : "") + p("M-10-47q5-2 9 0t7-1q-4 4-8 3t-8 1z", rojo) + L("M-31 3q6 3 12 0t12 0 12 0 12 0 16 1", "#fff", 1.2, 'opacity="' + c(0.75, 0.35) + '"'));

      // la llanura, hasta el horizonte, y la barranca de tosca
      o += p("M214 246Q232 237 262 236.5L430 234V342H0V296Q60 292 110 280T192 258z", c("#a9b05a", "#35475a"));
      o += p("M214 246Q200 250 192 258T110 280 0 296V303Q66 299 116 287T200 263Q210 254 222 248z", c("#b9794a", "#4f3b50")) + p("M192 258T110 280 0 296V299Q62 295 112 283z", c("#e0aa74", "#6d5266"));
      o += p("M222 246Q300 238 430 240V250Q300 250 206 262z", c("#c3c06c", "#40546a")) + p("M150 282Q260 262 430 266V284Q260 280 120 296z", c("#b8b75f", "#3c4f62"));
      // los toldos, de cueros cosidos sobre estacas, y la caballada
      [[246, 245, 1], [262, 243.5, 0.9], [279, 245, 1.05]].forEach(function (q) { o += G(q[0], q[1], q[2], p("M-7.5 0L-6-5.5 5-7.5 8 0z", c("#8f5f3c", "#4b3848")) + p("M-7.5 0L-6-5.5-2-6.2-3 0z", c("#5a3a26", "#2a2032")) + L("M-6-5.5V-7.5M5-7.5V-9.5M-.5-6.5V-8.5", os, 0.7) + L("M1-7L2 0M4-7L5.5 0", c("#b98a58", "#665066"), 0.6)); });
      o += L("M254 243V240", c("#ff9a3c", "#ffb04a"), 1.4) + L("M254 239q-3-6 1-11t-1-12", c("#8f8478", "#8d88aa"), 1.6, 'opacity=".4"') + (N ? C(254, 242, 6, "#ff9a3c", 'opacity=".35"') : "");
      var cab = function (a, b, s, f, g) { // un caballo pastando
        return G(a, b, s, som(0, 11) + p("M-9-14Q0-15 8-14 12-13 11-8L10 0H8L7.5-7H-5L-6.5 0h-2L-9-8z", f) + p("M-6-14L-14-10-17-2-14.5-1-11-6-5-8z", f) + L("M-7-14.5L-13-10.5M11-13q3 3 2 8", g, 1.7));
      };
      o += cab(224, 250, 0.4, os, os) + cab(233, 249, 0.36, c("#a06a40", "#54404c"), os) + cab(296, 248, 0.4, c("#a06a40", "#54404c"), os) + cab(304, 250, 0.42, lino, c("#b0a490", "#7d7690"));
      // el ganado cimarrón
      for (i = 0; i < 7; i++) o += p(M("M", 208 + i * 8.5 + (i % 2) * 2, 263 - (i % 3) * 3, "v-3.5h6l1.5-1 .5 2-1.5.5v2h-1v-2h-4v2z"), [os, c("#a8683c", "#58404c"), lino][i % 3]);

      // el rancho de barro y paja
      o += p("M276 286V264H326V286z", c("#ecd2a6", "#7a6878")) + p("M312 286V264L319 254 328 264V286z", c("#cfa878", "#5d4c60")) + p("M270 266L280 248H319L332 268 326 268.5 318 257 313 267z", paja) + p("M319 248L332 268 326 268.5 318 257z", c("#a8803c", "#4c3f50"));
      for (i = 0; i < 9; i++) o += L(M("M", 281 + i * 4.4, 250, "L", 273 + i * 5, 265), c("#b88f48", "#544656"), 0.8);
      o += p("M289 286V271h8v15z", c("#4a2a1c", luz)) + R(302, 271, 5, 5, c("#4a2a1c", luz)) + R(279, 273, 4, 4, c("#4a2a1c", luz)) + L("M273 286V267M284.5 286V267M310 286V267", os, 1.4) + (N ? p("M288 287h10l5 9h-19z", luz, 'opacity=".2"') : "");

      // el ombú: más hierba que árbol, con el pie ancho
      var tr = c("#9a7a5c", "#473a4e"), trS = c("#77593f", "#30273c");
      o += '<g transform="translate(374 296)">' + som(0, 46) + p("M-40 2Q-26-3-20-12T-13-36Q-16-50-30-60L-25-64Q-10-56-4-46-2-62-10-78L-4-80Q6-64 7-48 16-60 32-66L35-61Q18-50 16-34 15-18 24-9T44 2Q30 4 20 0 8 5-2 2T-40 2z", tr) + p("M7-48Q16-60 32-66L35-61Q18-50 16-34 15-18 24-9T44 2Q30 4 20 0 12-12 11-26T7-48z", trS) + L("M-13-8Q-6-16-6-32M-1 0Q-3-12 1-24M-26 0Q-18-4-15-10", trS, 1.3) + "</g>";
      [["#4e6f38", "#1e3640"], ["#6a8c44", "#2a4a50"], ["#8fab58", "#3c6060"]].forEach(function (v, n) {
        [[336, 226, 20], [352, 206, 23], [380, 196, 27], [408, 208, 24], [424, 228, 18], [366, 222, 19], [396, 226, 19]].forEach(function (b) {
          if (!n) { o += C(b[0], b[1], b[2], c(v[0], v[1])); return; }
          for (j = 0; j < 9 - n * 2; j++) { var a = rnd() * 6.28, d = Math.sqrt(rnd()) * b[2] * 0.85; o += C(z(b[0] + Math.cos(a) * d - n), z(b[1] + Math.sin(a) * d - n * 3.5), z(8.5 - n * 2 + rnd() * 2), c(v[0], v[1])); }
        });
      });

      // el pasto de adelante y la huella
      o += p("M0 303Q100 300 190 291T430 290V342H0z", c("#98a04c", "#2d3e50")) + p("M0 322Q130 312 250 311T430 303V316Q300 318 220 322T40 342H0z", c("#dcbf80", "#5c5468"));
      // la rueda del mate, a la sombra
      var gente = function (a, b, f, g, e) { return G(a, b, 1, som(0, 6) + p("M-6 0q-1-5 3-5.5L-2.8-12q2.8-1.5 5.6 0L3-5.5Q7-5 6 0z", f) + C(0, -14.6, 2.2, piel) + p("M-4.5-15.5q4.5 1.4 9 0l-2-.8q-.3-2.7-2.5-2.7t-2.5 2.7z", g) + (e || "")); };
      if (N) o += C(372, 300, 30, "#ff9d3c", 'opacity=".13"') + C(372, 300, 16, "#ffb347", 'opacity=".25"');
      o += gente(352, 302, azul, os) + gente(392, 301, rojo, os, p("M-4-5.5q-3-3 0-4.5l2.5 1L6-13l.8 1L0-7.5q-1 3-4 2z", mad)) + L("M366 303l12-3M366 300l12 3", os, 2) + p("M368 300q-1-6 4-10 4 4 4 10z", "#ff8a2b") + p("M370.5 300q0-3 1.5-5 2 2 2 5z", "#ffe08a") + gente(406, 306, lino, rojo, C(-5, -8, 1.4, mad));

      // la carreta tucumana: quincha, techo de cuero y ruedas de dos varas
      var buey = function (a, b, f, m) {
        return G(a, b, 1, som(0, 14) + p("M-10-7l-.5 7h2.8L-6-7zM9-7l.5 7h2.8L13-9z", os) + p("M-13-17Q-4-19 11-17.5 15-16 14-9L12-5.5Q0-4-10-6-14-8-13-17z", f) + p("M-11-17.5L-19-19-22-13-19-10.5-12-10z", f) + (m ? p("M0-18q7 0 6 5t-8 3q-4-5 2-8zM-13-10l5 1-1 3z", m) : "") + L("M-17-19.5q-5-1-5-6", lino, 1.7) + L("M14-16q3 4 1.5 10", os, 1.1) + C(-18.5, -15.5, 0.8, "#1c1210"));
      };
      o += G(236, 320, 1, som(-4, 26) + L("M-12-13H-92", mad, 2) + C(8, -13, 13, "none", 'stroke="' + os + '" stroke-width="2"') + p("M-19-15H27L29-34Q30-46 4-46T-21-34z", cue) + p("M-19-15H27L29-34H-21z", paja) + L("M-14-34V-16M-8-34V-16M-2-34V-16M4-34V-16M10-34V-16M16-34V-16M22-34V-16M-20-24H28", c("#a8803c", "#4c3f50"), 0.9) + p("M-21-34Q-20-46 4-46T29-34z", c("#9c6c44", "#54404e")) + L("M-9-34Q-9-43-5-45M4-34V-46M17-34Q17-43 13-45", c("#c99a66", "#77606c"), 1) + L("M-21-34H29", os, 1.3) +
        L("M-22-15H30", os, 2.6) + L("M-18-41L-88-32", c("#c9a050", "#857068"), 1.3) + L("M-88-32V-24", os, 0.6));
      // la segunda yunta adelante, y el boyero con su picana
      o += buey(209, 314, c("#7a4a2c", "#40303e")) + buey(173, 314, c("#b98a5c", "#665060"), lino) + buey(200, 321, c("#e6cfa6", "#8d8098"), c("#8a5a38", "#4c3a48")) + buey(163, 321, c("#6b3f28", "#392b3a"), lino);
      o += L("M187 299V309M150 299V309", mad, 2.4) + G(222, 307, 1, p("M-3.5 0L-3-9q3-1.5 6 0L4 0z", rojo) + C(0, -11.6, 2.1, piel) + p("M-4.3-12.5q4.3 1.4 8.6 0l-2-.8q-.3-2.6-2.3-2.6t-2.3 2.6z", os));
      o += G(238, 321, 1, C(0, -14, 14, "none", 'stroke="' + mad + '" stroke-width="2.8"') + C(0, -14, 15.4, "none", 'stroke="' + os + '" stroke-width="1"') + K.rueda(13, 10, function (a, x, y) { return L(M("M0-14l", x, y), mad, 1.5); }) + C(0, -14, 3.4, os) + C(0, -14, 1.4, cue));

      // el jinete, de poncho, al galope corto
      var za = c("#8a4a2a", "#4c3440");
      o += G(318, 326, 1.06, som(0, 17) + L("M-9-12L-15-5-20-3M-7-12L-10-5-7 0", os, 2.2) + L("M10-13L17-9 18-3M8-12L12-5 20-5", za, 2.2) + p("M-13-20Q-4-22 6-20L14-29 18-31 20-28.5 25-23 23-20.5 17-22 13-13Q11-9 4-9.5L-8-9.5Q-14-11-13-20z", za) + p("M17.5-31L10-27 5-20.5 9-20 15-27z", os) + p("M-12-20q-8 1-12 8 6-3 11-3z", os) + R(-5, -22.5, 9, 3, lino, 'rx="1"') +
        L("M0-20L3-11.5", lino, 3.2) + L("M3-11.5L2-8.5 5-8", os, 2) + p("M-7-19L-3.5-32q3.5-1.8 7 0L6-20Q0-17.5-7-19z", azul) + p("M-5.8-23.5L5.3-24M-5-27L4.5-27.5", "none", 'stroke="' + lino + '" stroke-width="1.3"') + p("M-7-19L-4.5-28-13-20z", azul) + C(0.5, -35, 2.5, piel) + p("M-4.6-36q5 1.6 10.2 0l-2.3-.9q-.3-3.2-2.8-3.2t-2.8 3.2z", os) + L("M-1.5-33l4 .8", rojo, 1.6) + L("M5-24L17-25.5", os, 0.8));

      // las cortaderas, y unos teros
      [[14, 340, 1.1], [44, 342, 0.9], [92, 341, 0.95], [420, 340, 1.15], [396, 342, 0.85]].forEach(function (q) {
        for (i = 0; i < 9; i++) { k = (i - 4) * 4.5; o += G(q[0], q[1], q[2], L(M("M0 0Q", k * 0.3, -16, k * 1.3, -20 + Math.abs(k) * 0.5), c(["#7f8c40", "#a3a954"][i % 2], ["#34495a", "#445c66"][i % 2]), 1.5)); }
        for (i = 0; i < 4; i++) { k = (i - 1.5) * 6; o += G(q[0], q[1], q[2], L(M("M0-4Q", k * 0.3, -20, k, -27 - (i % 2) * 5), c("#b9a860", "#5c6068"), 0.9) + p(M("M", k * 0.85, -21 - (i % 2) * 5, "q", -4 + k * 0.2, -8, k * 0.55, -17, "q", 4.5, 9, -k * 0.55, 17, "z"), c("#fff6e2", "#aaa2bc"))); }
      });
      o += K.pajaro(236, 214, 0.5, os) + K.pajaro(250, 208, 0.6, os) + K.pajaro(262, 216, 0.45, os);
      return o;
    },
    // una rastra: la roseta de plata cincelada, sobre el cuero
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2 - 1, n = ac ? 12 : 10,
        m = ac ? ["#5b4414", "#dcae48", "#fbe7a8", "#fffaf0", "#b98728"] : ya ? ["#3a1c0e", "#a9a59c", "#dedad0", "#8a3f1c", "#6b3014"] : ["#5a5852", "#cfcbc0", "#f6f3ea", "#fffdf6", "#a39e92"],
        t = function (f, w, x) { return 'stroke="' + f + '" stroke-width="' + w + '" ' + (x || ""); },
        pet = function (e, f, x) { return K.rueda(h * 0.79, n, function (a, X, Y) { return K.C(X.toFixed(1), Y.toFixed(1), (h * 0.2 + e).toFixed(1), f, x); }); };
      var o = '<g transform="translate(0 4)" opacity=".26">' + pet(1, "#1c0f06") + K.C(0, 0, h * 0.8, "#1c0f06") + "</g>" + pet(1, m[0]) + pet(-1, m[1]) + K.C(0, 0, h * 0.8, m[1]) +
        K.rueda(h * 0.83, n, function (a, X, Y) { return K.C(X.toFixed(1), Y.toFixed(1), (h * 0.075).toFixed(1), m[2], t(m[4], 1)); });
      // los gajos cincelados y el cordoncillo
      o += K.rueda(1, n * 2, function (a, X, Y) { return K.p("M" + [0.6, 0.72].map(function (v) { return (X * h * v).toFixed(1) + " " + (Y * h * v).toFixed(1); }).join("L"), "none", t(m[4], ac ? 2.2 : 1.6, 'stroke-linecap="round"')); });
      o += K.C(0, 0, h * 0.58, m[3], t(m[0], 1.6)) + K.C(0, 0, h * 0.51, "none", t(ya ? "#e0a070" : m[4], 1.4, 'stroke-dasharray=".1 3.2" stroke-linecap="round"'));
      return { s: s, svg: o, color: ya ? "#fff0d8" : ac ? "#8a3f1c" : "#245a7c", ico: ac ? 36 : 25, dy: 0 };
    },
    // la faja: fondo negro, orillas coloradas y la guarda escalonada
    via: function (K, V, N) {
      var at = V.at, J = V.linea, ne = N ? "#1e1820" : "#2e2426", ro = N ? "#7c3030" : "#a8392a", cr = N ? "#b8a890" : "#f6ead0", oc = N ? "#9a7a3c" : "#d8a83a", s, i, P = 36, T = 3.6, d = "", e = "", f = "", g = "",
        o = V.trazo(N ? "#0e0a0e" : "#1c1214", V.hw * 2 + 4) + V.trazo(ro, V.hw * 2) + V.trazo(cr, V.hw * 2 - 7) + V.trazo(ne, V.hw * 2 - 10),
        // un rombo de escalones: w, el medio ancho de cada uno
        esc = function (s0, w) {
          var a = [], b = [], j;
          for (j = 0; j < w.length; j++) { a.push(at(s0 + j * T, w[j]), at(s0 + (j + 1) * T, w[j])); b.unshift(at(s0 + (j + 1) * T, -w[j]), at(s0 + j * T, -w[j])); }
          return "M" + J(a.concat(b)) + "z";
        };
      for (s = 4, i = 0; s < V.len - P; s += P, i++) {
        d += esc(s, [2.2, 5.4, 8.6, 12, 8.6, 5.4, 2.2]);
        if (i % 2) e += esc(s + T, [2.2, 5.4, 8.6, 5.4, 2.2]); else f += esc(s + T, [2.2, 5.4, 8.6, 5.4, 2.2]);
        g += esc(s + 2 * T, [1.6, 4.6, 1.6]);
        // entre rombo y rombo, una crucecita y los escalones de la orilla
        g += esc(s + 7.7 * T, [1.5, 4.2, 1.5]);
        [-1, 1].forEach(function (u) { [[6.4, 4.6, 11.2], [7.5, 2.4, 8.4]].forEach(function (v) { var a = s + v[0] * T, b = a + v[1] * T * 0.9; e += "M" + J([at(a, u * 14), at(a, u * v[2]), at(b, u * v[2]), at(b, u * 14)]) + "z"; }); });
      }
      return o + K.p(d, cr) + K.p(e, ro) + K.p(f, oc) + K.p(g, cr);
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
