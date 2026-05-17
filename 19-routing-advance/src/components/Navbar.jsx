
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    // <div className="bg-linear-to-r from-blue-700 to-indigo-800 bg-gradient-b from-green-600 via-purple-900 via-red-900 via-white  to-green-300 h-20 justify-between flex text-xl text-center items-center p-9 ">
    <div className="bg-linear-to-r bg-gradient-b from-green-600 via-purple-800 via-red-950  to-blue-600 h-20 justify-between flex text-xl text-center items-center p-9 ">

    <h1 className="hover:underline font-bold" >Shivam</h1>
      <div className="justify-between gap-10 flex  ">
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/contact'>Contact</Link>
        <Link to='/product'>Product</Link>
        <Link to='/course'>Course</Link>
      </div>
    </div>
   
  )
}

export default Navbar
