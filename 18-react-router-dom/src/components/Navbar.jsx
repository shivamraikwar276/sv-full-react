
// import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
     <div  className='nav'>
        <h2>Shivam</h2>

        <div className='HAC'>
        <Link to='/home'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/contect'>Contect</Link>
        </div>

      </div>
  )
}

export default Navbar
