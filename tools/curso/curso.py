# -*- coding: utf-8 -*-
"""El curso: las estaciones, las épocas (la estética) y las semanas escritas.

El orden lo dice el temario (temario.py), no el número: el número de una
semana es su nombre y no cambia nunca, porque el progreso guardado y las
referencias del texto dependen de él.  Una semana que se agrega después
lleva un número nuevo (el que sigue al más alto), se pone en su lugar de la
lista y se muestra con su rótulo («27 bis»).
"""
import glob
import importlib.util
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import temario  # noqa: E402

ESTACIONES = temario.ESTACIONES
ERAS = temario.ERAS
# todas las semanas del temario, en orden: [{n, titulo, era, estacion, repaso, …}]
TEMARIO = [dict(s, estacion=e["n"]) for e in ESTACIONES for s in e["semanas"]]
POR_N = {s["n"]: s for s in TEMARIO}


def cargar_modulo(path, nombre):
    spec = importlib.util.spec_from_file_location("clio_" + os.path.basename(path)[:-3], path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return getattr(mod, nombre)


def _semanas():
    out = {}
    for f in sorted(glob.glob(os.path.join(HERE, "semanas", "w[0-9]*.py"))):
        w = cargar_modulo(f, "WEEK")
        out[w["week"]] = w
    return out


ESCRITAS = _semanas()          # {número: la semana}
