import { useState } from 'react'
import { casillas, PALABRA_SECRETA } from '../data/casillas.js'
import { normalizarPalabra } from '../lib/codigos.js'
import { finalDisponible, fechaFinalLegible } from '../lib/fechas.js'

// Las 7 piezas ⭐ ordenadas por su `order`. Devuelve [{ order, letter, encontrada }].
function piezasEnOrden(abiertos) {
  return casillas
    .filter((c) => c.type === 'star' && c.star)
    .sort((a, b) => a.star.order - b.star.order)
    .map((c) => ({
      order: c.star.order,
      letter: c.star.letter,
      encontrada: abiertos.has(c.id),
    }))
}

export default function Rompecabezas({
  abiertos,
  palabraResuelta,
  onResolver,
  onAbrirSobre,
  onVolver,
}) {
  const [valor, setValor] = useState('')
  const [mensaje, setMensaje] = useState(null)
  const piezas = piezasEnOrden(abiertos)

  function enviar(e) {
    e.preventDefault()
    const intento = normalizarPalabra(valor)
    if (!intento) return

    if (intento !== PALABRA_SECRETA) {
      setMensaje({ tono: 'error', texto: 'Todavía no es esa. Sigue buscando estrellas.' })
      return
    }

    // Palabra correcta.
    onResolver()
    if (finalDisponible()) {
      // App cambiará a la pantalla final al detectar palabraResuelta + fecha.
      return
    }
    setMensaje({
      tono: 'exito',
      texto: `Lo resolviste. El sobre te espera el ${fechaFinalLegible()}.`,
    })
  }

  return (
    <div className="rompecabezas centro">
      <p className="eyebrow">El rompecabezas</p>
      <h1>La palabra</h1>
      <p className="suave">
        Junta las estrellas que has encontrado. En orden, forman una palabra.
      </p>

      <div className="piezas">
        {piezas.map((p) => (
          <div key={p.order} className={`pieza ${p.encontrada ? 'encontrada' : ''}`}>
            {p.encontrada ? p.letter : '·'}
          </div>
        ))}
      </div>

      {palabraResuelta && finalDisponible() ? (
        // Ya resuelta y ya llegó la fecha: no volver a pedir la palabra.
        <>
          <p className="mensaje exito">Ya la resolviste. El sobre está abierto.</p>
          <button className="boton principal" onClick={onAbrirSobre}>
            Abrir el sobre ✦
          </button>
        </>
      ) : palabraResuelta ? (
        <p className="mensaje exito">
          Ya la resolviste. El sobre te espera el {fechaFinalLegible()}.
        </p>
      ) : (
        <form onSubmit={enviar} className="entrada palabra">
          <input
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            placeholder="la palabra"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck="false"
            aria-label="Escribe la palabra secreta"
          />
          <button type="submit" className="boton principal">
            Probar
          </button>
        </form>
      )}

      {mensaje && !palabraResuelta && (
        <p className={`mensaje ${mensaje.tono}`} role="status">
          {mensaje.texto}
        </p>
      )}

      <div className="pie">
        <button className="enlace" onClick={onVolver}>
          ← Volver al tablero
        </button>
      </div>
    </div>
  )
}
