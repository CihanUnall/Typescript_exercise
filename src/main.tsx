import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'

const container = document.getElementById('root')
if (!container) throw new Error("Root element '#root' not found.")
createRoot(container).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
