# -*- coding: utf-8 -*-
"""Los chequeos de una semana (ver CONTENIDO.md).

  python3 tools/curso/validar_semana.py 27        una o varias semanas
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import curso  # noqa: E402
import mapas  # noqa: E402

TIPOS_FUENTE = {"carta", "ley", "crónica", "objeto", "foto", "testimonio", "discurso", "tratado", "inscripción", "censo", "diario",
                "juicio", "poema", "canción", "libro sagrado", "mapa", "imagen", "informe", "contrato", "petición", "proclama",
                "resto arqueológico", "relato oral", "receta", "almanaque", "memorias"}
TIPOS_OBRA = {"historia", "memorias", "crónica", "ensayo", "novela", "cuento", "poesía", "teatro", "historieta", "película",
              "documental", "serie", "música", "museo", "sitio"}
# muletillas de texto automático y palabras que no dicen nada
MULETILLAS = re.compile(r"cabe (destacar|señalar|mencionar)|en definitiva|es importante (destacar|señalar|recordar)|sin lugar a dudas|"
                        r"un antes y un después|no es casualidad|crisol de|rico tapiz|tapiz de|en última instancia|desde tiempos inmemoriales|"
                        r"marcó un hito|jugó un papel (clave|fundamental|crucial)|a lo largo y a lo ancho|nos invita a", re.I)
TUTEO = re.compile(r"(?<![«\w])\b(tú|tienes|puedes|quieres|eres|fíjate|piensa en|imagina que|recuerda que|mira cómo|vosotros|sabes que)\b", re.I)


def textos(x):
    if isinstance(x, str):
        yield x
    elif isinstance(x, dict):
        for v in x.values():
            yield from textos(v)
    elif isinstance(x, (list, tuple)):
        for v in x:
            yield from textos(v)


def palabras(x):
    return sum(len(s.split()) for s in textos(x))


def check_week(w, err, vistos=None):
    n = w.get("week")
    tag = "semana %s" % n
    t = curso.POR_N.get(n)
    if not t or t.get("repaso"):
        return err(tag, "no está en el temario")
    for k in ("title", "tema", "focus", "keys", "lesson", "fuente", "debate", "decision", "vocab", "mapa", "linea", "seguir", "fuentes"):
        if not w.get(k):
            return err(tag, "falta «%s»" % k)

    def rango(que, valor, a, b):
        if not a <= valor <= b:
            err(tag, "%s: %d (de %d a %d)" % (que, valor, a, b))
    # lo esencial
    if w["title"] != t["titulo"]:
        err(tag, "el título no es el del temario: «%s»" % t["titulo"])
    rango("palabras del foco", palabras(w["focus"]), 20, 75)
    rango("palabras del tema", palabras(w["tema"]), 5, 30)
    rango("claves", len(w["keys"]), 4, 7)
    for k in w["keys"]:
        rango("palabras de una clave", palabras(k), 8, 50)
    # la lección
    le = w["lesson"]
    rango("palabras de la introducción", palabras(le["intro"]), 60, 190)
    if len(le["parts"]) != 3:
        return err(tag, "la lección tiene 3 partes: qué pasó, por qué, qué cambió y qué siguió igual")
    for p, (a, b) in zip(le["parts"], ((4, 7), (2, 5), (2, 5))):
        rango("bloques de «%s»" % p["h"], len(p["blocks"]), a, b)
        for b_ in p["blocks"]:
            if not (b_.get("h") and b_.get("r")):
                err(tag, "un bloque sin título o sin texto en «%s»" % p["h"])
                continue
            rango("palabras de «%s»" % b_["h"], palabras(b_["r"]), 60, 210)
            for x in b_.get("ex", []):
                if not (isinstance(x, (list, tuple)) and len(x) == 2):
                    err(tag, "«%s»: un ejemplo es [texto, de dónde sale]" % b_["h"])
                elif x[0].lstrip().startswith("«") and len(x[1]) < 12:
                    err(tag, "«%s»: una cita sin fuente" % b_["h"])
            if b_.get("table") and any(len(r) != len(b_["table"]["head"]) for r in b_["table"]["rows"]):
                err(tag, "«%s»: la tabla tiene filas de distinto largo" % b_["h"])
            extra = set(b_) - {"h", "r", "table", "ex", "warn", "tip", "more"}
            if extra:
                err(tag, "«%s»: no va %s" % (b_["h"], sorted(extra)))
    # la fuente
    f = w["fuente"]
    if f["tipo"] not in TIPOS_FUENTE:
        err(tag, "fuente: tipo %r; los que hay: %s" % (f["tipo"], ", ".join(sorted(TIPOS_FUENTE))))
    if f["derechos"] not in ("dp", "breve") or f["traduccion"] not in ("propia", "original", "resumen", "descripcion"):
        err(tag, "fuente: derechos o traducción")
    if f["derechos"] == "breve" and f["traduccion"] not in ("resumen", "descripcion"):
        err(tag, "fuente: lo que tiene derechos va contado (traduccion=«resumen»)")
    rango("tramos de la fuente", len(f["tramos"]), 1, 5)
    for tr in f["tramos"]:
        rango("palabras de un tramo", palabras(tr["texto"]), 40, 260)
        if f["derechos"] == "breve":
            for c in re.findall(r"«([^»]*)»", tr["texto"]):
                if len(c.split()) > 45:
                    err(tag, "fuente: una cita de %d palabras en un texto con derechos" % len(c.split()))
    for k in ("quien", "para_quien", "no_dice", "compara", "contexto"):
        rango("fuente, palabras de «%s»" % k, palabras(f[k]), 20, 190)
    if not f["vista"]:
        err(tag, "fuente: falta decir qué edición se miró (vista)")
    if f.get("imagen"):
        import build_course
        im = f["imagen"]
        if not isinstance(im, dict) or im.get("clave") not in build_course.imagenes():
            err(tag, "fuente: la imagen %r no está en docs/img/creditos.json (tools/imagen.py)" % (im,))
        elif len(im.get("alt") or "") < 25 or len(im.get("pie") or "") < 10:
            err(tag, "fuente: la imagen necesita «alt» (qué se ve) y «pie»")
    # el debate
    d = w["debate"]
    rango("voces del debate", len(d["voces"]), 2, 4)
    for v in d["voces"]:
        rango("debate, palabras de la tesis de %s" % v["quien"], palabras(v["tesis"]), 25, 120)
        rango("debate, palabras de las razones de %s" % v["quien"], palabras(v["razones"]), 30, 150)
        rango("debate, palabras de la objeción a %s" % v["quien"], palabras(v["objecion"]), 20, 110)
        if not 1 <= len(v["postura"].split()) <= 8:
            err(tag, "debate: %s sin un rótulo corto (postura)" % v["quien"])
    for k in ("contexto", "acuerdo", "abierto"):
        rango("debate, palabras de «%s»" % k, palabras(d[k]), 25, 150)
    # la decisión
    de = w["decision"]
    rango("decisión, palabras de la situación", palabras(de["situacion"]), 60, 240)
    for k in ("sabian", "no_sabian"):
        rango("decisión, palabras de «%s»" % k, palabras(de[k]), 15, 120)
    rango("decisión, opciones", len(de["opciones"]), 2, 4)
    for o in de["opciones"]:
        rango("decisión, palabras de una opción", palabras(o["texto"]), 4, 32)
        for k in ("quien", "porque", "objecion"):
            rango("decisión, palabras de «%s»" % k, palabras(o[k]), 3 if k == "quien" else 15, 90)
    rango("decisión, palabras de lo que pasó", palabras(de["que_paso"]), 50, 200)
    # los conceptos
    rango("conceptos", len(w["vocab"]), 8, 12)
    for v in w["vocab"]:
        if len(v) != 4 or not all(isinstance(x, str) and x.strip() for x in v):
            err(tag, "un concepto es [término, definición, ejemplo, con qué no confundirlo]: %s" % (v[:1],))
            continue
        if min(palabras(x) for x in v[1:]) < 8:
            err(tag, "«%s» queda muy corto" % v[0])
        if vistos is not None:
            k = v[0].replace("*", "").strip().lower()
            if k in vistos:
                err(tag, "el concepto «%s» ya está en la semana %s" % (v[0], vistos[k]))
            vistos[k] = n
    # el mapa y la línea de tiempo
    ms = mapas.lista(w["mapa"])
    rango("mapas", len(ms), 1, 2)
    for m in ms:
        mapas.revisar(m, err, tag)
    rango("fechas de la línea de tiempo", len(w["linea"]), 7, 13)
    rango("fechas clave", sum(1 for h in w["linea"] if h["clave"]), 2, 4)
    rango("fechas de otras partes del mundo (mientras)", sum(1 for h in w["linea"] if h["mientras"]), 2, 4)
    for h in w["linea"]:
        rango("palabras de «%s»" % h["cuando"], palabras(h["texto"]), 5, 45)
        if h["clave"] and h["mientras"]:
            err(tag, "línea de tiempo: «%s» es de otra región: no va como clave" % h["cuando"])
    # para seguir y de dónde sale
    rango("obras para seguir", len(w["seguir"]), 4, 8)
    tipos = {o["tipo"] for o in w["seguir"]}
    if tipos - TIPOS_OBRA:
        err(tag, "para seguir: tipo %s; los que hay: %s" % (sorted(tipos - TIPOS_OBRA), ", ".join(sorted(TIPOS_OBRA))))
    if not tipos & {"historia", "ensayo"} or not tipos & {"novela", "cuento", "poesía", "teatro", "historieta"} or not tipos & {"película", "documental", "serie"}:
        err(tag, "para seguir: hace falta al menos un libro de historia, uno de ficción y algo para ver")
    for o in w["seguir"]:
        if palabras(o["por_que"]) < 10:
            err(tag, "para seguir: «%s» no dice por qué" % o["titulo"])
    rango("fuentes consultadas", len(w["fuentes"]), 5, 30)
    for x in w["fuentes"]:
        if not (isinstance(x, (list, tuple)) and len(x) == 2 and x[0]):
            err(tag, "fuentes: cada una es [qué es, url o «»]")
        elif x[1] and not re.match(r"https?://\S+$", x[1]):
            err(tag, "fuentes: url rara %r" % x[1])
    # la prosa
    for s in textos({k: v for k, v in w.items() if k not in ("fuentes",)}):
        if s.replace("**", "").count("*") % 2:
            err(tag, "cursiva sin cerrar: %s" % s[:80])
        if s.count("«") != s.count("»"):
            err(tag, "comillas sin cerrar: %s" % s[:80])
        for m in MULETILLAS.finditer(s):
            err(tag, "muletilla «%s»: %s" % (m.group(0), s[max(0, m.start() - 30):m.end() + 30]))
        m = TUTEO.search(s)
        if m and "«" not in s:
            err(tag, "¿tuteo? «%s»: %s" % (m.group(0), s[max(0, m.start() - 30):m.end() + 30]))
    total = palabras({k: w[k] for k in ("focus", "keys", "lesson", "fuente", "debate", "decision", "vocab")})
    rango("palabras en total (sin mapa, fechas ni libros)", total, 3600, 6600)


def main():
    import build_course
    fallas = []
    ns = [int(a) for a in sys.argv[1:]] or sorted(curso.ESCRITAS)
    otros = {}
    for n, w in curso.ESCRITAS.items():
        if n not in ns:
            for v in w.get("vocab", []):
                otros.setdefault(v[0].replace("*", "").strip().lower(), n)
    for n in ns:
        if n not in curso.ESCRITAS:
            fallas.append("semana %d: no está escrita (tools/curso/semanas/w%03d.py)" % (n, n))
            continue
        antes = len(fallas)
        check_week(curso.ESCRITAS[n], lambda a, b: fallas.append("%s: %s" % (a, b)), otros)
        if len(fallas) == antes:
            sin = [p["n"] for m in mapas.lista(curso.ESCRITAS[n]["mapa"]) for p in mapas.dibujar(m)["puntos"] if not p.get("a")]
            print("✓ semana %d (%d palabras%s)" % (n, palabras(curso.ESCRITAS[n]), "; en el mapa van solo con número: %s" % ", ".join(sin) if sin else ""))
    _ = build_course
    for f in fallas:
        print("FAIL " + f)
    sys.exit(1 if fallas else 0)


if __name__ == "__main__":
    main()
