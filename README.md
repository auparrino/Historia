# Clío — la historia de todo el mundo, para leer

Una app para **leer** historia desde el celular: **140 semanas en catorce
estaciones**, del origen humano a hoy, en castellano rioplatense y para alguien
que arranca de cero. Está hecha a la manera de
[Ágora](https://github.com/auparrino/Filosofia), la app de filosofía: el mismo
camino con su paisaje, los pasos de a una pantalla, el repaso con fichas, la
biblioteca y el cuaderno. Sin puntajes, rachas ni ejercicios.

Cada semana contesta lo mismo: qué pasó, por qué creemos que pasó así, quién lo
cuenta y qué se discute.

| Estación | Semanas | De qué va |
|---|---|---|
| 1 · De dónde venimos | 1-10 | del origen en África a las primeras ciudades, en los dos lados del mundo |
| 2 · Imperios, dioses y ciudades | 11-20 | Persia, Grecia, la India, China y Roma |
| 3 · Creer y comerciar | 21-30 | África antes del 1000, Bizancio, el islam, los Tang, los mayas, los vikingos |
| 4 · Un mundo de rutas | 31-40 | el Índico, los Song, los mongoles, Malí, la Peste Negra, la Polinesia |
| 5 · Los mundos se chocan | 41-50 | mexicas, incas, otomanos, 1492 y la conquista |
| 6 · Plata, azúcar y fe | 51-60 | Potosí, la colonia, la trata, el Japón de los Tokugawa, la ciencia nueva |
| 7 · La era de las revoluciones | 61-70 | la máquina, Túpac Amaru, París, Haití, las independencias |
| 8 · El mundo del vapor | 71-80 | la abolición, la India, China, Meiji, el reparto de África, Oceanía |
| 9 · Del Río de la Plata a la Argentina | 81-90 | de los pueblos originarios al Centenario |
| 10 · Las catástrofes | 91-100 | dos guerras mundiales, el genocidio armenio, el Holocausto |
| 11 · El mundo partido | 101-110 | la Guerra Fría, las descolonizaciones, 1989 |
| 12 · América Latina en el siglo XX | 111-120 | de la Revolución mexicana a hoy, con la Argentina en el centro |
| 13 · Nuestro tiempo | 121-130 | Irán, Sudáfrica, China, Rusia y Ucrania, las pestes, el clima |
| 14 · El oficio de historiar | 131-140 | leer fuentes, comparar versiones, cazar falsificaciones, investigar |

El temario sale de comparar 27 planes de estudio y cursos, la UBA entre ellos:
está en [TEMARIO.md](TEMARIO.md). Lo que no se pudo confirmar, semana por
semana, está en [REVISAR.md](REVISAR.md).

## Cómo se usa

**El camino** es la pantalla de entrada: el paisaje de la época y el lugar, la
lámina de la semana y sus pasos.

1. **Lo esencial,** en dos pantallas.
2. **La lección,** en tres pasos: qué pasó, por qué, qué cambió y qué siguió igual.
3. **La fuente:** una carta, una ley, una crónica, un objeto o una foto de la
   época, con cuatro preguntas: quién la hizo, para quién, qué no dice y con qué
   compararla.
4. **El debate:** dos o más historiadores, con sus razones y su mejor objeción.
   Podés marcar cuál te convence.
5. **La decisión:** un momento en que nadie sabía cómo terminaba. Elegís y ves
   quién estaba con vos y qué tenés que contestar.
6. **Los conceptos,** en fichas: un ejemplo, la definición y con qué no confundirlo.
7. **El mapa y el tiempo:** los lugares, las rutas, las fechas y qué pasaba
   mientras tanto en otra parte.
8. *Opcional:* **para seguir** (libros, novelas, películas y de dónde sale la
   semana), **la historia por entregas** y **tu cuaderno.**

El que prefiere no cortar tiene la semana **de corrido**, en una página.

**El repaso** trae de vuelta lo esencial y los conceptos de lo leído: al día
siguiente, a la semana, al mes, a los tres meses y después cada seis.

**La biblioteca** tiene el buscador de todo y ocho puertas: el curso entero, los
recorridos (por región, por tema o veinte semanas para empezar), **los hilos**
que cruzan épocas (el pan, las fronteras, las pestes, las revoluciones…), las
**historias por entregas** (una por estación, verdaderas), las láminas, la línea
de tiempo general, **las voces** (los historiadores y qué discuten) y el glosario.

**Ajustes** (el engranaje): tema, tamaño de letra, exportar, importar y reiniciar,
con el cuaderno o sin él.

## En el celular

Es una app web que se instala y se lee sin internet después de abrirla una vez.
Para publicarla, en GitHub: *Settings → Pages → Deploy from a branch*, la rama y
la carpeta `/docs`. Después, en `https://auparrino.github.io/Historia/`:
- **Android (Chrome):** *Instalar app*.
- **iPhone (Safari):** *Compartir → Agregar a inicio*.

Puede vivir en el mismo dominio que Ágora sin tocarla: todo lo que guarda
empieza con `clio`.

## Cómo está hecha

Un sitio estático, sin dependencias. El detalle, en
[ARQUITECTURA.md](ARQUITECTURA.md); para escribir o corregir, en
[CONTENIDO.md](CONTENIDO.md); el estado del proyecto, en [PLAN.md](PLAN.md).

```sh
npm run build      # arma los datos de lectura
npm test           # el contenido, los datos, el núcleo, la versión y las rutas
npm run lint       # eslint
npm run smoke      # la app entera en Chromium: cada pantalla de cada semana
npm start          # http://localhost:8000
```

Las costas de los mapas son de [Natural Earth](https://www.naturalearthdata.com/)
(dominio público). Las imágenes de las fuentes son de dominio público o CC0, con
su crédito en `docs/img/creditos.json`. Los paisajes y las láminas son dibujos
propios. La letra es Atkinson Hyperlegible (OFL).
