import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {ColorAPI} from './ApiColorPalette.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ColorAPI />
  </StrictMode>,
)
