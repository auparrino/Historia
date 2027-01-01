/*
 * Paisaje 4, los volcanes: el Iztaccíhuatl, tendido, y el Popocatépetl con
 * su humo, vistos desde los lagos.  Una pirámide de talud y tablero,
 * estucada y pintada de rojo y blanco como estaban todas; la calzada; las
 * chinampas con su maíz y sus ahuejotes, una canoa, y una ceiba, el árbol
 * que sostenía el mundo (es de tierra caliente: el paisaje junta las dos).
 * El camino es una calzada de estuco con la greca escalonada; los pasos,
 * chalchihuites, el glifo redondo del jade.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[4] = {
    borde: "M0 0H430V327q-60 11-126 3t-148 2T0 332z",
    desde: 0.74,
    franja: 190,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1325), luz = "#ffcb6b", i, j, o, x, y, w,
        c = function (d, n) { return N ? n : d; },
        L = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "")); },
        E = function (x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (e || "") + "/>"; },
        en = function (x, y, s, q) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + (s < 0 ? " " + -s : "") + ')">' + q + "</g>"; };
      o = K.sky(N ? [[0, "#0d1833"], [0.46, "#1f345c"], [0.66, "#464a75"], [0.76, "#7d5b78"]] : [[0, "#a9d5e0"], [0.34, "#dfeadb"], [0.56, "#fbeecb"], [0.74, "#f8d6a6"]]);
      o += N ? K.estrellas(K.azar(13)) + C(264, 203, 10.5, "#fdf1cf") : C(264, 207, 27, "#fff6da", 'opacity=".55"') + C(264, 207, 14, "#fffdf2");
      if (!N) [[96, 178, 50], [136, 186, 30], [30, 188, 40]].forEach(function (n) { o += R(n[0], n[1], n[2], 4, "#fff", 'rx="2" opacity=".6"'); });

      // el Iztaccíhuatl, la mujer dormida: la cabeza, el pecho, las rodillas y los pies
      var nv = c("#fffdf6", "#c3cbe6"), ns = c("#d3dbe8", "#8b95c0");
      o += p("M36 252L84 228 100 214 108 206Q113 202 118 206L120 210 127 217 134 213 146 195Q152 188 159 195L169 206 182 210 197 202Q203 198 210 204L220 212 228 206 234 207 238 216 250 232 288 252z", c("#8fa0b4", "#39466f"));
      o += p("M152 191Q156 191 159 195L169 206 182 210 197 202Q203 198 210 204L220 212 228 206 234 207 238 216 250 232 288 252H182Q176 226 152 210z", c("#7588a2", "#2e3a62"));
      o += p("M92 221L100 214 108 206Q113 202 118 206L120 210 127 217 134 213 146 195Q152 188 159 195L169 206 182 210 197 202Q203 198 210 204L220 212 228 206 234 207 238 216 232 214 226 219 218 218 210 212 204 218 197 211 186 219 174 217 164 213 160 204 152 212 147 206 139 220 128 224 119 219 113 222 107 215 100 223z", nv);
      o += p("M152 191Q156 191 159 195L169 206 182 210 197 202Q203 198 210 204L220 212 228 206 234 207 238 216 232 214 226 219 218 218 210 212 204 218 197 211 186 219 174 217 164 213 160 204z", ns);

      // el Popocatépetl y su fumarola
      var hum = [[330, 124, 7], [340, 115, 10], [354, 106, 13], [372, 98, 16], [394, 90, 20], [422, 80, 26]];
      o += hum.map(function (h) { return C(h[0], h[1], h[2], c("#d5d3d0", "#4d4f78")); }).join("") + hum.map(function (h) { return C(h[0] - 2, h[1] - h[2] * 0.3, h[2] * 0.68, c("#f3efe6", "#6b6c94")); }).join("");
      if (N) o += '<defs><radialGradient id="e4-brasa"><stop offset="0" stop-color="#ffb055" stop-opacity=".6"/><stop offset="1" stop-color="#ff7a3c" stop-opacity="0"/></radialGradient></defs>' + C(325, 133, 34, "url(#e4-brasa)");
      o += p("M206 254Q262 222 292 172 306 148 312 136L320 138 328 135 338 139Q348 160 366 186 394 224 450 250V262H206z", c("#7f8fa6", "#35416b"));
      o += p("M338 139Q348 160 366 186 394 224 450 250V262H344Q356 220 342 186T328 135z", c("#61718c", "#26305a"));
      o += p("M312 136L320 138 328 135 338 139Q344 152 354 168L349 180 342 171 338 190 329 176 322 196 314 178 304 192 302 176 290 184Q303 156 312 136z", nv) + p("M328 135L338 139Q344 152 354 168L349 180 342 171 338 190 333 181Q338 158 328 135z", ns) + p("M312 136L320 138 328 135 338 139Q325 131 312 136z", c("#5f5a66", "#ff9a50"));
      o += L("M296 196Q280 222 254 240M316 204Q312 226 296 246M360 196Q374 222 396 240M340 200Q348 224 346 246", c("#6b7b94", "#2a3560"), 1.5, 'opacity=".6"');

      // los cerros con monte y el lago
      o += p("M0 246Q60 226 120 240T240 240 340 244 430 236V290H0z", c("#8aa173", "#2f4a58")) + p("M0 254Q80 240 170 250T430 250V300H0z", c("#6f8c5a", "#28414c"));
      for (i = 0; i < 34; i++) o += E((rnd() * 430).toFixed(0), (251 + rnd() * 6).toFixed(0), (4 + rnd() * 4).toFixed(1), 2.8, c(["#5f7d4c", "#7f9a62", "#54744a"][i % 3], ["#21383f", "#35525a", "#1d323a"][i % 3]));
      o += p("M0 262Q120 256 240 260T430 258V342H0z", c("#5fa9ae", "#2b4a78")) + p("M0 262Q120 256 240 260T430 258V262Q320 264 220 264T0 267z", c("#b5dcd2", "#5570a4"));
      if (N) o += L("M256 270h18M252 275h24M259 280h12", "#fdf1cf", 1.6, 'opacity=".6"');

      // los pueblos de la orilla: techos de palma y azoteas
      for (i = 0; i < 9; i++) { x = 120 + i * 15 + rnd() * 5; y = 264 + (i % 2) * 2; w = 9 + rnd() * 4; o += R(x, y - 6, w, 6.5, c(i % 2 ? "#fbf1da" : "#e9cf9f", i % 2 ? "#7f7a98" : "#6b6484")) + (i % 3 ? p("M" + (x - 2) + " " + (y - 5.5) + "l" + (w / 2 + 2) + "-6 " + (w / 2 + 2) + " 6z", c("#b98f4c", "#54465c")) : R(x - 0.8, y - 7.5, w + 1.6, 2, c("#b3372c", "#7a3c48"))) + R(x + w / 2 - 1.2, y - 4, 2.4, 4.5, c("#5f3a28", luz)); }

      // la pirámide: cuatro cuerpos de talud y tablero
      var ro = c("#b3372c", "#84384a"), rs = c("#8c261f", "#5e2a42"), bl = c("#fdf4e0", "#b9aebf"), bs = c("#dcc7a2", "#82788f"), az = c("#2b8a86", "#37738a"), oro = c("#dca12e", "#b58a4c");
      o += '<g transform="translate(364 286) scale(.88)">' + p("M-96 4L-90-5H90L96 4z", bs) + R(-90, -7, 180, 3, bl);
      for (i = 0; i < 4; i++) {
        w = 82 - i * 15; y = -7 - i * 16.5;
        o += p("M" + -w + " " + y + "L" + (-w + 4) + " " + (y - 7) + "H" + (w - 4) + "L" + w + " " + y + "z", ro) + R(-w + 1, y - 16.5, w * 2 - 2, 9.5, bl) + R(-w + 3.5, y - 14.3, w * 2 - 7, 5.2, ro);
        for (x = -w + 9; x < w - 5; x += 9.4) o += C(x.toFixed(1), y - 11.7, 1.9, bl) + C(x.toFixed(1), y - 11.7, 0.8, az);
        o += p("M" + w * 0.5 + " " + y + "V" + (y - 16.5) + "H" + (w - 1) + "V" + (y - 7) + "H" + (w - 4) + "L" + w + " " + y + "z", "#2a0c14", 'opacity=".2"');
      }
      // la escalinata, con sus alfardas rojas
      o += p("M-23 4L-15-73H15L23 4z", ro) + p("M-17.5 4L-11-73H11L17.5 4z", bl);
      for (i = 0; i < 23; i++) { y = 2 - i * 3.3; x = 17 - i * 0.28; o += L("M" + (-x).toFixed(1) + " " + y.toFixed(1) + "h" + (2 * x).toFixed(1), bs, 1); }
      o += p("M-23.5 4.5L-22-6H-15.5L-16.5 4.5zM23.5 4.5L22-6H15.5L16.5 4.5z", rs);
      // el templo: la puerta, el techo alto y las almenas
      o += R(-27, -76, 54, 3.5, bl) + R(-20, -91, 40, 15, bl) + R(8, -91, 12, 15, bs) + R(-20, -79, 40, 3, ro) + R(-6.5, -88.5, 13, 12.5, rs) + R(-4.5, -87, 9, 11, c("#33140f", luz)) + p("M-23-91L-19-106H19L23-91z", ro) + p("M8-106H19L23-91H10z", rs) + R(-22.5, -93, 45, 2.6, bl) + R(-20, -107, 40, 2.4, bl);
      for (i = 0; i < 6; i++) o += C(-15 + i * 6, -99, 2, i % 2 ? oro : bl);
      for (i = 0; i < 5; i++) o += p("M" + (-18 + i * 8) + " -107v-2.5h1.5v-2.5h2v-1.5h1.5v1.5h2v2.5h1.5v2.5z", i % 2 ? az : bl);
      // braseros y gente en la escalinata
      [[-26, -73, 0.8], [26, -73, 0.8], [-30, -5, 0.95], [30, -5, 0.95]].forEach(function (a) { o += en(a[0], a[1], a[2], (N ? C(0, -7, 15, "#ffb04a", 'opacity=".28"') : "") + p("M-3.5 0l1-3-2-3h9l-2 3 1 3z", c("#9a5a3a", "#3c2634")) + p("M-2.8-6q-1.8-4.5 2.6-9 4.4 4.5 2.8 9z", "#ff9a3c") + p("M-1.4-6q-.6-3 1.4-5.5 2 2.5 1.2 5.5z", "#fff0b8")); });
      o += L("M-27-82q-2-7 2-12t1-10M27-82q2-7-1-12t0-10", c("#fff", "#8f8fb4"), 1.8, 'opacity=".4"');
      var piel = c("#8f5636", "#6d4650"), pelo = c("#1f1310", "#171220");
      [[-5, -2], [6, -13], [-3, -30], [5, -47], [-4, -60]].forEach(function (a, k) { o += en(a[0], a[1], 1 - k * 0.07, p("M-2 0L-1.5-5.5H1.5L2 0z", [c("#fffaf0", "#d5c9d6"), az, oro][k % 3]) + C(0, -7, 1.5, piel) + p("M-1.6-7q0-2 1.6-2t1.6 2z", pelo)); });
      o += "</g>";

      // las chinampas: camellones largos entre canales, con sus ahuejotes
      var ahu = function (x, y, s) { return en(x, y, s, L("M0 0V-9", c("#6b5236", "#2b2434"), 1.6) + p("M0-5Q-5-12-3-24 0-33 2.5-24 5-12 0-5z", c("#5f8a4a", "#2c5050")) + p("M0-9Q3-16 1.5-26 5-14 0-5z", c("#4a7040", "#203e42"))); };
      var maiz = function (x, y, s) {
        var v = c("#4f8a3c", "#2f5a50"), u = c("#82b04e", "#5a8a70");
        return en(x, y, s, L("M0 0Q.5-12 0-23", v, 1.9) + p("M0-5Q-7-13-10-7-6-10 0-3zM0-10Q8-19 11-12 6-15 0-8zM0-16Q-6-24-9-18-5-20 0-14z", u) + p("M0-7Q7-14 9-7 5-10 0-5zM0-14Q-8-21-10-14-6-17 0-12z", v) + p("M1-11q3.5-3 3-7-3.5 1.5-3 7z", c("#f2c94a", "#c0a060")) + L("M0-23l-2.5-5M0-23v-6M0-23l2.5-5", c("#e9c46a", "#a8946e"), 1));
      };
      var cam = function (a, b, d, e, y0, y1) { return p("M" + a + " " + y0 + "H" + b + "L" + d + " " + y1 + "H" + e + "z", c("#7d9a4a", "#3a5a52")) + p("M" + e + " " + y1 + "H" + d + "v4H" + e + "z", c("#6b4a30", "#2c2436")); };
      o += cam(112, 168, 158, 90, 274, 282) + cam(182, 244, 240, 170, 275, 283);
      for (i = 0; i < 9; i++) o += maiz(100 + i * 7.5, 281 - (i % 2) * 3, 0.42);
      for (i = 0; i < 8; i++) o += E(184 + i * 7.5, 280 - (i % 2) * 3, 3.4, 1.9, c(i % 2 ? "#b9cf6a" : "#d98a3c", i % 2 ? "#6f9474" : "#8a5e54"));
      [[92, 280], [126, 275], [163, 279], [186, 276], [214, 275], [243, 280]].forEach(function (a, k) { o += ahu(a[0], a[1], 0.72 - (k % 2) * 0.1); });

      // la calzada que llega a la pirámide
      o += p("M348 289H380L362 342H286z", c("#f6ead0", "#a79bac")) + p("M348 289L286 342H280L344 289z", c("#c9ab7c", "#5f5670")) + L("M351 290L294 342M377 290L356 342", ro, 2);

      // adelante: el maizal grande y la canoa
      o += cam(390, 440, 440, 372, 300, 342) + cam(132, 262, 250, 104, 321, 342);
      for (i = 0; i < 9; i++) o += L("M" + [20, 62, 110, 168, 226, 262, 196, 138, 286][i] + " " + [300, 312, 292, 291, 292, 300, 314, 316, 297][i] + "h" + (10 + i % 3 * 6), c("#fff", "#a9bce0"), 1.3, 'opacity="' + c(0.6, 0.4) + '"');
      o += E(196, 311, 44, 3, "#0c2c3a", 'opacity=".28"') + p("M150 300Q154 303 166 303H226Q238 303 243 299L240 307Q236 311 226 311H166Q156 311 150 300z", c("#8a5a34", "#4f3a48")) + p("M150 300Q154 303 166 303H226Q238 303 243 299L242 302Q236 305 226 305H166Q155 305 150 300z", c("#b57c4a", "#745468"));
      for (i = 0; i < 9; i++) o += C(196 + i * 3.4, 301 - (i % 3) * 1.8, 2.3, c(["#f2c94a", "#d9622e", "#fff3d6"][i % 3], ["#c0a060", "#94504a", "#c9bccc"][i % 3]));
      // el que rema lleva manto anudado al hombro; ella, huipil bordado
      var gente = function (x, y, s, m, ex) { return en(x, y, s, L("M-1.5-5V-.5M1.7-5V-.5", piel, 1.9) + (m ? p("M-4.2-2L-3-15Q0-16.5 3-15L4.2-2z", bl) + L("M-3.8-5H3.8M-3-12.5H3", m, 1.3) : p("M-2.6-15H2.6L2.4-6H-2.4z", piel) + p("M-2.7-8H2.7L2-4.5H-2z", bl) + p("M-3.6-15.5Q1-16.5 3-14L-1-4H-5z", c("#fffaf0", "#d5c9d6")) + L("M-5-4.5H-1", ro, 1.3)) + C(0.3, -17.8, 2.6, piel) + p(m ? "M-2.5-16.5Q-3-21.5.4-21.3 4-21 2.9-18.3 0-19.5-.6-16-1.5-15-2.5-16.5z" : "M-2.5-17.2Q-2.6-21 .4-20.8 3.4-20.6 2.9-18.5L-.5-19z", pelo) + (ex || "")); };
      o += gente(170, 305, 1.2, 0, L("M2-13.5L7-15", piel, 1.8) + L("M9-27L4 7", c("#6b4a2c", "#3a2c3c"), 1.4)) + gente(187, 305, 1.05, ro);
      // en la calzada, los que van con su carga al hombro, con mecapal
      o += gente(337, 315, 1, az) + gente(357, 301, 0.82, 0, p("M-9-16h6v9h-6z", c("#c99a52", "#7a6464")) + L("M-4-15L1.5-20", c("#f6ead0", "#a79bac"), 0.9)) + gente(315, 327, 1.15, 0, p("M-10-17h7v11h-7z", c("#c99a52", "#7a6464")) + L("M-10-13.5h7M-10-10h7", c("#8a5f2e", "#4d3c48"), 0.8) + L("M-4-16L1.5-20.5", c("#f6ead0", "#a79bac"), 0.9));
      for (i = 0; i < 14; i++) o += maiz(385 + (i % 7) * 9 + (i > 6 ? -5 : 0), 322 + (i > 6 ? 12 : 0) + (i % 2) * 2, 1);
      for (i = 0; i < 15; i++) o += maiz(132 + i * 8.2, 330 + (i % 2) * 5, 0.62);

      // la ceiba: los contrafuertes, el tronco con espinas y la copa en pisos
      o += p("M0 284Q60 275 98 292 120 308 106 342H0z", c("#86a050", "#34524c")) + E(46, 296, 44, 4, "#2a1a10", 'opacity=".22"');
      o += p("M10 300Q34 290 37 262L38 232H52L53 262Q56 290 84 299 66 298 56 292 56 298 62 303 50 300 46 292 42 300 30 303 35 297 34 291 24 298 10 300z", c("#a89a80", "#57506a")) + p("M46 232H52L53 262Q56 290 84 299 66 298 56 292 50 284 48 262z", c("#85765e", "#3c3650"));
      o += L("M40 240Q26 232 10 234M50 240Q64 230 84 233M45 236Q42 222 34 216M47 236Q52 222 62 216", c("#a89a80", "#57506a"), 3.4);
      for (i = 0; i < 9; i++) o += p("M" + (i % 2 ? 51.5 : 38.5) + " " + (246 + i * 4) + "l" + (i % 2 ? 2.6 : -2.6) + "-.8v2z", c("#85765e", "#3c3650"));
      [["#4c7a46", "#22443f", 0], ["#6b9a52", "#37635a", 4], ["#93b964", "#568272", 8]].forEach(function (v, k) {
        [[8, 236, 21], [82, 235, 19], [26, 221, 20], [63, 220, 21], [43, 213, 19], [46, 228, 15]].forEach(function (b) { o += E(b[0] - k * 1.5, b[1] - v[2], b[2] * (1 - k * 0.24), 9 - k * 2.4, c(v[0], v[1])); });
      });
      for (i = 0; i < 26; i++) { x = rnd() * 6.283; y = Math.sqrt(rnd()); o += C((44 + Math.cos(x) * y * 40).toFixed(1), (221 + Math.sin(x) * y * 11).toFixed(1), 1.5, c(i % 3 ? "#b9d684" : "#fff6e0", i % 3 ? "#7aa68c" : "#c9bccc"), 'opacity=".8"'); }
      // una garza en el canal
      o += en(266, 306, 1, L("M0 0V-6M2 0V-6", c("#7a5a3a", "#3a3048"), 0.8) + p("M-4-7Q-1-12 4-10 5-15 3-17 3-20 6-19.5L9.5-18.5 6-18Q7.5-12 5-8 1-5-4-7z", c("#fff", "#cfcbe0")));
      return o;
    },

    // el chalchihuite: la cuenta de jade, con sus cuatro cuentas chicas
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 96 : 70, h = s / 2, r = h - (ac ? 7 : 5.5), a = r * 0.76, b = ac ? 9.5 : 7.2, o = "";
      var T = ya ? ["#5e1712", "#b3372c", "#f7e6cc", "#8f2a22"] : ac ? ["#12443f", "#2f9a86", "#f2c44e", "#fff4d8"] : ["#24594a", "#fdf6e4", "#2f7a5a", "#fffaf0"];
      var forma = function (e, f, x) { return "<g " + (x || "") + ">" + [[-a, -a], [a, -a], [a, a], [-a, a]].map(function (v) { return K.C(v[0].toFixed(1), v[1].toFixed(1), b - e, f); }).join("") + K.C(0, 0, r - e, f) + "</g>"; };
      o = forma(0, "#1c0f06", 'opacity=".26" transform="translate(0 4)"') + forma(0, T[0]) + forma(2, T[1]);
      o += [[-a, -a], [a, -a], [a, a], [-a, a]].map(function (v) { return K.C((v[0] * 1.04).toFixed(1), (v[1] * 1.04).toFixed(1), b * 0.36, T[2]); }).join("");
      o += K.C(0, 0, r - 2, T[1]) + K.C(0, 0, r - 4, "none", 'stroke="' + T[2] + '" stroke-width="1.8"');
      o += K.rueda(r - (ac ? 9.5 : 8), ac ? 20 : 16, function (n, x, y) { return '<rect x="-1.5" y="-1.7" width="3" height="3.4" transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (n * 57.3 + 90).toFixed(0) + ')" fill="' + T[2] + '"/>'; });
      o += K.C(0, 0, r - (ac ? 13.5 : 11.5), T[3], 'stroke="' + (ac ? T[2] : T[0]) + '" stroke-width="' + (ac ? 2.2 : 1.4) + '"');
      return { s: s, svg: o, color: ya ? "#ffe9cf" : ac ? "#a12c22" : "#1f5f48", ico: ac ? 35 : 23, dy: 0 };
    },

    // la greca escalonada: la escalera y el gancho, en rojo sobre el estuco
    via: function (K, V, N) {
      var ro = N ? "#96404a" : "#b3372c", es = N ? "#a89c8c" : "#fbf2de", s, P = 38, g = "", h = "", d = "", t,
        o = V.trazo(N ? "#4a1f28" : "#7d2119", V.hw * 2 + 4) + V.trazo(ro, V.hw * 2) + V.trazo(es, V.hw * 2 - 6);
      var va = function (q) { return V.linea(q.map(function (v) { return V.at(s + v[0], v[1]); })); };
      for (s = 2; s < V.len - P; s += P) {
        g += "M" + va([[0, 11.5], [0, 7], [4.5, 7], [4.5, 2.5], [9, 2.5], [9, -2], [13.5, -2], [13.5, -11.5], [18, -11.5], [18, 11.5], [12, 11.5], [6, 11.5]]) + "z";
        h += "M" + va([[16, -9.7], [22, -9.7], [28, -9.7], [33, -9.7], [33, -3], [33, 4.5], [28, 4.5], [24.5, 4.5], [24.5, -2.5], [28.5, -2.5]]);
        d += "M" + va([[20, 11], [25, 11], [30, 11], [36, 11]]);
      }
      t = N ? "#3f7a6c" : "#2f7a5a";
      return o + '<path d="' + g + '" fill="' + ro + '"/><path d="' + h + '" fill="none" stroke="' + ro + '" stroke-width="3.6" stroke-linejoin="miter"/><path d="' + d + '" fill="none" stroke="' + t + '" stroke-width="2.6"/>';
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
