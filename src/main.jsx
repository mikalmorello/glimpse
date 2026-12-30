import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter, Link, Route, Routes } from 'react-router-dom'
import { SITE } from './lib/site.js'
import Home from './pages/Home.jsx'
import Episode from './pages/Episode.jsx'
import './layout.css'

// The one-page preview has no server routes, so it keeps the page in the address after a #.
const [Router, routing] = import.meta.env.VITE_PREVIEW
  ? [HashRouter, {}]
  : [BrowserRouter, { basename: import.meta.env.BASE_URL }]

createRoot(document.getElementById('root')).render(
  <Router {...routing}>
    <header><Link to="/">{SITE.name}</Link></header>
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/episodes/:slug" element={<Episode />} />
        <Route path="*" element={<p>Page not found.</p>} />
      </Routes>
    </main>
    <footer><p>{SITE.creditLine}</p></footer>
  </Router>,
)
