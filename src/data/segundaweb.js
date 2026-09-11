// Contenido de la SEGUNDA WEB (la del cumpleaños, cumple.html).
// Se abre desde el 16 de septiembre. Todo esto es editable: reemplaza los
// placeholders por tus textos cuando los tengas. Hay tiempo.

// Su nombre, para el saludo grande de la llegada.
export const NOMBRE = "Dayana"; // TODO: su nombre

// La carta de cumpleaños. Separa párrafos con líneas en blanco.
export const CARTA_CUMPLE = `Hoy quiero darle gracias a Dios por haberte puesto en mi camino.

Tal vez sea poco el tiempo que llevamos conociéndonos, tal vez sea mucho, o tal vez sea simplemente el necesario para poder afirmar que eres una mujer increíble, a quien a veces se le olvida lo valiosa que es. A veces no puedes reconocerlo, y quisiera ser yo quien, día a día, pueda recordártelo; quien pueda compartir contigo esos pequeños momentos de la vida que nos hacen sentir que vale la pena vivirla, y mucho mejor si es a tu lado.

Todos los días son especiales porque Dios nos regala muchas bendiciones, pero este día lo es aún más, porque hoy es tu cumpleaños: un día muy especial para todas las personas que te queremos.

Tal vez los regalos sean para ti, pero para mí también es un regalo poder conocerte, compartir contigo y tener la oportunidad de celebrar un día tan especial a tu lado.

Con mucho amor y cariño,
Felipe 🤍`;

// "X razones por las que te amo". Pon tantas como quieras —idealmente tantas
// como años cumple—. Se revelan de a una, tocando un botón.
export const RAZONES = [
  "TODO: razón 1",
  "TODO: razón 2",
  "TODO: razón 3",
  "TODO: razón 4",
  "TODO: razón 5",
  // …agrega las que quieras
];

// Cierre con tu voz. Pon el archivo en public/ y ajusta aquí.
//   tipo: 'audio' (mp3/m4a/wav) o 'video' (mp4).
// El placeholder es un audio en silencio para que el reproductor ya funcione.
export const MEDIA_CUMPLE = {
  tipo: "audio", // 'audio' | 'video'
  archivo: "cumple-audio.wav", // TODO: reemplazar por tu grabación en public/
  etiqueta: "Tócame — soy yo", // texto del botón (para audio)
};
