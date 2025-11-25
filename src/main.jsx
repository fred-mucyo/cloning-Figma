import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './Navbar.jsx'
import Herosection from './Herosection.jsx'
import Plan from './Plan.jsx'
import Fastvpn from './Fastvpn.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Navbar/>
    <Herosection/>
    <Plan/>
    <Fastvpn/>
  </StrictMode>,
)
