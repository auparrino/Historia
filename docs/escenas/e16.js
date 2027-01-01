/*
 * Paisaje 16, el vapor: una ciudad algodonera hacia 1850, a la hora en que
 * cambia el turno.  Las hilanderías con sus ventanas en fila, las chimeneas,
 * el tren que cruza por el viaducto, el canal con su barca tirada por un
 * caballo y las casas obreras con la ropa tendida.  El camino es una vía de
 * tren y cada paso, un engranaje.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[16] = {
    borde: "M0 0H430V330q-70 8-140 2t-150-2T0 332z",
    desde: 0.5,
    franja: 200,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1842), luz = "#ffc766", i, k, o,
        c = function (d, n) { return N ? n : d; },
        z = function (v) { return +v.toFixed(1); },
        M = function () { return [].map.call(arguments, function (v) { return v.toFixed ? z(v) : v; }).join(" "); },
        L = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" ' + (e || "")); },
        G = function (a, b, s, q) { return '<g transform="translate(' + M(a, b) + ") scale(" + s + ')">' + q + "</g>"; },
        os = c("#3a3230", "#15151f"), lad = c("#a85c42", "#553744"), ladS = c("#86432f", "#3e2a3a"), ladL = c("#c47a58", "#6c4650"), pi = c("#dcc7a6", "#7d7284"), teja = c("#5c6470", "#3d4362"), piel = c("#d8a684", "#8a6a6c"), lino = c("#fbf5e8", "#b9b2c4"),
        vid = function (q) { return N ? (rnd() < q ? (rnd() > 0.75 ? "#ffae52" : luz) : "#2b2a40") : (rnd() > 0.75 ? "#dfe6e4" : "#8fa3ab"); },
        // el humo va con el viento, hacia la derecha
        humo = function (a, b, n, s, f, op) {
          for (var q = "", j = 0; j < n; j += 0.5) q += C(z(a + j * j * s * 0.34 + j * s * 1.5), z(b - s - j * s * 0.95 + Math.sin(j * 4.4) * s * (0.3 + j * 0.1)), z(s * (0.8 + j * 0.3 + (j * 2 % 3) * 0.14)), f);
          return '<g opacity="' + op + '">' + q + "</g>";
        },
        chim = function (a, b, h, w) { // la base en b
          return p(M("M", a - w * 0.62, b, "L", a - w * 0.4, b - h, "h", w * 0.8, "L", a + w * 0.62, b, "z"), lad) + p(M("M", a + w * 0.2, b, "L", a + w * 0.14, b - h, "h", w * 0.26, "L", a + w * 0.62, b, "z"), ladS) + R(z(a - w * 0.56), b - h - 1, z(w * 1.12), 3, ladL) + R(z(a - w * 0.5), b - h + 6, w, 1.6, ladL);
        };
      o = K.sky(N ? [[0, "#0f1526"], [0.42, "#232a45"], [0.62, "#4d4057"], [0.76, "#a5604a"], [1, "#a5604a"]] : [[0, "#c3d2d8"], [0.38, "#e4e3d8"], [0.58, "#f5e5c6"], [0.74, "#f2cd9f"], [1, "#f2cd9f"]]);
      if (N) o += K.estrellas(rnd) + C(52, 212, 10, "#f6dcb4") + C(52, 212, 18, "#f6dcb4", 'opacity=".12"');
      else o += C(56, 220, 15, "#fff3d8") + C(56, 220, 26, "#fff3d8", 'opacity=".45"');

      // la ciudad de atrás, en la bruma: fábricas, agujas y chimeneas
      var le = c("#cfc0ae", "#5c4655"), le2 = c("#bcaea2", "#493a4e");
      o += humo(28, 224, 4, 3, le2, 0.5) + humo(128, 222, 5, 3, le2, 0.45) + humo(206, 212, 4, 3.4, le2, 0.5);
      o += p("M0 262V244H20L24 224H30L34 244H62V238L70 232 78 238 86 232 94 238 102 232 110 238V246H124L127 222H132L135 246H150V240H168L171 216 174 240H200L203 212H210L213 240H300V262z", le);
      o += p("M0 262V252H40V246H58V254H92L94 234H99L101 254H140V248L150 242H176L186 248V254H230V262z", le2);
      for (i = 0; i < 30; i++) o += R(4 + (i * 7.3) % 220, 248 + (i * 5) % 11, 1.8, 2.2, c("#a3968c", luz), 'opacity="' + c(0.7, 0.75) + '"');

      // las chimeneas grandes y las hilanderías
      o += humo(405, 84, 5, 7, c("#8d8884", "#5d5468"), 0.5) + humo(331, 104, 7, 6, c("#8d8884", "#5d5468"), 0.45) + humo(262, 200, 5, 3.6, c("#9c9690", "#5d5468"), 0.4);
      o += chim(262, 262, 62, 9) + chim(331, 180, 76, 13) + chim(405, 180, 96, 15);
      var fab = function (a, b, w, n, m, q) { // n pisos de m ventanas
        var h = n * 15 + 6, s = R(a, b, w, h, lad) + R(z(a + w * 0.9), b, z(w * 0.1), h, ladS) + R(a - 2, b - 3, w + 4, 4, pi), r, t, e = (w - 8) / m;
        for (r = 0; r < n; r++) {
          s += R(a, b + 17 + r * 15, w, 1, ladS);
          for (t = 0; t < m; t++) s += p(M("M", a + 5.5 + t * e, b + 15.5 + r * 15, "v-7q", e * 0.3, "-2.6", e * 0.6, "0v7z"), vid(q)) + R(z(a + 5 + t * e), b + 15.2 + r * 15, z(e * 0.6 + 1), 1, pi);
        }
        return s;
      };
      o += fab(232, 212, 62, 4, 7, 0.85) + fab(306, 174, 128, 6, 13, 0.93);
      // la torre de la escalera, con el reloj que mandaba
      o += R(286, 158, 22, 110, ladL) + R(302, 158, 6, 110, lad) + p("M283 159L289 148H305L311 159z", teja) + R(295.5, 138, 3, 11, pi) + R(284, 157, 26, 2.6, pi) + C(296, 170, 7, pi) + C(296, 170, 5.4, c("#fffaf0", "#ffe3a0")) + L("M296 170V166.4M296 170L299 171.5", os, 1.1);
      for (i = 0; i < 4; i++) o += p("M292.5 " + (194 + i * 16) + "v-8q3.5-3 7 0v8z", vid(0.9));

      // el viaducto
      var ar = c("#b98e6c", "#5a4758"), arS = c("#8d6549", "#3f3247"), arL = c("#dcb790", "#7b6273");
      o += p("M0 262H430V292H0z", c("#a9a487", "#39384c"));
      for (i = 0, k = "M0 248H430V296H426"; i < 13; i++) k += "V272a13 13 0 0 0-26 0V296h-7";
      o += p(k + "H0z", ar);
      for (i = 0; i < 13; i++) o += L(M("M", 426 - i * 33, "296V272a13 13 0 0 0-26 0"), arL, 1.6) + L(M("M", 424.5 - i * 33, "296V272q-1-9-9-11"), arS, 1.6);
      o += R(0, 246, 430, 3.4, arL) + R(0, 251, 430, 1.3, arS);

      // el tren: la máquina sin techo, el ténder, un coche de primera y los vagones abiertos de tercera
      var ver = c("#3d6b52", "#2f4f4c"), cob = c("#c98a3c", "#b0813f"), rue = function (a, r, n) { return C(a, 245.5 - r, r, "none", 'stroke="' + os + '" stroke-width="1.5"') + K.rueda(r, n, function (t, x, y) { return L(M("M", a, 245.5 - r, "l", x, y), os, 0.7); }); };
      o += humo(95, 214, 9, 2.9, c("#fffdf6", "#a9a0b2"), c(0.85, 0.55));
      o += R(88, 238, 46, 3, os) + R(92, 227, 29, 10, ver, 'rx="2"') + L("M98 227V237M105 227V237M112 227V237", cob, 1) + p("M119 240V229q0-7 6-7t6 7V240z", cob) + p("M125 222q6 0 6 7V240h-4V229q0-5-2-7z", c("#9c6424", "#7c5834")) + p("M93 228L94 213H99L100 228z", os) + R(92, 211.5, 9, 2.6, cob) + R(86, 236, 3, 4.5, c("#a8323a", "#8a3a44")) + R(107, 223, 3, 4, cob);
      o += rue(96, 3.6, 6) + rue(110, 6.4, 10) + rue(125, 3.6, 6) + L("M110 239H124", cob, 1.1) + (N ? C(88, 232, 2, "#fff0c4") + p("M87 232L58 228V238z", "#fff0c4", 'opacity=".2"') + C(132, 234, 6, "#ff9a3c", 'opacity=".45"') : "");
      o += L("M134.5 240V231M134.5 236l-3-2", c("#2f4b66", "#39486a"), 2.6) + C(134.5, 227.5, 1.9, piel) + R(132.4, 224.8, 4.2, 1.6, os) + p("M138 240V231H152V240z", ver) + p("M139 231q6-5 12 0z", os) + rue(142, 3.2, 6) + rue(149, 3.2, 6);
      o += R(156, 226, 34, 14, c("#8c3a34", "#6c3440"), 'rx="2"') + R(156, 226, 34, 7, c("#e0b254", "#a8814c"), 'rx="2"') + R(155, 224.5, 36, 2, os) + [158.5, 164, 169.5, 175, 180.5, 186].map(function (a) { return R(a - 0.6, 228, 3, 4.4, c("#dfeaea", luz)); }).join("") + L("M167.3 226V240M178.3 226V240", os, 0.7) + rue(162, 3.2, 6) + rue(184, 3.2, 6);
      for (k = 0; k < 2; k++) {
        for (i = 0; i < 5; i++) o += L(M("M", 198 + k * 29 + i * 5, 234, "v-3"), [c("#6d5a4a", "#4b4458"), c("#4f6272", "#3c4762"), c("#8a4a44", "#62404c")][(i + k) % 3], 3) + C(198 + k * 29 + i * 5, 227.6, 1.7, piel) + R(196.2 + k * 29 + i * 5, 225.2, 3.6, 1.6, i % 2 ? os : lino);
        o += R(194 + k * 29, 233, 26, 7, c("#7a6148", "#463a4c")) + L(M("M", 194 + k * 29, 236.5, "h26"), os, 0.7) + rue(199 + k * 29, 3.2, 6) + rue(215 + k * 29, 3.2, 6);
      }
      o += L("M134 241H247", os, 1.2);

      // el camino de sirga, el canal y la orilla empedrada
      o += p("M0 290H430V342H0z", c("#b7ad8e", "#3f3c50")) + p("M0 300H264Q250 316 226 342H0z", c("#6f9097", "#26324e")) + R(0, 298, 262, 2.6, pi);
      for (i = 0; i < 16; i++) o += R(z(rnd() * 210), z(304 + rnd() * 30), z(9 + rnd() * 18), 1.2, c("#d8e2dc", i % 3 ? "#6b7396" : "#c98a5a"), 'rx=".6" opacity=".55"');
      // la barca angosta, con carbón, y su caballo
      o += p("M141 309H226L221 318H150Q143 315 141 309z", c("#8f3a30", "#5c2f3c")) + L("M141 309H226", c("#e0b254", "#a8814c"), 1.6) + R(198, 300, 21, 9, c("#3d6b52", "#2f4f4c")) + R(196.5, 298.5, 24, 2, c("#e0b254", "#a8814c")) + R(203, 302.5, 3, 3.4, c("#dfeaea", luz)) + R(210, 302.5, 3, 3.4, c("#dfeaea", luz)) + p("M152 309q8-7 16-4 9-5 16 0 6 0 9 4z", os) + L("M214 298V293", os, 1.6) + humo(215, 293, 4, 1.3, lino, 0.5) + L("M145 308L118 291", os, 0.6) + L("M223 309V300M223 304L230 311", c("#2f4b66", "#39486a"), 2.4) + C(223, 297, 1.8, piel);
      o += G(108, 299, 0.95, p("M-9-13Q-8-16-2-15H8Q12-15 12-10L13 0H11L9-7H-3L-4 0H-6L-7-8z", c("#8a5c3e", "#4a3640")) + p("M-9-12L-17-19-16-22-11-21-4-15-5-9z", c("#8a5c3e", "#4a3640")) + p("M-12-22l4-1 6 8-3 0z", os) + L("M12-13q3 2 2 8", os, 1.6) + L("M-4-15V-8", os, 1.8));

      // las casas obreras, todas iguales, pared con pared
      for (i = 0; i < 8; i++) {
        k = 244 + i * 25;
        o += '<g transform="translate(0 -8)">' + R(k, 283, 25, 27, i % 2 ? lad : c("#b56a4c", "#5d3c48")) + R(k + 21, 272, 5, 12, ladS) + R(k + 21, 270.5, 2, 3, ladL) + R(k + 24, 270.5, 2, 3, ladL) + p(M("M", k - 1, 284, "l2-9h23l2 9z"), teja) + R(k + 4, 287, 6, 7, lino) + R(k + 5, 288, 4, 5, vid(0.6)) + R(k + 14, 287, 6, 7, lino) + R(k + 15, 288, 4, 5, vid(0.5)) + R(k + 4, 298, 7, 7, lino) + R(k + 5, 299, 5, 5, vid(0.8)) + R(k + 15, 298, 6, 12, [c("#3d6b52", "#2c4746"), c("#2f4b66", "#2c3858"), c("#7a3b2a", "#54303a")][i % 3]) + R(k + 14, 310, 8, 1.6, pi) + "</g>";
      }
      o += humo(267, 262, 4, 1.7, c("#a39d98", "#6b6276"), 0.5) + humo(342, 262, 5, 1.7, c("#a39d98", "#6b6276"), 0.5) + humo(392, 262, 4, 1.7, c("#a39d98", "#6b6276"), 0.5);
      o += p("M262 303H430V342H226Q250 318 262 303z", c("#cdbfa6", "#4b465a"));
      for (i = 0; i < 6; i++) o += p("M" + (258 - i * 5) + " " + (307 + i * 6) + "H430", "none", 'stroke="' + c("#b3a48b", "#3d394e") + '" stroke-width="1" stroke-dasharray="' + (7 + i) + ' 1.5"');
      // la ropa tendida
      var ropa = [function (f) { return p("M-4 0H4L6 4 4 5 3.5 3.5V10H-3.5V3.5L-4 5-6 4z", f); }, function (f) { return R(-5, 0, 10, 9, f); }, function (f) { return p("M-3.5 0H3.5L4 11H1L0 4-1 11H-4z", f); }], tel = [lino, c("#7f9bb0", "#62739a"), lino, c("#b8614c", "#8a4a50"), c("#e6d2a4", "#9c8f94")];
      o += L("M262 307V284M344 307V284M424 307V284", os, 1.8);
      o += K.cuerda([262, 285], [344, 285], 3, 7, os, function (j) { return ropa[j % 3](tel[j % 5]); }) + K.cuerda([344, 285], [424, 285], 3, 7, os, function (j) { return ropa[(j + 1) % 3](tel[(j + 2) % 5]); });

      // el cambio de turno: mujeres con pañoleta, hombres, chicos de la hilandería
      var gente = function (a, b, s, t, f, g, e) {
        return G(a, b, s, '<ellipse rx="5" ry="1.1" fill="#140f14" opacity=".25"/>' + (t ? p("M-4.5-1Q-4-7-2-9H2Q4-7 4.5-1z", f) + R(-2.4, -1.2, 1.8, 1.4, os) + R(0.8, -1.2, 1.8, 1.4, os) + p("M-3.8-6.5Q-4-15-1-18.5H1Q4-15 3.8-6.5 0-8.5-3.8-6.5z", g) + C(0, -15.6, 1.9, piel) + (t > 1 ? p("M-2-4.5Q0-8 2-4.5V-1.5H-2z", lino, 'opacity=".8"') : "") : L("M-1.5 0V-6M1.5 0V-6", os, 1.9) + p("M-3.4-5L-2.8-13q2.8-1.4 5.6 0L3.4-5z", f) + C(0, -15.6, 2, piel) + p("M-2.6-16q0-2.8 2.6-2.8t2.6 2.8h1.4l-.3.7H-2.6z", g)) + (e || ""));
      };
      var a1 = c("#56616e", "#444a66"), a2 = c("#7a4038", "#5c3743"), a3 = c("#7d7058", "#5a5260"), a4 = c("#3e5a54", "#33494f");
      o += gente(276, 327, 1.1, 1, a2, a1) + gente(287, 329, 1.1, 2, a1, a3) + gente(297, 328, 0.8, 0, a3, os) + gente(313, 324, 1.05, 0, a1, os, L("M3-10l2 4", a1, 1.6) + R(3.5, -6, 3.5, 3.2, cob)) + gente(325, 326, 1.1, 0, a4, a3) + gente(349, 329, 1.15, 2, a4, a2, L("M3-9l5-2", piel, 1.3)) + gente(366, 326, 0.8, 1, a3, a1) + gente(375, 327, 0.75, 0, a2, os) + gente(404, 328, 1.15, 1, a1, a4, p("M4-8h7l-1 5H5z", c("#b08a54", "#7a6254")) + R(4.5, -10, 6, 2.4, lino));
      // el farol de gas
      o += L("M388 330V296M384.5 299H391.5", os, 2) + p("M385 296L386 288H390L391 296z", c("#f3e6bc", "#fff0c4")) + p("M384.5 288.5L388 284.5 391.5 288.5z", os) + (N ? C(388, 292, 17, luz, 'opacity=".26"') + '<ellipse cx="388" cy="330" rx="26" ry="5" fill="' + luz + '" opacity=".16"/>' : "");
      return o;
    },
    // un engranaje: de bronce viejo, de bronce lustrado y de hierro
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2 - 1, n = ac ? 14 : 12,
        m = ac ? ["#5a3a10", "#d09a36", "#f4d488", "#fff8e6", "#a87420"] : ya ? ["#33170f", "#86412a", "#c07a5c", "#6b3120", "#5f2c1c"] : ["#3c4247", "#98a1a5", "#d3d9da", "#f7f8f5", "#717a7f"],
        t = function (f, w, x) { return 'stroke="' + f + '" stroke-width="' + w + '" ' + (x || ""); },
        D = function () {
          for (var q = "", i = 0; i < n; i++) q += [[-0.3, 0.84], [-0.19, 1], [0.19, 1], [0.3, 0.84]].map(function (v) { var a = (i + v[0]) * 6.2832 / n; return (Math.cos(a) * h * v[1]).toFixed(1) + " " + (Math.sin(a) * h * v[1]).toFixed(1); }).join("L") + "L";
          return "M" + q.slice(0, -1) + "z";
        }();
      var o = K.p(D, "#140c08", 'opacity=".28" transform="translate(0 4)"') + K.p(D, m[1], t(m[0], 2, 'stroke-linejoin="round"')) + K.C(0, 0, h * 0.76, "none", t(m[2], 1.6)) + K.C(0, 0, h * 0.69, m[4], t(m[0], 1.2));
      o += K.C(0, 0, h * 0.6, m[3], t(m[0], 1.6)) + K.rueda(h * 0.645, 8, function (a, x, y) { return K.C(x.toFixed(1), y.toFixed(1), ac ? 1.8 : 1.3, m[2]); });
      return { s: s, svg: o, color: ya ? "#ffe6cc" : ac ? "#7a3520" : "#2e4450", ico: ac ? 36 : 25, dy: 0 };
    },
    // la vía: el balasto, los durmientes y los dos rieles
    via: function (K, V, N) {
      var at = V.at, J = V.linea, rnd = K.azar(1830), s, j, q, d = "", e = "", g = ["", ""], r = [[], []],
        o = V.trazo(N ? "#16141a" : "#6f675c", V.hw * 2 + 4) + V.trazo(N ? "#37343d" : "#b8ae9e", V.hw * 2);
      for (s = 3; s < V.len; s += 3.1) { q = at(s, (rnd() - 0.5) * 37); g[rnd() > 0.5 ? 1 : 0] += "M" + q[0].toFixed(1) + " " + q[1].toFixed(1) + "h.1"; }
      o += K.p(g[0], "none", 'stroke="' + (N ? "#4a4650" : "#968b7c") + '" stroke-width="3.2" stroke-linecap="round"') + K.p(g[1], "none", 'stroke="' + (N ? "#2a2830" : "#d5ccbd") + '" stroke-width="3" stroke-linecap="round"');
      for (s = 6; s < V.len - 4; s += 13) {
        d += "M" + J([at(s, -17.5), at(s, 17.5)]); e += "M" + J([at(s - 1.5, -16), at(s - 1.5, 16)]);
      }
      o += K.p(d, "none", 'stroke="' + (N ? "#2b1d18" : "#54392a") + '" stroke-width="6.6"') + K.p(e, "none", 'stroke="' + (N ? "#5c4336" : "#8f6a4c") + '" stroke-width="2.6"');
      for (s = 0; s <= V.len; s += 4) for (j = 0; j < 2; j++) r[j].push(at(s, j ? 10.5 : -10.5));
      r.forEach(function (a) { a = "M" + J(a); o += K.p(a, "none", 'stroke="' + (N ? "#0d0c10" : "#2e2c2c") + '" stroke-width="5"') + K.p(a, "none", 'stroke="' + (N ? "#8f95a2" : "#c9ced0") + '" stroke-width="2"'); });
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
