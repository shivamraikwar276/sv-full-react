
// import React from 'react'

import Footer from "./components/Footer"
import Navbar from "./components/Navbar"

import About from "./pages/About"
import Contact from "./pages/Contact"
import Home from "./pages/Home"
import Mencollection from "./pages/Mencollection"
import Notfound from "./pages/Notfound"
import Product from "./pages/Product"

import { Route, Routes } from "react-router-dom"
import Womencollection from "./pages/Womencollection"
import Kids from "./pages/Kids"
import Courses from "./pages/Courses"
import CourseDetail from "./pages/CourseDetail"


const App = () => {
  return (
    <div>

      <Navbar />

      <Routes>
         <Route path="/" element={<Home />} />
         <Route path="/about" element={<About />} />

          <Route path="/product" element={<Product />}>
            <Route path="men" element={<Mencollection />} />
            <Route path="women" element={<Womencollection />} />
            <Route path="kids" element={<Kids />} />
          </Route>

          <Route path="/course" element={<Courses />}/>
          <Route path="/course/:CourseId" element={<CourseDetail />}/>
         
         <Route path="/contact" element={<Contact />} />
         <Route path="*" element={<Notfound />} />
      </Routes>

      <Footer />

    </div>
  )
}
 
export default App
