import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { HandlingButton ,Hao } from './App.jsx'
import Form from "./Form.jsx"
import Prop from "./FormProps.jsx"
import AppBar from './AppBar.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <AppBar/>
  </StrictMode>,
)
