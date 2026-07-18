// Una casilla del tablero. Cuatro estados (sección 9.3):
//  - Cerrada:  hundida, solo el número.
//  - Abierta:  inflada, ícono por tipo + número mini.
//  - Estrella: inflada con halo dorado, muestra la letra grande.
//  - Bloqueada por fecha (tubito 13 antes del 16 sep): hundida + candado.

// El versículo usa una llama de fuego dibujada a mano; va como SVG relleno y
// hereda el color con currentColor (así se mantiene el monocromo del clay).
function Llama() {
  return (
    <svg className="icono-svg" viewBox="0 0 32 40" aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 3 C 18 11 26 15 24 24 C 22 33 17 37 16 37 C 15 37 10 33 8 24 C 6.5 19 9 16 10 13 C 10.5 17 13.5 17 13 12 C 12.7 8 14.5 5.5 16 3 Z M16 21 C 17.5 24 18 28 16.5 31 C 15.5 29.5 14.5 27 15 24 C 15.3 23 15.7 22 16 21 Z"
      />
    </svg>
  )
}

const ICONO = {
  star: '★',
  challenge: '✎',
  note: '✉',
  memory: '❦',
  birthday: '🎂',
  final: '❋',
}

export default function Casilla({ casilla, abierta, recien, bloqueada, onAbrir }) {
  const esEstrella = abierta && casilla.type === 'star'

  const clases = [
    'casilla',
    abierta ? 'abierta' : '',
    abierta ? `tipo-${casilla.type}` : '',
    bloqueada ? 'bloqueada' : '',
    recien ? 'recien' : '',
  ]
    .filter(Boolean)
    .join(' ')

  // Cerrada: no interactúa, solo muestra su número.
  if (!abierta) {
    return (
      <div className={clases} aria-hidden="true">
        <span className="num">{casilla.id}</span>
      </div>
    )
  }

  return (
    <button
      className={clases}
      onClick={() => onAbrir(casilla)}
      aria-label={`Casilla ${casilla.id}, ${casilla.title}. Tocar para releer.`}
    >
      <span className="num-mini">{casilla.id}</span>
      {esEstrella ? (
        <span className="letra">{casilla.star.letter}</span>
      ) : (
        <span className="icono">
          {bloqueada ? '🔒' : casilla.type === 'verse' ? <Llama /> : ICONO[casilla.type] || '·'}
        </span>
      )}
    </button>
  )
}
