
// import React from 'react'
import { Link, Outlet } from "react-router-dom"

const Product = () => {
  return (
    <div>

      <div className="flex justify-center gap-5 py-5 font-bold text-xl">
      <Link to='/product/men'>Men</Link>
      <Link to='/product/women'>Women</Link>
      <Link to='/product/kids'>Kids</Link>
      </div>

      <h2 className="bg-gradient-to-l from-blue-950 via-blue-600 via-green-900 via-sky-700 via-green-800 to-indigo-700 bg-clip-text text-transparent align-middle animate-pulse">
      I'm Product</h2>

      <Outlet />
    </div>

    // <Outlet />

  )
}

export default Product
