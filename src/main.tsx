import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

try {
  const a = JSON.parse(localStorage.getItem('br_a11y') ?? '{}')
  document.documentElement.classList.toggle('large-text', !!a.largeText)
  document.documentElement.classList.toggle('hi-contrast', !!a.contrast)
} catch {
  /* ignore */
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
