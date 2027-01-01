# -*- coding: utf-8 -*-
"""Las historias por entregas: una por estación (historias/eNN.py, HISTORIA = {…})."""
import glob
import os

import curso


def cargar():
    return [curso.cargar_modulo(f, "HISTORIA") for f in sorted(glob.glob(os.path.join(curso.HERE, "historias", "e*.py")))]


def de_semana(hs, n):
    """[id, episodio] de la semana, o None: cada episodio dice en qué semana sale."""
    for h in hs:
        for k, e in enumerate(h["episodios"]):
            if e["semana"] == n:
                return [h["id"], k]
    return None


def check(h, err):
    tag = "historia %s" % h.get("id")
    for k in ("id", "estacion", "titulo", "bajada", "episodios", "fuentes"):
        if not h.get(k):
            return err(tag, "falta %s" % k)
    if not 5 <= len(h["episodios"]) <= 7:
        err(tag, "%d episodios (de 5 a 7)" % len(h["episodios"]))
    vistas = []
    for e in h["episodios"]:
        n = len((e.get("r") or "").split())
        if not 330 <= n <= 750:
            err(tag, "«%s» tiene %d palabras (de 330 a 750)" % (e.get("t"), n))
        if not e.get("idea"):
            err(tag, "«%s» sin su idea para pensar" % e.get("t"))
        s = curso.POR_N.get(e.get("semana"))
        if not s or s.get("repaso") or s["estacion"] != h["estacion"]:
            err(tag, "«%s»: la semana %s no es de la estación %s" % (e.get("t"), e.get("semana"), h["estacion"]))
        vistas.append(e.get("semana"))
    if len(set(vistas)) != len(vistas):
        err(tag, "dos episodios en la misma semana")
    if len(h["fuentes"]) < 2:
        err(tag, "al menos dos fuentes")
