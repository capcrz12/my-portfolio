import '@fontsource-variable/fraunces'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import './styles.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'

// Los metadatos por defecto de index.html son para quien no ejecuta JavaScript; con React los
// pone Seo.tsx en cada página, así que se quitan para que no queden duplicados.
document.head.querySelectorAll('[data-default]').forEach((el) => el.remove())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
