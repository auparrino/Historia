# -*- coding: utf-8 -*-
"""Los chequeos del contenido (en npm test).

- cada semana escrita cumple lo que pide validar_semana.py;
- el temario: números que no se repiten y que no cambiaron de título
  (numeros.json los recuerda), cada estación termina en su repaso;
- hilos, historias, láminas, paisajes, recorridos e imágenes están y cierran;
- los datos de docs/lang/es/data/ están al día con la fuente;
- lo que se ve no nombra a las otras apps del mismo motor.

Run: python3 tools/curso/check_curso.py [--parcial]
  --parcial: el curso se está escribiendo; no pide lo que todavía falta.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
import build_course  # noqa: E402
import curso  # noqa: E402
import hilos  # noqa: E402
import historias  # noqa: E402
import laminas  # noqa: E402
import temario  # noqa: E402
from validar_semana import check_week, textos  # noqa: E402

PARCIAL = "--parcial" in sys.argv
errores = []


def err(donde, que):
    errores.append("%s: %s" % (donde, que))


# el temario y los números que no se mueven
ns = [t["n"] for t in curso.TEMARIO]
if len(set(ns)) != len(ns):
    err("temario", "números repetidos: %s" % sorted({n for n in ns if ns.count(n) > 1}))
for e in curso.ESTACIONES:
    reps = [s["n"] for s in e["semanas"] if s.get("repaso")]
    if reps != [e["semanas"][-1]["n"]]:
        err("temario", "la estación %d tiene que terminar en su único repaso" % e["n"])
fijos = os.path.join(HERE, "numeros.json")
hoy = {str(t["n"]): ("Repaso de la estación %d" % t["estacion"] if t.get("repaso") else t["titulo"]) for t in curso.TEMARIO}
if os.path.exists(fijos):
    antes = json.load(open(fijos, encoding="utf-8"))
    for n, tit in antes.items():
        if n not in hoy:
            err("temario", "la semana %s («%s») desapareció: los números no se borran" % (n, tit))
        elif hoy[n] != tit:
            err("temario", "la semana %s era «%s» y ahora es «%s»: si solo cambió el título, actualizá numeros.json" % (n, tit, hoy[n]))
    for n in hoy:
        if n not in antes:
            err("temario", "la semana %s es nueva: agregala a numeros.json" % n)
else:
    err("temario", "falta tools/curso/numeros.json")
tope = max(int(n) for n in hoy)
for t in curso.TEMARIO:
    if t.get("rot") and not re.match(r"^\d+ (bis|ter|quater)$", t["rot"]):
        err("temario", "rótulo raro: %s" % t["rot"])
if any(n not in curso.POR_N or curso.POR_N[n].get("repaso") for n in temario.VEINTE) or len(set(temario.VEINTE)) != 20:
    err("temario", "VEINTE tiene que tener veinte semanas de contenido")

# las semanas
vistos = {}
for n in sorted(curso.ESCRITAS):
    check_week(curso.ESCRITAS[n], err, vistos)
faltan = [t["n"] for t in curso.TEMARIO if not t.get("repaso") and t["n"] not in curso.ESCRITAS]
if faltan and not PARCIAL:
    err("semanas", "sin escribir: %s" % faltan)

# lo demás
HS, HI, PIES = hilos.cargar(), historias.cargar(), laminas.cargar()
for h in HS:
    hilos.check(h, err)
for h in HI:
    historias.check(h, err)
for donde, xs in (("hilos", HS), ("historias", HI)):
    if len({h["id"] for h in xs}) != len(xs):
        err(donde, "dos con el mismo id")
if not PARCIAL:
    if len(HS) < 10:
        err("hilos", "%d (al menos 10)" % len(HS))
    if sorted(h["estacion"] for h in HI) != [e["n"] for e in curso.ESTACIONES]:
        err("historias", "una por estación: están %s" % sorted(h["estacion"] for h in HI))
for e in curso.ESTACIONES:
    f = os.path.join(ROOT, "docs", "laminas", "est%d.js" % e["n"])
    js = open(f, encoding="utf-8").read() if os.path.exists(f) else ""
    for s in e["semanas"]:
        if s.get("repaso") or (PARCIAL and s["n"] not in curso.ESCRITAS):
            continue
        if not re.search(r"\bL\[%d\]\s*=" % s["n"], js):
            err("láminas", "la semana %d no tiene dibujo en docs/laminas/est%d.js" % (s["n"], e["n"]))
        pie = PIES.get(s["n"]) or curso.ESCRITAS.get(s["n"], {}).get("lamina", "")
        if not 8 <= len(pie.split()) <= 60:
            err("láminas", "la semana %d: el pie tiene %d palabras" % (s["n"], len(pie.split())))
for e in temario.ERAS:
    if not os.path.exists(os.path.join(ROOT, "docs", "escenas", "e%d.js" % e["n"])) and not PARCIAL:
        err("paisajes", "falta docs/escenas/e%d.js (%s)" % (e["n"], e["nombre"]))
for donde, x in (("hilos", HS), ("historias", HI), ("láminas", PIES)):
    for s in textos(x):
        if not s.startswith("http") and (s.replace("**", "").count("*") % 2 or s.count("«") != s.count("»")):
            err(donde, "cursiva o comillas sin cerrar: %s" % s[:70])

# las imágenes: cada una con su crédito y de dominio público, y todas usadas
IMGS = build_course.imagenes()
usadas = {w["fuente"]["imagen"]["clave"] for w in curso.ESCRITAS.values() if w["fuente"].get("imagen")}
for k, c in IMGS.items():
    if not os.path.exists(os.path.join(ROOT, "docs", "img", c["archivo"])):
        err("imágenes", "falta docs/img/%s" % c["archivo"])
    if not re.search(r"public domain|^CC0|^PD|no restrictions", c["licencia"], re.I):
        err("imágenes", "%s: licencia %s" % (k, c["licencia"]))
if not PARCIAL:
    if set(IMGS) - usadas:
        err("imágenes", "sin usar: %s" % sorted(set(IMGS) - usadas))

# los datos, al día
if not errores or PARCIAL:
    files = build_course.build()
    en_disco = sorted(f for f in os.listdir(build_course.DATA) if f.endswith(".json"))
    if not PARCIAL:
        if en_disco != sorted(files):
            err("datos", "docs/lang/es/data/ no tiene los archivos que arma el build: corré npm run build")
        for nombre, x in files.items():
            p = os.path.join(build_course.DATA, nombre)
            if os.path.exists(p) and open(p, encoding="utf-8").read() != build_course.texto(x):
                err("datos", "%s no está al día: corré npm run build" % nombre)

# la marca: lo que se ve no nombra a las otras apps
OTRAS = re.compile(r"Ágora|agora|La Via|\bC1\b|[Ff]ilosof[ií]a de todo")
for base in ("docs/index.html", "docs/manifest.webmanifest", "docs/sw.js", "docs/css/app.css"):
    pass
for d, _, fs in os.walk(os.path.join(ROOT, "docs")):
    for f in fs:
        if not f.endswith((".js", ".css", ".html", ".webmanifest")):
            continue
        t = open(os.path.join(d, f), encoding="utf-8").read()
        if f.endswith((".js", ".css")):
            t = re.sub(r"/\*.*?\*/|(?<![:\w])//[^\n]*", "", t, flags=re.S)
        for m in OTRAS.finditer(t):
            err(os.path.relpath(os.path.join(d, f), ROOT), "todavía dice «%s»" % m.group(0))

if errores:
    print("\n".join("FAIL " + e for e in errores))
    print("✗ curso: %d problemas" % len(errores))
    sys.exit(1)
print("✓ curso: %d semanas escritas de %d, %d conceptos, %d hilos, %d historias, %d imágenes, %d recorridos"
      % (len(curso.ESCRITAS), len(curso.ESCRITAS) + len(faltan), len(vistos), len(HS), len(HI), len(IMGS),
         len(build_course.build()["course.json"]["recorridos"])))
