import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {Practica} from './lecciones/02-primer-componente/Practica.jsx'
import './index.css'
// import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Practica />
  </StrictMode>,
)
