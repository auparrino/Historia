/*
 * Paisaje 2, la sabana: el valle del Rift hace dos millones de años.  Un
 * volcán que humea, el lago con sus flamencos, acacias, una familia de
 * elefantes y jirafas; adelante, unos Homo erectus que cruzan en fila un
 * manto de ceniza.  De noche no hay fogatas (nadie manejaba el fuego
 * todavía): la única lumbre es la del cráter.  El camino es la ceniza de
 * Laetoli, con dos hileras de huellas y las gotas de la lluvia que la
 * endureció; los pasos, bifaces tallados.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[2] = {
    borde: "M0 0H430V326q-64 12-130 4t-140 1T0 334z",
    desde: 0.46,
    franja: 200,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1978), i, o, x, y, a,
        c = function (d, n) { return N ? n : d; },
        L = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "")); },
        E = function (x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (e || "") + "/>"; },
        en = function (x, y, s, q) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + (s < 0 ? " " + -s : "") + ')">' + q + "</g>"; };
      o = K.sky(N ? [[0, "#0f1634"], [0.45, "#232a56"], [0.68, "#4c3f6c"], [0.78, "#7a4f6a"]] : [[0, "#b5dae0"], [0.34, "#e8ecd9"], [0.58, "#fbe6bd"], [0.76, "#f8c98d"]]);
      o += N ? K.estrellas(K.azar(5)) + C(84, 200, 12, "#fdf1cf") : C(84, 212, 34, "#fff3d0", 'opacity=".5"') + C(84, 212, 19, "#fffaea");
      if (!N) [[130, 190, 52], [168, 198, 34], [10, 184, 40]].forEach(function (n) { o += R(n[0], n[1], n[2], 4, "#fff", 'rx="2" opacity=".55"'); });

      // el borde del Rift: los escalones de la falla y un volcán apagado
      o += p("M34 246L86 222Q96 217 108 222L160 246z", c("#c3a7b0", "#3c3c68"));
      o += p("M0 228L40 230 58 238 112 239 128 245 200 250 250 264H0z", c("#b5979a", "#363762")) + p("M0 228L40 230 58 238 50 246 30 240 0 242z", c("#cdb2ac", "#474672"));

      // el volcán: el humo, el cono, su cara de sombra y las barrancas
      var hum = [[352, 112, 9], [364, 102, 12], [380, 92, 15], [399, 82, 18], [424, 70, 23]];
      o += hum.map(function (h) { return C(h[0], h[1], h[2], c("#cfc0b6", "#57496e")); }).join("") + hum.map(function (h) { return C(h[0] - 2, h[1] - h[2] * 0.3, h[2] * 0.68, c("#e9ddd0", "#75618a")); }).join("") + C(345, 120, 6, c("#cfc0b6", "#b0606a"));
      if (N) o += '<defs><radialGradient id="e2-brasa"><stop offset="0" stop-color="#ffb055" stop-opacity=".8"/><stop offset="1" stop-color="#ff7a3c" stop-opacity="0"/></radialGradient></defs>' + C(343, 124, 50, "url(#e2-brasa)");
      o += p("M178 268Q262 238 300 176 316 146 324 128L332 132 342 129 352 133 362 128Q376 160 396 192 418 226 450 244V270z", c("#a46a5a", "#4d3a5e"));
      o += p("M362 128Q376 160 396 192 418 226 450 244V270H352Q372 236 358 196T346 131L352 133z", c("#7d4b47", "#34294b"));
      o += p("M324 128Q316 146 300 176 276 216 236 244 282 232 306 196T332 132z", c("#c98d70", "#6a4d70"));
      o += L("M330 140Q322 170 306 196T262 246M338 138Q336 172 326 200T300 256M352 140Q362 172 374 196T410 250M366 156Q384 190 412 222", c("#85524a", "#33284a"), 1.5, 'opacity=".55"');
      o += p("M324 128L332 132 342 129 352 133 362 128Q343 122 324 128z", c("#5c3436", "#ffb65c"));
      if (N) o += L("M343 131Q346 150 340 164T346 186 338 204", "#ff8a3c", 2.8) + L("M343 131Q346.5 150 341 161", "#ffd88a", 1.1);

      // la llanura de atrás y el lago, con flamencos en la orilla
      o += p("M0 250Q110 240 220 250T430 244V300H0z", c("#cdae62", "#4b4560"));
      o += p("M-6 262Q40 250 124 252T262 262Q236 276 150 279T-6 280z", c("#5ba3ad", "#2f4c7c")) + p("M-6 262Q40 250 124 252T262 262Q190 256 110 257T-6 268z", c("#a9d6d0", "#51689a"));
      if (N) o += R(74, 262, 20, 1.5, "#fdf1cf", 'opacity=".7"') + R(78, 266, 13, 1.3, "#fdf1cf", 'opacity=".5"') + R(72, 270, 17, 1.3, "#fdf1cf", 'opacity=".4"');
      else o += L("M30 268h22M84 272h30M150 266h26M186 271h18", "#fff", 1.3, 'opacity=".55"');
      for (i = 0; i < 24; i++) { x = (118 + i * 5.2 + rnd() * 3).toFixed(1); y = (275 - Math.abs(i - 9) * 0.3 + rnd() * 2).toFixed(1); o += L("M" + x + " " + y + "v-4", c("#c8606a", "#7c5478"), 0.7) + E(x, y - 5, 2, 1.3, c("#f08f92", "#b9809c")) + L("M" + (+x + 1.7) + " " + (y - 5.5) + "q1.8-1 .6-3.5", c("#f08f92", "#b9809c"), 0.9); }
      o += p("M0 278Q90 284 190 278T430 262V342H0z", c("#dcb768", "#584c62"));

      // las acacias, de copa chata
      var aca = function (x, y, s, z) {
        var r = K.azar(z), q = E(4, 0, 40, 3.5, "#2a1a10", 'opacity=".2"') + L("M-1 0Q-3-18 1-28M0-22Q-14-40-30-54M1-28Q-4-44-9-58M1-28Q10-44 20-60M5-36Q24-46 38-54", c("#6b4630", "#2a2136"), 4) + L("M-16-42Q-10-50-20-58M14-48Q20-54 32-58", c("#6b4630", "#2a2136"), 2);
        [[["#6a7a35", "#2b3c44"], 0], [["#8a9844", "#3d5252"], 3], [["#adb45e", "#577068"], 6.5]].forEach(function (v, k) {
          [[-30, -54, 24], [0, -59, 34], [32, -54, 23], [12, -66, 22], [-16, -63, 19]].forEach(function (b) { var w = b[2] * (1 - k * 0.2), h = 9 - k * 2; q += p("M" + (b[0] - w - k) + " " + (b[1] - v[1]) + "q" + w * 0.3 + "-" + h + " " + w + "-" + h + "t" + w + " " + h + "q-" + w + " " + (k ? 2 : 4) + "-" + 2 * w + " 0z", c(v[0][0], v[0][1])); });
        });
        for (var j = 0; j < 34; j++) q += E((r() * 100 - 50).toFixed(1), (-56 - r() * 14 + 2).toFixed(1), 2.2, 0.9, c(j % 2 ? "#6a7a35" : "#c3c778", j % 2 ? "#2b3c44" : "#6b857a"), 'opacity=".75"');
        return en(x, y, s, q);
      };
      o += aca(208, 274, 0.3, 3) + aca(292, 268, 0.34, 8) + aca(28, 280, 0.46, 5) + aca(262, 276, 0.46, 9);
      // jirafas y antílopes
      var jir = function (x, y, s) {
        var f = c("#d99a4a", "#85687a"), m = c("#8f4f26", "#4a3550");
        return en(x, y, s, L("M-6-16L-7 0M-3-15L-3 0M6-17L5 0M8-17L9 0", f, 2) + p("M-9-22Q-8-25 0-26L7-28 14-50 18-49 12-26Q11-17 4-16H-5Q-9-17-9-22z", f) + p("M14-50q0-4 4-4l6 3.5q0 2-3 2l-4 .5z", f) + L("M15.5-54l-.5-3M18-54l.5-3M-9-21q-3 4-2 8", m, 1) + L("M14-46l-5 18", m, 1.3) + [[-5, -22], [0, -23], [5, -24], [-2, -19], [4, -19], [9, -30], [12, -38], [13, -44]].map(function (b) { return R(b[0], b[1], 2.6, 2.4, m, 'rx=".7"'); }).join(""));
      };
      o += jir(238, 282, 0.62) + jir(228, 284, 0.46);
      var ant = function (x, y, s) { var f = c("#a8623a", "#5f4558"); return en(x, y, s, L("M-6-8L-7 0M-4-8L-4 0M5-8L5 0M7-8L8 0", f, 1.4) + p("M-9-12Q-8-15 0-14L6-15 9-20 13-19 13-17 10-16Q9-8 4-7H-5Q-9-8-9-12z", f) + R(-6, -8.5, 10, 1.3, c("#f6e2be", "#a08ea0")) + L("M10-20q-4-3-1-7M11-20q-1-4 2-6", c("#3a2418", "#241a30"), 1)); };
      o += ant(60, 291, 0.72) + ant(80, 288, -0.62) + ant(98, 292, 0.8) + ant(116, 288, 0.6);

      // los elefantes: la matriarca, otra y una cría
      var ele = function (x, y, s) {
        var f = c("#8a7a74", "#564c6c"), d = c("#6b5c5a", "#3c3452"), v = c("#a8978c", "#736890");
        return en(x, y, s, E(2, 0, 30, 3, "#2a1a10", 'opacity=".2"') + p("M-16-16L-17 0h7l1.5-14zM8-16L8 0h7l2-16z", d) + p("M-25-28Q-25-42-6-43 8-44 17-40L22-22 16-14 15 0H7.5L6-13H-10L-11 0h-7.5L-20-14Q-25-20-25-28z", f) + p("M-22-34Q-16-42-4-42 8-43 14-40 0-39-10-36T-22-34z", v) + p("M13-41Q24-50 33-42 37-37 36-28 36-16 39-10 41-6 45-8l1 3Q40 0 36-5 31-12 30-24 24-20 18-24z", f) + p("M12-41Q22-44 25-34T18-19Q9-22 10-32z", d) + L("M32-25Q38-20 46-22", c("#fff3da", "#cfc3d4"), 2.6) + C(31, -35, 1, "#1c1210") + L("M-25-30q-4 6-3 13", d, 1.6));
      };
      o += ele(290, 287, 0.6) + ele(328, 292, 0.78) + ele(304, 292, 0.34);

      // el pastizal y el manto de ceniza
      o += p("M0 292Q100 300 210 292T430 288V342H0z", c("#c99a4a", "#4a3e54"));
      var mata = function (x, y, s, k) { return L("M" + x + " " + y + "l" + -3 * s + " " + -6 * s + "M" + x + " " + y + "v" + -8 * s + "M" + x + " " + y + "l" + 3 * s + " " + -6 * s, c(["#a8792c", "#e6c070", "#8a8a3c"][k % 3], ["#362c42", "#77687a", "#3a4450"][k % 3]), 1.3); };
      for (i = 0; i < 44; i++) o += mata((rnd() * 430).toFixed(0), (293 + rnd() * 9).toFixed(0), 0.7 + rnd() * 0.4, i);
      o += p("M0 312Q80 300 200 305T430 300V326Q320 326 220 331T0 338z", c("#c9bfae", "#736a80")) + p("M0 312Q80 300 200 305T430 300V304Q320 305 210 309T0 317z", c("#e3dbcb", "#90869a"));
      for (i = 0; i < 40; i++) { x = rnd() * 430; o += E(x.toFixed(0), (312 + rnd() * 12).toFixed(0), 1, 0.6, c("#a0957f", "#564d64")); }
      // las huellas que van dejando
      for (i = 0; i < 17; i++) o += E(138 - i * 8.3, 322 + (i % 2) * 2.6 + i * 0.25, 2.3, 0.9, c("#8f846f", "#4a4258")) + E(140 - i * 8.3, 327 + (i % 2) * 2 + i * 0.2, 1.6, 0.7, c("#8f846f", "#4a4258"));

      // la familia: caminan hacia la derecha
      var piel = c("#74452c", "#7c5664"), osc = c("#56301f", "#573c50"), pelo = c("#2b1a14", "#241a2e");
      var homo = function (x, y, s, m, ex) {
        return en(x, y, s, E(1, 0.5, 9, 1.6, "#2a1a10", 'opacity=".28"') + L("M.5-24.5L" + (m ? "-3.5-19-1.5-14" : "-4-19-5.5-13.5"), osc, 2.3) + L("M-.5-15L-3.5-7.5-7.5-.8h2.6", osc, 3) + L("M.5-15L4.5-8 4-.5h3.4", piel, 3.2) + p("M-3.3-24Q-3.5-27 0-27T4-24L2.8-14.5Q0-12.8-2.8-14.5z", piel) + p("M-3.3-24Q-3.5-27-1-27-1.8-20-.6-13.7-2-13.9-2.8-14.5z", osc) + L("M1.5-27L2.4-29", piel, 2.8) + C(3.2, -31.5, 3.5, piel) + E(5.7, -30.2, 1.9, 1.7, piel) + p("M-.6-30.5Q-1-35.8 3.6-35.6 6.6-35.3 6.8-32.8 4.6-33.6 3-32.5 2.6-29.8.6-28.6z", pelo) + (ex || ""));
      };
      var brazo = function (d) { return L(d, piel, 2.4); };
      o += homo(238, 322, 1.12, 0, L("M10.5-33L13.5 0", c("#8a6238", "#5c4650"), 1.6) + brazo("M1.5-24.5L6-19.5 11.7-19")) +
        homo(212, 323, 1, 1, brazo("M1.5-24.5L6-18.5 2.5-16.5") + C(5.5, -24.5, 2.3, osc) + E(4.8, -20.5, 2.6, 3, osc) + C(6, -25.3, 1.7, pelo)) +
        homo(192, 324, 0.66, 0, brazo("M1.5-24.5L8-27 13-30")) +
        homo(172, 323, 0.84, 0, brazo("M1.5-24.5L5-19 8.5-15") + p("M7-16l3.5-1 2 3-2.5 3-3-1.5z", c("#a9a294", "#8c84a0"))) +
        homo(150, 324, 1.06, 0, brazo("M1.5-24.5L5.5-18.5 9.5-16") + L("M9-20L11-9", c("#8a6238", "#5c4650"), 2.4));

      // la acacia grande, piedras y lascas de la talla
      o += aca(397, 321, 1.04, 21) + E(320, 324, 10, 2.5, "#2a1a10", 'opacity=".2"') + p("M310 323l3-7 8-2 8 4 1 5-9 2z", c("#8f8578", "#5c5470")) + p("M313 316l8-2 8 4-7 1z", c("#b8ad9c", "#817894"));
      o += [[334, 326, 3], [341, 323, 2.3], [300, 325, 2.6], [306, 329, 2]].map(function (b) { return p("M" + b[0] + " " + b[1] + "l" + b[2] + "-" + b[2] + " " + b[2] + " " + b[2] * 0.6 + "-" + b[2] * 0.8 + " " + b[2] * 0.7 + "z", c("#7d5a44", "#a093ac")); }).join("");
      for (i = 0; i < 16; i++) o += mata((i % 2 ? 300 + rnd() * 130 : rnd() * 150).toFixed(0), (328 + rnd() * 8).toFixed(0), 1, i);
      return o;
    },

    // un bifaz: la punta arriba, los golpes alrededor y la cara lisa en el medio
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 98 : 70, h = s / 2 - 2, n = ac ? 15 : 12, rnd = K.azar(k.length * 311 + 7), i, t, o, A = [], B = [], M = [];
      var T = ya ? ["#7d3a22", "#a8562f", "#c47a4c", "#94482a", "#552313"] : ac ? ["#b87a1c", "#e0a83c", "#f2c96a", "#cf952c", "#7a4a10"] : ["#8f897c", "#b5ad9e", "#cfc8b8", "#a39b8c", "#5f594e"];
      var pt = function (t, e, j) { var g = Math.pow(Math.abs(Math.sin(t / 2)), 0.75); return [Math.sin(t) * g * (h * 0.98) * e * j, -Math.cos(t) * h * e * j + (e < 1 ? h * 0.1 : 0)]; };
      var f = function (q) { return q.map(function (v) { return v[0].toFixed(1) + " " + v[1].toFixed(1); }).join("L"); };
      for (i = 0; i < n; i++) { t = i / n * 6.2832; A.push(pt(t, 1, i ? 0.95 + rnd() * 0.07 : 1)); B.push(pt(t, 0.72, (i % 2 ? 0.84 : 1.04) + rnd() * 0.1)); M.push(pt(t + 3.1416 / n, 1, 0.93 + rnd() * 0.04)); }
      var bor = []; A.forEach(function (v, j) { bor.push(v, M[j]); });
      o = K.p("M" + f(bor) + "z", "#1c0f06", 'opacity=".28" transform="translate(0 4.5)"') + K.p("M" + f(bor) + "z", T[4], 'stroke="' + T[4] + '" stroke-width="3" stroke-linejoin="round"');
      for (i = 0; i < n; i++) { var z = (i + 1) % n; o += K.p("M" + f([A[i], M[i], B[i]]) + "z", T[i < n / 2 ? (i % 2 ? 0 : 3) : (i % 2 ? 1 : 2)]) + K.p("M" + f([M[i], A[z], B[z], B[i]]) + "z", T[i < n / 2 ? (i % 2 ? 3 : 1) : (i % 2 ? 2 : 1)]); }
      o += K.p("M" + f(B) + "z", ya ? "#8a3f22" : ac ? "#fff3d6" : "#fbf6ea", 'stroke="' + T[4] + '" stroke-width="1.2" stroke-opacity=".45" stroke-linejoin="round"');
      // los golpecitos del retoque, en el filo
      for (i = 0; i < n; i++) { z = M[i]; t = B[i]; o += K.p("M" + f([A[i], [z[0] * 0.86 + t[0] * 0.14, z[1] * 0.86 + t[1] * 0.14], M[i]]), "none", 'stroke="' + T[4] + '" stroke-width="1" stroke-opacity=".6"'); }
      return { s: s, svg: o, color: ya ? "#ffe9cf" : ac ? "#8f3f1a" : "#2f5561", ico: ac ? 34 : 23, dy: h * 0.16 };
    },

    // la ceniza de Laetoli: una huella grande y una chica, lado a lado
    via: function (K, V, N) {
      var rnd = K.azar(366), s, i, q, r, g = "", u = "", som = N ? "#4d4658" : "#85795f", o = V.trazo(N ? "#3b3444" : "#a2967f", V.hw * 2 + 4) + V.trazo(N ? "#7b7286" : "#cdc4b2", V.hw * 2) + V.trazo(N ? "#857c90" : "#d8d0bf", V.hw * 2 - 9);
      for (s = 2; s < V.len; s += 3.4) { q = V.at(s, (rnd() - 0.5) * 35); u += "M" + q[0].toFixed(1) + " " + q[1].toFixed(1) + "h.1"; }
      var pie = function (s, l, e, z) {
        q = V.at(s, l); r = V.at(s + 3, l);
        g += '<g transform="translate(' + q[0].toFixed(1) + " " + q[1].toFixed(1) + ") rotate(" + (Math.atan2(r[1] - q[1], r[0] - q[0]) * 57.3 + z * 5).toFixed(0) + ") scale(" + e + " " + e * z + ')"><path d="M-8.5 0C-8.5-3.4-4.5-3.2-1.5-2.6S4-4.2 6-3.2 7 2.8 4 3.2-1 1.7-3.5 2.5-8.5 3-8.5 0z"/><ellipse cx="9" cy="-2.4" rx="2" ry="1.5"/><path d="M9.4.1h.1M8.7 1.9h.1M7.4 3.5h.1" stroke="' + som + '" stroke-width="1.7" stroke-linecap="round"/></g>';
      };
      for (s = 8, i = 0; s < V.len; s += 21, i++) { pie(s, 7.5 + (i % 2 ? 4.2 : -4.2), 1.05, i % 2 ? 1 : -1); pie(s + 9, -10.5 + (i % 2 ? 2.8 : -2.8), 0.72, i % 2 ? 1 : -1); }
      return o + '<path d="' + u + '" stroke="' + (N ? "#655c70" : "#b3a892") + '" stroke-width="2" stroke-linecap="round"/><g fill="' + som + '">' + g + "</g>";
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
