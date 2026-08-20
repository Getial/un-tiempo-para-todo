import Casilla from './Casilla.jsx'
import { casillas } from '../data/casillas.js'

// Las 30 casillas en rejilla. `abiertos` es un Set de ids; `recienId` es la que
// se acaba de abrir (para la animación).
export default function Tablero({ abiertos, recienId, onAbrir }) {
  return (
    <div className="tablero">
      {casillas.map((c) => (
        <Casilla
          key={c.id}
          casilla={c}
          abierta={abiertos.has(c.id)}
          recien={c.id === recienId}
          onAbrir={onAbrir}
        />
      ))}
    </div>
  )
}
