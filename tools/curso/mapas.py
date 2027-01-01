# -*- coding: utf-8 -*-
"""Los mapas de las semanas: de coordenadas a un dibujo.

Una semana describe su mapa con longitudes y latitudes (ej.mapa); acá se
recorta la costa (Natural Earth, dominio público, tools/geo/), se proyecta y
se ubican los nombres para que no se pisen.  El resultado es lo que dibuja
js/mapa.js: caminos SVG en una caja de ANCHO por «alto».

La proyección es la más simple: paralelos y meridianos rectos, con el ancho
corregido por la latitud del medio.  Alcanza para mapas de un curso.
"""
import functools
import gzip
import json
import math
import os

GEO = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "geo")
ANCHO = 380.0


@functools.lru_cache(maxsize=None)
def _geo(nombre):
    with gzip.open(os.path.join(GEO, nombre), "rb") as f:
        return json.loads(f.read().decode("utf-8"))


@functools.lru_cache(maxsize=None)
def _anillos(nombre, clave):
    """[(x0, y0, x1, y1, puntos en grados)]"""
    g = _geo(nombre)
    k = float(g["k"])
    out = []
    for r in g[clave]:
        r = _desdoblar([(x / k, y / k) for x, y in r])
        xs, ys = [p[0] for p in r], [p[1] for p in r]
        out.append((min(xs), min(ys), max(xs), max(ys), r))
    return out


def _desdoblar(r):
    """Un anillo que salta de 180 a -180 (Fiyi, Chukotka) sigue de largo; si no,
    deja una raya de lado a lado del mapa."""
    out, d = [r[0]], 0
    for a, b in zip(r, r[1:]):
        if b[0] - a[0] > 180:
            d -= 360
        elif b[0] - a[0] < -180:
            d += 360
        out.append((b[0] + d, b[1]))
    return out if abs(out[-1][0] - out[0][0]) < 180 else r


def _cortar(pts, x0, y0, x1, y1):
    """Sutherland-Hodgman: un anillo recortado a la caja."""
    for eje, lim, mayor in ((0, x0, True), (0, x1, False), (1, y0, True), (1, y1, False)):
        if not pts:
            return pts
        out = []
        for i, p in enumerate(pts):
            q = pts[i - 1]
            dp = p[eje] >= lim if mayor else p[eje] <= lim
            dq = q[eje] >= lim if mayor else q[eje] <= lim
            if dp != dq:
                t = (lim - q[eje]) / (p[eje] - q[eje])
                out.append((q[0] + t * (p[0] - q[0]), q[1] + t * (p[1] - q[1])))
            if dp:
                out.append(p)
        pts = out
    return pts


def _simple(pts, tol):
    """Saca los puntos que quedan a menos de tol del anterior."""
    out = [pts[0]]
    for p in pts[1:]:
        if abs(p[0] - out[-1][0]) + abs(p[1] - out[-1][1]) >= tol:
            out.append(p)
    return out


def _d(pts, cerrar):
    s = "M" + "L".join("%s %s" % (_n(x), _n(y)) for x, y in pts)
    return s + ("z" if cerrar else "")


def _n(x):
    s = "%.1f" % x
    s = s[:-2] if s.endswith(".0") else s
    return "0" if s == "-0" else s


def _suave(pts, cerrada):
    """Una curva que pasa por los puntos (Catmull-Rom)."""
    n = len(pts)
    if n < 3:
        return _d(pts, cerrada)
    g = (lambda i: pts[i % n]) if cerrada else (lambda i: pts[max(0, min(n - 1, i))])
    s = "M%s %s" % (_n(pts[0][0]), _n(pts[0][1]))
    for i in range(n if cerrada else n - 1):
        a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2)
        s += "C%s %s %s %s %s %s" % tuple(_n(v) for v in (
            b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]))
    return s + ("z" if cerrada else "")


def lista(x):
    """Una semana lleva un mapa o dos."""
    return x if isinstance(x, list) else [x]


def dibujar(m):
    """El mapa de una semana, listo para mostrar."""
    o, s, e, n = [float(v) for v in m["caja"]]
    lat = math.radians((s + n) / 2)
    kx = ANCHO / (e - o)
    ky = kx / max(0.35, math.cos(lat))
    alto = round((n - s) * ky, 1)

    def pro(p):
        x, y = p
        return ((x - o) * kx, (n - y) * ky)

    def capa(nombre, clave, cerrar, tol=0.55):
        out = []
        for x0, y0, x1, y1, r in _anillos(nombre, clave):
            for dx in (0, 360, -360):
                if x1 + dx < o or x0 + dx > e or y1 < s or y0 > n:
                    continue
                c = _cortar([(x + dx, y) for x, y in r], o - 2 / kx, s - 2 / ky, e + 2 / kx, n + 2 / ky)
                if len(c) < 3:
                    continue
                c = _simple([pro(p) for p in c], tol)
                if len(c) >= 3:
                    out.append(_d(c, cerrar))
        return "".join(out)

    def rios():
        # the wider the map, the fewer the rivers
        tope = 3 if e - o > 90 else 5 if e - o > 40 else 7
        out = []
        for r in _geo("agua50.json.gz")["rios"]:
            if r["s"] > tope:
                continue
            tramo = []
            for x, y in r["p"] + [[10 ** 6, 0]]:
                x, y = x / 100.0, y / 100.0
                if x < o - 1 and x + 360 <= e:
                    x += 360
                if o <= x <= e and s <= y <= n:
                    tramo.append(pro((x, y)))
                else:
                    if len(tramo) > 1:
                        t = _simple(tramo, 0.9)
                        if len(t) > 1:
                            out.append(_d(t, False))
                    tramo = []
        return "".join(out)

    puntos, cajas = [], []
    for i, p in enumerate(m.get("puntos", [])):
        x, y = pro((p["lon"], p["lat"]))
        puntos.append({"n": p["n"], "x": round(x, 1), "y": round(y, 1), "nota": p.get("nota", ""), "t": p.get("t", "")})
        cajas.append((x - 7, y - 7, x + 7, y + 7))
    zonas = []
    for z in m.get("zonas", []):
        pts = [pro(p) for p in z["borde"]]
        cx, cy = pro(z["centro"]) if z.get("centro") else (sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts))
        zonas.append({"n": z["n"], "d": _suave(pts, True), "x": round(cx, 1), "y": round(cy, 1), "nota": z.get("nota", "")})
    rutas = [{"n": r["n"], "d": _suave([pro(p) for p in r["pasa"]], False), "nota": r.get("nota", ""), "ida": bool(r.get("ida", True))}
             for r in m.get("rutas", [])]
    # names of the zones are placed first, in their middle; the points, around
    ocupado = list(cajas)
    for z in zonas:
        w = len(z["n"]) * 5.6
        for dy in (0, -14, 14, -28, 28):
            b = (z["x"] - w / 2, z["y"] + dy - 8, z["x"] + w / 2, z["y"] + dy + 4)
            if not any(_pisa(b, c) for c in ocupado) and b[0] > 2 and b[2] < ANCHO - 2:
                z["y"] = round(z["y"] + dy, 1)
                break
        else:
            b = (z["x"] - w / 2, z["y"] - 8, z["x"] + w / 2, z["y"] + 4)
        ocupado.append(b)
    for p in puntos:
        w = len(p["n"]) * 6.1 + 2
        x, y = p["x"], p["y"]
        ops = [("start", x + 10, y + 4), ("end", x - 10, y + 4), ("middle", x, y - 11), ("middle", x, y + 19),
               ("start", x + 8, y - 8), ("start", x + 8, y + 15), ("end", x - 8, y - 8), ("end", x - 8, y + 15)]
        mejor = None
        for a, tx, ty in ops:
            x0 = tx if a == "start" else tx - w if a == "end" else tx - w / 2
            b = (x0, ty - 10, x0 + w, ty + 3)
            fuera = b[0] < 2 or b[2] > ANCHO - 2 or b[1] < 1 or b[3] > alto - 1
            choques = sum(1 for c in ocupado if _pisa(b, c)) - (1 if _pisa(b, (x - 7, y - 7, x + 7, y + 7)) else 0)
            costo = choques * 10 + (1000 if fuera else 0)
            if mejor is None or costo < mejor[0]:
                mejor = (costo, a, tx, ty, b)
            if costo == 0:
                break
        # when it does not fit, the number alone: its name is in the list below
        if mejor[0] == 0:
            p["a"], p["tx"], p["ty"] = mejor[1], round(mejor[2], 1), round(mejor[3], 1)
            ocupado.append(mejor[4])
    cerca = e - o <= 30
    return {"titulo": m["titulo"], "alto": alto, "nota": m.get("nota", ""),
            "tierra": capa("tierra10.json.gz" if cerca else "tierra50.json.gz", "anillos", True, 0.7),
            "agua": capa("agua50.json.gz", "lagos", True) if e - o <= 120 else "",
            "rios": rios(), "zonas": zonas, "rutas": rutas, "puntos": puntos}


def _pisa(a, b):
    return a[0] < b[2] and b[0] < a[2] and a[1] < b[3] and b[1] < a[3]


def revisar(m, err, tag):
    """Lo que tiene que cumplir un mapa (lo llama validar_semana.py)."""
    try:
        o, s, e, n = [float(v) for v in m["caja"]]
    except (KeyError, TypeError, ValueError):
        return err(tag, "mapa: caja = [oeste, sur, este, norte]")
    if not (o < e <= o + 360 and -90 <= s < n <= 90):
        return err(tag, "mapa: caja imposible %s" % m["caja"])
    alto = (n - s) / max(0.35, math.cos(math.radians((s + n) / 2))) / (e - o) * ANCHO
    if not 140 <= alto <= 520:
        err(tag, "mapa: con esa caja queda de %d de alto sobre 380 de ancho; tiene que dar entre 140 y 520 (ensanchá o achicá un lado)" % alto)
    if len(m.get("titulo") or "") < 8:
        err(tag, "mapa: falta el título")
    if not 4 <= len(m.get("puntos", [])) <= 12:
        err(tag, "mapa: %d lugares (de 4 a 12)" % len(m.get("puntos", [])))
    for p in m.get("puntos", []):
        if not (o <= p["lon"] <= e and s <= p["lat"] <= n):
            err(tag, "mapa: «%s» cae fuera de la caja (¿lon y lat al revés?)" % p["n"])
        if len(p.get("nota") or "") < 12:
            err(tag, "mapa: «%s» no dice por qué está" % p["n"])
        if len(p["n"]) > 24:
            err(tag, "mapa: el nombre «%s» es largo (24 como mucho)" % p["n"])
    for z in m.get("zonas", []):
        if len(z["borde"]) < 4:
            err(tag, "mapa: la zona «%s» necesita al menos 4 puntos" % z["n"])
    for r in m.get("rutas", []):
        if len(r["pasa"]) < 2:
            err(tag, "mapa: la ruta «%s» necesita al menos 2 puntos" % r["n"])
