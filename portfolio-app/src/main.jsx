import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-500.css'
import '@fontsource/ibm-plex-sans/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Fade out the boot screen from index.html once the app has rendered and the
// "Loading portfolio…" line has finished typing.
const boot = document.getElementById('boot')
if (boot) {
  const BOOT_MIN_MS = 1100
  const remove = () => boot.remove()
  if (document.documentElement.classList.contains('no-boot')) {
    remove()
  } else {
    setTimeout(() => {
      boot.classList.add('boot--done')
      boot.addEventListener('transitionend', remove, { once: true })
      setTimeout(remove, 600) // in case transitionend never fires
    }, Math.max(0, BOOT_MIN_MS - performance.now()))
  }
}
