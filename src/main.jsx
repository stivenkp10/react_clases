import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import {Practica} from './lecciones/02-primer_componente/Practica.jsx'
// import {Leccion} from './lecciones/03-jsx-variables/Leccion.jsx'
// import {Leccion} from './lecciones/04-estilos/Leccion.jsx'
import Leccion from './lecciones/Formulario/Formulario.jsx'
import './index.css'
// import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Leccion/>
  </StrictMode>,
)