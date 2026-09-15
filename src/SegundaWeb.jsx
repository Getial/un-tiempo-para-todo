import { useEffect, useMemo, useRef, useState } from "react";
import {
  NOMBRE,
  CARTA_CUMPLE,
  RAZONES,
  MEDIA_CUMPLE,
} from "./data/segundaweb.js";
import { cumpleDisponible } from "./lib/fechas.js";
import { RAMAS } from "./data/arbol.js";

// Paleta de la segunda web: verdes (follaje) + taupe. Las hojas del árbol y el
// confeti usan estos tonos, en vez de rojos, para ir a juego con el tema.
const COLORES = [
  "#5e6f2d", // oliva
  "#6f8438", // oliva medio
  "#8fa36a", // salvia
  "#a7bd80", // salvia clara
  "#c9b8a5", // taupe
  "#b6a790", // taupe apagado
  "#3b3f2a", // oliva muy oscuro
];
const elige = () => COLORES[Math.floor(Math.random() * COLORES.length)];
const HEART =
  "M12 21s-8.5-5.5-8.5-11.5a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2C20.5 15.5 12 21 12 21z";

function Corazon({ color, rot }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={rot !== undefined ? { transform: `rotate(${rot}deg)` } : undefined}
    >
      <path d={HEART} fill={color} />
    </svg>
  );
}

// Copa ya florecida (mismos corazones dentro de la forma de corazón).
function generarCorazones(n) {
  const out = [];
  let intentos = 0;
  while (out.length < n && intentos < n * 60) {
    intentos++;
    const u = (Math.random() * 2 - 1) * 1.25;
    const v = (Math.random() * 2 - 1) * 1.25 + 0.15;
    if (Math.pow(u * u + v * v - 1, 3) - u * u * Math.pow(v, 3) > 0) continue;
    out.push({
      x: 50 + u * 34,
      y: 44 - v * 27,
      size: 13 + Math.random() * 15,
      color: elige(),
      rot: Math.random() * 60 - 30,
    });
  }
  return out;
}

// Lluvia de corazones (confeti) que cae por toda la pantalla, en bucle.
function generarLluvia(n) {
  const out = [];
  for (let i = 0; i < n; i++) {
    out.push({
      left: Math.random() * 100,
      size: 12 + Math.random() * 16,
      color: elige(),
      dur: 5 + Math.random() * 5,
      delay: Math.random() * 8,
      drift: (Math.random() * 2 - 1) * 40,
    });
  }
  return out;
}

// Pantalla previa (antes del 16 de sep): no arruinamos la sorpresa.
function Cerrado() {
  return (
    <div className="envoltura sw-cerrado centro">
      <div className="sw-corazon-solo">
        <Corazon color="#5e6f2d" />
      </div>
      <h1>Casi…</h1>
      <p className="suave">
        Esto se abre el día de tu cumpleaños. Vuelve el 16 de septiembre. 🤍
      </p>
    </div>
  );
}

export default function SegundaWeb() {
  const disponible = cumpleDisponible();
  const corazones = useMemo(() => generarCorazones(150), []);
  const lluvia = useMemo(() => generarLluvia(22), []);
  const [reveladas, setReveladas] = useState(0);
  const lluviaRef = useRef(null);

  // Confeti que cae, movido por JS (se ve aunque el teléfono tenga las
  // animaciones del sistema desactivadas).
  useEffect(() => {
    if (!disponible) return;
    const cont = lluviaRef.current;
    if (!cont) return;
    const gotas = Array.from(cont.querySelectorAll(".gota"));
    const inicio = performance.now();
    let raf;
    // Alto de caída, calculado una sola vez (y al redimensionar), no cada frame:
    // leer offsetHeight dentro del bucle forzaría un reflujo por cada gota.
    let alto = cont.offsetHeight + 60;
    const onResize = () => {
      alto = cont.offsetHeight + 60;
    };
    window.addEventListener("resize", onResize);

    function frame(now) {
      const t = (now - inicio) / 1000;
      for (const el of gotas) {
        const d = parseFloat(el.dataset.d);
        const dur = parseFloat(el.dataset.dur);
        const drift = parseFloat(el.dataset.drift);
        const raw = (t - d) / dur;
        if (raw < 0) {
          el.style.opacity = "0";
          continue;
        }
        const lp = raw - Math.floor(raw);
        const y = lp * alto - 40;
        const x = Math.sin(lp * Math.PI * 2) * drift;
        const op = lp < 0.1 ? lp / 0.1 : lp > 0.85 ? (1 - lp) / 0.15 : 1;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(lp * 360).toFixed(0)}deg)`;
        el.style.opacity = String(Math.max(0, op * 0.85));
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [disponible]);

  if (!disponible) return <Cerrado />;

  const razonesReales = RAZONES.length;
  const mostradas = RAZONES.slice(0, reveladas);
  const quedan = reveladas < razonesReales;

  return (
    <div className="envoltura sw">
      {/* --- Llegada en flor + celebración --- */}
      <div className="sw-hero">
        <h1 className="sw-titulo">
          ¡Feliz cumpleaños,
          <br />
          {NOMBRE}!
        </h1>

        <div className="escena sw-escena">
          <svg
            className="tronco"
            viewBox="0 0 300 380"
            preserveAspectRatio="xMidYMax meet"
            style={{ transform: "translateX(-50%) scaleY(1)" }}
          >
            <defs>
              <linearGradient id="corteza2" x1="0" x2="1">
                <stop offset="0" stopColor="#7a4a28" />
                <stop offset="0.5" stopColor="#9a6a3e" />
                <stop offset="1" stopColor="#6f4224" />
              </linearGradient>
            </defs>
            <g fill="url(#corteza2)">
              {RAMAS.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
          </svg>

          <div className="copa">
            {corazones.map((c, i) => (
              <span
                key={i}
                className="hoja"
                style={{
                  left: `${c.x}%`,
                  top: `${c.y}%`,
                  width: `${c.size}px`,
                  height: `${c.size}px`,
                  opacity: 1,
                  transform: "translate(-50%, -50%) scale(1)",
                }}
              >
                <Corazon color={c.color} rot={c.rot} />
              </span>
            ))}
          </div>

          <div className="suelo" />
        </div>
      </div>

      {/* --- Carta --- */}
      <div className="carta sw-carta">{CARTA_CUMPLE}</div>

      {/* --- Razones --- */}
      <section className="sw-razones">
        <h2 className="centro">Razones por las que te quiero</h2>
        <p className="suave centro">
          {reveladas === 0
            ? "Toca para descubrirlas, de a una."
            : `${reveladas} de ${razonesReales}`}
        </p>

        <ol className="sw-lista">
          {mostradas.map((r, i) => (
            <li key={i}>
              <span className="sw-num">{i + 1}</span>
              <span>{r}</span>
            </li>
          ))}
        </ol>

        {quedan ? (
          <div className="centro">
            <button
              className="boton principal"
              onClick={() => setReveladas((n) => n + 1)}
            >
              {reveladas === 0 ? "Empezar 🤍" : "Otra razón →"}
            </button>
          </div>
        ) : (
          reveladas > 0 && (
            <p className="centro sw-cierre-razones">…y me faltarían más. 🤍</p>
          )
        )}
      </section>

      {/* --- Cierre con tu voz --- */}
      <MediaVoz />

      <p className="sw-fecha">Septiembre 2026</p>

      {/* lluvia de confeti sobre todo (fija) */}
      <div className="sw-lluvia" ref={lluviaRef} aria-hidden="true">
        {lluvia.map((g, i) => (
          <span
            key={i}
            className="gota"
            data-d={g.delay}
            data-dur={g.dur}
            data-drift={g.drift}
            style={{
              left: `${g.left}%`,
              width: `${g.size}px`,
              height: `${g.size}px`,
              opacity: 0,
            }}
          >
            <Corazon color={g.color} />
          </span>
        ))}
      </div>
    </div>
  );
}

// Video oculto tras un botón: no roba la atención al hacer scroll ni se descarga
// hasta que ella lo pide. Al tocar, entra con una animación y arranca solo.
function VideoRegalo({ url }) {
  const [abierto, setAbierto] = useState(false);
  const videoRef = useRef(null);

  // El <video> está montado desde el inicio con preload="auto": va cargando en
  // segundo plano mientras ella lee la carta. Se mantiene invisible (clase
  // .sw-video-precarga) hasta que toca el botón; ahí ya está buffereado y arranca
  // al instante. play() va en el mismo gesto del clic para que el autoplay pase.
  function abrir() {
    setAbierto(true);
    const v = videoRef.current;
    if (v) v.play().catch(() => {});
  }

  // Al revelarse, deslizar la página para centrar el video (si no, aparece a
  // medias y hay que buscarlo mientras ya se está reproduciendo).
  useEffect(() => {
    if (abierto && videoRef.current) {
      videoRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [abierto]);

  return (
    <section className="sw-media centro">
      <h2>Un último regalo</h2>
      {!abierto && (
        <>
          <p className="suave">Tengo algo más para ti.</p>
          <button className="boton principal" onClick={abrir}>
            ▶ {MEDIA_CUMPLE.etiqueta}
          </button>
        </>
      )}
      <video
        ref={videoRef}
        className={`sw-video ${abierto ? "sw-video-reveal" : "sw-video-precarga"}`}
        src={url}
        controls
        playsInline
        preload="auto"
      />
    </section>
  );
}

// Cierre: audio o video con tu voz.
function MediaVoz() {
  const audioRef = useRef(null);
  const [sonando, setSonando] = useState(false);
  const [disp, setDisp] = useState(true);
  const url = (import.meta.env.BASE_URL || "/") + MEDIA_CUMPLE.archivo;

  if (!disp && MEDIA_CUMPLE.tipo === "audio") return null;

  if (MEDIA_CUMPLE.tipo === "video") {
    return <VideoRegalo url={url} />;
  }

  function alternar() {
    const a = audioRef.current;
    if (!a) return;
    if (sonando) a.pause();
    else a.play().catch(() => setDisp(false));
  }

  return (
    <section className="sw-media centro">
      <h2>Un último regalo</h2>
      <p className="suave">Súbele el volumen.</p>
      <audio
        ref={audioRef}
        src={url}
        preload="metadata"
        onPlay={() => setSonando(true)}
        onPause={() => setSonando(false)}
        onEnded={() => setSonando(false)}
        onError={() => setDisp(false)}
      />
      <button
        className={`boton principal ${sonando ? "sonando" : ""}`}
        onClick={alternar}
      >
        {sonando ? "Escuchando…" : MEDIA_CUMPLE.etiqueta}
      </button>
    </section>
  );
}
