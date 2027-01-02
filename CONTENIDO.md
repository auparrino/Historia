# Cómo se escribe una semana de Clío

Clío es una app para **leer** historia en el celular. El lector arranca de
cero y es inteligente. Cada semana responde lo mismo: qué pasó, por qué
creemos que pasó así, quién lo cuenta y qué se discute.

- El encargo de cada semana está en `tools/curso/temario.py`: título, qué
  cubre, qué fuente, qué debate, qué decisión. Orienta; si al investigar
  aparece algo mejor o el encargo tiene un error, cambialo y decilo.
- El modelo es `tools/curso/semanas/w051.py` (Potosí). Copiá su **forma**, no
  sus frases.
- Las funciones (`fuente`, `debate`, `voz`…) están en `tools/curso/ej.py`.

## La exactitud (lo que más importa)

1. **Ninguna cita entre «» sin haber visto la fuente** en esta sesión, con
   una página, un libro digitalizado o un artículo abierto delante. Si no la
   viste, parafraseá («en resumen, decía que…»). Vale también para
   historiadores: no inventes frases de nadie.
2. **Cada fecha, cifra, nombre y autoría se comprueba.** Wikipedia sirve para
   orientarse; lo importante se confirma con una fuente académica, un
   archivo, un museo, una enciclopedia especializada o el documento mismo.
3. **Si se discute, se dice:** el rango y el porqué. «Entre 500.000 y 800.000,
   según cómo se cuente a…». Nunca un número solo cuando hay pelea.
4. **Los hechos probados no se discuten.** En genocidios, dictaduras y
   guerras, el debate va sobre causas, responsabilidades, nombres y memoria.
   La negación se cuenta como negación, con quién la sostiene y por qué es
   falsa; nunca es una «voz» más.
5. **Conflictos abiertos y pasado reciente:** tono sobrio, hechos con fecha,
   las posiciones bien contadas por quienes las sostienen, sin adjetivos. Lo
   que cambia rápido lleva la fecha hasta la que se sabe. Nada de tomar
   partido, ni de igualar lo que no es igual.
6. **Las obras de historiadores** van con título y año reales, comprobados. Si
   hay edición en castellano y estás seguro del título, usalo.
7. **Lo que no se pudo confirmar** va en `dudas` (una oración por duda, clara
   para el lector), y en el texto se escribe con cautela o no va.
8. Solo se copia texto de **dominio público** (autor muerto hace más de 70
   años; ojo con las traducciones modernas, que tienen derechos). Lo que tiene
   derechos se cuenta (`derechos="breve"`, `traduccion="resumen"`) con citas
   cortas. Las traducciones son propias, hechas desde el original o desde una
   versión vieja de dominio público, y se dice cuál. OpenStax y los manuales
   no se copian ni se adaptan.

## Dónde buscar

- **Con WebSearch y WebFetch** (o el agente `web-fetch`): son la vía normal.
  Wikipedia y Wikisource se leen por ahí; por `curl` cortan si hay muchos
  pedidos seguidos (si usás curl, poné
  `-A "clio-lector/0.1 (educational reader build script)"` y esperá entre uno
  y otro).
- Con `curl` andan Project Gutenberg, archive.org, Fordham (sourcebooks),
  Avalon (Yale), Cervantes Virtual, Cambridge Core y PMC (lo abierto), SciELO,
  Redalyc, memoria.fahce, museos, argentina.gob.ar.
- **Nada de copias no autorizadas** de libros o artículos (dokumen.pub, vdoc.pub,
  Scribd, Sci-Hub, LibGen y parecidos) ni de esquivar muros de pago: lo que no
  está abierto en un sitio legítimo queda como no visto.
- **No uses Firecrawl** ni generadores de imágenes ni nada que gaste créditos.
- Las páginas bajadas van a tu carpeta temporal, no al repo.

## Las partes

Los largos los controla `python3 tools/curso/validar_semana.py NN`.

- **`title`** (el del temario), **`tema`** (una línea para el índice),
  **`focus`** (20 a 75 palabras: una escena o una pregunta que enganche) y
  **`keys`** (4 a 7): lo que hay que llevarse. Vuelven en el repaso.
- **`lesson`**: `intro` (60 a 190 palabras) y **tres partes fijas**: qué pasó
  (4 a 7 bloques), por qué (2 a 5), qué cambió y qué siguió igual (2 a 5).
  Cada bloque es **una pantalla de celular**: `h` (título) y `r` (60 a 210
  palabras, en 2 a 4 párrafos cortos separados con `\n`). Opcionales: `table`,
  `ex` ([cita o ejemplo, de dónde sale]), `warn` (el «Ojo»: una confusión o un
  mito), `tip` («Fijate»), `more`. No más de dos opcionales por bloque.
- **`fuente`**: una sola, real, de la época. Quién la hizo, para quién, qué no
  dice y con qué compararla. Los tramos van textuales (o contados, si tiene
  derechos), cortos, con las palabras difíciles en las glosas. En `vista`, qué
  edición miraste, con su dirección. Si es un objeto, una foto o una imagen,
  `traduccion="descripcion"`: los tramos la describen por partes, y conviene
  traer la imagen: buscala en Wikimedia Commons y
  `python3 tools/imagen.py w051-nombre "File:….jpg"` (solo baja dominio
  público o CC0; mirala con Read antes de describirla). Después,
  `imagen={"clave": "w051-nombre", "alt": "qué se ve", "pie": "qué es"}`.
- **`debate`**: una pregunta concreta; de 2 a 4 voces con nombre, obra y año;
  qué sostienen, por qué (sus razones de verdad, en su mejor versión) y la
  mejor objeción. Después, lo que nadie discute y lo que sigue abierto.
- **`decision`**: un momento real, con fecha y lugar, en que alguien tenía que
  decidir sin saber el final. El lector entra en la escena («Sos…» o «Estás…»).
  Opciones que alguien defendió de verdad (`quien`), cada una con su razón y su
  costo. En `que_paso`, qué pasó, sin moraleja. Con víctimas de por medio, la
  escena se pone del lado del que tenía poder de decidir o de resistir, y nunca
  se juega con el sufrimiento.
- **`vocab`** (8 a 12): [término, definición, un ejemplo, con qué no
  confundirlo]. No repitas un término de otra semana (el validador avisa).
- **`mapa`**: de 4 a 12 lugares con **longitud y latitud** reales (longitud
  primero; oeste y sur, negativos), zonas aproximadas y rutas. Uno, o una lista
  de dos. Cada lugar dice por qué está.
- **`linea`** (7 a 13 fechas): de 2 a 4 van con `clave=True` (pasan a la línea
  de tiempo general) y de 2 a 4 con `mientras="en el Japón"`: qué pasaba en
  otra parte del mundo.
- **`seguir`** (4 a 8): libros de historia, ficción y algo para ver, que
  existan, con autor, título y año comprobados y una razón para elegirlos. Los
  que se consiguen en castellano, primero; si no hay traducción, avisalo.
- **`lamina`** (15 a 50 palabras): el pie del dibujo de la semana, solo si no está en
  `tools/curso/laminas/`. El dibujo ya está hecho: mirá qué muestra en `L[NN].que`, en
  `docs/laminas/` (el archivo de tu estación), y que la semana lo explique.
- **`fuentes`** (5 a 30): lo que consultaste de verdad, con su dirección.

## Cómo suena

- **Castellano rioplatense con voseo**, claro y cálido: «fijate», «pensá»,
  «vas a ver». Nada de «tú» ni de «vosotros». Las fuentes viejas quedan en su
  castellano.
- **Escenas y cosas concretas** antes que abstracciones: un nombre, un oficio,
  qué se comía, cuánto costaba. Después, la idea.
- **Cada término técnico se explica la primera vez**, en la misma oración.
- Párrafos de 2 a 4 oraciones. Oraciones cortas. Verbos en vez de sustantivos
  («la gente se mudó», no «se produjo un proceso migratorio»).
- **Sin tics de texto automático:** nada de «no fue X, sino Y» una y otra vez,
  frases de cierre solemnes, tríos de adjetivos, guiones largos por todos
  lados, «cabe destacar», «en definitiva», «un antes y un después», preguntas
  retóricas en cadena. Una vez, sí; un tic, no.
- Decí quién hizo las cosas. «Murieron» está bien para una peste; para una
  matanza, decí quién mató.
- Nada de exotismo ni de condescendencia: cada pueblo, con sus nombres, sus
  razones y sus peleas internas. «Personas esclavizadas» o «esclavizados» mejor
  que «esclavos» cuando se habla de la trata. Los nombres de pueblos, los que
  usan ellos, con el conocido al lado.
- Ni héroes ni villanos de cartón: qué querían, qué podían y qué hicieron.
- Las referencias a otras semanas van con su número («semana 47»), y solo si
  esa semana trata el tema (miralo en el temario).

## Revisar una semana

La lee entera alguien distinto del que la escribió. Revisar es corregir el
archivo, con fuentes:

1. Cada cita entre «» se busca en su fuente. Si no aparece igual, se corrige o
   se convierte en paráfrasis.
2. Cada fecha, cifra, cargo, lugar, obra y año. También las coordenadas y las
   fechas «mientras tanto».
3. Las voces del debate: ¿dijo eso? ¿en esa obra? ¿su mejor argumento está?
4. ¿Falta alguien? Mujeres, trabajadores, pueblos originarios, el otro lado.
5. ¿Se entiende arrancando de cero? ¿Suena a persona? ¿Hay tics?
6. Lo que no se confirma, sale del texto o va a `dudas`.
7. El validador en ✓. Y un informe en `tools/curso/revision/wNNN.md`: qué se
   corrigió (antes → después, con la fuente), qué se confirmó y qué queda sin
   confirmar.

Antes de empezar, leé la nota que dejó quien la escribió, en
`tools/curso/revision/notas-escritura.json`: dice qué quedó flojo. Lo que
descansa solo en Wikipedia se confirma con una obra o institución académica.

### Si se agota el cupo de búsquedas

WebSearch tiene un cupo compartido. Cuando avisa que se terminó:

- No se esquiva: nada de buscadores ni catálogos por curl (tampoco el buscador
  de archive.org, OpenAlex o Crossref), ni proxies, ni Wayback. Sí se pueden
  abrir páginas cuya dirección ya se conoce.
- **Al escribir:** nada de memoria. Lo que no se vio en una página abierta
  sale del texto o va a `dudas`, sin excepción, y se cuenta en la nota.
- **Al revisar:** una segunda lectura sin buscador no vale. Si el cupo está
  agotado, no sigas ni escribas el informe: dejá lo que ya hayas corregido con
  fuente, devolvé `ok: false` y decí «sin cupo». La semana se revisa después.

`REVISAR.md` se arma solo con esos informes y con las `dudas`
(`python3 tools/curso/hacer_revisar.py`).
