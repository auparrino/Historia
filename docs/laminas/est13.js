/*
 * Estación 13, nuestro tiempo (semanas 121-129).
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  function E(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (e || "") + "/>"; }

  L[121] = {
    que: "Un casete sobre azulejos persas", tono: "#1d7f8c",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#17131f", i, j, o = R(0, 0, 120, 120, "#16407a");
      // los azulejos: estrellas de ocho puntas y cruces
      function est(x, y, r, f) { var q = "M" + (-r) + " " + (-r) + "h" + 2 * r + "v" + 2 * r + "h" + (-2 * r) + "z"; return g("translate(" + x + " " + y + ")", p(q, f) + p(q, f, 'transform="rotate(45)"')); }
      for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) o += est(i * 40, j * 40, 13, "#2aa5ad") + est(i * 40, j * 40, 9, "#f4ead0") + C(i * 40, j * 40, 5, "#2aa5ad") + g("translate(" + (i * 40 + 20) + " " + (j * 40 + 20) + ")", p("M0-11L4-4 11 0 4 4 0 11-4 4-11 0-4-4z", "#e8b23c") + C(0, 0, 2.6, "#16407a"));
      // la cinta, que sale y se enrosca como un arabesco
      var t = "M42 76C34 96 50 108 64 98 76 88 62 78 56 88M78 74C82 88 96 84 98 96 98 106 84 108 82 98";
      o += S(t, n, 7.5) + S(t, "#8d5130", 4.4) + S(t, "#c98552", 1.2);
      // el casete
      o += g("translate(60 51) rotate(-8)", '<rect x="-43" y="-28" width="86" height="56" rx="5" fill="' + n + '" opacity=".35" transform="translate(2 4)"/>' +
        '<rect x="-43" y="-28" width="86" height="56" rx="5" fill="#2b2533" stroke="' + n + '" stroke-width="2.4"/>' + '<rect x="-36" y="-22" width="72" height="35" rx="3" fill="#fbf1d9"/>' + R(-36, -5.500, 72, 18.5, "#d9482f") + R(-36, -5.500, 72, 3, "#e8b23c") +
        S("M-30-16H30M-30-11H12", "#9a8d78", 1.8) + '<rect x="-25" y="-6.500" width="50" height="17" rx="8.500" fill="' + n + '"/>' + R(-7, -3, 14, 10, "#8d5130") +
        [-16, 16].map(function (x) { return C(x, 2, 7, "#fbf1d9") + C(x, 2, 3.6, n) + K.rueda(4.4, 6, function (a, u, w) { return C((x + u).toFixed(1), (2 + w).toFixed(1), 1.3, n); }); }).join("") +
        p("M-25 28L-21 17H21L25 28z", "#4a4156", 'stroke="' + n + '" stroke-width="1.8" stroke-linejoin="round"') + C(-13, 23, 2, n) + C(13, 23, 2, n) + C(-39, -24, 1.5, "#8d84a0") + C(39, -24, 1.5, "#8d84a0") + C(-39, 24, 1.5, "#8d84a0") + C(39, 24, 1.5, "#8d84a0"));
      return o;
    }
  };

  L[122] = {
    que: "La fila para votar, abril de 1994", tono: "#b0662a",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, i, r = K.azar(1994), o = R(0, 0, 120, 120, "#8fc9dc") + R(0, 22, 120, 20, "#c9e4dc");
      o += p("M0 38L18 27H52L62 36 84 30 120 38V60H0z", "#7c8fb0");
      o += p("M0 44Q40 34 120 42V120H0z", "#e3b04e") + p("M0 62Q30 52 60 58T120 56V120H0z", "#d69a3c") + p("M0 92Q50 78 120 88V120H0z", "#c27f31");
      // el camino de tierra por donde va la fila
      o += S("M66 43C40 46 28 52 44 60 66 68 104 62 100 76 94 92 30 84 22 104", "#a9532a", 9, 'opacity=".55"');
      // la escuela donde se vota
      o += R(56, 31, 26, 11, "#fff6e0") + p("M53 32L58 25H80L85 32z", "#b8402e") + R(66, 35, 5, 7, "#4a2a20") + R(59, 34, 4, 4, "#3f6f8a") + R(75, 34, 4, 4, "#3f6f8a");
      // la gente
      var ropa = ["#c8332c", "#1f6f54", "#f3c12f", "#22468c", "#fff4de", "#7a3a7c", "#e2742c", "#1c2733"], piel = ["#5a3020", "#3f2118", "#74452c", "#5a3020", "#e2b18c", "#4a281b"], gente = [];
      function uno(x, y, s, k) {
        var c = ropa[k % 8], m = piel[k % 6], f = k % 3 === 1, q = "";
        q += f ? p("M-6-14H6L8 0H-8z", ropa[(k + 3) % 8]) + R(-4, 0, 3, 4, m) + R(1, 0, 3, 4, m) : R(-5, -14, 4.6, 18, "#2b2f45") + R(0.6, -14, 4.6, 18, "#2b2f45");
        q += p("M-7.500-12Q-9-27 0-28 9-27 7.500-12z", c) + C(0, -33, 5, m);
        if (f) q += p("M-5.600-32Q-7-41 0-41T5.600-32Q0-36-5.600-32z", ropa[(k + 2) % 8]);
        else if (k % 4 === 0) q += p("M-9-34Q0-31 9-34L5-36Q4-41 0-41T-5-36z", "#f3dca6");
        else q += p("M-5-34Q-5-39 0-39T5-34Q0-36-5-34z", "#1b1210");
        if (k % 7 === 3) q += S("M8-20V-46", "#2b1a14", 1.6) + p("M-8-44Q-6-58 8-58T24-44Q20-47 16-44 12-47 8-44 4-47 0-44-4-47-8-44z", ropa[(k + 5) % 8]);
        return g("translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + s.toFixed(2) + ")", q);
      }
      // tres curvas de Bézier, del fondo para adelante
      var cur = [[66, 43, 40, 46, 28, 52, 44, 60], [44, 60, 66, 68, 104, 62, 100, 78], [100, 78, 94, 96, 40, 84, 26, 112]], n = [9, 9, 7], k = 0;
      cur.forEach(function (b, z) {
        for (i = 0; i < n[z]; i++) {
          var t = (i + 0.4) / n[z], u = 1 - t, x = u * u * u * b[0] + 3 * u * u * t * b[2] + 3 * u * t * t * b[4] + t * t * t * b[6], y = u * u * u * b[1] + 3 * u * u * t * b[3] + 3 * u * t * t * b[5] + t * t * t * b[7];
          gente.push([x, y, 0.16 + Math.max(0, y - 42) * 0.0118, k++]);
        }
      });
      gente.sort(function (a, b) { return a[1] - b[1]; }).forEach(function (m) { o += uno(m[0], m[1], m[2], m[3]); });
      for (i = 0; i < 14; i++) { var gx = r() * 120, gy = 66 + r() * 50; o += S("M" + gx.toFixed(0) + " " + gy.toFixed(0) + "l-2-5m2 5v-6m0 6l2-5", "#8a5a1e", 1, 'opacity=".7"'); }
      return o;
    }
  };

  L[123] = {
    que: "En la tele, el camión de la ONU se va", tono: "#55708f",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#14161f", o = R(0, 0, 120, 120, "#262b3d") + C(60, 56, 54, "#333b54") + R(0, 97, 120, 23, "#4a3027") + R(0, 97, 120, 3, "#6b4636");
      // la antena y el aparato
      o += S("M60 22L38 2M60 22L84 4", "#aeb4c2", 2.2) + E(60, 23, 9, 4, n);
      o += R(26, 96, 10, 6, n) + R(84, 96, 10, 6, n) + '<rect x="13" y="22" width="94" height="76" rx="7" fill="#5f4434" stroke="' + n + '" stroke-width="2.4"/><rect x="18" y="27" width="84" height="58" rx="5" fill="' + n + '"/>';
      o += '<clipPath id="l123-a"><rect x="21.500" y="30" width="77" height="52" rx="9"/></clipPath><g clip-path="url(#l123-a)">' + R(0, 0, 120, 120, "#cfe3dd");
      // las colinas de Ruanda y el camino de tierra
      o += p("M14 52Q30 34 48 46 62 32 82 44 92 36 106 46V90H14z", "#8fb9a4") + p("M14 58Q32 46 54 54T106 50V90H14z", "#5c9a5f") + p("M14 66Q40 54 62 58 84 58 106 62V90H14z", "#3f7d47");
      o += p("M59 54H65Q66 66 92 90H30Q58 68 59 54z", "#c4643a");
      // el camión, de atrás
      o += g("translate(61 55)", E(0, 9, 14, 2.6, "#8a3f22") + R(-10, 3, 5, 7, n) + R(5, 3, 5, 7, n) + p("M-11 5V-11Q-10-16 0-16T11-11V5z", "#fdfdf8") + p("M-7.500-9Q-7-12 0-12T7.500-9V-1H-7.500z", "#39485c") + R(-11, 1, 22, 4, "#dfe5e6") + R(-10, 2, 3.5, 2, "#d9402f") + R(6.5, 2, 3.5, 2, "#d9402f") + S("M9-15V-26", n, 1.3) + p("M9-26H22V-17H9z", "#4a9fd8") + C(15.5, -21.5, 2.3, "#ffffff"));
      // una mujer y un chico, que miran
      function gente(x, y, s, a, b, c) { return g("translate(" + x + " " + y + ") scale(" + s + ")", p("M-6-16Q-7-26 0-26T6-16L8 12H-8z", a) + p("M-7-2H7L8 12H-8z", b) + C(0, -31, 5, "#3a2018") + (c ? p("M-5.500-30Q-7-38 0-38T5.500-30Q0-34-5.500-30z", c) : "")); }
      o += gente(35, 76, 0.95, "#e8a32e", "#7c3550", "#e8a32e") + S("M41 62L46 68", "#3a2018", 2.6) + gente(48, 80, 0.55, "#f4ead4", "#2f5f8a", "");
      o += "</g>" + p("M28 33Q44 29 60 30L40 56Q26 60 25 50z", "#ffffff", 'opacity=".13"');
      // la carpetita tejida y los botones
      o += p("M34 20H86L82 28 77 24 72 30 66 25 60 32 54 25 48 30 43 24 38 28z", "#f6efe0") + C(72, 26, 1.1, "#a59a86") + C(60, 27, 1.3, "#a59a86") + C(48, 26, 1.1, "#a59a86");
      return o + C(92, 91.500, 2.8, "#d8b27a") + C(82, 91.500, 2.8, "#d8b27a") + R(22, 90, 34, 1.6, "#3b2a20") + R(22, 93, 34, 1.6, "#3b2a20") + C(72, 91.500, 1.6, "#e2452f");
    }
  };

  L[124] = {
    que: "Un pulgar con tinta roja firma un papel", tono: "#b23a34",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#2a1612", i, j, r = K.azar(18), o = R(0, 0, 120, 120, "#4a2a1e");
      for (i = 0; i < 5; i++) o += R(0, 4 + i * 25, 120, 1.8, "#331b14");
      o += C(34, 26, 46, "#f2a742", 'opacity=".22"') + C(34, 26, 30, "#f2a742", 'opacity=".22"');
      function huella(x, y, t, s) { return g("translate(" + x + " " + y + ") rotate(" + t + ") scale(" + s + ")", E(0, 0, 5, 6.6, "#d3322b") + S("M-2.600 3.500Q-3.500-3.500 0-3.500T2.600 3.500M0 4V0", "#f7ead0", 1)); }
      // el papel
      var q = p("M-36-44H36V46H-36z", "#2b1610", 'opacity=".45" transform="translate(3 4)"') + p("M-36-44H36L35 46-35 45z", "#f8ebcf") + p("M-36-44H36V-34H-36z", "#fff6e2") + S("M-35.500 1H35.500M0-44V45", "#e2cfa6", 1.2);
      for (i = 0; i < 4; i++) for (j = 0; j < 8; j++) { var x = -30 + j * 7.4, y = -36 + i * 8.6; if (i < 3 || j < 5) q += S("M" + x + " " + y + "h4.400M" + (x + 2.2) + " " + (y - 2) + "v5.600M" + (x + (r() > 0.5 ? 0.4 : 1)) + " " + (y + 3.4) + "l" + (r() * 2 + 1).toFixed(1) + "-2.400M" + (x + 2.6) + " " + (y + 1) + "l2 2.400", "#3b2a2a", 1.1); }
      [[-26, 10], [-9, 9], [8, 10], [25, 9], [-26, 26], [-8, 27]].forEach(function (m, k) { q += huella(m[0], m[1], (k * 37) % 40 - 20, 0.95); });
      o += g("translate(53 56) rotate(-9)", q);
      // la mano: el puño cerrado y el pulgar que aprieta
      var m = "#c98a5c", s = "#8a5232", b = 'stroke="' + n + '" stroke-width="2.200" stroke-linejoin="round"';
      o += p("M92 126L84 104 112 84 130 100V126z", "#2f5a86", b) + p("M84 104L112 84 116 89 88 110z", "#4a7cab", b);
      o += p("M72 70Q74 58 88 58 104 58 110 70 114 82 106 92L90 104Q78 102 74 92z", m, b);
      o += p("M90 92Q84 100 74 98 66 97 61 91 55 86 58 80 62 76 69 79 74 82 78 80 80 72 88 74 96 80 90 92z", "#d99a6a", b);
      o += p("M58.500 80.500Q62 76.500 67 78.500 65 86 60 90 55 86 58.500 80.500z", "#d3322b") + S("M80 60Q78 66 81 72M90 59Q88 66 91 73M100 62Q98 68 101 76", s, 2);
      // la tinta
      o += g("translate(96 36)", E(0, 3, 15, 10, n) + E(0, 0, 15, 10, "#c9a04a", b) + E(0, 0, 10.500, 6.500, "#d3322b") + S("M-6-2Q-2-5 4-4", "#f07a68", 1.6));
      return o;
    }
  };

  L[125] = {
    que: "Un contenedor cuelga de la grúa del puerto", tono: "#2f6f9e",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#15243a", b = 'stroke="' + n + '" stroke-width="2" stroke-linejoin="round"', i, j, o = R(0, 0, 120, 120, "#f6b65e") + R(0, 0, 120, 34, "#f09a56") + C(88, 46, 17, "#fff0bd");
      function caja(x, y, w, h, c, d) { var q = R(x, y, w, h, c, b), k; for (k = x + 3.5; k < x + w - 1.5; k += 3.6) q += R(k.toFixed(1), y + 2.4, 1.5, h - 4.800, d); return q; }
      // la grúa
      o += R(0, 6, 120, 7, "#d9402f") + S("M0 13L10 6 20 13 30 6 40 13 50 6 60 13 70 6 80 13 90 6 100 13 110 6 120 13", "#8c2320", 1.6) + R(46, 4, 28, 12, "#1f3a5c", b) + R(52, 7, 8, 5, "#bfe0e6");
      o += S("M50 16L36 32M70 16L84 32M56 16L50 32M64 16L70 32", n, 1.5) + R(28, 31, 64, 5, "#f3c437", b);
      // las pilas del barco, con un hueco
      var c = [["#2f7a68", "#225a4d"], ["#d8553a", "#a83c28"], ["#3b7fb5", "#2a5f8c"], ["#e9b53a", "#b98a22"], ["#8a4f86", "#683a66"], ["#e8e2d2", "#b9b3a2"]];
      [[2, 76, 0], [-26, 76, 2], [-10, 90, 3], [17, 90, 4], [44, 90, 2], [71, 90, 0], [98, 90, 1], [90, 76, 5], [117, 76, 0], [90, 62, 3], [2, 62, 1]].forEach(function (m) { o += caja(m[0], m[1], 27, 14, c[m[2]][0], c[m[2]][1]); });
      o += p("M0 104H120V122H0z", n) + R(0, 104, 120, 3, "#d9402f");
      // el contenedor, con su puerta en escorzo
      o += p("M20 41L32 37H100L92 41z", "#f58a6a", b) + caja(20, 41, 72, 27, "#dd4a32", "#a93222") + p("M92 41L100 37V63L92 68z", "#a93222", b) + S("M96 41V64", n, 1.3) + R(20, 41, 4, 27, "#a93222") + R(88, 41, 4, 27, "#a93222");
      // el que mira desde abajo
      o += g("translate(56 90)", S("M-3 0V-8M3 0V-8", n, 3.4) + p("M-5-7V-16Q0-19 5-16V-7z", "#f6e84a") + R(-5, -12, 10, 2, "#fff") + S("M-5-15L-10-22M5-15L10-22", "#f6e84a", 3) + C(0, -20.500, 3.4, "#a8683f") + p("M-4-21Q-4-26 0-26T4-21z", "#fff"));
      return o;
    }
  };

  L[126] = {
    que: "El carro de un vendedor de fruta, solo", tono: "#6f7f2e",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#2a1b1c", b = 'stroke="' + n + '" stroke-width="2.200" stroke-linejoin="round"', i, j, o = R(0, 0, 120, 120, "#f4e3c4");
      // la pared, la puerta azul y la calle
      o += R(0, 0, 120, 16, "#7cc0d6") + R(0, 15, 120, 3, "#d9bf92") + p("M78 84V42Q78 26 94 26T110 42V84z", "#fffaf0") + p("M82 84V43Q82 30 94 30T106 43V84z", "#2a78ad") + S("M94 31V84", "#1a5480", 2) + [44, 54, 64].map(function (y) { return C(87, y, 1.3, n) + C(91, y, 1.3, n) + C(97, y, 1.3, n) + C(101, y, 1.3, n); }).join("");
      o += p("M0 84H120V120H0z", "#d99e62") + p("M10 108Q50 98 110 106 90 116 50 116 20 116 10 108z", "#a86a40");
      o += p("M8 30H40V52H8z", "#e6cfa4") + S("M12 36H36M12 41H36M12 46H36", "#cdb284", 1.6);
      // el carro
      o += S("M92 76L112 70", n, 7) + S("M92 76L112 70", "#a8683a", 3.6) + S("M86 84V106", n, 6.5) + S("M86 84V106", "#a8683a", 3);
      o += p("M14 68H94L90 86H18z", "#3c8a6a", b) + S("M17 77H92", "#2a6650", 2.4);
      // la fruta
      function pila(x, y, c, d, r) { var q = ""; [[-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [-1.5, 1], [-0.5, 1], [0.5, 1], [1.5, 1], [-1, 2], [0, 2], [1, 2]].forEach(function (m) { q += C((x + m[0] * r * 1.8).toFixed(1), (y - m[1] * r * 1.5).toFixed(1), r, c, 'stroke="' + d + '" stroke-width="1.2"') + C((x + m[0] * r * 1.8 - r * 0.3).toFixed(1), (y - m[1] * r * 1.5 - r * 0.35).toFixed(1), r * 0.25, "#fff6d8"); }); return q; }
      o += pila(29, 64, "#f08a24", "#a8501a", 4) + pila(78, 64, "#c9352f", "#7d1f22", 4);
      // la balanza de dos platos
      o += S("M54 67V34", n, 5.5) + S("M54 67V34", "#d9a63a", 2.6) + S("M36 38L72 32", n, 5) + S("M36 38L72 32", "#d9a63a", 2.2) + C(54, 33, 3.4, "#d9a63a", b);
      o += S("M36 38L28 51M36 38L44 51M72 32L64 45M72 32L80 45", n, 1.5) + p("M26 51H46Q43 58 36 58T26 51z", "#e9bd52", b) + p("M62 45H82Q79 52 72 52T62 45z", "#e9bd52", b) + C(33, 47.500, 3.8, "#f08a24", 'stroke="#a8501a" stroke-width="1.2"') + C(40, 47.500, 3.8, "#f08a24", 'stroke="#a8501a" stroke-width="1.2"') + R(68, 37.500, 8, 7, "#59606e", b);
      // la rueda
      o += C(42, 92, 17, "none", 'stroke="' + n + '" stroke-width="7.500"') + C(42, 92, 17, "none", 'stroke="#8a929c" stroke-width="3"') + K.rueda(15, 8, function (a, u, w) { return S("M42 92L" + (42 + u).toFixed(1) + " " + (92 + w).toFixed(1), n, 1.5); }) + C(42, 92, 4, "#c9352f", b);
      return o;
    }
  };

  L[127] = {
    que: "El gallo de cerámica que quedó en pie", tono: "#a8801f",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#26211f", b = 'stroke="' + n + '" stroke-width="2" stroke-linejoin="round"', i, j, o = R(0, 0, 120, 120, "#a9b6c2") + R(0, 50, 120, 70, "#c3ccd2");
      o += p("M0 78H10V60H24V84H34V120H0z", "#8894a0") + p("M120 70H108V52H98V120H120z", "#8894a0") + [[4, 82], [14, 66], [14, 78], [112, 60], [102, 60], [112, 76]].map(function (m) { return R(m[0], m[1], 4, 6, "#4e5966"); }).join("");
      // la pared de la cocina, rota
      o += p("M20 120V96L26 88 22 72 28 62 22 46 30 36 26 18 36 10 48 14 58 6 72 10 84 4 92 14 90 30 98 40 94 56 100 70 94 82 98 98V120z", "#6f5a50") + p("M26 120V97L31 88 27 72 33 62 27 47 35 37 31 20 38 15 48 18 58 11 72 15 83 10 87 17 85 31 93 41 89 56 95 70 89 82 93 98V120z", "#f0dcae");
      o += '<clipPath id="l127-a"><path d="M26 120V97L31 88 27 76H92L89 82 93 98V120z"/></clipPath><g clip-path="url(#l127-a)">' + R(20, 74, 80, 50, "#dfe9e6");
      for (i = 0; i < 7; i++) o += R(22 + i * 12, 74, 1.4, 50, "#a9bcbb") + R(20, 84 + i * 11, 80, 1.4, "#a9bcbb");
      o += "</g>";
      // el armario
      o += R(36, 61, 50, 31, n, 'opacity=".25" transform="translate(3 3)"') + R(36, 60, 50, 31, "#fbf4e4", b) + R(33, 57, 56, 5, "#b98352", b) + S("M61 62V91", n, 2) + R(40, 66, 17, 21, "none", 'stroke="#c9b489" stroke-width="1.8"') + R(65, 66, 17, 21, "none", 'stroke="#c9b489" stroke-width="1.8"') + C(58, 79, 1.6, n) + C(64, 79, 1.6, n);
      // el gallo
      o += p("M50 56H72L69 50H53z", "#7a4a22", b);
      o += p("M44 50C28 48 26 28 36 22 34 30 40 32 44 34 40 26 44 20 50 20 47 28 52 36 58 38 64 38 64 30 66 24 68 17 80 16 82 25 82 34 82 46 74 51 66 55 52 54 44 50z", "#eab32f", b);
      o += p("M36 23C31 32 33 44 45 49 42 42 41 38 43 34 38 32 35 30 36 23z", "#3f7f4a") + p("M50 21C46 24 43 28 45 34 48 38 52 40 56 39 50 35 48 28 50 21z", "#a84a22") + p("M50 42Q58 36 68 42 66 50 58 50T50 42z", "#a84a22", 'stroke="' + n + '" stroke-width="1.4"') + S("M54 43Q59 41 64 43.500M55 46.500Q59 45.500 62 46.500", "#ffe08a", 1.5);
      o += p("M66 19C64 12 69 9 71 13 72 7 77 7 77 12 80 8 84 11 81 19 76 15 70 15 66 19z", "#c9372b", b) + p("M82 23L90 25 82 29z", "#e8862c", b) + p("M79 29Q84 32 81 38 76 38 76 31z", "#c9372b", 'stroke="' + n + '" stroke-width="1.4"') + C(76, 22.500, 2.4, "#fff") + C(76.400, 22.500, 1.3, n) + S("M68 34Q72 38 77 38M67 40Q72 43 78 42", "#3f7f4a", 2);
      // los escombros
      o += p("M0 108L14 100 24 106 36 98 46 106 58 102 70 108 84 98 96 106 108 100 120 108V120H0z", "#5d5550") + p("M8 114L22 106 32 114 28 120H10zM50 112L66 108 74 116 64 120H50zM86 112L100 106 110 116 100 120H88z", "#8a7f76") + S("M30 104L46 96M78 106L92 92", "#3f3a38", 2);
      return o;
    }
  };

  L[128] = {
    que: "La aguja de dos puntas contra la viruela", tono: "#8a4a86",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#241417", b = 'stroke="' + n + '" stroke-width="2.200" stroke-linejoin="round"', i, j, m = "#6e3f2a", o = R(0, 0, 120, 120, "#f3bf56") + C(44, 44, 40, "#f9d98c");
      // el cuerpo, con tela estampada
      o += '<clipPath id="l128-a"><path d="M-2 122V96Q4 74 32 72H52Q66 72 74 84L80 100 54 106V122z"/></clipPath><g clip-path="url(#l128-a)">' + R(0, 60, 120, 62, "#8a3f86");
      for (i = 0; i < 5; i++) for (j = 0; j < 4; j++) o += C(6 + i * 18 + (j % 2) * 9, 78 + j * 14, 5.6, "#f0a02c") + C(6 + i * 18 + (j % 2) * 9, 78 + j * 14, 2.8, "#1f8a86");
      o += "</g>" + p("M-2 122V96Q4 74 32 72H52Q66 72 74 84L80 100 54 106V122", "none", b);
      // la cara, que mira la aguja
      o += R(33, 62, 15, 14, "#57301f") + p("M20 42Q18 18 42 17 64 18 64 40 65 48 63 54 60 68 46 69 26 68 20 42z", m, b) + p("M18 44Q14 14 42 12 66 13 66 36 56 30 44 31 30 32 27 44 26 52 22 54 19 50 18 44z", "#1b1113") + E(24, 48, 4.5, 6, m, b);
      o += C(45, 44, 3.6, "#fff8ea") + C(59, 44, 3.3, "#fff8ea") + C(46.500, 45, 2.1, n) + C(60.300, 45, 2, n) + S("M41 37Q45 35 49 37M56 37Q59 35.500 62 37.500", n, 2) + S("M53 46Q57 51 53 53", "#4a271a", 2) + S("M48 60Q53 62 57 59", "#4a271a", 2.2);
      // el brazo
      o += p("M55 104L79 98Q88 110 88 124H58Q58 112 55 104z", m, b) + p("M52 102L79 94 82 101 55 109z", "#1f8a86", b);
      // la mano de quien vacuna
      o += p("M128 62L106 66 108 86 128 92z", "#fff6e6", b);
      o += g("translate(0 0)", S("M112 76L98 82", n, 19) + S("M112 76L98 82", "#a8683f", 15));
      // la aguja, con la gota en la horquilla
      o += S("M108 70L79 92", n, 5.4) + S("M108 70L82 89.700", "#dfe6ee", 3) + S("M82 89.700L74.500 92M82 89.700L79 98", n, 5) + S("M82 89.700L74.500 92M82 89.700L79 98", "#dfe6ee", 2.6);
      o += S("M101 72L92 78M104 84L96 84", n, 9.5) + S("M101 72L92 78M104 84L96 84", "#b9764a", 6);
      return o + C(76.500, 97, 4, "#4fb6d8", 'stroke="' + n + '" stroke-width="1.4"') + C(75.400, 95.800, 1.1, "#fff");
    }
  };

  L[129] = {
    que: "Los dos tubos al sol de Eunice Foote", tono: "#4d7f52",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, n = "#22301f", b = 'stroke="' + n + '" stroke-width="2.200" stroke-linejoin="round"', i, o = R(0, 0, 120, 120, "#5c7f58");
      // el empapelado
      for (i = 0; i < 8; i++) o += R(i * 16 + 2, 0, 5, 120, "#6d9168");
      // la ventana: el sol, las lomas y una chimenea
      o += R(16, 6, 88, 84, "#f6ecd4", b) + R(22, 12, 76, 78, "#fbdc8c") + K.rueda(1, 16, function (a) { return g("translate(60 30) rotate(" + (a * 180 / Math.PI).toFixed(1) + ")", p("M18-2L90-9V9L18 2z", "#fdeab4")); });
      o = '<g>' + o + "</g>" + R(0, 90, 120, 30, "#5c7f58");
      for (i = 0; i < 8; i++) o += R(i * 16 + 2, 90, 5, 30, "#6d9168");
      o += R(0, 0, 16, 120, "#5c7f58") + R(104, 0, 16, 120, "#5c7f58") + R(2, 0, 5, 120, "#6d9168") + R(110, 0, 5, 120, "#6d9168") + R(0, 0, 120, 6, "#5c7f58");
      o += C(60, 30, 14, "#fffbe6") + C(60, 30, 10.500, "#f4a62a");
      o += p("M22 78Q40 64 60 72T98 68V90H22z", "#a3b873") + R(16, 6, 88, 84, "none", b) + R(19, 9, 82, 82, "none", 'stroke="#f6ecd4" stroke-width="5"') + R(58, 44, 4, 46, "#f6ecd4");
      o += R(8, 90, 104, 9, "#9a6238", b) + R(10, 92, 100, 2.4, "#c48a58");
      // los tubos, con sus termómetros
      function tubo(x, f, h, c) {
        return g("translate(" + x + " 0)", '<rect x="-14" y="34" width="28" height="56" rx="5" fill="' + f + '" fill-opacity=".62" stroke="' + n + '" stroke-width="2.200"/>' + R(-16, 29, 32, 8, "#d9a640", b) + R(-16, 84, 32, 7, "#d9a640", b) + R(-3, 22, 6, 8, "#b9822a", b) +
          '<rect x="-4" y="41" width="8" height="38" rx="4" fill="#fffdf4" stroke="' + n + '" stroke-width="1.6"/>' + R(-1.600, 74 - h, 3.2, h, c) + C(0, 75, 4.6, c, 'stroke="' + n + '" stroke-width="1.6"') + S("M6.500 47H9.500M6.500 53H9.500M6.500 59H9.500M6.500 65H9.500", n, 1.3) + S("M-10 42V68", "#ffffff", 2.4, 'opacity=".8"'));
      }
      return o + tubo(39, "#bfe3e6", 12, "#d9402f") + tubo(81, "#f58a4a", 30, "#d9402f");
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
