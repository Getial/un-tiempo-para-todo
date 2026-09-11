// Los 30 tubitos.
// El orden del array = el orden en el tablero (id 1..30).
// Lo que manda es `code`: es lo que ella teclea. No repetir ninguno.
//
// Tipos: 'verse' | 'star' | 'challenge' | 'note' | 'memory' | 'birthday' | 'final'
//
// Los versículos ('verse') pueden llevar `cita` con la referencia bíblica
// (ej. "ECLESIASTÉS 3:1"). Se muestra bajo el texto en el sobre.
//
// Los textos marcados con «TODO» son marcadores de posición: reemplázalos por
// el contenido definitivo (ver sección 4 del documento). La estructura ya
// funciona con estos placeholders; nada se rompe si los dejas por ahora.

export const PALABRA_SECRETA = "CONTIGO";

// Redirección del tubito de cumpleaños (slot 13). Cuando la segunda web exista,
// pon aquí su URL. Antes del 16 de septiembre ni siquiera se usa.
// Segunda web (cumpleaños): es otra página del mismo deploy (cumple.html).
// El tubito 13 redirige aquí desde el 16 de septiembre.
export const URL_CUMPLEANOS = "cumple.html";

export const casillas = [
  {
    id: 1,
    code: "K7M2QX",
    type: "verse",
    title: "Versículo",
    body: "Fíate de Jehová de todo tu corazón, Y no te apoyes en tu propia prudencia.",
    cita: "PROVERBIOS 3:5",
  },
  {
    id: 2,
    code: "B5T9RD",
    type: "star",
    title: "Una pieza",
    body: "Guarda esta letra. Es la primera de una palabra.",
    star: { order: 1, letter: "C" },
  },
  {
    id: 3,
    code: "W3JN6P",
    type: "challenge",
    title: "Un reto para ti",
    body: "Lee un salmo completo y escribe qué versículo se te quedó pegado.",
  },
  {
    id: 4,
    code: "Z8HC4V",
    type: "verse",
    title: "Versículo",
    body: "Todo tiene su tiempo, y todo lo que se quiere debajo del cielo tiene su hora.",
    cita: "ECLESIASTÉS 3:1",
  },
  {
    id: 5,
    code: "M6XK2T",
    type: "challenge",
    title: "Un reto para ti",
    body: "Ora hoy por alguien que te haya hecho daño.",
  },
  {
    id: 6,
    code: "Q9DW5B",
    type: "star",
    title: "Una pieza",
    body: "Guarda esta letra. Va en el segundo lugar.",
    star: { order: 2, letter: "O" },
  },
  {
    id: 7,
    code: "R4PY7N",
    type: "challenge",
    title: "Un reto para ti",
    body: "Pon tu canción favorita del momento y escúchala completa, sin hacer nada más.",
  },
  {
    id: 8,
    code: "H2VC8M",
    type: "verse",
    title: "Versículo",
    body: "Deléitate asimismo en Jehová, Y él te concederá las peticiones de tu corazón.",
    cita: "SALMOS 37:4",
  },
  {
    id: 9,
    code: "T5NQ3K",
    type: "memory",
    title: "Un recuerdo",
    body: "Entiendo el porqué necesitamos este espacio, confio en que todo saldra bien.",
  },
  {
    id: 10,
    code: "X7BW9D",
    type: "star",
    title: "Una pieza",
    body: "Guarda esta letra. Tercer lugar.",
    star: { order: 3, letter: "N" },
  },
  {
    id: 11,
    code: "J3MR6C",
    type: "challenge",
    title: "Un reto para ti",
    body: "Escribe 3 cosas por las que estás agradecida y guárdalas donde las vuelvas a ver.",
  },
  {
    id: 12,
    code: "P8KT2Y",
    type: "verse",
    title: "Versículo",
    body: "El amor es sufrido, es benigno; el amor no tiene envidia, el amor no es jactancioso, no se envanece;",
    cita: "1 Corintios 13:4 ",
  },
  {
    id: 13,
    code: "V6QD4N",
    type: "birthday",
    title: "Cápsula de cumpleaños",
    body: "Esto se abre el día de tu cumpleaños. Vuelve el 16 de septiembre.",
  },
  {
    id: 14,
    code: "C9HX5B",
    type: "star",
    title: "Una pieza",
    body: "Guarda esta letra. Cuarto lugar.",
    star: { order: 4, letter: "T" },
  },
  {
    id: 15,
    code: "N2WM7T",
    type: "note",
    title: "Una nota",
    body: "Solo quiero que el tiempo pase rapido para volver a verte <3",
  },
  {
    id: 16,
    code: "D4RK8Q",
    type: "verse",
    title: "Versículo",
    body: "Te alabaré; porque formidables, maravillosas son tus obras; Estoy maravillado, Y mi alma lo sabe muy bien.",
    cita: "Salmos 139:14",
  },
  {
    id: 17,
    code: "Y7CP3V",
    type: "challenge",
    title: "Un reto para ti",
    body: "Regálate algo hoy sin sentir culpa.",
  },
  {
    id: 18,
    code: "B6NX9M",
    type: "star",
    title: "Una pieza",
    body: "Guarda esta letra. Quinto lugar.",
    star: { order: 5, letter: "I" },
  },
  {
    id: 19,
    code: "K5TQ2W",
    type: "challenge",
    title: "Un reto para ti",
    body: "Reconoce un logro tuyo reciente, por pequeño que sea, y celébralo con este tubito.",
  },
  {
    id: 20,
    code: "M9DJ4H",
    type: "verse",
    title: "Versículo",
    body: "Dios está en medio de ella; no será conmovida. Dios la ayudará al clarear la mañana.",
    cita: "Salmos 46:5",
  },
  {
    id: 21,
    code: "W8VR6P",
    type: "challenge",
    title: "Un reto para ti",
    body: "Sal a caminar, respira profundo y observa algo bonito que normalmente no notas.",
  },
  {
    id: 22,
    code: "T3KC7X",
    type: "star",
    title: "Una pieza",
    body: "Guarda esta letra. Sexto lugar.",
    star: { order: 6, letter: "G" },
  },
  {
    id: 23,
    code: "Q4MB5N",
    type: "challenge",
    title: "Un reto para ti",
    body: "Llama a alguien de tu familia solo para saber cómo está.",
  },
  {
    id: 24,
    code: "R6WY8D",
    type: "verse",
    title: "Versículo",
    body: "Las muchas aguas no podrán apagar el amor, Ni lo ahogarán los ríos. Si diese el hombre todos los bienes de su casa por este amor, De cierto lo menospreciarían.",
    cita: "Cantares 8:7",
  },
  {
    id: 25,
    code: "X2HN9C",
    type: "challenge",
    title: "Un reto para ti",
    body: "Acuéstate hoy más temprano de lo normal. Descansar también es cuidarse.",
  },
  {
    id: 26,
    code: "P5QV3T",
    type: "star",
    title: "Una pieza",
    body: "Guarda esta letra. Séptimo y último lugar.",
    star: { order: 7, letter: "O" },
  },
  {
    id: 27,
    code: "H8BK4M",
    type: "challenge",
    title: "Un reto para ti",
    body: "Escribe una cosa que quieras soltar de este año y otra que quieras conservar.",
  },
  {
    id: 28,
    code: "V9CX6R",
    type: "verse",
    title: "Versículo",
    body: "Y sobre todas estas cosas vestíos de amor, que es el vínculo perfecto.",
    cita: "Colosenses 3:14",
  },
  {
    id: 29,
    code: "N3TD7W",
    type: "challenge",
    title: "Un reto para ti",
    body: "Dedica 10 minutos hoy a orar o estar en silencio, sin celular.",
  },
  {
    id: 30,
    code: "Z5PM2Q",
    type: "final",
    title: "Cierre",
    body: "Ya juntaste todos los chocolates. Si armaste la palabra, ella te está esperando con una sorpresa",
  },
];

// Índice code (normalizado) -> casilla, para búsquedas O(1).
import { normalizarCodigo } from "../lib/codigos.js";

export const indicePorCodigo = casillas.reduce((acc, c) => {
  acc[normalizarCodigo(c.code)] = c;
  return acc;
}, {});
