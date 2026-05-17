
// import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contect from './pages/Contect'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>

      <Navbar />
     
      <Routes>
          <Route path='/home' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contect' element={<Contect />} />
      </Routes>
    </div>
  )
}

export default App
