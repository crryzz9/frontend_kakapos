# Kakapos Shop – Frontend

Parte visual de la tienda online de merchandising **Kakapos**, hecha con React. Forma parte de la práctica de e-commerce del módulo *Desarrollo Web Full Stack (React, Node, Mongo)*.

El backend (API REST con Node, Express y MongoDB) está en otro repositorio: [backend_kakapos](https://github.com/crryzz9/backend_kakapos). Los textos de la web están en catalán.

## Tecnologías

- React 19 y Vite
- React Router (`react-router-dom`)
- Tailwind CSS 4
- GSAP con ScrollTrigger (`@gsap/react`) para las animaciones
- Plus Jakarta Sans (`@fontsource-variable/plus-jakarta-sans`)
- ESLint

## Requisitos

- Node.js 22 o superior y npm
- El backend en marcha en `http://localhost:3000` (ver su README). Sin él, la Home muestra el error de conexión y no se puede entrar ni usar el carrito.

## Instalación y ejecución

```bash
npm install
npm run dev
```

La aplicación se abre en `http://localhost:5173/`. El backend solo acepta peticiones (CORS) desde ese origen.

Si la API está en otra dirección, crea un archivo `.env` con:

```text
VITE_API_URL=http://localhost:3000
```

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run lint` | Revisa el código con ESLint |
| `npm run preview` | Sirve la versión de `dist/` |

## Rutas

| Ruta | Página |
|---|---|
| `/` | Home: hero, sección día/noche, colección de productos de la API y cierre |
| `/login` | Inicio de sesión |
| `/register` | Registro |
| `*` | Página «no trobada» |

## Funcionalidades

- **Home** con animaciones GSAP (scroll, secciones fijadas y colección con scroll horizontal). Con «reducir movimiento» activado no hay animaciones y todo se ve en su estado final.
- **Productos** cargados de `GET /api/productes`, con foto (`public/productes/`) o, si no hay foto, una ilustración según la categoría. Estados de carga, vacío y error con botón «Tornar-ho a provar».
- **Registro e inicio de sesión** con validación en el cliente (las mismas reglas que el backend) y los errores de la API en cada campo.
- **Sesión** guardada en `localStorage`. El access token se renueva solo con el refresh token cuando caduca (`ambToken` en `SessioProvider`).
- **Carrito** guardado en el backend, uno por usuario (sesión 12):
  - botón en la cabecera con el número de unidades;
  - panel lateral (`<dialog>`) con selector − / +, «Treure» y total;
  - control de stock: «Només en queden N» con 3 unidades o menos, «Esgotat» y botón desactivado con 0, y aviso si se piden más unidades de las que hay;
  - avisos flotantes con el resultado de cada acción.

## Estructura

```
src/
├── main.jsx              # Punto de entrada: SessioProvider y BrowserRouter
├── App.jsx               # Cabecera (nav, carrito, sesión), rutas y estado del carrito
├── index.css             # Tailwind y tokens de color (@theme)
├── animacio.js           # GSAP: registro de plugins y matchMedia
├── api/                  # Llamadas a la API: client (apiFetch, ApiError), productes, usuaris, carrito
├── context/              # Sesión: SessioProvider y hook useSessio
├── hooks/                # useProductes, useErrorsFormulari
├── utils/                # Formato de precio, foto de producto y validación
├── components/
│   ├── Carret.jsx        # Carrito cerrado y desplegado
│   ├── Avis.jsx          # Aviso flotante (toast)
│   ├── Estoc.jsx         # «Només en queden N» / «Esgotat»
│   ├── PanellAuth.jsx    # Diseño común de Login y Register
│   ├── Camp.jsx, Estrelles.jsx
│   └── home/             # Hero, DiaNit, Colleccio, TargetaProducte, Tancament
└── pages/
    ├── Home.jsx
    ├── Login.jsx
    └── Register.jsx
```

## Historial por sesiones

| Sesión | Cambios |
|---|---|
| 9 | Proyecto inicial con React Router y páginas de ejemplo |
| 10 | Conexión con la API: productos, registro, login y sesión. Nuevo diseño y animaciones GSAP |
| 11 | Carrito solo en el frontend, fotos de producto y usuario en la cabecera |
| 12 | Carrito conectado al backend, control de stock, avisos y renovación del token |

## Autor

Victor Reig Herrera – [crryzz9](https://github.com/crryzz9)
