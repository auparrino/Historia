# -*- coding: utf-8 -*-
"""El pie de cada lámina (laminas/estNN.py, PIES = {semana: texto}).  El
dibujo está en docs/laminas/estN.js."""
import glob
import os

import curso


def cargar():
    out = {}
    for f in sorted(glob.glob(os.path.join(curso.HERE, "laminas", "est*.py"))):
        out.update(curso.cargar_modulo(f, "PIES"))
    return out
