// Lógica de las dos únicas fechas atadas del proyecto.
//
// Se comparan contra la fecha LOCAL del dispositivo, a propósito: si ella
// adelanta el reloj del celular, se salta la cerradura. Está bien. No queremos
// una cerradura, queremos un ritual. (Ver sección 6 del documento.)

// Año de referencia. Si algún día se reutiliza el detalle, cambia solo esto.
const ANIO = 2026

// Mes en JS es 0-indexado: 8 = septiembre, 11 = diciembre.
export const FECHA_CUMPLEANOS = new Date(ANIO, 8, 16, 0, 0, 0) // 16 de septiembre
export const FECHA_FINAL = new Date(ANIO, 11, 15, 0, 0, 0)     // 15 de diciembre

// Modo prueba: si la URL trae ?fecha=YYYY-MM-DD, se usa esa fecha como "hoy".
// Sirve para probar las dos cápsulas (16 sep y 15 dic) sin tocar el reloj del
// equipo ni del celular. En producción no se activa salvo que alguien ponga el
// parámetro a propósito.
function fechaOverride() {
  try {
    const q = new URLSearchParams(window.location.search).get('fecha')
    if (!q) return null
    const d = new Date(q + 'T12:00:00') // mediodía local, evita líos de zona
    return isNaN(d.getTime()) ? null : d
  } catch {
    return null
  }
}

// "Hoy" para toda la app. En producción es la hora real del equipo.
export function hoy() {
  return fechaOverride() || new Date()
}

// ¿Estamos con una fecha simulada por URL? (para mostrar el aviso de prueba)
export function enModoPrueba() {
  return fechaOverride() !== null
}

// ¿Ya llegó (o pasó) el cumpleaños? El tubito 13 solo redirige desde ese día.
export function cumpleDisponible(ahora = hoy()) {
  return ahora >= FECHA_CUMPLEANOS
}

// ¿Ya llegó (o pasó) el 15 de diciembre? La pantalla final se abre desde ahí.
export function finalDisponible(ahora = hoy()) {
  return ahora >= FECHA_FINAL
}

// Texto amable de la fecha final, para los mensajes de "te espera el...".
export function fechaFinalLegible() {
  return FECHA_FINAL.toLocaleDateString('es', {
    day: 'numeric',
    month: 'long',
  })
}
