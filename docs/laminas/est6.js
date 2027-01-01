/*
 * Estación 6, plata, azúcar y fe (semanas 51-59).
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }

  L[51] = {
    que: "Subir de la mina con una vela en el pulgar", tono: "#a8472c",
    dibujo: function (K) {
      var R = K.R, p = K.p, C = K.C, i, y, o = R(0, 0, 120, 120, "#1d1222");
      // la roca y la luz de las velas
      o += p("M0 0H34Q46 22 36 44T44 86 32 120H0z", "#4b2430") + p("M120 0H88Q78 26 86 50T80 92 90 120H120z", "#5a2c33") + p("M0 0H22Q32 26 22 50T30 92 20 120H0z", "#6b3436") + p("M120 0H100Q92 30 99 56T94 96 102 120H120z", "#7a3d38");
      o += p("M104 20L112 44 104 70 110 98", "none", 'stroke="#d8dce4" stroke-width="3.400" stroke-linejoin="round"') + p("M10 30L16 52 8 78", "none", 'stroke="#d8dce4" stroke-width="2.600" stroke-linejoin="round"');
      o += C(71, 30, 30, "#f0a040", 'opacity=".18"') + C(71, 30, 18, "#ffc45e", 'opacity=".3"');
      // la escalera de cuero
      o += S("M50 0V120", "#b98a56", 3.4) + S("M72 0V120", "#b98a56", 3.4);
      for (i = 0; i < 9; i++) { y = 8 + i * 14; o += S("M49 " + y + "H73", "#e0b67c", 3.2); }
      function hombre(x, yy, s, ropa, manta) {
        return '<g transform="translate(' + x + " " + yy + ") scale(" + s + ')">' + S("M-4 22Q-10 28-7 38", "#7c4a34", 6) + S("M4 22Q9 30 4 42", "#7c4a34", 6) + p("M-9 2Q0-4 9 2L8 24H-8z", ropa) + p("M-9 3Q-24 2-24 15T-9 25Q-4 14-9 3z", manta) + S("M-22 9Q-16 14-9 13M-20 20Q-14 20-8 18", "#f3e3c4", 1.6) + S("M-7 5Q2 11 9 5", "#f3e3c4", 2.6) +
          S("M7 4Q14-4 11-16", "#7c4a34", 5.4) + S("M-5 2Q-4-8 0-14", "#7c4a34", 5) + C(2, -6, 6.4, "#8a5238") + p("M-5-7Q-4-14 3-14 10-13 9-6 2-10-5-7z", "#2a1a1e") + "</g>";
      }
      o += hombre(60, 90, 0.95, "#3a7082", "#c9a25c") + hombre(60, 40, 1.05, "#b23a54", "#e0b04a");
      // la vela del que va adelante
      o += R(70.4, 13, 3.6, 10, "#fff3d6") + p("M72.200 2Q77 9 72.200 13 67.500 9 72.200 2z", "#ffd75e") + p("M72.200 6Q74.500 10 72.200 12.500 70 10 72.200 6z", "#fff7da");
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
