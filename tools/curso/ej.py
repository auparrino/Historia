# -*- coding: utf-8 -*-
"""Las funciones con que se escribe una semana (ver CONTENIDO.md).

Son dicts con nombre: no hacen nada más que pedir los datos que hacen falta.
«texto» admite *cursiva* y **negrita**, y \\n separa párrafos.
"""


def tramo(texto, glosas=None):
    """Un pedazo de la fuente, con sus notas [[palabra, explicación], …]."""
    return {"texto": texto, "glosas": glosas or []}


def fuente(tipo, titulo, fecha, autor, donde, derechos, traduccion, vista, contexto, quien, para_quien, tramos, no_dice, compara, imagen=None):
    """La fuente de la época.
    tipo: carta, ley, crónica, objeto, foto… (TIPOS_FUENTE en validar_semana.py)
    donde: dónde se guarda hoy el original, o su edición
    derechos: "dp" (dominio público) o "breve" (contada con nuestras palabras,
              con citas textuales cortas)
    traduccion: "propia", "original" (ya estaba en castellano), "resumen"
                (contada por nosotros) o "descripcion" (un objeto o una foto)
    vista: [["qué edición o página se miró", "https://…"], …]
    quien / para_quien / no_dice / compara: lo que hay que preguntarle a toda
              fuente (compara: con qué otra conviene ponerla al lado)
    imagen: la clave que dejó tools/imagen.py, o None"""
    return {"tipo": tipo, "titulo": titulo, "fecha": fecha, "autor": autor, "donde": donde, "derechos": derechos,
            "traduccion": traduccion, "vista": vista, "contexto": contexto, "quien": quien, "para_quien": para_quien,
            "tramos": tramos, "no_dice": no_dice, "compara": compara, "imagen": imagen}


def voz(quien, obra, tesis, razones, objecion, postura=""):
    """Una interpretación: el historiador (o la corriente), su obra con el año,
    qué sostiene, con qué razones y la mejor objeción que le hacen.
    postura: un rótulo de dos a seis palabras."""
    return {"quien": quien, "obra": obra, "tesis": tesis, "razones": razones, "objecion": objecion, "postura": postura}


def debate(pregunta, contexto, voces, acuerdo, abierto):
    """El debate: la pregunta, de dónde viene, dos o más voces, en qué están
    de acuerdo (los hechos que nadie discute) y qué falta saber."""
    return {"pregunta": pregunta, "contexto": contexto, "voces": voces, "acuerdo": acuerdo, "abierto": abierto}


def opcion(texto, quien, porque, objecion):
    """Lo que se podía hacer: quién lo defendió, por qué y qué tiene en contra."""
    return {"texto": texto, "quien": quien, "porque": porque, "objecion": objecion}


def decision(cuando, lugar, situacion, sabian, no_sabian, opciones, que_paso):
    """Un momento en que nadie sabía cómo iba a terminar."""
    return {"cuando": cuando, "lugar": lugar, "situacion": situacion, "sabian": sabian, "no_sabian": no_sabian,
            "opciones": opciones, "que_paso": que_paso}


def punto(nombre, lon, lat, nota, tipo=""):
    """Un lugar del mapa. Ojo: primero la longitud (oeste, negativa)."""
    return {"n": nombre, "lon": lon, "lat": lat, "nota": nota, "t": tipo}


def zona(nombre, borde, nota="", centro=None):
    """Un área aproximada: [[lon, lat], …] (de 4 a 14 puntos, en orden)."""
    return {"n": nombre, "borde": borde, "nota": nota, "centro": centro}


def ruta(nombre, pasa, nota="", ida=True):
    """Un camino: [[lon, lat], …]; ida: con flecha."""
    return {"n": nombre, "pasa": pasa, "nota": nota, "ida": ida}


def mapa(titulo, caja, puntos, zonas=None, rutas=None, nota=""):
    """caja = [oeste, sur, este, norte]; para el Pacífico, el este pasa de 180.
    La semana lleva un mapa, o una lista de dos."""
    return {"titulo": titulo, "caja": caja, "puntos": puntos, "zonas": zonas or [], "rutas": rutas or [], "nota": nota}


def hito(anio, cuando, texto, clave=False, mientras=""):
    """Una fecha. anio: un número para ordenar (negativo antes de Cristo; con
    decimales si hace falta: 1810.4).  cuando: cómo se lee («hacia 3300 a. C.»).
    clave: los 2 o 3 que van a la línea de tiempo general.
    mientras: la región, si pasa en otra parte del mundo al mismo tiempo."""
    return {"a": anio, "cuando": cuando, "texto": texto, "clave": clave, "mientras": mientras}


def obra(tipo, autor, titulo, anio, por_que, dp=False):
    """Para seguir: tipo = historia, memorias, crónica, novela, cuento, poesía,
    teatro, historieta, película, documental, serie, música, museo o sitio.
    dp: se consigue en dominio público."""
    return {"tipo": tipo, "autor": autor, "titulo": titulo, "anio": anio, "por_que": por_que, "dp": dp}
