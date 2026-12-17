import { useEffect, useMemo, useState } from 'react'
import { casillas, indicePorCodigo } from './data/casillas.js'
import { normalizarCodigo } from './lib/codigos.js'
import { finalDisponible, enModoPrueba, hoy } from './lib/fechas.js'
import { cargar, guardar } from './lib/progreso.js'

import Bienvenida from './components/Bienvenida.jsx'
import Tablero from './components/Tablero.jsx'
import EntradaCodigo from './components/EntradaCodigo.jsx'
import Sobre from './components/Sobre.jsx'
import Rompecabezas from './components/Rompecabezas.jsx'
import Final from './components/Final.jsx'
import Cumpleanos from './components/Cumpleanos.jsx'

const TOTAL = casillas.length
const TOTAL_ESTRELLAS = casillas.filter((c) => c.type === 'star').length

export default function App() {
  const [estado, setEstado] = useState(cargar)
  const [vista, setVista] = useState(() =>
    estado.bienvenidaVista ? 'tablero' : 'bienvenida',
  )
  const [casillaAbierta, setCasillaAbierta] = useState(null)
  const [recienId, setRecienId] = useState(null)

  // Al cambiar de pantalla, volver arriba (si no, una vista nueva puede empezar
  // a media página por el scroll de la anterior).
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [vista])

  const abiertos = useMemo(() => new Set(estado.abiertos), [estado.abiertos])
  const estrellasHalladas = useMemo(
    () => casillas.filter((c) => c.type === 'star' && abiertos.has(c.id)).length,
    [abiertos],
  )

  // Actualiza el estado y lo persiste en un solo paso.
  function actualizar(patch) {
    setEstado((prev) => {
      const siguiente = { ...prev, ...patch }
      guardar(siguiente)
      return siguiente
    })
  }

  function abrirCasilla(casilla, esNueva) {
    if (esNueva) setRecienId(casilla.id)
    // El tubito de cumpleaños abre su propia pantalla animada, no el modal.
    if (casilla.type === 'birthday') {
      setVista('cumpleanos')
      return
    }
    setCasillaAbierta(casilla)
  }

  // Lógica de la entrada de código. Devuelve { tono, texto, limpiar } para
  // que EntradaCodigo muestre el mensaje correcto.
  function manejarCodigo(texto) {
    const codigo = normalizarCodigo(texto)
    const casilla = indicePorCodigo[codigo]

    if (!casilla) {
      // El error no regaña: tono amable y el campo se limpia solo.
      return {
        tono: 'error',
        texto: 'Ese código no existe. Revisa las letras y números.',
        limpiar: true,
      }
    }

    const yaAbierta = abiertos.has(casilla.id)

    if (yaAbierta) {
      abrirCasilla(casilla, false)
      return {
        tono: 'aviso',
        texto: 'Esa casilla ya está abierta. Aquí está de nuevo.',
        limpiar: true,
      }
    }

    // Nueva: se marca como abierta para siempre y se muestra su contenido.
    actualizar({ abiertos: [...estado.abiertos, casilla.id] })
    abrirCasilla(casilla, true)
    return { tono: 'exito', texto: '', limpiar: true }
  }

  function entrar() {
    actualizar({ bienvenidaVista: true })
    setVista('tablero')
  }

  function resolverPalabra() {
    actualizar({ palabraResuelta: true })
    if (finalDisponible()) setVista('final')
  }

  function elegirPlan(opcionId) {
    actualizar({ planElegido: { opcion: opcionId, fecha: new Date().toISOString() } })
  }

  const puedeVerFinal = estado.palabraResuelta && finalDisponible()

  return (
    <div className="envoltura">
      {enModoPrueba() && (
        <div className="modo-prueba">
          🧪 Modo prueba · hoy ={' '}
          {hoy().toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })}
          <a href={window.location.pathname}>salir</a>
        </div>
      )}

      {vista === 'bienvenida' && <Bienvenida onEntrar={entrar} />}

      {vista === 'tablero' && (
        <>
          <header className="cabecera">
            <p className="eyebrow">Un tiempo para todo</p>
            <h1>Tu caja</h1>
            <div className="contador">
              <span>
                {abiertos.size}/{TOTAL} abiertas
              </span>
              <span className="estrellas">
                ★ {estrellasHalladas}/{TOTAL_ESTRELLAS}
              </span>
            </div>
          </header>

          <EntradaCodigo onEnviar={manejarCodigo} />

          <Tablero abiertos={abiertos} recienId={recienId} onAbrir={(c) => abrirCasilla(c, false)} />

          <div className="pie">
            <button className="enlace" onClick={() => setVista('rompecabezas')}>
              La palabra secreta →
            </button>
            {puedeVerFinal && (
              <button className="enlace" onClick={() => setVista('final')}>
                Abrir el sobre ✦
              </button>
            )}
          </div>
        </>
      )}

      {vista === 'rompecabezas' && (
        <Rompecabezas
          abiertos={abiertos}
          palabraResuelta={estado.palabraResuelta}
          onResolver={resolverPalabra}
          onAbrirSobre={() => setVista('final')}
          onVolver={() => setVista('tablero')}
        />
      )}

      {vista === 'final' && (
        <Final
          planElegido={estado.planElegido}
          onElegir={elegirPlan}
          onVolver={() => setVista('tablero')}
        />
      )}

      {vista === 'cumpleanos' && <Cumpleanos onVolver={() => setVista('tablero')} />}

      {casillaAbierta && (
        <Sobre casilla={casillaAbierta} onCerrar={() => setCasillaAbierta(null)} />
      )}
    </div>
  )
}
