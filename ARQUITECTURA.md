# Cómo está hecha Clío

Un lector en JavaScript plano, sin dependencias, que nació del motor de
[Ágora](https://github.com/auparrino/Filosofia). El contenido se escribe en
Python legible, una semana por archivo, y un build lo convierte en los datos que
lee la app.

```
docs/                     lo que publica GitHub Pages
  index.html, sw.js, manifest.webmanifest
  js/arranque.js          antes de pintar: tema, letra y época guardados
  js/nucleo.js            el estado, el repaso, el orden, el buscador y la copia (sin pantalla)
  js/partes.js            las partes de una semana: fuente, debate, decisión, mapa, tiempo
  js/pasos.js             el camino, los pasos de a una pantalla, las historias, las láminas
  js/explorar.js          la biblioteca, los hilos, la línea de tiempo, las voces, los recorridos, el cuaderno
  js/lector.js            lo común, la semana de corrido, el índice, el repaso, el glosario, los ajustes
  js/camino.js, js/iconos.js   el dibujo del camino y los íconos
  escenas/eN.js           el paisaje N, su camino y sus pasos
  laminas/estN.js         las láminas de la estación N
  img/                    las imágenes de las fuentes, con sus créditos (creditos.json)
  css/app.css             la estructura; lang/es/theme.css, los colores (GENERADO)
  lang/es/data/           los datos (GENERADOS: no se editan)
tools/
  curso/temario.py        las estaciones, las semanas en orden, los paisajes y el encargo de cada una
  curso/numeros.json      los números que ya existen: el chequeo avisa si alguno se mueve
  curso/semanas/wNNN.py   una semana por archivo
  curso/hilos/, curso/historias/, curso/laminas/   los hilos, las historias y el pie de las láminas
  curso/revision/         los informes de la segunda lectura
  curso/ej.py             las funciones con que se escribe una semana
  curso/mapas.py          de longitudes y latitudes a un dibujo
  curso/recorridos.py     los recorridos: salen de las regiones y los ejes del temario
  curso/validar_semana.py, curso/check_curso.py   los chequeos
  curso/build_course.py   arma lang/es/data/
  curso/hacer_revisar.py  arma REVISAR.md
  tema/hacer_tema.py      arma theme.css: cada paisaje, con siete colores y su contraste corregido
  geo/                    las costas, los ríos y los lagos de Natural Earth, comprimidos
  imagen.py               trae una imagen de Wikimedia Commons, solo si es de dominio público
  lib/                    los tests y las herramientas para mirar (ver_semana.js, ver_escenas.js, ver_laminas.js)
```

## Lo que conviene saber

**El orden lo dice la lista, no el número.** El progreso guardado, las notas y las
referencias del texto dependen del número de cada semana, así que no cambia
nunca. `temario.py` es una lista ordenada: para intercalar una semana se la
escribe en su lugar con un número nuevo (141, 142…) y un rótulo que se ve en la
pantalla:

```
s(141, "El título", "seda", [AO], ["ideas"], "cuándo", "qué cubre", "fuente", "debate", "decisión", rot="27 bis")
```

La app ordena por esa lista (`N.vecinas`, `N.siguiente`, el índice, los
recorridos, la luz del paisaje) y muestra el rótulo con `L.rot(n)`. Después hay
que sumar el número a `numeros.json`. Lo prueba `tools/lib/test_lector.js`.

**Las pantallas** salen del hash de la URL: `#inicio`, `#semana/N`,
`#paso/N/clave` (`esencial`, `l1`, `l2`, `l3`, `fuente`, `debate`, `decision`,
`conceptos`, `mapa`; opcionales, `seguir`, `historia`, `cuaderno`), `#corrido/N`,
`#indice`, `#repaso`, `#explorar`, `#hilos`, `#hilo/ID`, `#historias`,
`#historia/ID`, `#laminas`, `#linea`, `#voces`, `#recorridos`, `#recorrido/ID`,
`#glosario`, `#cuaderno` y `#ajustes`.

**Lo guardado** va en una sola clave, `clio.lector.v1`: lo leído, los pasos, las
posiciones (`51-dec` y `51-deb`), las tarjetas, las notas, los ajustes. La copia es
`{app: "clio", tipo: "lector", version: 1, exportado, estado}`. En el mismo
origen viven Ágora y La Via: Clío nunca lee ni borra una clave o una caché que no
empiece con `clio`, y rechaza la copia de otra app.

**Sin internet.** El service worker guarda al instalarse el caparazón, el índice y
todo lo que el índice lista (estaciones, paisajes, láminas, imágenes). Responde
desde la caché y actualiza por detrás.

**Los mapas.** La semana da una caja `[oeste, sur, este, norte]`, lugares, zonas y
rutas en grados. El build recorta la costa (con más detalle si el mapa es de
cerca), proyecta y ubica los nombres para que no se pisen; al que no entra le
queda el número, con su nombre en la lista de abajo. La costa es la de hoy.

**Los paisajes.** `ERAS`, en `temario.py`, define 21, por época y lugar; cada
semana lleva el suyo (`data-era` en `<html>`). `?era=N` en la URL lo fija para
mirarlo. La luz va del amanecer al atardecer a medida que avanzan las semanas de
ese paisaje, y la lámina de la semana le da su tono.

**Versión.** La de `package.json` tiene que coincidir con `APP_VERSION` de
`docs/js/lector.js` y `VERSION` de `docs/sw.js`. Subila en cada publicación: es lo
que hace que los teléfonos tiren la caché vieja.

## Los tests

- `npm test`: el contenido (`tools/curso/check_curso.py`), el núcleo y los datos
  (`tools/lib/test_lector.js`), la versión y las rutas que citan los `.md`.
- `npm run check`: lo mismo para el contenido, mientras se está escribiendo.
- `npm run smoke`: la vida de un lector, la biblioteca, cada pantalla de cada
  semana a 360 px y los paisajes de día, de noche y en una computadora. Por partes:
  `node tools/lib/smoke.js lector`, `biblioteca`, `semanas` o `paisajes`.
- El CI (`.github/workflows/test.yml`) corre todo en `main` y en los pull requests,
  y controla que el build reproduzca `docs/`.

Para mirar una semana como la ve el lector, pantalla por pantalla:
`node tools/lib/ver_semana.js carpeta 51 --oscuro`.
