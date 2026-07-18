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

Todo lo marcado con `TODO` en el código:

- **[src/data/casillas.js](src/data/casillas.js)** — los 8 versículos, los 11
  retos, el recuerdo y la nota. También `URL_CUMPLEANOS` (la segunda web) para
  el tubito 13.
- **[src/data/final.js](src/data/final.js)** — la carta final, las opciones del
  menú de plan y `MI_WHATSAPP` (tu número, para recibir su elección).

Los 30 códigos ya están cargados tal cual el documento; no hay que tocarlos.

## Las dos fechas

En [src/lib/fechas.js](src/lib/fechas.js):

- **16 de septiembre** — el tubito 13 muestra el botón que redirige a la segunda
  web (antes de esa fecha solo dice "vuelve el 16 de septiembre").
- **15 de diciembre** — la pantalla final se desbloquea. Si ella arma CONTIGO
  antes, la web se lo reconoce y le dice que el sobre la espera ese día.

El año está en la constante `ANIO` (hoy `2026`). Se comparan contra la hora
local del dispositivo, a propósito: es un ritual, no una cerradura.

## Segunda web (cumpleaños)

Es un proyecto aparte con su propia URL. Aquí solo se redirige desde el tubito
13; pon esa URL en `URL_CUMPLEANOS`.
