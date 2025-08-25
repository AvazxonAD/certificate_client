import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './i18n' // i18n konfiguratsiyasini yuklash

const root = document.getElementById('root')

if (!root) {
  throw new Error('Root elementi topilmadi')
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>
)