# -*- coding: utf-8 -*-
"""Prepara la geografía de los mapas (se corre una sola vez, a mano).

Convierte los datos de Natural Earth (dominio público) en archivos chicos:
  tierra50.json.gz   las costas del mundo, escala 1:50 millones
  tierra10.json.gz   lo mismo con más detalle, para los mapas de cerca
  agua50.json.gz     los ríos y los lagos grandes

  python3 -I tools/geo/preparar.py land-50m.json land-10m.json rios.json lagos.json

Las costas salen de world-atlas 2.0.2 (npm), que empaqueta Natural Earth;
los ríos y los lagos, de nvkelso/natural-earth-vector.  Los polígonos van
como listas de [lon, lat] en centésimas de grado (milésimas en la de 10).
"""
import gzip
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def topo(path, k):
    t = json.load(open(path, encoding="utf-8"))
    (sx, sy), (tx, ty) = t["transform"]["scale"], t["transform"]["translate"]
    arcs = []
    for a in t["arcs"]:
        x = y = 0
        pts = []
        for dx, dy in a:
            x += dx
            y += dy
            pts.append((x * sx + tx, y * sy + ty))
        arcs.append(pts)

    def ring(ids):
        out = []
        for i in ids:
            a = arcs[i] if i >= 0 else arcs[~i][::-1]
            out += a[1:] if out else a
        return out
    rings = []
    for g in t["objects"]["land"]["geometries"]:
        polys = g["arcs"] if g["type"] == "MultiPolygon" else [g["arcs"]]
        for p in polys:
            for r in p:
                rings.append(simplificar(ring(r), 0.6 / k))
    return [limpio(r, k) for r in rings if len(r) > 3]


def simplificar(pts, tol):
    """Douglas-Peucker, sin recursión."""
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    # a closed ring: split at the farthest point from the start
    far = max(range(len(pts)), key=lambda i: (pts[i][0] - pts[0][0]) ** 2 + (pts[i][1] - pts[0][1]) ** 2)
    keep[far] = True
    stack = [(0, far), (far, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        if b - a < 2:
            continue
        (x1, y1), (x2, y2) = pts[a], pts[b]
        dx, dy = x2 - x1, y2 - y1
        d2 = dx * dx + dy * dy
        best, bi = -1, a
        for i in range(a + 1, b):
            px, py = pts[i]
            if d2 == 0:
                d = ((px - x1) ** 2 + (py - y1) ** 2) ** 0.5
            else:
                t = max(0, min(1, ((px - x1) * dx + (py - y1) * dy) / d2))
                d = ((px - x1 - t * dx) ** 2 + (py - y1 - t * dy) ** 2) ** 0.5
            if d > best:
                best, bi = d, i
        if best > tol:
            keep[bi] = True
            stack += [(a, bi), (bi, b)]
    return [p for p, k in zip(pts, keep) if k]


def limpio(r, k):
    out = []
    for x, y in r:
        p = [round(x * k), round(y * k)]
        if not out or out[-1] != p:
            out.append(p)
    return out


def guardar(nombre, x):
    path = os.path.join(HERE, nombre)
    with open(path, "wb") as f:
        with gzip.GzipFile(filename="", mode="wb", fileobj=f, mtime=0) as g:
            g.write(json.dumps(x, separators=(",", ":")).encode())
    print(nombre, os.path.getsize(path) // 1024, "KB")


def main():
    l50, l10, rios, lagos = sys.argv[1:5]
    guardar("tierra50.json.gz", {"k": 100, "anillos": topo(l50, 100)})
    guardar("tierra10.json.gz", {"k": 400, "anillos": topo(l10, 400)})
    rr = []
    for f in json.load(open(rios, encoding="utf-8"))["features"]:
        g, p = f["geometry"], f["properties"]
        if not g:
            continue
        for ln in (g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]]):
            rr.append({"s": int(p.get("scalerank") or 9), "p": limpio([c[:2] for c in ln], 100)})
    ll = []
    for f in json.load(open(lagos, encoding="utf-8"))["features"]:
        g = f["geometry"]
        # the reservoirs are of the 20th century: out of the historical maps
        if not g or (f["properties"].get("featurecla") or "").lower().startswith("reservoir"):
            continue
        for p in (g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]):
            ll.append(limpio(simplificar([c[:2] for c in p[0]], 0.01), 100))
    guardar("agua50.json.gz", {"k": 100, "rios": rr, "lagos": [x for x in ll if len(x) > 3]})


if __name__ == "__main__":
    main()
