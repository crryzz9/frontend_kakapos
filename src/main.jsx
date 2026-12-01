import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/plus-jakarta-sans'
import './index.css'
import App from './App.jsx'
import SessioProvider from './context/SessioProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SessioProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </SessioProvider>
  </StrictMode>
)