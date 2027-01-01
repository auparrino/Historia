# Para Claude

- El dueño trabaja en español rioplatense: contestá igual, corto y sin tecnicismos de más.
- Clío es una app de lectura de historia, sin preguntas ni ejercicios. Si te piden «seguí con el plan», leé `PLAN.md` y tomá el primer paso pendiente.
- El contenido está en `tools/curso/semanas/wNNN.py` y sus reglas en `CONTENIDO.md`. La exactitud es lo que más importa: ninguna cita entre comillas sin haber visto la fuente.
- Los números de semana no cambian nunca: lo nuevo se intercala con un rótulo (`ARQUITECTURA.md`).
- Después de tocar contenido: `python3 tools/curso/validar_semana.py NN`, `npm run build` y commiteá también `docs/lang/es/data/`. Antes de pushear: `npm test`, `npm run lint` y, si tocaste la pantalla, `npm run smoke`.
- Todo lo que la app guarda empieza con `clio`. Ágora vive en el mismo dominio: no toques sus datos ni su repo.
