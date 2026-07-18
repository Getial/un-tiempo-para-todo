import { useState } from 'react'

// Campo + botón para escribir el código del chocolate.
// La validación (buscar el código, decidir el mensaje) la hace App vía onEnviar,
// que devuelve { tono, texto } para mostrar debajo.
export default function EntradaCodigo({ onEnviar }) {
  const [valor, setValor] = useState('')
  const [mensaje, setMensaje] = useState(null) // { tono, texto }

  function enviar(e) {
    e.preventDefault()
    if (!valor.trim()) return
    const resultado = onEnviar(valor)
    setMensaje(resultado)
    if (resultado?.limpiar) setValor('')
  }

  return (
    <div className="entrada">
      <form onSubmit={enviar}>
        <input
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          placeholder="tu código"
          maxLength={12}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck="false"
          aria-label="Escribe el código de tu chocolate"
        />
        <button type="submit" className="boton principal">
          Abrir
        </button>
      </form>
      {mensaje && (
        <p className={`mensaje ${mensaje.tono}`} role="status">
          {mensaje.texto}
        </p>
      )}
    </div>
  )
}
