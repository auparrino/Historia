/*
 * Paisaje 1, el archivo: una mesa de trabajo frente a la ventana.  Afuera,
 * los techos de Sevilla y la Giralda, que es lo que se ve desde el Archivo
 * de Indias; adentro, los estantes con legajos atados con balduque, la
 * lámpara, la lupa sobre una carta, el lápiz (en un archivo no se usa otra
 * cosa) y el café.  El camino es una hoja escrita a mano; los pasos, sellos:
 * de goma el que falta, de lacre el que ya está.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[1] = {
    borde: "M0 0H430V331q-70 7-140 1t-150 2T0 329z",
    desde: 0.56,
    franja: 196,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1785), luz = "#ffd27a", i, j, o, x, y, w, h,
        c = function (d, n) { return N ? n : d; }, L = function (d, f, a, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + a + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "")); };
      var oro = c("#c49a3a", "#b98a4a"), tej = c("#7a6250", "#4a3a48"), loza = c("#fffaf0", "#b5a5a4"), osc = "#1c0c06";
      o = K.sky(N ? [[0, "#101a36"], [0.5, "#26335e"], [0.72, "#57527c"], [0.8, "#8a6a80"]] : [[0, "#bcd9e4"], [0.35, "#e4ebe2"], [0.62, "#fbe9cb"], [0.78, "#f6cfa2"]]);
      o += N ? K.estrellas(K.azar(9)) + C(52, 204, 11, "#fdf1cf") : C(52, 208, 30, "#fff4d6", 'opacity=".5"') + C(52, 208, 16, "#fffaea");
      if (!N) [[118, 188, 44], [150, 196, 30], [14, 182, 34]].forEach(function (n) { o += R(n[0], n[1], n[2], 3.6, "#fff", 'rx="1.8" opacity=".65"'); });
      o += K.pajaro(120, 208, 0.6, c("#8a7466", "#8d9ac4")) + K.pajaro(136, 214, 0.45, c("#8a7466", "#8d9ac4"));

      // la ciudad de atrás
      var lej = c("#d9b79f", "#3d4270");
      o += p("M0 232Q70 222 150 230T310 226V262H0z", c("#c9b3bb", "#38406e"));
      [[0, 236, 30], [34, 231, 22], [60, 238, 36], [100, 233, 20], [126, 237, 40], [172, 232, 26]].forEach(function (b) { o += R(b[0], b[1], b[2], 30, lej) + p("M" + (b[0] - 2) + " " + (b[1] + 0.5) + "l5-5h" + (b[2] - 6) + "l5 5z", c("#c28a6a", "#4b4268")); });
      o += p("M78 231v-9q0-9 9-9t9 9v9z", c("#7fa3a0", "#3d5a78")) + R(76, 230, 22, 8, lej) + R(86.3, 206, 1.4, 7, lej);

      // la catedral: pináculos, arbotantes y el cimborrio
      var pie = c("#ecd3a6", "#6b6790"), som = c("#c9a577", "#4d4b76");
      o += R(190, 226, 58, 40, pie) + R(204, 218, 34, 12, pie) + R(230, 218, 8, 12, som);
      for (i = 0; i < 8; i++) o += p("M" + (190 + i * 8) + " 227v-7l1.5-5 1.5 5v7z", i % 2 ? som : pie);
      for (i = 0; i < 4; i++) o += p("M" + (194 + i * 12) + " 246v-9q3-6 6 0v9z", c("#8a6248", N && i % 2 ? luz : "#2c2c52"));
      [205, 213, 221, 229].forEach(function (a) { o += p("M" + a + " 219v-5l1.5-5 1.5 5v5z", pie); });
      // la Giralda: la torre almohade de ladrillo y, arriba, el campanario
      o += '<g transform="translate(258 262)">' + R(-11, -54, 22, 60, c("#dba26c", "#75607c")) + R(4, -54, 7, 60, c("#b97c4e", "#54466c"));
      [-9, 5.5].forEach(function (a) { for (j = 0; j < 4; j++) o += L("M" + a + " " + (-48 + j * 9) + "l1.8 3.5-1.8 3.5M" + (a + 3.6) + " " + (-48 + j * 9) + "l-1.8 3.5 1.8 3.5", c("#8f5836", "#3d3458"), 0.8); });
      for (j = 0; j < 3; j++) o += p("M-2.2 " + (-38 + j * 13) + "v-5a2.2 2.2 0 0 1 4.4 0v5z", c("#6b3d28", N ? luz : "")) + R(-3.2, -38 + j * 13, 6.4, 1.2, pie);
      o += R(-12.5, -57, 25, 3.4, pie) + R(-11, -70, 22, 13, pie) + R(5, -70, 6, 13, som);
      for (i = 0; i < 4; i++) o += p("M" + (-9 + i * 5) + " -58v-6a1.5 1.5 0 0 1 3 0v6z", c("#6b3d28", luz));
      o += R(-12, -72, 24, 2.4, pie) + R(-7, -80, 14, 8, pie) + R(3, -80, 4, 8, som) + R(-8, -81.5, 16, 2, pie) + R(-4, -87, 8, 6, pie) + p("M-4.5 -87q4.5-7 9 0z", c("#b97c4e", "#8a7a92")) + L("M0-90v-7M0-95l3 1.5", c("#7a5a30", "#c4b08c"), 1.2) + "</g>";

      // los techos de adelante: tejas, azoteas y chimeneas
      var casa = function (a, b, l, f, tj) {
        var q = R(a, b, l, 264 - b, f) + R(a + l * 0.76, b, l * 0.24, 264 - b, "#3a1c10", 'opacity=".16"');
        if (tj) { q += p("M" + (a - 3) + " " + (b + 1) + "l6-9h" + (l - 6) + "l6 9z", c("#c4673f", "#6a4052")); for (var k = 1; k < l / 5; k++) q += L("M" + (a - 2 + k * 5).toFixed(1) + " " + (b + 0.5) + "l" + (k * 5 < l / 2 ? 2 : -1) + "-8", c("#9c4a2c", "#4a2d42"), 0.8); }
        else q += R(a - 1, b - 3, l + 2, 3.4, c("#fff6e2", "#8580a4"));
        for (k = 0; k < (l - 6) / 9; k++) q += R((a + 4 + k * 9).toFixed(1), b + 5, 3.6, 5.5, c("#6e5548", rnd() > 0.45 ? luz : "#2c2c52"));
        return q;
      };
      o += casa(-4, 244, 34, c("#f7e2bd", "#625d86"), 1) + casa(32, 249, 26, c("#fff3da", "#6e6992")) + casa(62, 242, 38, c("#f0c896", "#5c5680"), 1) + casa(104, 247, 30, c("#fdeccb", "#69648c"), 1) + casa(138, 250, 24, c("#f5d9ae", "#5c5680")) + casa(165, 243, 36, c("#fff3da", "#6e6992"), 1) + casa(206, 249, 32, c("#eebf8c", "#57517c"), 1) + casa(240, 251, 26, c("#fdeccb", "#69648c")) + casa(268, 245, 40, c("#f7e2bd", "#625d86"), 1);
      [[14, 228], [88, 226], [188, 227], [296, 230]].forEach(function (a, k) { o += R(a[0], a[1], 5, 10, c("#e0b080", "#4f4870")) + R(a[0] - 1, a[1] - 1.5, 7, 2, c("#a8522f", "#3d2c48")) + (k % 2 ? L("M" + (a[0] + 2.5) + " " + (a[1] - 4) + "q-4-6 1-10t3-9", c("#fff", "#a9a6c8"), 2, 'opacity=".45"') : ""); });
      // macetas y ropa tendida en las azoteas
      o += K.cuerda([34, 239], [56, 240], 1.5, 4, c("#8a6a50", "#3a3560"), function (k) { return R(-2.2, 0, 4.4, 5, c(["#fff", "#5f8fae", "#e9c46a"][k - 1], ["#a8a6c4", "#47648c", "#9a8860"][k - 1])); }) + R(34, 239, 1, 8, c("#8a6a50", "#3a3560")) + R(56, 240, 1, 8, c("#8a6a50", "#3a3560"));
      [[142, 247], [150, 247], [244, 248], [258, 248]].forEach(function (a) { o += C(a[0], a[1] - 4, 3, c("#7d9a55", "#3a5560")) + R(a[0] - 1.8, a[1] - 2.5, 3.6, 2.8, c("#b5562f", "#5a3848")); });

      // el marco de la ventana y el antepecho
      var mar = c("#fbf3e0", "#5b4a5c"), mas = c("#d9c39c", "#3d3044");
      [98, 204].forEach(function (a) { o += R(a, 0, 4, 42, mar) + R(a + 3, 0, 1.2, 42, mas); });
      o += R(0, 38, 312, 6, mar) + R(0, 43, 312, 1.8, mas) + R(300, 0, 14, 262, mar) + R(300, 44, 2, 212, mas) + R(0, 256, 316, 8, mar) + R(0, 262, 316, 2.5, mas);

      // la pared y los estantes, con cajas, legajos y libros de pergamino
      o += R(314, 0, 116, 270, c("#c99a68", "#37283a")) + R(314, 0, 7, 270, c("#8a5632", "#261b2c")) + R(321, 0, 5, 270, osc, 'opacity=".18"');
      var ropas = [["#6f8796", "#3e4a66"], ["#a8713f", "#5b4048"], ["#7f8f63", "#465054"], ["#8a4b2a", "#4e323e"]];
      [42, 102, 162, 222].forEach(function (b, k) {
        o += R(321, b - 52, 109, 52, c("#9b6a42", "#291d30"));
        for (x = 325; x < 428; x += w + 2) {
          j = Math.floor(rnd() * 4 + k) % 4; i = rnd();
          if (i < 0.5) {   // una caja, con su tejuelo y su agujero para el dedo
            w = 17; h = 38 + Math.round(rnd() * 3); var q = c(ropas[j][0], ropas[j][1]);
            o += R(x, b - h, w, h, q) + R(x + w - 4, b - h, 4, h, osc, 'opacity=".18"') + R(x + 3, b - h + 6, w - 7, 11, c("#fbf3e0", "#a2938c")) + R(x + 5, b - h + 9, w - 11, 1.2, tej) + R(x + 5, b - h + 12, w - 13, 1.2, tej) + C(x + w / 2 - 1, b - 9, 2.4, osc, 'opacity=".5"');
          } else if (i < 0.78) {   // legajos acostados, atados
            w = 30;
            for (y = 0; y < 3; y++) o += R(x + (y % 2) * 1.5, b - 11 - y * 11.5, w - 2, 10.5, c("#f3e2bd", "#8d7d80")) + R(x + (y % 2) * 1.5, b - 7.5 - y * 11.5, w - 2, 1, c("#cfb07c", "#665760")) + R(x + (y % 2) * 1.5, b - 4 - y * 11.5, w - 2, 1, c("#cfb07c", "#665760")) + R(x + 10 + (y % 2) * 1.5, b - 11 - y * 11.5, 3, 10.5, c("#b0352c", "#7a3440"));
          } else {
            w = 9; h = 32 + Math.round(rnd() * 8);
            o += R(x, b - h, w, h, c("#eddcb6", "#857680")) + R(x + 6.5, b - h, 2.5, h, c("#cfb58a", "#63566a")) + R(x, b - h + 6, w, 1.6, c("#a8713f", "#5b4048")) + L("M" + (x + 4.2) + " " + (b - h + 12) + "v" + (h - 20), tej, 1.4, 'stroke-dasharray="3 1.5 1 2"');
          }
        }
        o += R(321, b, 109, 5, c("#d9a870", "#5b4250")) + R(321, b + 5, 109, 3, osc, 'opacity=".3"');
      });
      // la mesa
      o += R(0, 264, 430, 78, c("#9a5a34", "#4a2e36")) + R(0, 264, 430, 3, c("#c98a58", "#7a4f4c"));
      [[276, 20, 90], [288, 150, 120], [316, 250, 150], [324, 60, 170], [300, 330, 90]].forEach(function (a) { o += L("M" + a[1] + " " + a[0] + "q" + a[2] / 2 + "-3 " + a[2] + " 0", c("#7f4526", "#39222c"), 1.3, 'opacity=".7"'); });
      if (N) o += '<defs><radialGradient id="e1-halo"><stop offset="0" stop-color="#ffdc8c" stop-opacity=".85"/><stop offset=".5" stop-color="#ffb95a" stop-opacity=".32"/><stop offset="1" stop-color="#ffb95a" stop-opacity="0"/></radialGradient></defs><ellipse cx="292" cy="296" rx="190" ry="46" fill="url(#e1-halo)"/><ellipse cx="318" cy="222" rx="96" ry="74" fill="url(#e1-halo)" opacity=".55"/>';

      // las cajas del escritorio: una cerrada y, encima, otra abierta con carpetas
      var caja = function (a, b, l, t, f, s) { return R(a - 3, b - 1, l + 6, 3.5, osc, 'opacity=".25"') + R(a, b - t, l, t, f) + R(a, b - t, 9, t, s) + R(a + 17, b - t + 7, l - 30, t - 15, c("#fbf3e0", "#d8c09a")) + R(a + 20, b - t + 10, l - 40, 1.5, c("#7a6250", "#6a4a48")) + R(a + 20, b - t + 13.5, l - 46, 1.5, c("#7a6250", "#6a4a48")); };
      o += caja(364, 300, 72, 27, c("#6f8796", "#5b6078"), c("#56707f", "#454a66"));
      o += [[374, 240, "#f3e2bd", "#c8ac88"], [386, 236, "#e3b36a", "#a87c58"], [398, 239, "#fbf3e0", "#d0b894"], [410, 234, "#b9c4a0", "#8a8a78"]].map(function (a) { return p("M" + a[0] + " 262V" + (a[1] + 4) + "l3-4h16l3 4v22z", c(a[2], a[3])) + L("M" + (a[0] + 5) + " " + (a[1] + 4) + "h9", c("#a88a62", "#6a4a48"), 1); }).join("");
      o += caja(370, 273, 66, 25, c("#a8713f", "#8a5a48"), c("#8a5630", "#6a4240"));

      // la lámpara
      o += '<ellipse cx="330" cy="293" rx="25" ry="5" fill=osc opacity=".28"/>' + p("M308 291q0-7 22-8 22 1 22 8 0 4-22 4t-22-4z", oro) + p("M312 290q4-4 18-4.5-14 2-15 6z", "#fff", 'opacity=".4"') + R(327.5, 222, 5, 62, oro) + R(331, 222, 1.5, 62, c("#8f6a20", "#7a5436")) + C(330, 262, 4, c("#d9b45a", "#cf9f58"));
      if (N) o += p("M298 222H362L392 292Q330 304 262 292z", "#ffdc8c", 'opacity=".2"');
      o += '<ellipse cx="330" cy="222" rx="33" ry="4.5" fill="' + c("#f6e7b8", "#fff3cc") + '"/>' + p("M297 222Q298 200 318 198H342Q362 200 363 222 330 227 297 222z", c("#3f7a5c", "#4f9a70")) + p("M303 218Q305 204 320 201.5 311 207 310 219.5z", "#fff", 'opacity="' + c(0.35, 0.5) + '"') + p("M345 198Q362 200 363 222 356 224 349 224.3 351 208 340 198z", c("#2c5c46", "#357554")) + R(325, 193.5, 10, 5, oro, 'rx="2"') + L("M320 226v9", c("#8f6a20", "#d8b070"), 1) + C(320, 236.5, 1.7, c("#c49a3a", "#e0b868"));

      // el café
      o += '<ellipse cx="163" cy="289" rx="20" ry="4.8" fill=osc opacity=".25"/><ellipse cx="162" cy="286.5" rx="19" ry="4.8" fill="' + loza + '"/><ellipse cx="162" cy="286" rx="12" ry="2.6" fill="' + c("#dccbaa", "#85767c") + '"/>' + L("M173 274q8-1 7 4t-9 4", loza, 2.6) + p("M150 270H174Q174 286 162 286.5 150 286 150 270z", loza) + p("M167 270H174Q174 286 162 286.5 168 282 167 270z", c("#e3d3b4", "#8d7d84")) + R(150.3, 275, 23.4, 1.8, c("#2c5a78", "#3f5a80")) + '<ellipse cx="162" cy="270" rx="12" ry="2.8" fill="' + c("#efe2c8", "#9a8a8e") + '"/><ellipse cx="162" cy="270.4" rx="10" ry="2" fill="#4a2414"/>';
      o += L("M158 264q-5-6 0-11t1-11M166 264q5-6 0-11t1-9", c("#fff", "#d8d2e4"), 1.8, 'opacity=".55"');

      // la carta, con su sello, y otra hoja debajo
      var hoja = c("#fdf6e4", "#e2c99c"), tin = c("#5a4034", "#5a3a34");
      o += '<g transform="translate(236 300) rotate(9) scale(1 .62)">' + R(-44, -26, 92, 62, osc, 'opacity=".22"') + R(-46, -30, 92, 62, c("#ecd9b0", "#b99c78")) + "</g>";
      o += '<g transform="translate(232 297) rotate(-7) scale(1 .62)">' + R(-46, -33, 96, 68, osc, 'opacity=".18"') + R(-48, -36, 96, 68, hoja) + R(-48, -14, 96, 1, c("#e0cda4", "#b99c78")) + R(-48, 9, 96, 1, c("#e0cda4", "#b99c78"));
      for (i = 0; i < 8; i++) { h = "M-40 " + (-27 + i * 6.5); for (x = -40; x < (i === 7 ? -6 : i ? 36 : 4); x += w) { w = 3 + rnd() * 3; h += "q" + (w / 2).toFixed(1) + " " + (-4 * (rnd() > 0.3 ? 1 : -1)).toFixed(1) + " " + w.toFixed(1) + " 0"; } o += L(h, tin, 1.2, 'opacity=".85"'); }
      o += L("M2 22q6-9 9 0t8-3 10 1", tin, 1.7) + p("M24 20q2-6 9-5t9 6-3 9-10 1-8-11z", c("#a82f24", "#9a3430")) + C(33, 23, 4.4, c("#c8503c", "#bc5444")) + "</g>";
      // la lupa, con la letra agrandada
      o += '<g transform="translate(268 292) rotate(28)"><ellipse cx="3" cy="5" rx="21" ry="14" fill=osc opacity=".22"/>' + L("M22 1L54 3", osc, 7, 'opacity=".2" transform="translate(2 4)"') + L("M29 0L54 2", c("#5a2f1a", "#4a2a26"), 6.5) + L("M31-1.6L52 .2", "#fff", 1.3, 'opacity=".35"') + L("M20 0h9", c("#c49a3a", "#d0a050"), 4) + '<ellipse rx="20" ry="14" fill="' + c("#f4f8f2", "#fbe7bc") + '"/>' + L("M-14-3q4-8 6 0t5-2 5 1 6-1 5 0M-12 6q5-7 7 0t6-1 7 0 5-1", tin, 2.2, 'transform="rotate(-34)"') + '<ellipse rx="20" ry="14" fill="none" stroke="' + c("#c49a3a", "#d0a050") + '" stroke-width="3.2"/>' + L("M-14-4Q-10-10-2-10.5", "#fff", 2, 'opacity=".9"') + "</g>";
      // el lápiz
      o += '<g transform="translate(144 305) rotate(-14)">' + R(0, 2, 44, 3, osc, 'opacity=".22"') + R(0, -1.8, 38, 3.8, c("#d29a2c", "#b98a44")) + R(0, -1.8, 38, 1.3, c("#f0c46a", "#d8aa60")) + p("M38-1.8l7 1.9-7 1.9z", c("#f3dcb0", "#cdb088")) + p("M43-.5l2.4.6-2.4.7z", "#2a1a14") + R(-3.5, -1.8, 3.5, 3.8, c("#c86a5a", "#8a4a4c")) + "</g>";
      return o;
    },

    // sellos: de goma (por hacer), de lacre (hecho) y de lacre dorado (el de hoy)
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 94 : 68, h = s / 2, i, a, r, o = "";
      if (!st) {
        o = K.C(0, 3, h - 3, "#1c0f06", 'opacity=".18"') + K.C(0, 0, h - 3, "#fdf8ea") + K.C(0, 0, h - 4.5, "none", 'stroke="#2c5a78" stroke-width="2.6"') + K.C(0, 0, h - 15, "none", 'stroke="#2c5a78" stroke-width="1.3"');
        return { s: s, svg: o + K.C(0, 0, h - 10, "none", 'stroke="#2c5a78" stroke-width="5" stroke-dasharray="1.8 2.3 3.2 2 1.2 2.8" opacity=".75"'), color: "#234a64", ico: 23, dy: 0 };
      }
      var gota = function (e, f, x) {
        var q = [];
        for (i = 0; i < 48; i++) { a = i / 48 * 6.2832; r = h - 4 - e + Math.sin(a * 3 + 0.6) * 1.8 + Math.sin(a * 5 + 2) * 1.3 + Math.sin(a * 2) * 1; q.push((Math.cos(a) * r).toFixed(1) + " " + (Math.sin(a) * r).toFixed(1)); }
        return K.p("M" + q.join("L") + "z", f, x);
      };
      var b = ac ? ["#8a5a12", "#dba838", "#f2cd72", "#fff3d2"] : ["#631d14", "#a8362a", "#c9594a", "#8f2a20"];
      o = '<g transform="translate(0 4)" opacity=".28">' + gota(-0.5, "#1c0f06") + "</g>" + gota(0, b[0]) + '<g transform="translate(0 -1.5)">' + gota(1.5, b[1]) + "</g>";
      o += K.p("M" + -h * 0.72 + " " + -h * 0.28 + "Q" + -h * 0.55 + " " + -h * 0.7 + " " + -h * 0.1 + " " + -h * 0.78, "none", 'stroke="#fff" stroke-width="' + (ac ? 3.2 : 2.4) + '" stroke-linecap="round" opacity=".5"');
      o += K.C(0, 0, h * 0.66, b[0]) + K.C(0, 1.3, h * 0.64, b[2]) + K.C(0, 0.6, h * 0.59, b[3]);
      o += K.rueda(h * 0.52, ac ? 28 : 20, function (n, x, y) { return K.C(x.toFixed(1), (y + 0.6).toFixed(1), 1, ac ? "#c8922a" : "#c9594a"); });
      return { s: s, svg: o, color: ya ? "#ffe6d6" : "#7a3418", ico: ac ? 36 : 23, dy: 0.5 };
    },

    // una hoja larga, renglón por renglón, escrita a mano
    via: function (K, V, N) {
      var rnd = K.azar(1492), s, u, w, d = "", t = "", pap = N ? "#b3a083" : "#fdf9ec", o = V.trazo(N ? "#5a4a3a" : "#c2a878", V.hw * 2 + 3) + V.trazo(pap, V.hw * 2);
      var pt = function (a, b) { var q = V.at(a, b); return q[0].toFixed(1) + " " + q[1].toFixed(1); };
      for (s = 6; s < V.len; s += 10) {
        d += "M" + pt(s, -19) + "L" + pt(s, 19);
        var fin = rnd() > 0.82 ? 2 : 14;
        for (t += "M" + pt(s - 1, -fin), u = -fin; u < 9; u += w) { w = 2.6 + rnd() * 2.4; t += rnd() > 0.84 ? "M" + pt(s - 1, u + w) : "Q" + pt(s - 1 + (rnd() > 0.25 ? 5 : -4), u + w / 2) + " " + pt(s - 1, u + w); }
      }
      var m = [];
      for (s = 0; s <= V.len; s += 5) m.push(V.at(s, 13));
      return o + '<path d="' + d + '" stroke="' + (N ? "#7f8a90" : "#b9cfd6") + '" stroke-width="1" fill="none"/><path d="M' + V.linea(m) + '" stroke="' + (N ? "#8f3f34" : "#d08a78") + '" stroke-width="1.3" fill="none"/><path d="' + t + '" stroke="' + (N ? "#3a2a22" : "#5a4034") + '" stroke-width="1.3" stroke-linecap="round" fill="none"/>';
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
