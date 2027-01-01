/*
 * Paisaje 12, los Andes: el cerro de Potosí al atardecer de los hornos.
 * Arriba, la montaña roja con las huayras prendidas en la ladera; en el
 * medio, la ciudad con sus torres y la laguna que movía los molinos;
 * adelante, una recua de llamas que baja cargada.  El camino es una faja
 * tejida y cada paso, una cruz escalonada.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[12] = {
    borde: "M0 0H430V328q-58-9-118 3t-120 3-106-5T0 333z",
    desde: 0.4,
    franja: 182,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1545), luz = "#ffcf72", i, o, x, y,
        c = function (d, n) { return N ? n : d; };
      o = K.sky(N ? [[0, "#10142c"], [0.45, "#232a50"], [0.75, "#51406a"], [1, "#84566c"]] : [[0, "#b9dbe8"], [0.38, "#e6ebe2"], [0.66, "#fbe3c2"], [1, "#f3bd94"]]);
      if (N) o += K.estrellas(rnd) + C(66, 196, 12, "#fdf1cf");
      else o += C(70, 206, 32, "#fff3d0", 'opacity=".45"') + C(70, 206, 18, "#fff8e2");
      // nubes largas de altura
      if (!N) [[150, 186, 60], [32, 232, 46], [212, 206, 40]].forEach(function (n) { o += '<rect x="' + n[0] + '" y="' + n[1] + '" width="' + n[2] + '" height="4" rx="2" fill="#fff" opacity=".6"/>'; });
      // la cordillera de atrás, con nieve
      var m1 = c("#a99bb8", "#363a66"), nv = c("#fdfbf6", "#b9c1e0");
      o += p("M0 262L26 232 44 240 74 214 96 236 122 222 150 246 190 226 222 250 250 240V280H0z", m1);
      o += p("M74 214L62 224 70 223 76 229 82 222 88 227zM26 232L18 240 26 239 31 243 36 237zM122 222L112 230 121 229 127 234 133 229zM190 226L179 235 188 234 194 239 201 234z", nv);
      o += '<g transform="translate(38 6)">';
      // el cerro: el cono rojo, con su cara de luz y su cara de sombra
      o += p("M160 292L214 236 246 196 280 152Q300 128 312 126T346 156L384 206 416 246 440 268V300H160z", c("#b8553a", "#5d3a55"));
      o += p("M312 126Q324 128 346 156L384 206 416 246 440 268V300H332Q346 262 334 230T318 170z", c("#8f3c2f", "#3f2b4a"));
      o += p("M280 152Q300 128 312 126L304 160 292 178 286 210 262 232 268 196z", c("#d9805a", "#7c4c62"));
      // las vetas y los senderos en zigzag
      o += p("M236 262Q276 250 300 238T330 214 300 198 320 180 306 164", "none", 'stroke="' + c("#e7b58c", "#9a6c78") + '" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="5 3"');
      o += p("M352 262Q372 246 362 226T346 196", "none", 'stroke="' + c("#c98562", "#6f4a62") + '" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="4 3"');
      [[252, 214], [282, 196], [300, 226], [330, 190], [268, 244], [350, 236], [374, 232]].forEach(function (b, k) { o += p("M" + (b[0] - 3.6) + " " + b[1] + "v-4a3.600 3.600 0 0 1 7.200 0v4z", c("#3d1d1c", k % 2 ? luz : "#1c1228")) + R(b[0] - 5, b[1], 10, 1.4, c("#7a4632", "#54384f")); });
      // las huayras: hornitos en la ladera, prendidos por el viento
      for (i = 0; i < 20; i++) {
        x = 220 + rnd() * 176; y = 250 - Math.max(0, 1 - Math.abs(x - 312) / 104) * (26 + rnd() * 74) + rnd() * 10;
        o += p("M" + (x - 2).toFixed(1) + " " + y.toFixed(1) + "l.8-5h2.400l.8 5z", c("#6b3526", "#2b1c30"));
        o += C((x + 0.1).toFixed(1), (y - 5.6).toFixed(1), N ? 5.5 : 2.6, c("#ffb04a", luz), 'opacity="' + c(0.55, 0.28) + '"') + C((x + 0.1).toFixed(1), (y - 5.6).toFixed(1), 1.4, c("#ff8a2a", "#fff0c4"));
        if (i % 3 === 0) o += p("M" + x.toFixed(1) + " " + (y - 7).toFixed(1) + "q-3-8 4-13t8-12", "none", 'stroke="' + c("#8a7a78", "#8c86a8") + '" stroke-width="1.800" stroke-linecap="round" opacity=".35"');
      }
      o += "</g>";
      // la falda y el cerro chico
      o += p("M176 300Q206 262 236 262T300 286L430 272V310H150z", c("#a8603f", "#4b344f"));
      o += p("M0 262Q60 250 128 262T240 272 430 268V342H0z", c("#c08e5e", "#433650"));
      // la laguna y su dique
      o += p("M14 276Q48 266 92 270T118 282 70 292 14 288z", c("#4f9db2", "#2c4a78")) + p("M24 276Q54 270 88 273", "none", 'stroke="#fff" stroke-width="1.400" opacity="' + c(0.6, 0.25) + '"') + p("M96 269Q124 274 120 286L112 291Q116 280 92 273z", c("#9c7a62", "#544463"));
      // la ciudad
      var casa = function (a, b, w, h, f) {
        return R(a, b - h, w, h, f) + R(a, b - h, w * 0.28, h, "#000", 'opacity=".12"') + p("M" + (a - 2) + " " + (b - h + 1) + "l3-5.500h" + (w - 2) + "l3 5.500z", c("#a8472c", "#5c3346")) + R(a + w * 0.42, b - 5.5, 3, 5.5, c("#4c2c20", "#241a30")) + (w > 13 ? R(a + w * 0.72, b - h + 3, 2.6, 2.8, c("#4c2c20", luz)) : "");
      };
      var torre = function (a, b, h) {
        return R(a, b - h, 9, h, c("#f6e6c8", "#8a7a92")) + R(a + 6, b - h, 3, h, c("#d3b78c", "#5d5272")) + R(a - 1, b - h, 11, 1.6, c("#c9a26c", "#6b5c7c")) + p("M" + (a + 2.5) + " " + (b - h + 8) + "v-3a2 2 0 0 1 4 0v3z", c("#4c2c20", luz)) + p("M" + (a - 0.5) + " " + (b - h) + "q5-10 10 0z", c("#a8472c", "#5c3346")) + p("M" + (a + 4.5) + " " + (b - h - 5) + "v-5m-1.800 1.800h3.600", "none", 'stroke="' + c("#4c2c20", "#d8c8e0") + '" stroke-width="1"');
      };
      var t = ["#f2dcb4", "#e8c08c", "#fbeed2", "#d9a878"], tn = ["#7b6a84", "#6b5a78", "#8a7990", "#5f506e"];
      for (i = 0; i < 15; i++) o += casa(118 + i * 13 + rnd() * 4, 288 - (i % 3) * 3 - 4, 11 + rnd() * 5, 9 + rnd() * 4, c(t[i % 4], tn[i % 4]));
      o += torre(168, 290, 27) + torre(190, 290, 27) + R(176, 272, 15, 18, c("#f6e6c8", "#8a7a92")) + p("M181 290v-7a2.700 2.700 0 0 1 5.400 0v7z", c("#4c2c20", luz)) + torre(256, 292, 31) + torre(296, 290, 23);
      for (i = 0; i < 14; i++) o += casa(106 + i * 15.5 + rnd() * 5, 300 - (i % 2) * 2, 12 + rnd() * 6, 9 + rnd() * 5, c(t[(i + 1) % 4], tn[(i + 1) % 4]));
      // la puna de adelante: pajonal y camino
      o += p("M0 300Q80 290 190 303T430 296V342H0z", c("#d8b06c", "#5a4a5e")) + p("M0 322Q90 306 210 312T430 304V315Q300 318 200 324T0 340z", c("#eed3a0", "#7b687a"));
      for (i = 0; i < 46; i++) { x = (rnd() * 430).toFixed(0); y = (i % 2 ? 303 + rnd() * 7 : 326 + rnd() * 13).toFixed(0); o += p("M" + x + " " + y + "l-2.500-6M" + x + " " + y + "l0-7.500M" + x + " " + y + "l2.500-6", "none", 'stroke="' + c(i % 3 ? "#a88338" : "#c79c4a", i % 3 ? "#3f3446" : "#786678") + '" stroke-width="1.300" stroke-linecap="round"'); }
      // las llamas cargadas
      var llama = function (a, b, s, f, g, m) {
        return '<g transform="translate(' + a + " " + b + ") scale(" + s + ')"><ellipse cx="1" cy="0" rx="17" ry="2.400" fill="#2a1a10" opacity=".22"/>' +
          p("M-11-13l-1 13h3l1.500-11zM-6-12l.5 12h3l0-11zM6-12l-.5 12h3l1-11zM10-13l1.500 13h3L13-14z", g) + p("M-15-16Q-16-25-8-25H8Q14-26 15-33L16-41Q17-46 21-46L28-43.500Q29-41 26-40L22.500-39.500 21-24Q19-12 10-12H-9Q-14-12-15-16z", f) +
          p("M17.500-45l-1-6 3.500 4zM21-46l.5-6 2.500 5.500z", f) + p("M-15-20q-5 1-5 6 3-1 5-3z", f) + C(23.5, -43, 0.9, "#1c1210") +
          p("M-10-27H7q3 1 2 5L6-14H-9l-3-8q-1-4 2-5z", m) + p("M-10.500-22H8M-10-18H7", "none", 'stroke="#fff" stroke-opacity=".5" stroke-width="1.200"') + p("M16-37l-2 9", "none", 'stroke="' + m + '" stroke-width="2"') + "</g>";
      };
      o += llama(70, 331, 0.92, c("#fbf3e2", "#a79bb0"), c("#d9c7a6", "#7b6f88"), c("#a32a4c", "#84385a")) + llama(124, 327, 0.86, c("#9c6a44", "#5f4a5c"), c("#76492c", "#463548"), c("#23677c", "#355a78")) + llama(174, 325, 0.8, c("#f3e0bd", "#96889e"), c("#cdb186", "#6d607a"), c("#d99a24", "#98734a"));
      // quien las lleva, con poncho y vara
      o += '<g transform="translate(30 334)"><ellipse cx="0" cy="0" rx="8" ry="1.800" fill="#2a1a10" opacity=".22"/>' + R(-3.5, -7, 2.6, 7, c("#4a2b20", "#221a2c")) + R(1, -7, 2.6, 7, c("#4a2b20", "#221a2c")) + p("M-8-7L-4-24q4-3 8 0L9-7z", c("#a32a4c", "#7d2f52")) + p("M-6.500-12L7.500-12M-5.500-16.500H6.300", "none", 'stroke="' + c("#f0b84a", "#b08c4a") + '" stroke-width="1.700"') + C(0, -28, 3.7, c("#9a6040", "#5d3f42")) + p("M-7-29.500h14q-2-6-7-6.500t-7 6.500z", c("#3d2418", "#1f1828")) + p("M10-26L13 0", "none", 'stroke="' + c("#6b4a2c", "#3b3146") + '" stroke-width="1.700" stroke-linecap="round"') + "</g>";
      return o;
    },
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2 - 2, cer = "#a32a4c", oro = "#e6a732", osc = "#3c1526";
      var cruz = function (e, f, x) {
        var a = h - e, b = h * 0.74 - e, d = h * 0.46 - e * 0.5, q = "M" + -d + " " + -a;
        [[d, -a], [d, -b], [b, -b], [b, -d], [a, -d], [a, d], [b, d], [b, b], [d, b], [d, a], [-d, a], [-d, b], [-b, b], [-b, d], [-a, d], [-a, -d], [-b, -d], [-b, -b], [-d, -b]].forEach(function (v) { q += "L" + v[0].toFixed(1) + " " + v[1].toFixed(1); });
        return K.p(q + "z", f, 'stroke-linejoin="round" ' + (x || ""));
      };
      var o = '<g transform="translate(0 4)" opacity=".26">' + cruz(-1.5, "#1c0f06") + "</g>" + cruz(0, ya ? cer : osc, 'stroke="' + (ya ? cer : osc) + '" stroke-width="3"') + cruz(3.5, ya ? "#c9476a" : ac ? oro : "#23677c") + cruz(7, ya ? cer : ac ? "#fff3d6" : "#fff8ec");
      return { s: s, svg: o, color: ya ? "#ffe9c4" : ac ? cer : "#23677c", ico: ac ? 38 : 26, dy: 0 };
    },
    via: function (K, V, N) {
      var a = N ? "#7d2f52" : "#a32a4c", b = N ? "#b08438" : "#e0a02e", t = N ? "#2f5a70" : "#23677c", cr = N ? "#b9a894" : "#f8ecd6", s, i, q,
        o = V.trazo(N ? "#2a1422" : "#4c1428", V.hw * 2 + 4) + V.trazo(a, V.hw * 2), P = 26;
      o += V.trazo(b, V.hw * 2 - 6) + V.trazo(a, V.hw * 2 - 10);
      for (s = 0, i = 0; s < V.len - P; s += P, i++) {
        q = [V.at(s + 2, 0), V.at(s + P / 2, -10.5), V.at(s + P - 2, 0), V.at(s + P / 2, 10.5)];
        o += '<path d="M' + V.linea(q) + 'z" fill="' + (i % 2 ? t : b) + '"/>';
        q = [V.at(s + 7, 0), V.at(s + P / 2, -5.5), V.at(s + P - 7, 0), V.at(s + P / 2, 5.5)];
        o += '<path d="M' + V.linea(q) + 'z" fill="' + cr + '"/>';
        q = [V.at(s + P / 2, -2.2), V.at(s + P / 2, 2.2)];
        o += '<path d="M' + V.linea(q) + '" stroke="' + a + '" stroke-width="3.400"/>';
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
