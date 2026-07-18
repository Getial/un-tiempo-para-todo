// Normaliza lo que ella escribe: mayúsculas, sin espacios ni guiones.
// Así "b5t9rd", "B5 T9 RD" y "B5-T9-RD" cuentan como el mismo código.
export function normalizarCodigo(texto) {
  return (texto || '')
    .toUpperCase()
    .replace(/[\s-]/g, '')
    .trim()
}

// Lo mismo para la palabra secreta: sin espacios ni acentos, en mayúsculas.
export function normalizarPalabra(texto) {
  return (texto || '')
    .toUpperCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // quita tildes
    .replace(/[^A-Z]/g, '')
    .trim()
}
