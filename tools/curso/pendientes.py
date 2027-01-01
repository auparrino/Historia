# -*- coding: utf-8 -*-
"""Qué falta: semanas sin escribir (o que no pasan el validador) y semanas sin
segunda lectura.  python3 tools/curso/pendientes.py [--json]"""
import json
import os
import sys

import curso
from validar_semana import check_week


def main():
    out = {"escribir": [], "arreglar": [], "revisar": []}
    for t in curso.TEMARIO:
        n = t["n"]
        if t.get("repaso"):
            continue
        if n not in curso.ESCRITAS:
            out["escribir"].append(n)
            continue
        fallas = []
        check_week(curso.ESCRITAS[n], lambda a, b: fallas.append(b))
        if fallas:
            out["arreglar"].append(n)
        if not os.path.exists(os.path.join(curso.HERE, "revision", "w%03d.md" % n)):
            out["revisar"].append(n)
    if "--json" in sys.argv:
        print(json.dumps(out))
    else:
        for k, v in out.items():
            print("%s (%d): %s" % (k, len(v), ", ".join(map(str, v)) or "nada"))


if __name__ == "__main__":
    main()
