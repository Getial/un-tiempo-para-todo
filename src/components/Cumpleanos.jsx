import { useEffect, useMemo, useRef, useState } from "react";
import { SALUDO, AVISO_ANTES, MENSAJE_CUMPLE, N_CORAZONES } from "../data/cumpleanos.js";
import { FECHA_CUMPLEANOS, cumpleDisponible, hoy } from "../lib/fechas.js";
import { URL_CUMPLEANOS } from "../data/casillas.js";
import { RAMAS } from "../data/arbol.js";

// Paleta de corazones: rojos y rosas cálidos.
const COLORES = ["#e0384e", "#d61f3a", "#e85d6f", "#f07d8e", "#c81d38", "#f4a0ad", "#ef6a7d"];
const elige = () => COLORES[Math.floor(Math.random() * COLORES.length)];

const HEART =
  "M12 21s-8.5-5.5-8.5-11.5a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2C20.5 15.5 12 21 12 21z";

// Un corazón como SVG en línea (color por fill). Sin máscaras CSS: se ve en todos
// los navegadores, también en el celular.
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

// Corazones DENTRO de la forma de un corazón (rejection sampling sobre
// (u²+v²−1)³ − u²v³ ≤ 0). Posiciones en % de la escena, ajustadas para que la
// copa abrace y cubra el tronco.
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
      delay: 2.2 + out.length * 0.01 + Math.random() * 0.35,
    });
  }
  return out;
}

function generarPetalos(n) {
  const out = [];
  for (let i = 0; i < n; i++) {
    out.push({
      left: 26 + Math.random() * 48,
      top: 24 + Math.random() * 26,
      size: 11 + Math.random() * 11,
      color: elige(),
      dx: (Math.random() * 2 - 1) * 70,
      dy: 150 + Math.random() * 150,
      dur: 4 + Math.random() * 4,
      delay: 4.8 + Math.random() * 6,
    });
  }
  return out;
}

// --- Easings ---
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const easeOut = (p) => 1 - (1 - p) * (1 - p);
function easeOutBack(p) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
}

function calcularRestante() {
  const diff = FECHA_CUMPLEANOS - hoy();
  if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
  const s = Math.floor(diff / 1000);
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}
const dos = (n) => String(n).padStart(2, "0");

// La cuenta regresiva vive en su propio componente: así se actualiza cada segundo
// sin re-renderizar (ni reiniciar) la animación del árbol.
function CuentaRegresiva() {
  const [r, setR] = useState(calcularRestante);
  useEffect(() => {
    const id = setInterval(() => setR(calcularRestante()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="cumple-cuenta">
      <p className="suave">Esperando tu cumple en…</p>
      <p className="reloj">
        <b>{r.d}</b> días <b>{dos(r.h)}</b> horas <b>{dos(r.m)}</b> min{" "}
        <b>{dos(r.s)}</b> seg
      </p>
    </div>
  );
}

export default function Cumpleanos({ onVolver }) {
  const disponible = cumpleDisponible();
  const corazones = useMemo(() => generarCorazones(N_CORAZONES), []);
  const petalos = useMemo(() => generarPetalos(14), []);
  const escenaRef = useRef(null);
  const msgRef = useRef(null);

  // Motor de animación por JavaScript (requestAnimationFrame): corre en tiempo
  // real, así se reproduce aunque el teléfono tenga las animaciones del sistema
  // desactivadas (ahorro de batería, "quitar animaciones", escala en 0…).
  useEffect(() => {
    const raiz = escenaRef.current;
    if (!raiz) return;
    const hojas = Array.from(raiz.querySelectorAll(".hoja"));
    const petaloEls = Array.from(raiz.querySelectorAll(".petalo"));
    const tronco = raiz.querySelector(".tronco");
    const semilla = raiz.querySelector(".semilla");
    const msg = msgRef.current;

    const inicio = performance.now();
    let raf;
    const DUR = 0.5; // duración del brote de cada corazón
    const FIN = 6.3; // cuándo terminan todas las animaciones "una sola vez"

    function frame(now) {
      const t = (now - inicio) / 1000;

      // Animaciones que ocurren una sola vez (semilla, tronco, brote de hojas,
      // mensaje). Al terminar dejamos de reescribirlas cada frame: quedan
      // congeladas en su estado final y solo siguen los pétalos.
      if (t < FIN) {
        // semilla: cae 0→1s y se desvanece
        if (semilla) {
          if (t < 1.05) {
            const p = clamp(t / 0.9, 0, 1);
            const y = (1 - easeOut(p)) * -window.innerHeight * 0.4;
            semilla.style.opacity = String(t < 0.15 ? t / 0.15 : t > 0.85 ? Math.max(0, 1 - (t - 0.85) / 0.2) : 1);
            semilla.style.transform = `translate(-50%, ${y.toFixed(1)}px) scale(${(0.6 + 0.4 * p).toFixed(2)})`;
          } else {
            semilla.style.opacity = "0";
          }
        }

        // tronco: crece 0.9→2.0s
        if (tronco) {
          const p = clamp((t - 0.9) / 1.1, 0, 1);
          tronco.style.transform = `translateX(-50%) scaleY(${easeOut(p).toFixed(3)})`;
          tronco.style.opacity = String(clamp(0.5 + p * 2, 0, 1));
        }

        // corazones: brotan según su retardo
        for (const el of hojas) {
          const d = parseFloat(el.dataset.d);
          const p = clamp((t - d) / DUR, 0, 1);
          const s = p <= 0 ? 0 : easeOutBack(p);
          el.style.transform = `translate(-50%, -50%) scale(${s.toFixed(3)})`;
          el.style.opacity = String(clamp(p * 1.8, 0, 1));
        }

        // mensaje: aparece 5.0→6.0s
        if (msg) {
          const p = clamp((t - 5.0) / 1.0, 0, 1);
          msg.style.opacity = String(p);
          msg.style.transform = `translateY(${((1 - easeOut(p)) * 12).toFixed(1)}px)`;
        }
      }

      // pétalos: caen en bucle
      for (const el of petaloEls) {
        const d = parseFloat(el.dataset.d);
        const dur = parseFloat(el.dataset.dur);
        const dx = parseFloat(el.dataset.dx);
        const dy = parseFloat(el.dataset.dy);
        const raw = (t - d) / dur;
        if (raw < 0) {
          el.style.opacity = "0";
          continue;
        }
        const lp = raw - Math.floor(raw);
        const op = lp < 0.12 ? (lp / 0.12) * 0.9 : 0.9 * (1 - (lp - 0.12) / 0.88);
        el.style.transform = `translate(${(dx * lp).toFixed(1)}px, ${(dy * lp).toFixed(1)}px) rotate(${(300 * lp).toFixed(0)}deg)`;
        el.style.opacity = String(Math.max(0, op));
      }

      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="cumple">
      <button className="enlace cumple-volver" onClick={onVolver}>
        ← Volver
      </button>

      <div className="escena" ref={escenaRef} aria-hidden="true">
        {/* semilla que cae */}
        <span className="semilla" style={{ opacity: 0 }}>
          <Corazon color={COLORES[1]} />
        </span>

        {/* tronco + ramas (SVG) */}
        <svg className="tronco" viewBox="0 0 300 380" preserveAspectRatio="xMidYMax meet">
          <defs>
            <linearGradient id="corteza" x1="0" x2="1">
              <stop offset="0" stopColor="#7a4a28" />
              <stop offset="0.5" stopColor="#9a6a3e" />
              <stop offset="1" stopColor="#6f4224" />
            </linearGradient>
          </defs>
          <g fill="url(#corteza)">
            {RAMAS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
        </svg>

        {/* copa: corazones que brotan formando un corazón */}
        <div className="copa">
          {corazones.map((c, i) => (
            <span
              key={i}
              className="hoja"
              data-d={c.delay}
              style={{
                left: `${c.x}%`,
                top: `${c.y}%`,
                width: `${c.size}px`,
                height: `${c.size}px`,
                opacity: 0,
                transform: "translate(-50%, -50%) scale(0)",
              }}
            >
              <Corazon color={c.color} rot={c.rot} />
            </span>
          ))}
        </div>

        {/* pétalos que caen en bucle */}
        <div className="petalos">
          {petalos.map((p, i) => (
            <span
              key={i}
              className="petalo"
              data-d={p.delay}
              data-dur={p.dur}
              data-dx={p.dx}
              data-dy={p.dy}
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                opacity: 0,
              }}
            >
              <Corazon color={p.color} />
            </span>
          ))}
        </div>

        {/* suelo */}
        <div className="suelo" />
      </div>

      <div className="mensaje-cumple" ref={msgRef} style={{ opacity: 0 }}>
        <p className="cumple-saludo">{SALUDO}</p>
        <p className="cumple-texto">
          {disponible ? MENSAJE_CUMPLE : `${AVISO_ANTES} ${MENSAJE_CUMPLE}`}
        </p>

        {disponible ? (
          <div className="cumple-hoy">
            <h2>¡Feliz cumpleaños! 🎂</h2>
            <a className="boton principal" href={URL_CUMPLEANOS} style={{ textDecoration: "none" }}>
              Abrir tu regalo 🎁
            </a>
          </div>
        ) : (
          <CuentaRegresiva />
        )}
      </div>
    </div>
  );
}
