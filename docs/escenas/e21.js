/*
 * Paisaje 21, el mundo de hoy: un puerto de contenedores.  Un barco enorme
 * visto de proa, las grúas que lo descargan, los camiones y la gente del
 * muelle; atrás, la ciudad; mar adentro, los molinos y una tormenta que se
 * acerca.  El camino es una fila de contenedores vistos de arriba y cada paso,
 * un pin de mapa.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[21] = {
    borde: "M0 0H430V334q-54 6-116 1t-118-1-104 3T0 331z",
    desde: 0.6,
    franja: 190,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(2024), i, j, o, x, y, luz = "#ffdf9a",
        c = function (d, n) { return N ? n : d; },
        f1 = function (v) { return v.toFixed(1); },
        L = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "")); },
        osc = c("#2c3a44", "#0d1422"), bla = c("#fbfaf5", "#b9c3da"),
        col = c(["#b04a1c", "#1f5fa0", "#d79c2a", "#2c7564", "#8e3340", "#d9dcd8", "#4f9fb4", "#dd7a3e"], ["#6e3a30", "#254b7e", "#8c6c42", "#245555", "#5c2f46", "#7f88a2", "#37698a", "#85503e"]),
        cos = c(["#8c3812", "#174a80", "#ad7a1c", "#205a4c", "#6d2430", "#b4bab8", "#3a7f92", "#b45d28"], ["#4d2a2a", "#1a365f", "#654e38", "#1a3f44", "#412236", "#5b6480", "#284e6c", "#5f3a34"]);
      o = K.sky(N ? [[0, "#0a1428"], [0.42, "#17294a"], [0.62, "#2f4168"], [0.73, "#6a5a78"], [1, "#6a5a78"]] : [[0, "#bcd9e6"], [0.4, "#d9e9ec"], [0.6, "#f0eee2"], [0.73, "#fbdcb8"], [1, "#fbdcb8"]]);
      if (N) o += K.estrellas(rnd);
      // la tormenta, lejos: la nube, las cortinas de agua y el rayo
      var nu = c(["#8d9fae", "#748898", "#a9b8c3"], ["#26304c", "#1b2440", "#3a4666"]);
      for (i = 0; i < 11; i++) o += p("M" + (6 + i * 11) + " 212l-9 36h7l9-36z", nu[i % 2], 'opacity="' + (0.16 + (i % 3) * 0.1) + '"');
      if (N) o += '<ellipse cx="62" cy="214" rx="60" ry="17" fill="#c9c4ff" opacity=".22"/>';
      [[20, 204, 26, 10, 2], [58, 199, 30, 11, 2], [98, 206, 24, 8, 2], [8, 211, 30, 8, 0], [44, 209, 32, 10, 0], [84, 212, 34, 8, 0], [122, 214, 18, 5, 0], [26, 215, 36, 5, 1], [74, 216, 38, 5, 1]].forEach(function (n) { o += '<ellipse cx="' + n[0] + '" cy="' + n[1] + '" rx="' + n[2] + '" ry="' + n[3] + '" fill="' + nu[n[4]] + '"/>'; });
      o += p("M55 218L46 231h4.5l-4.5 12 11-15h-5l4.5-10z", c("#fff6d2", "#fdf6ff"));
      // la ciudad, del otro lado de la bahía
      o += p("M150 248q60-5 130-3t150-4v12H150z", c("#9db2b4", "#22304c"));
      for (i = 0; i < 30; i++) {
        x = 158 + i * 9.4 + rnd() * 3; var h = 10 + rnd() * 14 + Math.max(0, 1 - Math.abs(x - 318) / 74) * (14 + rnd() * 30), w = 6 + rnd() * 6;
        o += R(f1(x), f1(249 - h), f1(w), f1(h), c(["#a9c0c8", "#96b0bb", "#bccdd1"][i % 3], ["#2a3b5c", "#22314f", "#34466a"][i % 3])) + (i % 5 === 2 ? R(f1(x + w / 2), f1(241 - h), 0.9, 8, c("#96b0bb", "#34466a")) : "") + (N && i % 5 === 2 ? C(f1(x + w / 2), f1(241 - h), 1.1, "#ff7a62") : "");
        for (j = 0; j < h / 4 - 1; j++) if (rnd() > (N ? 0.35 : 0.6)) o += R(f1(x + 1.2 + rnd() * (w - 3.5)), f1(251 - h + j * 4), 1.5, 1.7, N ? (rnd() > 0.25 ? luz : "#a9d8ff") : "#e2ecec");
      }
      // el mar
      o += R(0, 248, 430, 94, c("#4f97ae", "#1a3152")) + R(0, 248, 430, 7, c("#86bac4", "#3b4b70"), 'opacity=".7"') + p("M0 282q70-7 150-2t150 0V342H0z", c("#3a819b", "#142745")) + p("M0 310q90-8 190-3t120-2V342H0z", c("#2c6c88", "#10203a"));
      for (i = 0; i < 40; i++) { y = 252 + Math.pow(rnd(), 1.3) * 82; o += R(f1(rnd() * 300 - 6), f1(y), f1(5 + (y - 250) * 0.24 + rnd() * 9), f1(0.7 + (y - 250) / 90), c("#dff0ee", "#6d8ab4"), 'rx=".7" opacity="' + c(0.5, 0.4) + '"'); }
      // los molinos del mar
      var mol = function (a, b, h, g) {
        var q = p("M" + (a - h * 0.022) + " " + b + "L" + (a - h * 0.012) + " " + (b - h) + "h" + h * 0.024 + "L" + (a + h * 0.022) + " " + b + "z", bla) + R(a - h * 0.05, b - 2, h * 0.1, 3, c("#d79c2a", "#8c6c42")), k, t, r = h * 0.58;
        for (k = 0; k < 3; k++) { t = g + k * 2.0944; q += p("M" + f1(a) + " " + f1(b - h) + "L" + f1(a + Math.cos(t - 0.16) * r * 0.3) + " " + f1(b - h + Math.sin(t - 0.16) * r * 0.3) + "L" + f1(a + Math.cos(t) * r) + " " + f1(b - h + Math.sin(t) * r) + "L" + f1(a + Math.cos(t + 0.03) * r * 0.3) + " " + f1(b - h + Math.sin(t + 0.03) * r * 0.3) + "z", bla); }
        return q + C(a, b - h, h * 0.032, bla) + (N ? C(a, b - h - 1, 1.3, "#ff7a62") + C(a, b - h - 1, 4, "#ff7a62", 'opacity=".25"') : "");
      };
      [[146, 252, 24, 0.3], [124, 253, 29, 1.1], [100, 255, 35, 0.6], [70, 258, 44, 1.7], [34, 263, 56, 0.2]].forEach(function (m) { o += mol(m[0], m[1], m[2], m[3]); });
      // un carguero, lejos, y un velero
      o += '<g transform="translate(92 276)">' + R(-3, 4.5, 62, 1.3, "#0b1a26", 'opacity=".25" rx=".6"') + p("M-4-2H57l-3 7H0z", c("#8e3340", "#5c2f46")) + R(1, -10, 7, 8, bla) + R(2, -8.5, 5, 1.4, N ? luz : osc);
      for (i = 0; i < 21; i++) o += R(10.5 + (i % 7) * 6.2, -4.7 - Math.floor(i / 7) * 2.8, 5.9, 2.5, col[(i * 5 + 2) % 8]);
      o += "</g>";
      // el muelle
      var mu = c("#c9c6bb", "#3c4862"), mus = c("#9a978d", "#28324a");
      o += p("M300 342L322 252H430V342z", mu) + p("M300 342L322 252h-4L290 330V342z", mus) + p("M316 342L333 256h3L324 342zM392 342L383 256h3L402 342z", c("#8b887f", "#222b42")) + p("M352 342l2-86h2l4 86z", c("#e5bd52", "#8c7448"));
      for (i = 0; i < 5; i++) o += R(296 - 0.5 + i * 4.6, 322 - i * 15, 3.6, 7 - i, osc, 'rx="1.5"');

      // una grúa pórtico de perfil: patas, pluma sobre el barco, tirantes, cabina
      var grua = function (a, b, s, f, g, alza) {
        var q = '<g transform="translate(' + a + " " + b + ") scale(" + s + ')">', z = alza ? "M-2-116L-46-214" : "M-2-116H-162";
        q += L("M34 0V-116M48 0V-112", g, 4.5) + L("M34-44L48-20M34-76L48-52", g, 1.8) + L("M0 0V-116", f, 5.5) + L("M0-46H42M0-116H78", f, 5.5) + L("M0-46L36-112M36-46L0-112", f, 2.2) + L("M6-116L22-164L36-116M22-164L30-116", f, 3.6) + L(z, f, 5) + L(z.replace(/-116/g, "-110.5"), g, 1.6);
        q += alza ? L("M22-164L-30-178M22-164L72-116", g, 1.4) : L("M22-164L-146-117M22-164L-74-117M22-164L72-116", g, 1.4);
        if (!alza) { for (var k = 0, d = ""; k < 11; k++) d += "M" + (-10 - k * 14) + "-116l-7 5.5-7-5.5"; q += L(d, g, 0.9); }
        q += R(48, -132, 26, 15, c("#e9ecea", "#8f9ab4")) + R(66, -132, 8, 15, c("#c3cac9", "#66728f")) + L("M52-127h8M52-123h8", g, 1) + R(-7, -7, 14, 7, osc, 'rx="2"') + R(34, -7, 16, 7, osc, 'rx="2"');
        return q + C(22, -166, 2, c("#b04a1c", "#ff7a62")) + (N ? C(22, -166, 6, "#ff7a62", 'opacity=".25"') : "") + "</g>";
      };
      o += grua(392, 262, 0.62, c("#d9774a", "#8a4c40"), c("#a8502a", "#5f3436"), 1);
      // las pilas del fondo del muelle
      var pila = function (a, b, w, h, n, m, e) { for (var q = "", k, t, u; n; n--) { u = Math.ceil(m * (0.55 + rnd() * 0.45)); for (k = 0; k < u; k++) { t = Math.floor(rnd() * 8); q += R(f1(a), f1(b - (k + 1) * h), w, h - 0.4, col[t]) + R(f1(a), f1(b - 1.3 - k * h), w, 0.9, cos[t]); for (var v = 1; v < e; v++) q += R(f1(a + v * w / e), f1(b - (k + 1) * h + 1), 0.7, h - 2.4, cos[t]); } a += w + 1; } return q; };
      o += pila(338, 274, 17, 6.4, 5, 5, 6);

      // el barco, de proa: el puente asoma arriba de los contenedores
      o += '<g transform="translate(236 332) scale(.94) translate(-236 -332)">' + '<ellipse cx="236" cy="326" rx="62" ry="6" fill="#0b1a26" opacity=".3"/>';
      o += R(205, 199, 62, 14, bla) + R(190, 203, 92, 4, bla) + R(190, 206, 92, 1.5, c("#b9c2c4", "#6b7794")) + R(208, 201.5, 56, 3.4, N ? luz : "#33505f") + R(234.5, 187, 3, 12, bla) + L("M228 191h16M231 187.5h10", bla, 1.3) + C(191, 202, 1.4, c("#b04a1c", "#ff6a5a")) + C(281, 202, 1.4, c("#2c7564", "#6affb0"));
      for (i = 0; i < 11; i++) for (j = 0; j < 8 - (i % 4 === 1 ? 1 : 0) - (i === 9 ? 2 : 0); j++) { var t = Math.floor(rnd() * 8); x = 189.5 + i * 8.5; y = 259 - j * 6.6; o += R(x, f1(y), 8, 6.2, col[t]) + R(x, f1(y + 5.2), 8, 1, cos[t]) + R(x + 3.8, f1(y + 0.8), 0.6, 4.4, cos[t]); }
      o += L("M186 266V212M286 266V212M217 266V226M255 266V226", c("#8a9698", "#4a5672"), 1.3) + p("M182 264q54 7 108 0l-4 30q-4 22-18 32h-64q-14-10-18-32z", c("#1f5688", "#1c3d68")) + p("M236 268q30 0 54-4l-4 30q-4 22-18 32h-32z", c("#174470", "#142d50")) + p("M182 264q54 7 108 0l-.8 4q-53 7-106.4 0z", c("#f4f2ea", "#a4afc8"));
      o += p("M236 269q-5 34-19 57h38q-14-23-19-57z", c("#2a68a0", "#26497a"), 'opacity=".55"') + p("M193 314q4 8 11 12h64q7-4 11-12-43 6-86 0z", c("#a83a2c", "#6a2f38")) + p("M232 326q-2-10 4-14 6 4 4 14z", c("#8c2c22", "#522430")) + L("M236 270V314", c("#12385c", "#0f2340"), 1) + C(208, 280, 2.2, osc) + C(264, 280, 2.2, osc) + L("M208 281v5M264 281v5M206 286.5q2 2 4 0M262 286.5q2 2 4 0", c("#dfe3e0", "#8592ae"), 1.2);
      o += L("M202 326q16 5 34 4t34-4M196 331q20 4 40 3t40-3", c("#eef6f4", "#8aa4c8"), 1.4, 'opacity=".75"') + L("M285 274L306 318M288 268L318 288", c("#e9e2cf", "#8f93a6"), 0.9);
      if (N) for (i = 0; i < 5; i++) o += R(226 - i * 3, 330 + i * 2.2, 20 + i * 6, 0.9, luz, 'opacity=".35" rx=".5"');

      o += "</g>";
      // la grúa grande, que está bajando una caja
      o += grua(330, 320, 1.03, c("#2f6fb2", "#345a90"), c("#1c4a80", "#223d68"), 0) + '<g transform="translate(60 11)">' + L("M240 196V213M254 196V213", osc, 0.8) + R(236, 190, 22, 5, c("#1c4a80", "#223d68")) + R(252, 195, 7, 6, N ? luz : "#dbe9ee", 'stroke="' + osc + '" stroke-width=".8"') + R(234, 213, 26, 2.4, c("#e5bd52", "#a88a52")) + R(234, 215.5, 26, 9, col[7]) + R(234, 223, 26, 1.5, cos[7]);
      for (i = 1; i < 8; i++) o += R(234 + i * 3.25, 216.5, 0.8, 6.4, cos[7]);
      o += "</g>";
      if (N) o += [[262, 205], [345, 206], [366, 206], [200, 205]].map(function (k) { return C(k[0], k[1], 1.7, "#fff6d8") + C(k[0], k[1], 6, luz, 'opacity=".3"'); }).join("");
      // el camión con su caja, y las pilas de adelante
      o += '<g transform="translate(339 322)">' + R(-1, 1, 54, 2, "#0b1a26", 'opacity=".25" rx="1"') + R(0, -5, 42, 2.4, osc) + R(0, -17, 37, 12, col[1]) + R(0, -6.3, 37, 1.3, cos[1]);
      for (i = 1; i < 10; i++) o += R(i * 3.7, -15.8, 0.9, 9, cos[1]);
      o += p("M39-3V-16h7l5 6.5V-3z", c("#fbfaf5", "#a9b4cc")) + p("M44-14.5h2l3.6 5H44z", N ? luz : "#4b6b7a") + [6, 12, 33, 46].map(function (k) { return C(k, -1.5, 3, "#14181f") + C(k, -1.5, 1.2, "#9aa4ae"); }).join("") + (N ? p("M51-6l20-3v10z", luz, 'opacity=".3"') : "") + "</g>";
      o += pila(402, 318, 30, 9.5, 1, 6, 9);
      // la gente del muelle, con chaleco y casco
      var per = function (a, b, s, f, h, l) { return '<g transform="translate(' + a + " " + b + ") scale(" + s + ')"><ellipse cx="1" cy="0" rx="5" ry="1.2" fill="#0b1420" opacity=".3"/>' + R(-2.7, -9, 2.3, 9, c("#33445a", "#1a2438")) + R(0.5, -9, 2.3, 9, c("#33445a", "#1a2438")) + R(-3.3, -16.5, 6.6, 8, f, 'rx="1.6"') + R(-3.3, -12.3, 6.6, 1.4, c("#fffbe0", "#f6f2d0")) + L(l, f, 2) + C(0, -18.8, 2.5, c("#b98462", "#7a5f64")) + p("M-3.3-19q0-3.7 3.3-3.7t3.3 3.7z", h) + "</g>"; };
      var ch = c("#f08a24", "#c9743a"), cv = c("#c9d83a", "#a3ae48");
      o += per(311, 331, 1.05, ch, c("#fffdf5", "#d3d8e6"), "M2-14l5-5M-2-14l-4 5") + per(323, 334, 1.05, cv, c("#1f5fa0", "#3f6ca6"), "M2-14l4 2M-2-14l3 4") + R(326.5, 320.5, 3.5, 5, c("#22303a", "#9fd4ff")) + per(396, 331, 1, cv, c("#d79c2a", "#b08a4c"), "M2-14l4 5M-2-14l-4 5") + per(307, 306, 0.66, ch, c("#d79c2a", "#b08a4c"), "M-2-14l-5 3M2-14l3 5");
      if (!N) [[168, 222, 0.9], [150, 212, 0.65], [158, 232, 0.6]].forEach(function (g) { o += K.pajaro(g[0], g[1], g[2], "#5b7480"); });
      return o;
    },
    nodo: function (K, k, st) {
      // el pin: la gota, su borde y la sombra en el suelo
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, e = s / 66, f = ya ? "#2c7564" : ac ? "#c9521c" : "#ffffff", b = ya ? "#1a4d41" : ac ? "#7e3110" : "#1f5fa0",
        g = "M0 31Q-4 23-14 16.5A24.5 24.5 0 1 1 14 16.5Q4 23 0 31z", o = '<g transform="scale(' + e.toFixed(3) + ')">';
      o += K.p(g, "#0b1420", 'opacity=".25" transform="translate(1.5 1.5)"') + K.p(g, f, 'stroke="' + b + '" stroke-width="2.8" stroke-linejoin="round"') + K.p("M-19-10A20 20 0 0 1-5-23", "none", 'stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity="' + (st ? 0.5 : 0) + '"') +
        K.C(0, -4, 17, ya ? "#1f5a4c" : ac ? "#fffaf0" : "#dcebf3") + "</g>";
      return { s: s, svg: o, color: ya ? "#effaf2" : ac ? "#a8400f" : "#174a80", ico: ac ? 35 : 25, dy: -4 * e };
    },
    via: function (K, V, N) {
      var at = V.at, J = V.linea, rnd = K.azar(1956), s, u, k = 0, t, q, a, b, m, ca = N ? [["#7c3f2e", "#5a2d24"], ["#2a5288", "#1d3b66"], ["#94733f", "#6c5330"], ["#28605a", "#1b4543"], ["#7f889e", "#5d667c"]] : [["#b9521f", "#8f3c13"], ["#2a69aa", "#1a4f86"], ["#dba433", "#b08020"], ["#318070", "#215d50"], ["#dfe2dd", "#b3b9b5"]],
        o = V.trazo(N ? "#0e1622" : "#3a444c", V.hw * 2 + 5);
      // cada caja sigue la curva: el techo, los nervios de la chapa y los cuatro dados
      for (s = 2; s < V.len - 8; s += 47, k++) {
        do { u = Math.floor(rnd() * 5); } while (u === t); t = u;
        m = Math.min(44.5, V.len - s); a = []; b = [];
        for (q = 0; q <= 6; q++) { a.push(at(s + m * q / 6, -18.5)); b.unshift(at(s + m * q / 6, 18.5)); }
        o += '<path d="M' + J(a.concat(b)) + 'z" fill="' + ca[t][0] + '" stroke="' + ca[t][1] + '" stroke-width="1.6"/>';
        for (a = "", q = 6; q < m - 4; q += 4.2) a += "M" + J([at(s + q, -14), at(s + q, 14)]);
        o += '<path d="' + a + '" stroke="' + ca[t][1] + '" stroke-width="1.5" stroke-linecap="round" opacity=".75"/>';
        for (a = [], q = 0; q <= 6; q++) a.push(at(s + 2 + (m - 4) * q / 6, -16.2));
        o += '<path d="M' + J(a) + '" stroke="#fff" stroke-width="1.1" fill="none" opacity="' + (N ? 0.18 : 0.4) + '"/>';
        [[2.5, -16], [2.5, 16], [m - 2.5, -16], [m - 2.5, 16]].forEach(function (v) { v = at(s + v[0], v[1]); o += K.C(v[0].toFixed(1), v[1].toFixed(1), 2, N ? "#0e1622" : "#2c3a44"); });
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
