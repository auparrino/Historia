# -*- coding: utf-8 -*-
"""Los recorridos: las mismas semanas, en distinto orden o recortadas.

Casi todos salen solos del temario, por región o por eje; así una semana
que se agrega entra donde corresponde.  Los repasos van solo en el curso
entero.
"""
# {id, nombre, bajada, y: semanas (una lista) | region | ejes}
RECORRIDOS = [
    {"id": "todo", "nombre": "El curso entero", "bajada": "Todo el mundo, en orden, del origen humano a hoy."},
    {"id": "veinte", "nombre": "Veinte para empezar", "bajada": "Las bisagras: si tenés unos meses, empezá por acá.", "semanas": None},
    {"id": "argentina", "nombre": "La Argentina", "bajada": "Desde antes de que existiera hasta hoy.", "region": ["Argentina"]},
    {"id": "america-latina", "nombre": "América Latina", "bajada": "De las primeras ciudades a las democracias de hoy.", "region": ["América Latina", "Argentina"]},
    {"id": "africa", "nombre": "África", "bajada": "De donde venimos todos a los países de hoy, contada desde adentro.", "region": ["África"]},
    {"id": "asia", "nombre": "Asia y el Pacífico", "bajada": "Donde vivió casi siempre la mayor parte de la humanidad.", "region": ["Asia oriental", "Asia del sur y del sudeste", "Oceanía"]},
    {"id": "medio-oriente", "nombre": "Medio Oriente", "bajada": "De las primeras ciudades a los conflictos de hoy.", "region": ["Medio Oriente"]},
    {"id": "europa", "nombre": "Europa y los Estados Unidos", "bajada": "De la polis a la Unión Europea, con lo que costó afuera.", "region": ["Europa", "América del Norte"]},
    {"id": "originarios", "nombre": "Pueblos originarios", "bajada": "Antes, durante y después de los imperios: los que siguen estando.", "ejes": ["pueblos originarios"]},
    {"id": "mujeres", "nombre": "Mujeres e infancia", "bajada": "La mitad de la humanidad, y el tiempo en que todos fuimos chicos.", "ejes": ["mujeres", "infancia"]},
    {"id": "trabajo", "nombre": "Trabajo, plata y pan", "bajada": "Quién trabajó, para quién y qué se comía.", "ejes": ["trabajo", "economía"]},
    {"id": "esclavitud", "nombre": "Esclavitud y libertad", "bajada": "De las deudas de Babilonia a las abolicionistas, y lo que quedó.", "ejes": ["esclavitud"]},
    {"id": "naturaleza", "nombre": "Clima, pestes y ciencia", "bajada": "Lo que no decidieron los reyes.", "ejes": ["clima", "enfermedades", "ciencia"]},
    {"id": "creencias", "nombre": "Religiones e ideas", "bajada": "En qué creyó la gente y qué hizo con eso.", "ejes": ["religión", "ideas"]},
    {"id": "cotidiana", "nombre": "La vida de todos los días", "bajada": "Casas, comidas, fiestas, noticias.", "ejes": ["vida cotidiana"]},
    {"id": "oficio", "nombre": "El oficio", "bajada": "Cómo se hace historia: fuentes, versiones, falsificaciones y una investigación propia.", "ejes": ["oficio"]},
]


def armar(todas):
    """[{id, nombre, bajada, semanas}] con las semanas que ya están escritas."""
    import temario
    hay = [w["week"] for w in todas]
    out = []
    for r in RECORRIDOS:
        if r["id"] == "todo":
            ns = hay
        elif r["id"] == "veinte":
            ns = [n for n in temario.VEINTE if n in hay]
        else:
            ns = [w["week"] for w in todas if not w.get("repaso") and
                  (set(w["region"]) & set(r.get("region", [])) or set(w["ejes"]) & set(r.get("ejes", [])))]
        if ns:
            out.append({"id": r["id"], "nombre": r["nombre"], "bajada": r["bajada"], "semanas": ns})
    return out
