# Plan de Clío

Para retomar: leé este archivo, `CONTENIDO.md` y `ARQUITECTURA.md`, y seguí por
el primer paso pendiente. Qué semanas faltan escribir, arreglar o revisar lo dice
`python3 tools/curso/pendientes.py`. Cada semana la escribe un agente (esfuerzo
medio) y la lee otro; las instrucciones son las de `CONTENIDO.md`.

## Estado

| Paso | Qué | Estado |
|---|---|---|
| 1 | Comparar planes de estudio y cursos, y armar el temario (`TEMARIO.md`, `tools/curso/temario.py`) | hecho |
| 2 | El motor, tomado de Ágora y adaptado: fuente, debate, decisión, mapa, línea de tiempo, voces | hecho |
| 3 | La semana modelo (51, Potosí) con su paisaje y su lámina, mirada en el celular | hecho |
| 4 | Escribir las otras 125 semanas y leerlas de nuevo con otro agente | hecho (informes en `tools/curso/revision/`) |
| 5 | Los 21 paisajes y las 126 láminas | hecho (los pies de las estaciones 7 y 10 a 14 los escribe cada semana, en `lamina`) |
| 6 | Los 12 hilos, las 14 historias por entregas y los 16 recorridos, cada uno leído por otro agente | hecho |
| 7 | Pruebas, todas las semanas abiertas en un navegador, documentación y publicar en la rama | hecho |
| 8 | Pasar a `main` | hecho |
| 9 | Prender GitHub Pages | hecho |
| 9b | Tercera lectura, con fuentes académicas, de 29 semanas: 53, 57, 58, 61, 69, 73, 75-77, 79, 81-89, 91, 94, 97, 102, 103, 112, 114, 116, 117 y 119 | hecho |
| 9c | Tercera lectura de otras 22 (43, 46-48, 54, 55, 62, 65, 67, 68, 71, 72, 74, 92, 96, 98, 104, 105, 111, 113, 115 y 118) y control de los mapas | hecho |
| 9d | Tercera lectura de las restantes. Faltan 20: 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 131, 132, 133, 134, 135, 136, 137, 138, 139. Algunas pueden tener correcciones a medias de una tanda frenada | **en curso** |
| 9e | Después: comparar los hilos y las historias con lo corregido en las semanas de 9d | pendiente |
| 10 | Leer a mano lo de `REVISAR.md`, empezando por la Argentina y los conflictos abiertos | pendiente |

## Decisiones

- **Nombre:** Clío, la musa de la historia. Todo lo que se guarda empieza con
  `clio` (`clio.lector.v1`, cachés `clio-…`), así no se mezcla con Ágora ni
  con La Via, que viven en el mismo dominio.
- **140 semanas en 14 estaciones.** El número de una semana es su nombre y no
  cambia. Una semana nueva lleva el número que sigue al más alto, se pone en
  su lugar de la lista de `temario.py` y se muestra con su rótulo («27 bis»).
- **Sin ejercicios:** se sacó el «duelo de ideas» de Ágora. Quedan las fichas
  del repaso, que son de relectura, y elegir una posición en la decisión y en
  el debate, que no tiene respuesta correcta.
- **Los mapas** se dibujan acá, sobre las costas de Natural Earth (dominio
  público). Las imágenes de fuentes, solo de dominio público o CC0, con su
  crédito en `docs/img/creditos.json`.
- **La publicación:** sale de `main`, carpeta `docs/`, con GitHub Pages:
  https://auparrino.github.io/Historia/
