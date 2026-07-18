import Casilla from './Casilla.jsx'
import { casillas } from '../data/casillas.js'
import { cumpleDisponible } from '../lib/fechas.js'

// Las 30 casillas en rejilla. `abiertos` es un Set de ids; `recienId` es la que
// se acaba de abrir (para la animación).
export default function Tablero({ abiertos, recienId, onAbrir }) {
  // El tubito de cumpleaños se ve bloqueado (candado) hasta el 16 de septiembre,
  // aunque ella ya haya escrito su código.
  const cumpleListo = cumpleDisponible()

  return (
    <div className="tablero">
      {casillas.map((c) => (
        <Casilla
          key={c.id}
          casilla={c}
          abierta={abiertos.has(c.id)}
          bloqueada={c.type === 'birthday' && !cumpleListo}
          recien={c.id === recienId}
          onAbrir={onAbrir}
        />
      ))}
    </div>
  )
}
