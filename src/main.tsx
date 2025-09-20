import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MedColabSystem from './components/initialPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MedColabSystem />
  </StrictMode>,
)
