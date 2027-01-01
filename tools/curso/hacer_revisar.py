# -*- coding: utf-8 -*-
"""Arma REVISAR.md: lo que no se pudo confirmar, semana por semana, y lo que
corrigió la segunda lectura.

- Las dudas salen de cada semana (`dudas`).
- Lo demás, de los informes de revisión (revision/wNNN.md, hilos-*.md,
  historias-*.md, laminas-*.md): la sección «## Sin confirmar» y el resto.

  python3 tools/curso/hacer_revisar.py
"""
import glob
import os
import re

import curso

ROOT = os.path.dirname(os.path.dirname(curso.HERE))


def secciones(path):
    """{título en minúscula: texto} de un informe."""
    out, k = {}, ""
    for ln in open(path, encoding="utf-8").read().splitlines():
        m = re.match(r"^##\s+(.*)", ln)
        if m:
            k = m.group(1).strip().lower()
            out[k] = []
        elif k:
            out[k].append(ln)
    return {k: "\n".join(v).strip() for k, v in out.items()}


def vacia(t):
    return not t or re.match(r"^[-*\s]*(nada|ninguna?|no queda nada|—|-)\.?\s*$", t, re.I)


def main():
    rev = os.path.join(curso.HERE, "revision")
    out = ["# Para revisar a mano", "",
           "Lo que no se pudo confirmar, semana por semana. Este archivo se arma solo con",
           "`python3 tools/curso/hacer_revisar.py`: las dudas salen de cada semana (el lector",
           "las ve en «De dónde sale esta semana») y de los informes de la segunda lectura, que",
           "están enteros en `tools/curso/revision/`, con lo que se corrigió y sus fuentes.", ""]
    sin = []
    for est in curso.ESTACIONES:
        out += ["## Estación %d · %s" % (est["n"], est["nombre"]), ""]
        for s in est["semanas"]:
            n = s["n"]
            if s.get("repaso") or n not in curso.ESCRITAS:
                continue
            w = curso.ESCRITAS[n]
            f = os.path.join(rev, "w%03d.md" % n)
            q = secciones(f).get("sin confirmar", "") if os.path.exists(f) else ""
            if not os.path.exists(f):
                sin.append(n)
            if not w.get("dudas") and vacia(q):
                continue
            out.append("### %s. %s" % (s.get("rot", n), w["title"]))
            out.append("")
            out += ["- %s" % d for d in w.get("dudas", [])]
            if not vacia(q):
                out += ["", "De la segunda lectura:", "", q]
            out.append("")
    otros = [f for f in sorted(glob.glob(os.path.join(rev, "*.md"))) if not re.match(r"w\d+\.md$", os.path.basename(f))]
    if otros:
        out += ["## Hilos, historias y láminas", ""]
        for f in otros:
            q = secciones(f).get("sin confirmar", "")
            if not vacia(q):
                out += ["### %s" % os.path.basename(f)[:-3], "", q, ""]
    if sin:
        out += ["## Semanas sin segunda lectura", "", ", ".join(map(str, sin)) + ".", ""]
    with open(os.path.join(ROOT, "REVISAR.md"), "w", encoding="utf-8") as g:
        g.write(re.sub(r"\n{3,}", "\n\n", "\n".join(out)).strip() + "\n")
    print("REVISAR.md: %d semanas escritas, %d sin segunda lectura" % (len(curso.ESCRITAS), len(sin)))


if __name__ == "__main__":
    main()
