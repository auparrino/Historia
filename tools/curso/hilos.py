# -*- coding: utf-8 -*-
"""Los hilos: temas que cruzan todas las épocas (hilos/hNN_id.py, HILO = {…})."""
import glob
import os

import curso


def cargar():
    return [curso.cargar_modulo(f, "HILO") for f in sorted(glob.glob(os.path.join(curso.HERE, "hilos", "h*.py")))]


def check(h, err):
    tag = "hilo %s" % h.get("id")
    for k in ("id", "titulo", "bajada", "intro", "pasos", "tabla", "discusion", "pensar"):
        if not h.get(k):
            return err(tag, "falta %s" % k)
    if not 7 <= len(h["pasos"]) <= 14:
        err(tag, "%d pasos (de 7 a 14)" % len(h["pasos"]))
    usadas = set()
    for p in h["pasos"]:
        if not (p.get("h") and len(p.get("r") or "") > 250 and p.get("semanas")):
            err(tag, "un paso sin título, corto o sin semanas: %s" % p.get("h"))
        for n in p.get("semanas", []):
            if n not in curso.POR_N or curso.POR_N[n].get("repaso"):
                err(tag, "la semana %s no existe o es de repaso" % n)
            usadas.add(n)
    if len(usadas) < 9:
        err(tag, "pasa por %d semanas (al menos 9)" % len(usadas))
    ancho = len(h["tabla"]["head"])
    if any(len(r) != ancho for r in h["tabla"]["rows"]):
        err(tag, "la tabla tiene filas de distinto largo")
