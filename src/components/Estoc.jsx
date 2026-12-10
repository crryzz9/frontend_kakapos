// Aviso de pocas unidades (3 o menos) o de producto agotado. Con más estoc no muestra nada.
export default function Estoc({ estoc, className = '' }) {
  if (estoc > 3) return null
  return <p className={className}>{estoc === 0 ? 'Esgotat' : `Només en queden ${estoc}`}</p>
}
