import { useRef } from 'react'
import { preu, fotoProducte } from '../utils/producte.js'
import Estoc from './Estoc.jsx'

// El carrito vive en el backend (sesión 12): App lo carga y treure llama a la API.
// linies: [{ producte, quantitat }]
export default function Carret({ linies, canviar, treure }) {
  const calaix = useRef(null)
  const unitats = linies.reduce((n, l) => n + l.quantitat, 0)
  const total = linies.reduce((n, l) => n + l.quantitat * l.producte.preu, 0)

  return (
    <>
      {/* Carrito cerrado: icono con el número de unidades */}
      <button
        type="button"
        onClick={() => calaix.current.showModal()}
        aria-label={`Obrir el carret, ${unitats} ${unitats === 1 ? 'producte' : 'productes'}`}
        className="relative inline-flex size-11 items-center justify-center rounded-full border border-ink/14 hover:bg-paper"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M6 7h12l-1 13H7z" />
          <path d="M9 7a3 3 0 0 1 6 0" />
        </svg>
        {unitats > 0 && (
          <span aria-hidden="true" className="absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-extrabold text-ink">
            {unitats}
          </span>
        )}
      </button>

      {/* Carrito desplegado: <dialog> modal (Esc cierra, foco atrapado) que entra por la derecha */}
      <dialog
        ref={calaix}
        aria-labelledby="carret-titol"
        // Clic fuera del panel (en el fondo): el div interior ocupa todo el diálogo, así que solo el fondo llega aquí
        onClick={(e) => e.target === e.currentTarget && calaix.current.close()}
        className="my-0 mr-0 ml-auto h-dvh max-h-none w-[min(420px,100vw)] max-w-none translate-x-full bg-bone text-ink transition-[translate,overlay,display] transition-discrete duration-300 ease-out backdrop:bg-ink/50 open:translate-x-0 motion-reduce:transition-none starting:open:translate-x-full"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-ink/14 px-6 py-5">
            <h2 id="carret-titol" className="text-[22px] font-extrabold tracking-[-0.02em]">
              El teu carret
            </h2>
            <button
              type="button"
              onClick={() => calaix.current.close()}
              aria-label="Tancar el carret"
              className="inline-flex size-10 items-center justify-center rounded-full text-2xl hover:bg-paper"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          {linies.length === 0 ? (
            <p className="m-auto px-6 text-center text-moss">El carret és buit.</p>
          ) : (
            <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-6">
              {linies.map(({ producte, quantitat }) => (
                <li key={producte._id} className="flex items-center gap-4 py-4">
                  {/* Sin foto queda el cuadro de color */}
                  <div className="size-16 shrink-0 overflow-hidden rounded-xl bg-paper">
                    <img
                      src={fotoProducte(producte)}
                      alt=""
                      onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
                      className="size-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold">{producte.nom}</p>
                    <p className="text-sm text-moss">{preu.format(producte.preu)} / unitat</p>
                    {/* − y +: de una en una. Con 1 unidad, − se desactiva (para quitarlo está «Treure»).
                        + no se desactiva: si no hay estoc, el backend responde y sale el aviso. */}
                    <div className="mt-2 inline-flex items-center rounded-full border border-ink/14">
                      <button
                        type="button"
                        onClick={() => canviar(producte._id, quantitat - 1)}
                        disabled={quantitat <= 1}
                        aria-label={`Una unitat menys de ${producte.nom}`}
                        className="inline-flex size-8 items-center justify-center rounded-full text-lg hover:bg-paper disabled:opacity-35 disabled:hover:bg-transparent"
                      >
                        <span aria-hidden="true">−</span>
                      </button>
                      <span className="min-w-7 text-center text-sm font-bold">
                        {quantitat}
                        <span className="sr-only"> unitats</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => canviar(producte._id, quantitat + 1)}
                        aria-label={`Una unitat més de ${producte.nom}`}
                        className="inline-flex size-8 items-center justify-center rounded-full text-lg hover:bg-paper"
                      >
                        <span aria-hidden="true">+</span>
                      </button>
                    </div>
                    <Estoc estoc={producte.estoc} className="text-sm font-semibold" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <p className="font-extrabold whitespace-nowrap">{preu.format(quantitat * producte.preu)}</p>
                    <button
                      type="button"
                      onClick={() => treure(producte._id)}
                      aria-label={`Treure ${producte.nom} del carret`}
                      className="text-sm text-moss underline-offset-4 hover:underline"
                    >
                      Treure
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center justify-between border-t border-ink/14 px-6 py-5 text-lg">
            <span className="font-semibold">Total</span>
            <span className="font-extrabold">{preu.format(total)}</span>
          </div>
        </div>
      </dialog>
    </>
  )
}
