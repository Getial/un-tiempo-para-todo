// Progreso de ella, guardado solo en su navegador (localStorage).
// Nada viaja a ningún servidor. Si borra los datos del sitio, empieza de cero;
// los códigos siguen en los papelitos, así que puede volver a abrir todo.

const CLAVE = 'tubitos.progreso.v1'

const ESTADO_INICIAL = {
  abiertos: [],        // ids de casillas ya abiertas
  palabraResuelta: false,
  bienvenidaVista: false,
  planElegido: null,   // { opcion, fecha } cuando ella elige en la pantalla final
}

export function cargar() {
  try {
    const raw = localStorage.getItem(CLAVE)
    if (!raw) return { ...ESTADO_INICIAL }
    const datos = JSON.parse(raw)
    return { ...ESTADO_INICIAL, ...datos }
  } catch {
    return { ...ESTADO_INICIAL }
  }
}

export function guardar(estado) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(estado))
  } catch {
    // Modo privado o almacenamiento lleno: seguimos sin persistir, sin romper.
  }
}
