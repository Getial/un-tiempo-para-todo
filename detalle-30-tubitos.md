# Detalle 30 tubitos — Especificación del proyecto

Documento de trabajo para construir la web en VS Code.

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
| **16 de septiembre** | Cumpleaños. El código del slot 13 no abre una casilla normal: redirige a una **segunda web** que solo es visible desde ese día. |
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

- [ ] Elegir los **8 versículos** de la lista de 20 y redactarlos en la versión
      preferida (RVR1960 / NVI / NTV).
- [ ] Elegir los **11 retos** de la lista de 20.
- [ ] Redactar la **carta final**.
- [ ] Definir las opciones del **menú de plan** (café, picnic, libro, vestido,
      salida, sorpresa…).
- [ ] Contenido de la **segunda web** (cumpleaños) — hay tiempo hasta septiembre.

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
- Código inválido → "Ese código no existe. Revisa las letras y números."

### 5.4 Rompecabezas

Muestra las estrellas encontradas en sus posiciones (1→7) y un campo para
escribir la palabra.

- Palabra correcta **antes del 15 de dic** → "Lo resolviste. El sobre te espera
  el 15 de diciembre."
- Palabra correcta **desde el 15 de dic** → pantalla final.

### 5.5 Final (desbloqueada desde el 15 de diciembre)

- La carta.
- El menú: ella elige el próximo plan. Al elegir, se guarda su elección y se
  muestra una confirmación.
- **Importante:** la elección debe llegarme a mí. Ver sección 7.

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
  star: { order: 1, letter: "C" }   // solo type === "star"
}
```

- **Progreso:** `localStorage` en el navegador de ella. Guardar los ids abiertos
  y la palabra si ya la resolvió.
- **Fechas:** comparar contra la fecha local del dispositivo. Es fácil de
  saltar cambiando la hora del celular, y eso está bien: no queremos una
  cerradura, queremos un ritual.
- **Los códigos van en el cliente.** Cualquiera que abra el código fuente puede
  verlos. Tampoco importa: ella no va a hacer eso, y la gracia es abrir el
  chocolate.

---

## 7. Recibir su elección del plan

`localStorage` guarda la elección solo en el dispositivo de ella; yo nunca la
vería. Opciones, de menos a más trabajo:

1. **La más simple:** al elegir, se genera un mensaje listo para copiar o un
   enlace de WhatsApp hacia mi número. Ella lo manda cuando quiera. Cero
   backend.
2. **Formulario externo** (Formspree, Google Forms embebido): su elección me
   llega por correo. Un poquito más de trabajo, cero servidor propio.
3. **Supabase:** tabla `elecciones` con la opción y la fecha. Es la opción más
   fiel a mi stack, pero es la única que exige configurar algo.

> Recomendación: la 1 o la 2. Este detalle no necesita base de datos.

---

## 8. Stack y despliegue

Recomendado: **Vite + React** (ya lo manejo) o incluso un solo archivo HTML si
quiero que sea lo más simple posible. Sin backend.

```
src/
  data/casillas.js      ← los 30 códigos y sus contenidos
  components/Tablero.jsx
  components/Casilla.jsx
  components/EntradaCodigo.jsx
  components/Rompecabezas.jsx
  components/Final.jsx
  lib/progreso.js       ← localStorage
  lib/fechas.js         ← lógica del 16 sep y el 15 dic
```

**Despliegue:** Netlify, Vercel o GitHub Pages. Gratis. Dominio corto y fácil de
escribir en el celular, porque va a teclear el enlace muchas veces.

**Segunda web (cumpleaños):** proyecto aparte, con su propia URL. La del slot 13
solo redirige allá.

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

---

## 10. Checklist antes de enviar la caja

- [ ] Los 30 papelitos tienen los 30 códigos, sin repetir ni faltar.
- [ ] La web está en línea y funcionando (probar los 30 códigos uno por uno).
- [ ] El código del slot 13 redirige bien (aunque la segunda web esté vacía por
      ahora, que al menos no dé error).
- [ ] Probar la pantalla final adelantando la fecha del computador al 16 de
      diciembre, y devolverla.
- [ ] El enlace de la web va escrito en la tapa de la caja o en un papelito
      aparte, no dentro de un tubito.
- [ ] Caja rígida, tubitos apretados con papel o burbuja (el chocolate blanco se
      ablanda y los tubitos se parten).
- [ ] Despachar a inicio de semana, para que no pase el fin de semana en bodega.
