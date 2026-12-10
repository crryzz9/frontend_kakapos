import { useCallback, useRef, useState } from 'react'
import { SessioContext } from './sessio.js'
import { login, logout, renovar } from '../api/usuaris.js'
import { ApiError } from '../api/client.js'

const CLAU = 'sessio'

// localStorage puede lanzar (modo privado, almacenamiento bloqueado): siempre con try/catch
function llegirSessio() {
  try {
    const sessio = JSON.parse(localStorage.getItem(CLAU))
    return sessio?.usuari ? sessio : null
  } catch {
    return null
  }
}

function desarSessio(sessio) {
  try {
    if (sessio) localStorage.setItem(CLAU, JSON.stringify(sessio))
    else localStorage.removeItem(CLAU)
  } catch {
    // Sin almacenamiento la sesión dura hasta recargar la página
  }
}

export default function SessioProvider({ children }) {
  // { accessToken, refreshToken, usuari } o null. Se lee solo una vez, al montar.
  const [sessio, setSessio] = useState(llegirSessio)
  // Copia en un ref: las peticiones asíncronas necesitan los tokens más recientes,
  // no los del render en que empezaron
  const actual = useRef(sessio)
  // Renovación en curso, compartida: si dos peticiones caducan a la vez solo se renueva una vez
  // (el backend cierra todas las sesiones si un refresh token se usa dos veces)
  const renovant = useRef(null)

  const guardar = useCallback((dades) => {
    actual.current = dades
    desarSessio(dades)
    setSessio(dades)
  }, [])

  // Si el login falla, el ApiError llega a la página para que muestre el mensaje
  async function iniciarSessio(credencials) {
    guardar(await login(credencials))
  }

  async function tancarSessio() {
    const refreshToken = actual.current?.refreshToken
    // Primero se borra la sesión local: el usuario sale aunque el servidor no responda
    guardar(null)
    if (refreshToken) await logout(refreshToken).catch(() => {})
  }

  // Petición autenticada: peticio(accessToken). Si el access token ha caducado,
  // lo renueva con el refresh token y la repite una vez.
  const ambToken = useCallback(
    async (peticio) => {
      try {
        return await peticio(actual.current?.accessToken)
      } catch (error) {
        if (error.code !== 'TOKEN_EXPIRED' || !actual.current) throw error
      }
      renovant.current ??= renovar(actual.current.refreshToken)
        .then(
          (tokens) => guardar({ ...actual.current, ...tokens }),
          (error) => {
            if (error.status === 0) throw error // sin conexión: se conserva la sesión
            guardar(null) // refresh caducado o revocado: hay que volver a entrar
            throw new ApiError(401, 'SESSIO_CADUCADA', 'La sessió ha caducat. Torna a entrar.')
          },
        )
        .finally(() => {
          renovant.current = null
        })
      await renovant.current
      return peticio(actual.current.accessToken)
    },
    [guardar],
  )

  return (
    <SessioContext.Provider value={{ usuari: sessio?.usuari ?? null, iniciarSessio, tancarSessio, ambToken }}>
      {children}
    </SessioContext.Provider>
  )
}
