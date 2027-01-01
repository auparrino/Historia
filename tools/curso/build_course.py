# -*- coding: utf-8 -*-
"""Arma los datos de lectura (docs/lang/es/data/) desde tools/curso/.

- course.json: el índice, chico, para la primera carga (estaciones, épocas,
  recorridos y, por semana, número, título, región, temas y cuándo);
- estacion-N.json: las semanas de la estación N, enteras;
- linea.json: los hitos clave de todas las semanas, en orden;
- voces.json: los historiadores de los debates, con sus semanas;
- hilos.json e historias.json.

Una semana que está en el temario pero todavía no está escrita no sale.

Run: python3 tools/curso/build_course.py
"""
import json
import os
import re
import sys
import unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
import curso  # noqa: E402
import hilos  # noqa: E402
import historias  # noqa: E402
import laminas  # noqa: E402
import mapas  # noqa: E402
import recorridos  # noqa: E402

DATA = os.path.join(ROOT, "docs", "lang", "es", "data")
IMG = os.path.join(ROOT, "docs", "img")
BLOQUE = ("h", "r", "table", "ex", "warn", "tip", "more")


def nfc(x):
    if isinstance(x, str):
        return unicodedata.normalize("NFC", x)
    if isinstance(x, (list, tuple)):
        return [nfc(v) for v in x]
    if isinstance(x, dict):
        return {k: nfc(v) for k, v in x.items()}
    return x


def imagenes():
    """{clave: {archivo, ancho, alto, credito, …}} (docs/img/creditos.json)."""
    p = os.path.join(IMG, "creditos.json")
    return json.load(open(p, encoding="utf-8")) if os.path.exists(p) else {}


def semana_json(w, t, HILOS, HISTORIAS, PIES, IMGS):
    partes = []
    for p in w["lesson"]["parts"]:
        bs = []
        for b in p["blocks"]:
            b = {k: b[k] for k in BLOQUE if b.get(k)}
            if isinstance(b.get("more"), str):
                b["more"] = [b["more"]]
            bs.append(b)
        partes.append({"h": p["h"], "blocks": bs})
    f = dict(w["fuente"])
    if f.get("imagen"):
        im = dict(f["imagen"])
        c = IMGS[im.pop("clave")]
        f["imagen"] = dict(im, archivo=c["archivo"], ancho=c["ancho"], alto=c["alto"], credito=c["credito"])
    out = {"week": t["n"], "season": t["estacion"], "era": t["era"], "title": w["title"], "cuando": t["cuando"],
           "region": t["region"], "ejes": t["ejes"], "tema": w["tema"], "focus": w["focus"], "keys": w["keys"],
           "lesson": {"intro": w["lesson"]["intro"], "parts": partes},
           "fuente": f, "debate": w["debate"], "decision": w["decision"], "vocab": w["vocab"],
           "mapas": [mapas.dibujar(m) for m in mapas.lista(w["mapa"])], "linea": sorted(w["linea"], key=lambda h: h["a"]), "seguir": w["seguir"],
           "fuentes": w["fuentes"], "dudas": [d for d in w.get("dudas", [])],
           "lamina": PIES.get(t["n"]) or w.get("lamina", ""), "historia": historias.de_semana(HISTORIAS, t["n"]),
           "hilos": [[h["id"], h["titulo"]] for h in HILOS if any(t["n"] in p["semanas"] for p in h["pasos"])]}
    if t.get("rot"):
        out["rot"] = t["rot"]
    return out


def repaso_json(t, est, semanas):
    claves = sorted((h for w in semanas for h in w["linea"] if h["clave"]), key=lambda h: h["a"])
    return {"week": t["n"], "season": est["n"], "era": t["era"], "repaso": True, "title": "Repaso: %s" % est["nombre"],
            "cuando": est["cuando"], "region": [], "ejes": [], "tema": "Lo esencial de la estación, para releer",
            "intro": "Lo esencial de cada semana de la estación, para releer de corrido. Si algo no te suena, abrí la semana y volvé a leerla.",
            "semanas": [w["week"] for w in semanas], "linea": claves}


def minutos(w):
    """Los minutos que lleva leerla, a 210 palabras por minuto, de a cinco."""
    saltear = {"tierra", "rios", "agua", "d", "fuentes", "dudas", "seguir", "hilos"}

    def n(x):
        if isinstance(x, str):
            return len(x.split())
        if isinstance(x, dict):
            return sum(n(v) for k, v in x.items() if k not in saltear)
        return sum(map(n, x)) if isinstance(x, list) else 0
    return 20 if w.get("repaso") else max(5, 5 * round(n(w) / 210 / 5))


def _clave_voz(q):
    """«Kenneth Pomeranz», venga con paréntesis o sin él."""
    return re.sub(r"\s*\(.*?\)", "", q.replace("*", "")).strip()


def voces_json(semanas):
    por = {}
    for w in semanas:
        for v in w["debate"]["voces"]:
            k = _clave_voz(v["quien"])
            x = por.setdefault(k, {"quien": k, "obra": v["obra"], "en": []})
            x["en"].append([w["week"], w["debate"]["pregunta"], v.get("postura", "")])

    def orden(x):
        return unicodedata.normalize("NFD", x["quien"].split(" y ")[0].split(",")[0].split()[-1]).lower()
    return sorted(por.values(), key=orden)


def build():
    """{archivo: contenido}"""
    HILOS, HISTORIAS, PIES, IMGS = hilos.cargar(), historias.cargar(), laminas.cargar(), imagenes()
    todas, estaciones, files = [], [], {}
    for est in curso.ESTACIONES:
        ws = []
        for t in [x for x in curso.TEMARIO if x["estacion"] == est["n"]]:
            if t.get("repaso"):
                if ws:
                    ws.append(repaso_json(t, est, [w for w in ws]))
            elif t["n"] in curso.ESCRITAS:
                ws.append(semana_json(curso.ESCRITAS[t["n"]], t, HILOS, HISTORIAS, PIES, IMGS))
        if not ws:
            continue
        for w in ws:
            w["min"] = minutos(w)
        nombre = "estacion-%d.json" % est["n"]
        files[nombre] = {"season": est["n"], "weeks": ws}
        estaciones.append({"n": est["n"], "name": est["nombre"], "cuando": est["cuando"], "blurb": est["bajada"], "file": nombre})
        todas += ws
    hay = {w["week"] for w in todas}
    for h in HILOS:            # while the course is being written, a thread skips what is not there yet
        for p in h["pasos"]:
            p["semanas"] = [n for n in p["semanas"] if n in hay]
    usadas = {w["era"] for w in todas}
    hitos = [{"a": h["a"], "c": h["cuando"], "t": h["texto"], "r": w["region"], "w": w["week"]}
             for w in todas if not w.get("repaso") for h in w["linea"] if h["clave"]]
    contenido = [w for w in todas if not w.get("repaso")]
    regiones = [r for r in curso.temario.REGIONES if any(r in h["r"] for h in hitos)]
    files["linea.json"] = {"regiones": regiones, "hitos": sorted(hitos, key=lambda h: h["a"])}
    files["voces.json"] = {"voces": voces_json(contenido)}
    files["hilos.json"] = {"hilos": HILOS}
    files["historias.json"] = {"historias": [h for h in HISTORIAS if h["estacion"] in {e["n"] for e in estaciones}]}
    files["course.json"] = {
        "app": "clio", "title": "Clío — historia", "lang": "es", "nweeks": len(todas), "seasons": estaciones,
        "eras": [{"n": e["n"], "id": e["id"], "name": e["nombre"]} for e in curso.ERAS if e["n"] in usadas],
        "extra": ["linea.json", "voces.json", "hilos.json", "historias.json"],
        "imagenes": sorted({"img/" + w["fuente"]["imagen"]["archivo"] for w in contenido if w["fuente"].get("imagen")}),
        "recorridos": recorridos.armar(todas),
        "weeks": [dict({k: w[k] for k in ("week", "season", "era", "title", "cuando", "region", "ejes", "tema", "min")},
                       **dict({"repaso": True} if w.get("repaso") else {}, **({"rot": w["rot"]} if w.get("rot") else {})))
                  for w in todas]}
    return {k: nfc(v) for k, v in files.items()}


def texto(x):
    return json.dumps(x, ensure_ascii=False, separators=(",", ":")) + "\n"


def main():
    files = build()
    os.makedirs(DATA, exist_ok=True)
    for f in os.listdir(DATA):
        if f.endswith(".json") and f not in files:
            os.remove(os.path.join(DATA, f))
    total = 0
    for nombre, x in files.items():
        t = texto(x)
        total += len(t.encode("utf-8"))
        with open(os.path.join(DATA, nombre), "w", encoding="utf-8") as f:
            f.write(t)
    ix = files["course.json"]
    print("%d semanas en %d estaciones, %d KB (el índice, %d KB)" % (ix["nweeks"], len(ix["seasons"]), total // 1024, len(texto(ix).encode("utf-8")) // 1024))
    faltan = [t["n"] for t in curso.TEMARIO if not t.get("repaso") and t["n"] not in curso.ESCRITAS]
    if faltan:
        print("  sin escribir todavía: %s" % faltan)


if __name__ == "__main__":
    main()
