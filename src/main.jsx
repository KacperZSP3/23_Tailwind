import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '.\/index.css'
import AktywnaLekcja from './Tailwind_CSS.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AktywnaLekcja />
  </StrictMode>,
)
