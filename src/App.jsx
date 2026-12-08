import { useRef, useState } from 'react'
import { Link, NavLink, Routes, Route, useLocation } from 'react-router-dom'
import { useSessio } from './context/sessio.js'
import { gsap, ScrollTrigger, useGSAP, AMB_MOVIMENT } from './animacio.js'
import Carret from './components/Carret.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'

function App() {
  const { usuari, tancarSessio } = useSessio()
  const nav = useRef(null)
  const amagar = useRef(null) // tween que esconde el nav (null con «reducir movimiento»)
  const { pathname } = useLocation()
  // Carrito (solo frontend): aquí porque el botón está en el nav y las tarjetas en Home
  const [linies, setLinies] = useState([]) // [{ producte, quantitat }]

  function afegir(producte) {
    setLinies((ls) =>
      ls.some((l) => l.producte._id === producte._id)
        ? ls.map((l) => (l.producte._id === producte._id ? { ...l, quantitat: l.quantitat + 1 } : l))
        : [...ls, { producte, quantitat: 1 }],
    )
  }

  function treure(id) {
    setLinies((ls) => ls.filter((l) => l.producte._id !== id))
  }

  // El nav se esconde al bajar y vuelve al subir. Se recrea en cada ruta (cada página
  // tiene otra altura). Con «reducir movimiento» no se crea: siempre visible.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(AMB_MOVIMENT, () => {
        // Un solo tween en pausa: play() lo esconde y reverse() lo devuelve.
        // Al estar creado aquí, useGSAP lo revierte (nav visible) al cambiar de ruta.
        const tween = gsap.to(nav.current, { yPercent: -170, duration: 0.35, ease: 'power2.out', paused: true })
        amagar.current = tween
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            if (self.direction === 1 && self.scroll() > 160) tween.play()
            else tween.reverse()
          },
        })
        return () => {
          amagar.current = null
        }
      })
    },
    { dependencies: [pathname], revertOnUpdate: true },
  )
  // NavLink ya pone aria-current="page" en el enlace activo; aquí solo se resalta
  const enllac = ({ isActive }) =>
    `py-2 hover:text-moss decoration-2 underline-offset-4 ${isActive ? 'underline' : ''}`

  return (
    <>
      {/* Píldora fija del prototipo: bone, borde fino y radio total, máximo 1200px */}
      {/* onFocus: si se llega con el teclado a un enlace del nav escondido, vuelve a aparecer */}
      <header ref={nav} onFocus={() => amagar.current?.reverse()} className="fixed inset-x-0 top-4 z-50 mx-auto flex w-[calc(100%-32px)] max-w-[1200px] items-center justify-between gap-4 rounded-full border border-ink/14 bg-bone py-2.5 pr-2.5 pl-5">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-[19px] font-extrabold tracking-[-0.02em] hover:text-moss"
        >
          <svg width="24" height="24" viewBox="0 0 26 26" aria-hidden="true" focusable="false">
            <path d="M13 2c6 3 10 9 9 15-1 4-5 7-9 7s-8-3-9-7C3 11 7 5 13 2z" className="fill-lichen" />
            <path
              d="M8 12h10M7 16h12M9 20h8"
              className="stroke-ink"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          {/* En pantallas muy estrechas el texto queda solo para lectores de pantalla */}
          <span className="max-[400px]:sr-only">Kakapos</span>
        </Link>

        <nav aria-label="Principal" className="flex items-center gap-2 text-[15px] font-semibold sm:gap-3">
          <Link to="/#col" className="hidden px-2 py-2 hover:text-moss sm:inline">
            Col·lecció
          </Link>
          {/* Separador entre los enlaces y las acciones */}
          <span aria-hidden="true" className="mx-1 hidden h-6 w-px bg-ink/14 sm:block" />

          <Carret linies={linies} treure={treure} />

          {usuari ? (
            // Sesión iniciada: una sola píldora con la inicial, el nombre (en móvil solo la inicial) y salir
            <div className="flex items-center gap-2 rounded-full bg-paper p-1">
              <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-lichen font-extrabold text-ink">
                {usuari.nom.charAt(0).toUpperCase()}
              </span>
              <span className="max-w-[16ch] truncate pr-1 max-md:sr-only" title={usuari.nom}>
                {usuari.nom}
              </span>
              <button
                type="button"
                onClick={tancarSessio}
                className="inline-flex h-9 items-center rounded-full bg-ink px-4 text-bone hover:bg-moss"
              >
                Tancar sessió
              </button>
            </div>
          ) : (
            <>
              <NavLink to="/login" className={enllac}>
                Entrar
              </NavLink>
              <NavLink
                to="/register"
                className="inline-flex h-11 items-center rounded-full bg-ink px-4 text-bone decoration-2 underline-offset-4 hover:underline sm:px-5"
              >
                Crear compte
              </NavLink>
            </>
          )}
        </nav>
      </header>
      {/* La cabecera de arriba se ve en todas las páginas; aquí va la de la ruta actual */}
      <Routes>
        <Route path="/" element={<Home afegir={afegir} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<h1 className="p-4">Pàgina no trobada</h1>} />
      </Routes>
    </>
  )
}

export default App
