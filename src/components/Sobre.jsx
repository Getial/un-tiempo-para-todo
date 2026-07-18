import { useEffect } from 'react'
import { cumpleDisponible } from '../lib/fechas.js'
import { URL_CUMPLEANOS } from '../data/casillas.js'

const ETIQUETA = {
  verse: 'Versículo',
  star: 'Una pieza',
  challenge: 'Un reto para ti',
  note: 'Una nota',
  memory: 'Un recuerdo',
  birthday: 'Cápsula de cumpleaños',
  final: 'Cierre',
}

// El "sobre" que se abre: muestra el contenido de una casilla. Es el único
// momento con animación de peso (ver notas de diseño).
export default function Sobre({ casilla, onCerrar }) {
  // Cerrar con Escape.
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onCerrar()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCerrar])

  if (!casilla) return null

  const esCumpleAbierto = casilla.type === 'birthday' && cumpleDisponible()

  return (
    <div className="velo" onClick={onCerrar}>
      <div className="sobre" onClick={(e) => e.stopPropagation()}>
        <button className="cerrar" onClick={onCerrar} aria-label="Cerrar">
          ×
        </button>
        <p className="tipo">{ETIQUETA[casilla.type] || ''}</p>

        {casilla.type === 'star' && casilla.star && (
          <div className="estrella-grande">
            <span className="letra">{casilla.star.letter}</span>
            <span className="orden">Pieza {casilla.star.order} de 7</span>
          </div>
        )}

        <p className="cuerpo">{casilla.body}</p>

        {casilla.cita && <p className="cita">— {casilla.cita}</p>}

        {esCumpleAbierto && (
          <a
            className="boton principal ancho"
            href={URL_CUMPLEANOS}
            style={{ marginTop: 12, textDecoration: 'none' }}
          >
            Abrir tu cápsula 🎂
          </a>
        )}
      </div>
    </div>
  )
}
