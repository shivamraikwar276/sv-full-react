
// import React from 'react'
import {ArrowRight} from "lucide-react"


const RightCardContent = (props) => {
  return (
     <div className="absolute top-0 left-0 h-full w-ful flex items-center justify-between p-8 flex-col">
      
      <h2 className="self-start bg-white h-13 w-13 flex justify-center rounded-full items-center font-bold text-2xl">{props.id+1}</h2>

      <div>
        <p className="text-lg font-bold text-black">{props.intro}</p>

      <div className="flex justify-between mt-3 ">

        <button style={{backgroundColor:props.color}} className="px-4 py-2 rounded-full text-white text-lg font-medium flex items-center justify-center">
          {props.tag}
        </button>

        <button style={{backgroundColor:props.color}} className=" h-11 w-11 rounded-full text-white text-lg font-medium flex items-center justify-center">
          <ArrowRight />
        </button>    

</div>
    </div>
      </div>
  )
}

export default RightCardContent
