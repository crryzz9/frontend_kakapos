import { useEffect, useRef } from 'react'

// Aviso flotante (toast) con el resultado de una acción. avis: { text, tipus: 'ok' | 'error', id } o null.
// Es un popover: va a la capa superior del navegador, así se ve también encima del carrito abierto (<dialog>).
export default function Avis({ avis, setAvis }) {
  const caixa = useRef(null)

  useEffect(() => {
    if (!avis) return
    const el = caixa.current
    el.hidePopover() // cerrar y volver a abrir: queda por encima de lo que se haya abierto después
    el.showPopover()
    const temps = setTimeout(() => setAvis(null), 5000)
    return () => {
      clearTimeout(temps)
      el.hidePopover()
    }
  }, [avis, setAvis])

  const error = avis?.tipus === 'error'

  return (
    // Siempre montado (aunque oculto) para que el lector de pantalla anuncie cada mensaje nuevo
    <div
      ref={caixa}
      popover="manual"
      role="status"
      className="inset-auto bottom-6 left-1/2 m-0 w-max max-w-[calc(100vw-32px)] -translate-x-1/2 rounded-2xl border-0 bg-ink py-3.5 pr-3 pl-4 text-bone shadow-lg"
    >
      {avis && (
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`grid size-7 shrink-0 place-items-center rounded-full font-extrabold text-ink ${error ? 'bg-accent' : 'bg-lichen-light'}`}
          >
            {error ? '!' : '✓'}
          </span>
          <p className="font-semibold">{avis.text}</p>
          <button
            type="button"
            onClick={() => setAvis(null)}
            aria-label="Tancar l'avís"
            className="zona-fosca ml-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full text-xl hover:bg-ink2"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
      )}
    </div>
  )
}
