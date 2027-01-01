# -*- coding: utf-8 -*-
"""Trae de Wikimedia Commons la imagen de una fuente, solo si es de dominio
público, la achica y anota de dónde sale.

  python3 tools/imagen.py w006-tablilla "File:Nombre del archivo.jpg"

Deja docs/img/w006-tablilla.jpg y su crédito en docs/img/creditos.json.  En
la semana: imagen={"clave": "w006-tablilla", "alt": "qué se ve", "pie": "…"}.
Necesita Pillow.  Si la licencia no es de dominio público (o CC0), no la baja.
"""
import fcntl
import io
import json
import os
import re
import subprocess
import sys
import urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, "docs", "img")
UA = "clio-lector/0.1 (educational reader, build script)"
MAX = 900


def traer(url):
    return subprocess.run(["curl", "-sfL", "-m", "90", "--retry", "3", "--retry-delay", "4", "-A", UA, url], check=True, capture_output=True).stdout


def main():
    if len(sys.argv) != 3 or not re.match(r"^w\d{3}-[a-z0-9-]+$", sys.argv[1]):
        sys.exit(__doc__)
    from PIL import Image
    clave, titulo = sys.argv[1], sys.argv[2]
    if not titulo.startswith("File:"):
        titulo = "File:" + titulo
    q = urllib.parse.urlencode({"action": "query", "titles": titulo, "prop": "imageinfo", "iiprop": "url|extmetadata|size",
                                "iiurlwidth": "1280", "format": "json"})
    pag = list(json.loads(traer("https://commons.wikimedia.org/w/api.php?" + q))["query"]["pages"].values())[0]
    if "imageinfo" not in pag:
        sys.exit("Commons no tiene «%s»" % titulo)
    ii = pag["imageinfo"][0]
    meta = {k: re.sub(r"<[^>]+>", "", str(v.get("value", ""))).strip() for k, v in ii["extmetadata"].items()}
    lic = meta.get("LicenseShortName", "")
    if not re.search(r"public domain|^CC0|^PD|no restrictions", lic, re.I):
        sys.exit("La licencia es «%s»: no es de dominio público, buscá otra." % lic)
    im = Image.open(io.BytesIO(traer(ii.get("thumburl") or ii["url"]))).convert("RGB")
    im.thumbnail((MAX, MAX * 1.3))
    os.makedirs(IMG, exist_ok=True)
    im.save(os.path.join(IMG, clave + ".jpg"), quality=78, optimize=True, progressive=True)
    autor = re.sub(r"\s+", " ", meta.get("Artist", ""))[:90]
    cred = {"archivo": clave + ".jpg", "ancho": im.width, "alto": im.height, "pagina": ii["descriptionurl"], "licencia": lic,
            "credito": "Wikimedia Commons, %s%s." % ("dominio público" if not lic.startswith("CC0") else "CC0", "; " + autor if autor else "")}
    p = os.path.join(IMG, "creditos.json")
    with open(p + ".lock", "w") as lk:
        fcntl.flock(lk, fcntl.LOCK_EX)
        todo = json.load(open(p, encoding="utf-8")) if os.path.exists(p) else {}
        todo[clave] = cred
        with open(p, "w", encoding="utf-8") as f:
            json.dump(dict(sorted(todo.items())), f, ensure_ascii=False, indent=1)
            f.write("\n")
    os.remove(p + ".lock")
    print("docs/img/%s.jpg %dx%d, %d KB\n%s\n%s\n%s" % (clave, im.width, im.height, os.path.getsize(os.path.join(IMG, clave + ".jpg")) // 1024,
                                                      lic, cred["credito"], cred["pagina"]))


if __name__ == "__main__":
    main()
