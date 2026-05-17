import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ThemeContexts from './contexts/ThemeContexts.jsx'

createRoot(document.getElementById('root')).render(
  <ThemeContexts>
    <App />
  </ThemeContexts>

)
