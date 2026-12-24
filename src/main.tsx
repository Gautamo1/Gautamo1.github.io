import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import './index.css'

// HashRouter is used deliberately: the site is served as static files from
// GitHub Pages, where client-side routes have no server rewrite. Hash routing
// keeps deep links, refresh and back/forward working with zero server config.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)