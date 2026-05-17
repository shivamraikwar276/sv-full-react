// import React from 'react'
import {CornerDownRight} from 'lucide-react'
const Navbar = () => {
  return (
    <div className="bg-red-500 py-6 px-full items-center justify-between flex p-10 ">

      <div className="py-3 px-5 font-bold text-xl rounded-full text-white bg-black">
        Market Friend 
      </div>

      <div style={{fontFamily:"Georgia"}} className='px-5 py-3 font-bold rounded-full justify-between flex gap-2 '>
        <button className='font-extrabold'>
             <CornerDownRight size={26}/> 
        </button>
        DIGITAL BANKING PLATEFORM
      </div>

    </div>
  )
}

export default Navbar
