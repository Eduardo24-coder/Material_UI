// Punto de entrada de la aplicación.
// React toma el elemento HTML con id="root" y renderiza App dentro de él.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  // StrictMode ayuda a detectar errores comunes durante el desarrollo.
  <StrictMode>
    <App />
  </StrictMode>,
)
