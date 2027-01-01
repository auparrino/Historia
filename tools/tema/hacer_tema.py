# -*- coding: utf-8 -*-
"""Arma docs/lang/es/theme.css: los colores y la letra de cada paisaje.

Cada época (temario.ERAS) se define con pocos colores; los demás salen de
ahí, y el contraste se corrige solo hasta cumplir 4,5:1 (texto) contra el
fondo.  Los nombres de los tokens son los del motor de Ágora.

  python3 tools/tema/hacer_tema.py
"""
import colorsys
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, "tools", "curso"))
import temario  # noqa: E402

SERIF = {
    "georgia": '"Georgia", "Times New Roman", serif',
    "palatino": '"Palatino Linotype", "Book Antiqua", Palatino, "Georgia", serif',
    "optima": '"Optima", "Candara", "Palatino Linotype", "Georgia", serif',
    "garamond": '"EB Garamond", "Garamond", "Hoefler Text", "Georgia", serif',
    "didot": '"Didot", "Bodoni MT", "Hoefler Text", "Georgia", serif',
    "rockwell": '"Rockwell", "Century Schoolbook", "Georgia", serif',
    "gill": '"Gill Sans", "Trebuchet MS", "Candara", sans-serif',
    "palo": '"Helvetica Neue", "Arial", system-ui, sans-serif',
    "sistema": 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
}
# id: letra, acento, verde, oro, enlace, cielo, fondo, y el filete (dos o tres colores y su dibujo)
TEMA = {
    "archivo": ("garamond", "#8a4b2a", "#55703c", "#c49a3a", "#2c5a78", "#e9dfcd", "#f6f0e4", ("rayas", "#8a4b2a", "#c49a3a", "#f6f0e4")),
    "sabana": ("gill", "#b4562a", "#6a7a35", "#d9a032", "#3b6672", "#f5dfb8", "#f8f0e0", ("dientes", "#b4562a", "#3a2418")),
    "rios": ("georgia", "#a8632b", "#4f7a4a", "#d2a23c", "#1f6378", "#e8dcbc", "#f6efdf", ("cuña", "#a8632b", "#4a2f18")),
    "volcanes": ("gill", "#b3372c", "#2f7a5a", "#dca12e", "#1c6b78", "#dfe6cf", "#f4f1e4", ("escalones", "#b3372c", "#2f7a5a", "#dca12e")),
    "mar": ("georgia", "#a8502e", "#62783a", "#c8962e", "#1d5a86", "#d6e6ea", "#f4f1e8", ("ondas", "#1d5a86", "#f4f1e8")),
    "roma": ("optima", "#8c2f3a", "#5e7344", "#b88a34", "#3a5a78", "#eee0cc", "#f7f0e6", ("rayas", "#8c2f3a", "#b88a34", "#f7f0e6")),
    "monzon": ("palatino", "#b8481f", "#2f7a52", "#e0a02a", "#1d5f86", "#f6e2bf", "#faf1e0", ("petalos", "#b8481f", "#e0a02a")),
    "seda": ("palatino", "#ab2f2a", "#4b7560", "#c2973f", "#2d5570", "#e5e8de", "#f6f4ec", ("nubes", "#ab2f2a", "#f6f4ec")),
    "cupulas": ("palatino", "#146a78", "#4a7a4a", "#d0a038", "#24528c", "#dcebe6", "#f3f3e9", ("rombos", "#146a78", "#d0a038")),
    "castillo": ("palatino", "#8f3327", "#4e7040", "#c19a3c", "#34558a", "#e6e2cf", "#f5f0e2", ("almenas", "#4c5560", "#f5f0e2")),
    "sahel": ("gill", "#a4451f", "#5d7a35", "#dca233", "#27507c", "#f6e0ba", "#f9f0df", ("bogolan", "#3a2417", "#f0d9ad")),
    "andes": ("gill", "#a32a4c", "#4f7a38", "#d99a24", "#23677c", "#dfe6ea", "#f6f0e6", ("faja", "#a32a4c", "#d99a24", "#23677c")),
    "canoas": ("gill", "#b0503a", "#2e7a62", "#dda53a", "#0f6482", "#d3ebec", "#f2f4ea", ("ondas", "#0f6482", "#f2f4ea")),
    "galeon": ("garamond", "#8f3a28", "#4f7348", "#c79634", "#1f4f76", "#dde6e6", "#f5f0e4", ("sogas", "#7a5230", "#e6d0a2")),
    "plaza": ("didot", "#7d2440", "#4c7258", "#c09a44", "#244f7c", "#ebe6ec", "#f7f3ee", ("rayas", "#244f7c", "#f7f3ee", "#a8323a")),
    "vapor": ("rockwell", "#86412a", "#4a6b55", "#b98c34", "#2e5468", "#dfdcd4", "#f1eee6", ("via", "#3a3632", "#b98c34")),
    "pampa": ("georgia", "#9a4a22", "#5a7832", "#d8a83a", "#2b6a92", "#dbe9ef", "#f6f2e4", ("guarda", "#9a4a22", "#f6f2e4")),
    "alambre": ("palo", "#7a3b34", "#56684e", "#a88a48", "#3e5668", "#dddbd6", "#f0eeea", ("alambre", "#4a4a48", "#f0eeea")),
    "bloques": ("palo", "#b2352a", "#3c7056", "#d3a02c", "#1f5688", "#dfe5e8", "#f3f2ee", ("ladrillos", "#b2352a", "#f3f2ee")),
    "avenida": ("rockwell", "#a13c5c", "#3f7350", "#d6a034", "#2a6aa0", "#e6e4f0", "#f6f3ee", ("baldosas", "#2a6aa0", "#f6f3ee")),
    "puerto": ("sistema", "#b04a1c", "#2c7564", "#d79c2a", "#1f5fa0", "#d9e8ee", "#f2f5f3", ("cajas", "#b04a1c", "#1f5fa0", "#d79c2a", "#2c7564")),
}


def rgb(h):
    return tuple(int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))


def hexa(c):
    return "#%02x%02x%02x" % tuple(max(0, min(255, round(v * 255))) for v in c)


def mezcla(a, b, t):
    """a con t de b"""
    return hexa([x + (y - x) * t for x, y in zip(rgb(a), rgb(b))])


def lum(h):
    r = [v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4 for v in rgb(h)]
    return 0.2126 * r[0] + 0.7152 * r[1] + 0.0722 * r[2]


def contraste(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True)
    return (x + 0.05) / (y + 0.05)


def hasta(c, fondo, minimo, hacia):
    """c, llevado hacia «hacia» hasta que contraste lo suficiente con el fondo."""
    for i in range(41):
        m = mezcla(c, hacia, i / 40)
        if contraste(m, fondo) >= minimo:
            return m
    return hacia


def claro_de_noche(c):
    """El mismo tono, claro y algo menos saturado, para el fondo oscuro."""
    h, l, s = colorsys.rgb_to_hls(*rgb(c))
    return hexa(colorsys.hls_to_rgb(h, max(l, 0.66), min(s, 0.72)))


def filete(d):
    def svg(w, h, cuerpo):
        x = "<svg xmlns='http://www.w3.org/2000/svg' width='%d' height='%d' viewBox='0 0 %d %d'>%s</svg>" % (w, h, w, h, cuerpo)
        x = x.replace("%", "%25").replace("#", "%23").replace("<", "%3C").replace(">", "%3E")
        return 'url("data:image/svg+xml,%s") repeat-x 0 0 / %dpx 100%%' % (x, w)
    k, c = d[0], d[1:]
    fondo = lambda w, f: "<rect width='%d' height='12' fill='%s'/>" % (w, f)  # noqa: E731
    if k == "rayas":
        return "repeating-linear-gradient(90deg, %s 0 14px, %s 14px 17px, %s 17px 21px, %s 21px 24px)" % (c[0], c[2], c[1], c[2])
    if k == "faja":
        return "repeating-linear-gradient(135deg, %s 0 8px, %s 8px 12px, %s 12px 20px, #f6f0e6 20px 23px)" % c
    if k == "cajas":
        return "repeating-linear-gradient(90deg, %s 0 22px, #16222c 22px 24px, %s 24px 46px, #16222c 46px 48px, %s 48px 70px, #16222c 70px 72px, %s 72px 94px, #16222c 94px 96px)" % c
    dib = {
        "dientes": (16, fondo(16, c[0]) + "<path d='M0 12L8 0 16 12z' fill='%s'/>" % c[1]),
        "cuña": (22, fondo(22, c[0]) + "<path d='M2 2h6l-3 4zM5 5v6M12 3l6 3-6 3zM17 6h4' fill='%s' stroke='%s' stroke-width='1.2'/>" % (c[1], c[1])),
        "escalones": (24, fondo(24, c[0]) + "<path d='M0 12V8h4V4h4V0h8v4h4v4h4v4z' fill='%s'/><rect x='10' y='6' width='4' height='6' fill='%s'/>" % (c[1], c[-1])),
        "ondas": (24, fondo(24, c[0]) + "<path d='M0 8q6-8 12 0t12 0' fill='none' stroke='%s' stroke-width='2.4'/>" % c[1]),
        "petalos": (20, fondo(20, c[0]) + "<path d='M10 1q5 5 0 10-5-5 0-10zM0 1q5 5 0 10M20 1q-5 5 0 10' fill='%s'/>" % c[1]),
        "nubes": (28, fondo(28, c[0]) + "<path d='M2 9h9a4 4 0 1 0-4-4M16 9h9a4 4 0 1 0-4-4' fill='none' stroke='%s' stroke-width='1.8'/>" % c[1]),
        "rombos": (18, fondo(18, c[0]) + "<path d='M9 0l6 6-6 6-6-6z' fill='%s'/><circle cx='0' cy='6' r='2' fill='%s'/><circle cx='18' cy='6' r='2' fill='%s'/>" % (c[1], c[1], c[1])),
        "almenas": (20, fondo(20, c[1]) + "<path d='M0 12V2h10v5h10v5z' fill='%s'/>" % c[0]),
        "bogolan": (30, fondo(30, c[0]) + "<path d='M3 10L9 2l6 8M20 2v8M24 2v8M28 2v8' fill='none' stroke='%s' stroke-width='2'/>" % c[1]),
        "sogas": (14, fondo(14, c[0]) + "<path d='M-4 12Q2 0 10 0M3 12Q9 0 17 0' fill='none' stroke='%s' stroke-width='2.4'/>" % c[1]),
        "via": (16, fondo(16, c[0]) + "<path d='M4 0v12' stroke='#8a6a48' stroke-width='4'/><path d='M0 3h16M0 9h16' stroke='%s' stroke-width='1.6'/>" % c[1]),
        "guarda": (24, fondo(24, c[0]) + "<path d='M0 6h4V2h6v4h4v4h6V6h4' fill='none' stroke='%s' stroke-width='2.2'/>" % c[1]),
        "alambre": (36, fondo(36, c[1]) + "<path d='M0 6h36M10 2l6 8M16 2l-6 8' stroke='%s' stroke-width='1.6'/>" % c[0]),
        "ladrillos": (24, fondo(24, c[0]) + "<path d='M0 6h24M6 0v6M18 6v6' stroke='%s' stroke-width='1.6'/>" % c[1]),
        "baldosas": (12, fondo(12, c[0]) + "<path d='M0 0h6v6H0zM6 6h6v6H6z' fill='%s'/>" % c[1]),
    }[k]
    return svg(dib[0], 12, dib[1])


def dia(t):
    letra, ac, ve, oro, mar, cielo, fondo, fil = t
    tinta = mezcla("#191512", ac, 0.08)
    papel = mezcla(fondo, "#ffffff", 0.62)
    boton = hasta(mezcla(ac, "#000000", 0.05), "#ffffff", 5.2, "#000000")
    escuro = hasta(mezcla(ac, "#000000", 0.18), fondo, 5.2, "#000000")
    return {
        "serif": SERIF[letra], "coral": ac, "coral-escuro": escuro, "coral-claro": mezcla(ac, "#ffffff", 0.32),
        "boton": boton, "boton-hover": mezcla(boton, "#000000", 0.18), "boton-tinta": "#fff",
        "mata": ve, "mata-claro": mezcla(ve, "#ffffff", 0.24), "mata-escuro": hasta(mezcla(ve, "#000000", 0.2), fondo, 5, "#000000"),
        "sol": oro, "sol-escuro": mezcla(oro, "#000000", 0.3),
        "mar": hasta(mar, fondo, 5, "#000000"), "mar-escuro": hasta(mezcla(mar, "#000000", 0.28), fondo, 6, "#000000"), "mar-claro": mezcla(mar, "#ffffff", 0.34),
        "ceu": cielo, "ceu-claro": mezcla(cielo, fondo, 0.5), "areia": fondo, "papel": papel, "pedra": mezcla(fondo, tinta, 0.07),
        "tinta": tinta, "cinza": hasta(mezcla(tinta, fondo, 0.36), fondo, 5, tinta), "cinza-claro": mezcla(fondo, tinta, 0.13), "placa": mezcla(ac, "#000000", 0.5),
        "calcadao": filete(fil), "sombra": "0 1px 2px rgba(30,20,10,.06), 0 8px 24px rgba(30,20,10,.10)",
        # el mapa
        "m-mar": mezcla(mezcla(mar, fondo, 0.78), "#ffffff", 0.1), "m-tierra": mezcla(mezcla(oro, fondo, 0.72), papel, 0.3), "m-borde": mezcla(tinta, fondo, 0.52),
        "scheme": "light"}


def noche(t):
    _letra, ac, ve, oro, mar, _cielo, _f, fil = t
    fondo = mezcla("#12100f", ac, 0.05)
    papel = mezcla(fondo, "#ffffff", 0.06)
    tinta = "#f2eae0"
    a, v, o, m = (claro_de_noche(x) for x in (ac, ve, oro, mar))
    a = hasta(a, papel, 5, "#ffffff")
    return {
        "coral": a, "coral-escuro": mezcla(a, "#000000", 0.16), "coral-claro": mezcla(a, "#ffffff", 0.28),
        "boton": a, "boton-hover": mezcla(a, "#ffffff", 0.22), "boton-tinta": mezcla("#14100e", ac, 0.08),
        "mata": v, "mata-claro": hasta(mezcla(v, "#ffffff", 0.2), papel, 6, "#ffffff"), "mata-escuro": mezcla(v, "#000000", 0.25),
        "sol": o, "sol-escuro": mezcla(o, "#000000", 0.3),
        "mar": hasta(m, papel, 6, "#ffffff"), "mar-escuro": mezcla(m, "#ffffff", 0.3), "mar-claro": mezcla(m, "#ffffff", 0.3),
        "ceu": mezcla(fondo, ac, 0.12), "ceu-claro": mezcla(fondo, ac, 0.06), "areia": fondo, "papel": papel, "pedra": mezcla(fondo, "#ffffff", 0.11),
        "tinta": tinta, "cinza": "#b3a99d", "cinza-claro": mezcla(fondo, "#ffffff", 0.17), "placa": mezcla(ac, "#000000", 0.35),
        "calcadao": filete(fil), "sombra": "0 1px 2px rgba(0,0,0,.4), 0 6px 18px rgba(0,0,0,.35)",
        "m-mar": mezcla(fondo, mar, 0.34), "m-tierra": mezcla(mezcla(fondo, oro, 0.26), "#ffffff", 0.06), "m-borde": mezcla(fondo, "#ffffff", 0.45),
        "scheme": "dark"}


def css(d, sangria="  "):
    return "\n".join("%s%s: %s;" % (sangria, "color-scheme" if k == "scheme" else "--" + k, v) for k, v in d.items())


def main():
    out = ["/* Clío — los colores y la letra de cada paisaje.  GENERADO por",
           "   tools/tema/hacer_tema.py: no se edita a mano.  <html data-era=\"N\"> lo pone",
           "   la app según la semana; ?era=N en la URL lo fija para mirarlo.  El modo",
           "   oscuro sigue al teléfono, salvo que en Ajustes se elija otro. */", "",
           ":root {", "  --raio: 14px;", '  --sans: "Atkinson", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;', "}"]
    for e in temario.ERAS:
        t, n = TEMA[e["id"]], e["n"]
        raiz = ":root, " if n == 1 else ""
        out += ["", "/* %d · %s */" % (n, e["nombre"]), '%shtml[data-era="%d"] {' % (raiz, n), css(dia(t)), "}"]
        nn = css(noche(t), "    ")
        out += ["@media (prefers-color-scheme: dark) {", '  html[data-era="%d"]:not([data-theme="light"]) {' % n, nn, "  }", "}",
                'html[data-theme="dark"][data-era="%d"] {' % n, nn, "}"]
    path = os.path.join(ROOT, "docs", "lang", "es", "theme.css")
    with open(path, "w", encoding="utf-8") as f:
        f.write("\n".join(out) + "\n")
    print("theme.css: %d paisajes, %d KB" % (len(temario.ERAS), os.path.getsize(path) // 1024))


if __name__ == "__main__":
    main()
