import { useState } from 'react'
import { Routes,Route } from 'react-router-dom'
import Analyze from './pages/Analyze.jsx' 
import Home from './pages/Home.jsx'
import './App.css'

function App() {

  return (
    <Routes>
      <Route path="/" element={<Home edad='Roberto Prens'/>} />
      <Route path="/analyze" element={<Analyze />} />
    </Routes>
  )
}


export default App
