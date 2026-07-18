// Pantalla de entrada. Explica el juego en pocas líneas (las pistas prácticas).
export default function Bienvenida({ onEntrar }) {
  return (
    <div className="bienvenida centro">
      <p className="eyebrow">Un tiempo para todo</p>
      <h1>Un detalle que se abre de a poco</h1>
      <p className="suave">
        Treinta chocolates, treinta pequeñas cosas para ti. Sin prisa y sin reloj.
      </p>

      <ul className="lista">
        <li>Cada chocolate trae un código. Escríbelo aquí y se abre su casilla.</li>
        <li>No hay reloj: ve a tu ritmo, esto es tuyo.</li>
        <li>
          Algunos papelitos traen una ⭐ con una letra y un número. Guárdalas: forman
          una palabra.
        </li>
        <li>Lo que esa palabra abre te espera para el 15 de diciembre.</li>
      </ul>

      <button className="boton principal" onClick={onEntrar}>
        Empezar
      </button>
    </div>
  )
}
