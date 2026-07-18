import { useState } from 'react'
import { CARTA, OPCIONES_PLAN, MI_WHATSAPP } from '../data/final.js'
import { finalDisponible, fechaFinalLegible } from '../lib/fechas.js'

// Mensaje de WhatsApp con la elección, listo para que ella lo envíe (opción 1
// del documento: cero backend, la elección me llega cuando ella toca el botón).
function enlaceWhatsApp(opcion) {
  const texto = `Elijo: ${opcion.emoji} ${opcion.label}`
  return `https://wa.me/${MI_WHATSAPP}?text=${encodeURIComponent(texto)}`
}

export default function Final({ planElegido, onElegir, onVolver }) {
  const [elegida, setElegida] = useState(planElegido?.opcion || null)

  // Si aún no llega el 15 de diciembre, la pantalla final está bloqueada.
  if (!finalDisponible()) {
    return (
      <div className="centro">
        <p className="eyebrow">Ya casi</p>
        <h1>El sobre te espera</h1>
        <p className="suave">
          Resolviste el rompecabezas. Esto se abre el {fechaFinalLegible()}. No es un
          error: es parte del camino. Vuelve ese día.
        </p>
        <div className="pie">
          <button className="enlace" onClick={onVolver}>
            ← Volver al tablero
          </button>
        </div>
      </div>
    )
  }

  const opcionElegida = OPCIONES_PLAN.find((o) => o.id === elegida)

  function elegir(opcion) {
    setElegida(opcion.id)
    onElegir(opcion.id)
  }

  return (
    <div>
      <p className="eyebrow centro">Para ti</p>
      <h1 className="centro">Lo lograste</h1>

      <div className="carta">{CARTA}</div>

      <h2 className="centro">Elige nuestro próximo plan</h2>
      <p className="suave centro">Tú decides. Toca el que más te provoque.</p>

      <div className="menu-plan">
        {OPCIONES_PLAN.map((o) => (
          <button
            key={o.id}
            className={`opcion ${elegida === o.id ? 'elegida' : ''}`}
            onClick={() => elegir(o)}
          >
            <span className="emoji">{o.emoji}</span>
            <span>{o.label}</span>
          </button>
        ))}
      </div>

      {opcionElegida && (
        <div className="pie">
          <p className="mensaje exito">
            Elegiste: {opcionElegida.emoji} {opcionElegida.label}
          </p>
          <a
            className="boton principal ancho"
            href={enlaceWhatsApp(opcionElegida)}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none' }}
          >
            Enviármelo por WhatsApp
          </a>
          <p className="suave" style={{ fontSize: '0.85rem' }}>
            (Se abre WhatsApp con el mensaje listo; tú lo envías cuando quieras.)
          </p>
        </div>
      )}

      <div className="pie">
        <button className="enlace" onClick={onVolver}>
          ← Volver al tablero
        </button>
      </div>
    </div>
  )
}
