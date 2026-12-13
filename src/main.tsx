import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/overused-grotesk/400.css'
import '@fontsource/overused-grotesk/500.css'
import '@fontsource/overused-grotesk/600.css'
import '@fontsource/overused-grotesk/700.css'
import App from './App'
import './styles/main.scss'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('No se encontró el elemento raíz de la aplicación.')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
