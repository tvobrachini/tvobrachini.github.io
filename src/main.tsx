import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Production HTML is pre-rendered at build time; hydrate it when present.
// In dev the root only holds the placeholder comment, so render normally.
if (container.hasChildNodes() && container.querySelector('main')) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
