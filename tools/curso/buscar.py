#!/usr/bin/env python3
"""Busca palabras en las semanas ya escritas y muestra solo los párrafos donde aparecen.

    python3 tools/curso/buscar.py trigo harina          # en todas
    python3 tools/curso/buscar.py --semanas 5,18,89 pan  # en algunas
    python3 tools/curso/buscar.py --cuenta pan trigo     # cuántas veces, por semana
"""
import glob
import os
import re
import sys

import curso


def textos(x, ruta=""):
    if isinstance(x, str):
        for p in x.split("\n"):
            yield ruta, p
    elif isinstance(x, dict):
        for k, v in x.items():
            if k not in ("fuentes", "dudas", "url"):
                yield from textos(v, x.get("h") or k)
    elif isinstance(x, (list, tuple)):
        for v in x:
            yield from textos(v, ruta)


def main():
    a = sys.argv[1:]
    solo = None
    if "--semanas" in a:
        i = a.index("--semanas")
        solo = {int(n) for n in a[i + 1].split(",")}
        del a[i:i + 2]
    cuenta = "--cuenta" in a
    a = [x for x in a if x != "--cuenta"]
    if not a:
        sys.exit(__doc__)
    rx = re.compile(r"\b(%s)" % "|".join(a), re.I)
    for f in sorted(glob.glob(os.path.join(curso.HERE, "semanas", "w*.py"))):
        w = curso.cargar_modulo(f, "WEEK")
        if solo and w["week"] not in solo:
            continue
        hay = [(r, p) for r, p in textos(w) if rx.search(p)]
        if not hay:
            continue
        if cuenta:
            print("%3d  %3d  %s" % (w["week"], len(hay), w["title"]))
            continue
        print("\n== semana %d · %s" % (w["week"], w["title"]))
        for r, p in hay:
            print("  [%s] %s" % (r, p))


if __name__ == "__main__":
    main()
