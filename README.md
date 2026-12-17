# Un tiempo para todo — Detalle 30 tubitos

Web-regalo: una caja con 30 tubitos de chocolate. Cada uno trae un código de 6
caracteres. Ella lo escribe y se abre una casilla del tablero con su contenido
(versículo, reto, nota, recuerdo o una pieza ⭐). Las 7 estrellas forman la
palabra **CONTIGO**, que abre la pantalla final el 15 de diciembre.

Sin backend. El progreso vive en `localStorage`, en el navegador de ella.

## Correr en local

```bash
npm install
npm run dev
```

Se abre en `http://localhost:5173`.

## Construir para producir

```bash
npm run build     # genera dist/
npm run preview   # sirve dist/ para revisar
```

Despliega la carpeta `dist/` en Netlify, Vercel o GitHub Pages (todo gratis).
`vite.config.js` usa `base: './'` para que funcione con rutas relativas en
cualquiera de las tres.

## Qué falta por rellenar (contenido)

Solo una cosa, marcada con `TODO`:

- **[src/data/final.js](src/data/final.js)** — `CARTA`, la carta final. Se ve
  desde el 15 de diciembre.

Todo lo demás ya está escrito:

- **[src/data/casillas.js](src/data/casillas.js)** — los 30 códigos y su
  contenido (8 versículos con cita, 11 retos, el recuerdo, la nota, las 7
  estrellas y el cierre).
- **[src/data/final.js](src/data/final.js)** — el menú de plan y `MI_WHATSAPP`.
- **[src/data/cumpleanos.js](src/data/cumpleanos.js)** — el mensaje del árbol
  de corazones (tubito 13).
- **[src/data/segundaweb.js](src/data/segundaweb.js)** — la segunda web: carta,
  razones y video.

## Las dos fechas

En [src/lib/fechas.js](src/lib/fechas.js):

- **16 de septiembre** — el tubito 13 abre el árbol de corazones. Antes de esa
  fecha muestra una cuenta regresiva; desde ese día, el botón «Abrir tu regalo»
  que lleva a la segunda web.
- **15 de diciembre** — la pantalla final se desbloquea. Si ella arma CONTIGO
  antes, la web se lo reconoce y le dice que el sobre la espera ese día.

El año está en la constante `ANIO` (hoy `2026`). Se comparan contra la hora
local del dispositivo, a propósito: es un ritual, no una cerradura.

Para probarlas sin tocar el reloj, añade `?fecha=AAAA-MM-DD` a la URL (por
ejemplo `?fecha=2026-09-16` o `?fecha=2026-12-15`).

## Segunda web (cumpleaños)

Es otra página del mismo deploy: [cumple.html](cumple.html), con el componente
[src/SegundaWeb.jsx](src/SegundaWeb.jsx) y el contenido en
[src/data/segundaweb.js](src/data/segundaweb.js). `vite.config.js` la construye
junto a `index.html`, y `URL_CUMPLEANOS` (en `src/data/casillas.js`) apunta a
ella.
