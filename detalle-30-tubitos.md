# Detalle 30 tubitos — Especificación del proyecto

Documento de trabajo para construir la web en VS Code.

> **Estado (actualizado):** la web ya está construida en **Vite + React** con el
> sistema de diseño claymorfista de la sección 9. Los 30 códigos, el
> rompecabezas CONTIGO, las dos cápsulas de tiempo, la segunda web (cumple.html)
> y el favicon funcionan. El contenido de las 30 casillas, el número de WhatsApp
> y la segunda web están completos. Queda pendiente solo la **carta final**
> (ver sección 4). Repo en git (rama `master`), desplegado en Vercel.

---

## 1. Qué es

Una caja con 30 tubitos de chocolate. Cada tubito lleva un papelito enrollado
con un mensaje y un **código de 6 caracteres**. Ella entra a la web, escribe el
código y se ilumina una casilla del tablero, que revela el contenido de ese
papelito ampliado (versículo comentado, reto, nota o pieza del rompecabezas).

Siete papelitos llevan una ⭐ con una letra y un número de orden. Al juntar las
7 letras en orden se forma la palabra secreta: **CONTIGO**. Escribirla abre la
pantalla final.

**Reglas de diseño que no se negocian:**

- No hay bloqueos por tiempo. Ella va a su ritmo; nada la castiga por avanzar
  rápido.
- Solo dos cosas están atadas a una fecha: la cápsula del cumpleaños y la
  pantalla final.
- Los retos son de crecimiento personal, para ella. Ninguno pide contacto
  conmigo.
- Nada de "días de racha" ni presión: la web acompaña, no persigue.

---

## 2. Fechas clave

| Fecha                | Qué pasa                                                                                                                        |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **16 de septiembre** | Cumpleaños. El código del slot 13 no abre una casilla normal: abre el árbol de corazones, que desde ese día lleva a la **segunda web** (`cumple.html`). Antes, muestra una cuenta regresiva. |
| **15 de diciembre**  | Fin del tiempo. La pantalla final (carta + menú de plan) queda bloqueada hasta esa fecha, aunque ella arme CONTIGO antes.       |

Si ella arma CONTIGO antes del 15 de diciembre, la web se lo reconoce
("resolviste el rompecabezas") y le muestra que el sobre queda esperando esa
fecha. No es un error, es parte del recorrido.

---

## 3. Los 30 códigos

Alfanuméricos de 6 caracteres, sin caracteres ambiguos (no se usan O, 0, I, 1,
L, S). La validación en la web debe ser **case-insensitive** y debe ignorar
espacios y guiones que ella pueda escribir por accidente.

| #   | Código   | Tipo                      | Contenido                                           |
| --- | -------- | ------------------------- | --------------------------------------------------- |
| 1   | `K7M2QX` | Versículo                 | Versículo 1                                         |
| 2   | `B5T9RD` | ⭐ Pieza 1                | Letra **C**                                         |
| 3   | `W3JN6P` | Reto                      | Reto 1                                              |
| 4   | `Z8HC4V` | Versículo                 | Versículo 2                                         |
| 5   | `M6XK2T` | Reto                      | Reto 2                                              |
| 6   | `Q9DW5B` | ⭐ Pieza 2                | Letra **O**                                         |
| 7   | `R4PY7N` | Reto                      | Reto 3                                              |
| 8   | `H2VC8M` | Versículo                 | Versículo 3                                         |
| 9   | `T5NQ3K` | Recuerdo                  | El recuerdo (viaje de noviembre)                    |
| 10  | `X7BW9D` | ⭐ Pieza 3                | Letra **N**                                         |
| 11  | `J3MR6C` | Reto                      | Reto 4                                              |
| 12  | `P8KT2Y` | Versículo                 | Versículo 4                                         |
| 13  | `V6QD4N` | 🎂 **Cápsula cumpleaños** | Redirige a la segunda web (solo desde el 16 de sep) |
| 14  | `C9HX5B` | ⭐ Pieza 4                | Letra **T**                                         |
| 15  | `N2WM7T` | Nota                      | La nota                                             |
| 16  | `D4RK8Q` | Versículo                 | Versículo 5                                         |
| 17  | `Y7CP3V` | Reto                      | Reto 5                                              |
| 18  | `B6NX9M` | ⭐ Pieza 5                | Letra **I**                                         |
| 19  | `K5TQ2W` | Reto                      | Reto 6                                              |
| 20  | `M9DJ4H` | Versículo                 | Versículo 6                                         |
| 21  | `W8VR6P` | Reto                      | Reto 7                                              |
| 22  | `T3KC7X` | ⭐ Pieza 6                | Letra **G**                                         |
| 23  | `Q4MB5N` | Reto                      | Reto 8                                              |
| 24  | `R6WY8D` | Versículo                 | Versículo 7                                         |
| 25  | `X2HN9C` | Reto                      | Reto 9                                              |
| 26  | `P5QV3T` | ⭐ Pieza 7                | Letra **O**                                         |
| 27  | `H8BK4M` | Reto                      | Reto 10                                             |
| 28  | `V9CX6R` | Versículo                 | Versículo 8                                         |
| 29  | `N3TD7W` | Reto                      | Reto 11                                             |
| 30  | `Z5PM2Q` | Cierre                    | Instrucción final del juego                         |

**Reparto:** 8 versículos · 7 piezas (CONTIGO) · 11 retos · 1 recuerdo · 1 nota
· 1 cápsula de cumpleaños · 1 cierre = 30.

> Los papelitos ya están escritos a mano. El orden del tubito dentro de la caja
> no importa: lo que manda es el código escrito en cada papelito. Solo hay que
> asegurarse de que ningún código quede repetido ni sin usar.

---

## 4. Pendiente por definir (contenido)

Ya hecho:

- [x] Los **8 versículos** elegidos y escritos, cada uno con su **cita bíblica**
      (campo `cita`, se muestra bajo el texto en el sobre).
- [x] Los **11 retos** escritos.
- [x] La **nota** y el **recuerdo** escritos.
- [x] Definidas las opciones del **menú de plan** (6, ver sección 7).
- [x] **Número de WhatsApp** → `src/data/final.js` (`MI_WHATSAPP`).
- [x] **Segunda web** (cumpleaños) → `cumple.html`, en el mismo deploy
      (`URL_CUMPLEANOS` en `src/data/casillas.js`).

Falta (**urgente**: la pantalla final ya está abierta desde el 15 dic):

- [ ] Redactar la **carta final** → `src/data/final.js` (`CARTA`).

---

## 5. Pantallas

### 5.1 Bienvenida

Explica el juego en pocas líneas (aquí viven las dos pistas que antes iban en
papelitos):

- Cada chocolate trae un código. Escríbelo aquí y se abre su casilla.
- No hay reloj: ve a tu ritmo, esto es tuyo.
- Algunos papelitos traen una ⭐ con una letra y un número. Guárdalas: forman
  una palabra.
- Lo que esa palabra abre te espera para el 15 de diciembre.

### 5.2 Tablero

30 casillas. Cerradas por defecto; al desbloquearse muestran su contenido y
quedan abiertas para siempre. Debe poder volver a leer cualquier casilla ya
abierta.

Un contador discreto: casillas abiertas y estrellas encontradas (x/7).

### 5.3 Entrada de código

Campo + botón. Estados:

- Código válido y nuevo → abre la casilla y muestra su contenido.
- Código válido ya usado → "Esa casilla ya está abierta" + la vuelve a mostrar.
- Código inválido → "Ese código no existe. Revisa las letras y números." (en
  tono `--alert`, y el campo **se limpia solo**; el error no regaña).

### 5.4 Rompecabezas

Muestra las estrellas encontradas en sus posiciones (1→7) y un campo para
escribir la palabra.

- Palabra correcta **antes del 15 de dic** → "Lo resolviste. El sobre te espera
  el 15 de diciembre."
- Palabra correcta **desde el 15 de dic** → pantalla final.
- Si ya la resolvió antes y vuelve **desde el 15 de dic** → no se le pide otra
  vez: ve el botón «Abrir el sobre ✦».

### 5.5 Final (desbloqueada desde el 15 de diciembre)

- La carta.
- El menú: ella elige el próximo plan. Al elegir, se guarda su elección, se
  muestra una confirmación y aparece un botón que abre **WhatsApp con el mensaje
  listo** hacia mi número (opción 1 de la sección 7). Ella lo envía cuando
  quiera.
- Las 6 opciones del menú (ver sección 7). Se quitó "Sorpréndeme" a propósito:
  la idea es que **ella** elija su premio, no que la decisión vuelva a mí.

---

## 6. Datos y lógica

Estructura sugerida de cada casilla:

```js
{
  id: 1,
  code: "K7M2QX",
  type: "verse" | "star" | "challenge" | "note" | "memory" | "birthday" | "final",
  title: "",
  body: "",
  cita: "PROVERBIOS 3:5",           // solo type === "verse" (referencia bíblica)
  star: { order: 1, letter: "C" }   // solo type === "star"
}
```

- **Progreso:** `localStorage` en el navegador de ella. Guarda los ids abiertos,
  si ya resolvió la palabra y su elección del plan.
- **Fechas:** comparar contra la fecha local del dispositivo. Es fácil de
  saltar cambiando la hora del celular, y eso está bien: no queremos una
  cerradura, queremos un ritual.
- **Modo prueba:** añadir `?fecha=AAAA-MM-DD` a la URL hace que la web se comporte
  como si hoy fuera ese día (para probar las dos cápsulas sin tocar el reloj).
  Se muestra una cintita 🧪 con la fecha simulada y un enlace para salir.
  Ejemplos: `?fecha=2026-09-16` (cumpleaños), `?fecha=2026-12-15` (final).
- **Los códigos van en el cliente.** Cualquiera que abra el código fuente puede
  verlos. Tampoco importa: ella no va a hacer eso, y la gracia es abrir el
  chocolate.

---

## 7. Recibir su elección del plan

`localStorage` guarda la elección solo en el dispositivo de ella; yo nunca la
vería. Opciones, de menos a más trabajo:

1. **La más simple (IMPLEMENTADA):** al elegir, se genera un enlace de WhatsApp
   hacia mi número con el mensaje listo. Ella lo manda cuando quiera. Cero
   backend. `MI_WHATSAPP` ya está en `src/data/final.js`.
2. **Formulario externo** (Formspree, Google Forms embebido): su elección me
   llega por correo. Un poquito más de trabajo, cero servidor propio.
3. **Supabase:** tabla `elecciones` con la opción y la fecha. Es la opción más
   fiel a mi stack, pero es la única que exige configurar algo.

> Se eligió la **opción 1**. Este detalle no necesita base de datos.

**Menú de plan (6 opciones, en `src/data/final.js`):**

- 🧺 Un picnic
- 🍽️ Cena en el restaurante que tú elijas
- 🎶 Un concierto o música en vivo
- 👗 Un vestido
- 🌸 El perfume que te guste
- 🪴 Una orquídea

---

## 8. Stack y despliegue

Elegido: **Vite + React**, sin backend. Estructura real del proyecto:

```
index.html                 ← la caja: fuentes (Fredoka/Nunito/DM Mono) + favicon
cumple.html                ← la segunda web (cumpleaños), mismo deploy
vite.config.js             ← base './', host para el celular, dos entradas (index + cumple)
public/
  favicon.svg              ← estrella clay (pestaña, nítida a cualquier tamaño)
  favicon-16/32.png        ← respaldo pequeño (rasterizado del SVG)
  apple-touch-icon.png     ← 180px (iPhone)
  icon-512.png             ← 512px (PWA)
  site.webmanifest
  video-cumple.mp4         ← el video del cierre de la segunda web
src/
  main.jsx
  App.jsx                  ← orquesta vistas, entrada de código, progreso
  cumple-main.jsx          ← arranque de la segunda web
  SegundaWeb.jsx           ← la segunda web: árbol, carta, razones, video
  styles.css               ← todo el sistema claymorfista (tokens sección 9)
  data/casillas.js         ← los 30 códigos y sus contenidos (+ índice por código)
  data/final.js            ← carta, menú de plan y MI_WHATSAPP
  data/cumpleanos.js       ← mensaje del árbol de corazones (tubito 13)
  data/segundaweb.js       ← nombre, carta, razones y video de la segunda web
  data/arbol.js            ← ramas del árbol (SVG)
  components/Bienvenida.jsx
  components/Tablero.jsx
  components/Casilla.jsx    ← 4 estados + ícono llama (versículo, SVG)
  components/EntradaCodigo.jsx
  components/Sobre.jsx      ← el modal que se "abre" (versículo, reto, etc.)
  components/Rompecabezas.jsx
  components/Final.jsx
  components/Cumpleanos.jsx ← árbol de corazones animado (tubito 13)
  lib/codigos.js           ← normaliza código y palabra (mayúsculas, sin tildes)
  lib/progreso.js          ← localStorage
  lib/fechas.js            ← lógica del 16 sep y el 15 dic + modo prueba ?fecha=
```

**Despliegue:** se hará en **Vercel** (gratis). El repo está en git (rama
`master`); al conectar el repo, Vercel redespliega solo en cada `git push`.
Build `npm run build`, output `dist/`. Elegir un subdominio corto y fácil de
teclear en el celular, porque va a escribir el enlace muchas veces. Netlify o
GitHub Pages también servirían igual (`base: './'` deja las rutas relativas).

**Segunda web (cumpleaños):** otra página del mismo deploy (`cumple.html`). El
árbol del slot 13 lleva allá con `URL_CUMPLEANOS`.

---

## 9. Sistema de diseño — claymorfismo

**Dirección:** las 30 casillas son 30 tubitos de plastilina. Formas infladas,
esquinas muy redondeadas, sombras suaves. Una casilla cerrada se ve **hundida**
(inset); una abierta se ve **inflada** (relieve). Ese contraste es toda la
metáfora, y es donde se gasta el presupuesto visual.

### 9.1 Tipografía

| Rol                                                       | Fuente      | Pesos           |
| --------------------------------------------------------- | ----------- | --------------- |
| Display (títulos, números de casilla, la palabra CONTIGO) | **Fredoka** | 500 / 600 / 700 |
| Cuerpo (versículos, retos, la carta)                      | **Nunito**  | 400 / 600 / 700 |
| Códigos (el input de 6 caracteres)                        | **DM Mono** | 400 / 500       |

```css
@import url("https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700&family=DM+Mono:wght@400;500&display=swap");
```

Reglas:

- Nada por debajo de 400. Los trazos finos se comen las sombras suaves.
- Títulos: `line-height: 1.15` para que las tildes y la **ñ** respiren.
- Cuerpo: mínimo **17px** en móvil.
- El input de código: `DM Mono`, `text-transform: uppercase`,
  `letter-spacing: 0.15em`.

### 9.2 Paleta

Marfil de chocolate blanco sobre lavanda polvo, con dorado solo para las
estrellas. Pasteles apagados, no chillones: es lo que separa el claymorfismo
adulto del look infantil.

```css
:root {
  /* superficies */
  --bg: #e7e3f1; /* lavanda polvo — el fondo */
  --surface: #f8f3eb; /* marfil — la arcilla de las casillas */
  --surface-sunk: #dfdaec; /* casilla cerrada, hundida */

  /* tinta */
  --ink: #4a4453; /* ciruela apagado — nunca negro puro */
  --ink-soft: #8a8296;

  /* acentos */
  --star: #e2a93b; /* dorado — solo para las 7 estrellas */
  --clay: #c98ca7; /* rosa arcilla — botón principal */
  --mint: #a5cbba; /* confirmaciones */
  --alert: #d98c7a; /* código inválido (nunca rojo de error) */

  /* tipografía */
  --font-display: "Fredoka", system-ui, sans-serif;
  --font-body: "Nunito", system-ui, sans-serif;
  --font-code: "DM Mono", ui-monospace, monospace;
}
```

El dorado se reserva **solo** para las estrellas. Si aparece en otro lado, deja
de significar algo.

### 9.3 Tokens de sombra y radio

El claymorfismo se sostiene en tres capas: sombra externa suave, luz interna
arriba, sombra interna abajo.

```css
:root {
  --r-lg: 42px; /* tarjetas grandes */
  --r-md: 28px; /* casillas */
  --r-sm: 18px; /* inputs */
  --r-pill: 999px;

  /* arcilla inflada — casilla abierta, botones, tarjetas */
  --clay-up:
    10px 10px 24px rgba(74, 68, 83, 0.16),
    -6px -6px 18px rgba(255, 255, 255, 0.9),
    inset -5px -5px 12px rgba(74, 68, 83, 0.07),
    inset 5px 5px 12px rgba(255, 255, 255, 0.95);

  /* arcilla hundida — casilla cerrada, input en reposo */
  --clay-down:
    inset 7px 7px 14px rgba(74, 68, 83, 0.14),
    inset -7px -7px 14px rgba(255, 255, 255, 0.85);

  /* presionado — al hacer clic */
  --clay-press:
    inset 4px 4px 10px rgba(74, 68, 83, 0.18),
    inset -4px -4px 10px rgba(255, 255, 255, 0.7);
}
```

Estados de la casilla:

| Estado                           | Fondo            | Sombra                           | Contenido                       |
| -------------------------------- | ---------------- | -------------------------------- | ------------------------------- |
| Cerrada                          | `--surface-sunk` | `--clay-down`                    | Solo el número, en `--ink-soft` |
| Abierta                          | `--surface`      | `--clay-up`                      | Ícono por tipo + número         |
| Estrella abierta                 | `--surface`      | `--clay-up` + borde dorado suave | La letra, grande, en `--star`   |
| Bloqueada por fecha (13 y final) | `--surface-sunk` | `--clay-down`                    | Candadito discreto              |

**Íconos por tipo** (en la casilla abierta): versículo → **llama** (SVG dibujado
a mano, no la cruz; hereda el color con `currentColor`), reto → ✎, nota → ✉,
recuerdo → ❦, cumpleaños → 🎂, cierre → ❋. La estrella no lleva ícono: muestra su
**letra**. El versículo, además, muestra su **cita** bajo el texto en el sobre.

### 9.4 Movimiento

Un solo momento merece animación: **cuando una casilla se abre**. Pasa de
hundida a inflada con un rebote corto (`cubic-bezier(0.34, 1.56, 0.64, 1)`,
~450ms) y el contenido entra con un fade + scale desde 0.92. Es una bolita de
plastilina que se infla.

Todo lo demás, quieto. Los hovers solo suben el peso de Fredoka un escalón
(600 → 700) y aclaran la sombra un punto. Nada de partículas ni confeti.

Respetar `prefers-reduced-motion: reduce` → sin rebote, solo fade.

### 9.5 Principios que no se rompen

- **Móvil primero.** Va a abrirla con el celular en una mano y el chocolate en
  la otra. Las casillas deben ser tocables sin apuntar (mínimo 56px).
- **Sin presión.** Nada de "¡Sigue jugando!", ni rachas, ni contadores
  agresivos. El contador de progreso es discreto y en `--ink-soft`.
- **Releer sin fricción.** En tres meses va a querer volver a lo ya abierto.
  Un toque en una casilla abierta la vuelve a mostrar, siempre.
- **El error no regaña.** Código inválido → `--alert`, tono amable, y el campo
  se limpia solo.
- **Foco visible.** Anillo de foco en `--clay`, grueso y redondeado. Se navega
  con teclado sin adivinar.

### 9.6 Favicon

Una **estrella clay dorada** (`--star`) sobre cuadrado marfil redondeado —
coherente con la regla de que el dorado es solo para las estrellas. La estrella
llena el tile (se reconoce a 16px). Va como `favicon.svg` (nítido a cualquier
tamaño) con respaldos PNG (16/32), `apple-touch-icon` (180) e `icon-512` para
"añadir a inicio". Todo en `public/`, cableado en `index.html`.

---

## 10. Checklist antes de enviar la caja

- [ ] Los 30 papelitos tienen los 30 códigos, sin repetir ni faltar.
- [ ] La web está en línea en Vercel y funcionando (probar los 30 códigos uno por
      uno).
- [x] Poner el WhatsApp (`MI_WHATSAPP`) y la URL de la segunda web
      (`URL_CUMPLEANOS`).
- [ ] Poner la carta (`CARTA`) y redesplegar (`git push` a `master`).
- [ ] Probar la **cápsula de cumpleaños** con `?fecha=2026-09-16`: el slot 13
      muestra el botón que redirige (y sin ese parámetro, se ve con candado).
- [ ] Probar la **pantalla final** con `?fecha=2026-12-15` tras armar CONTIGO
      (usar `?fecha=` es más fácil que cambiar el reloj del equipo).
- [ ] El enlace de la web va escrito en la tapa de la caja o en un papelito
      aparte, no dentro de un tubito.
- [ ] Caja rígida, tubitos apretados con papel o burbuja (el chocolate blanco se
      ablanda y los tubitos se parten).
- [ ] Despachar a inicio de semana, para que no pase el fin de semana en bodega.
