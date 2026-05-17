
// import React from 'react'

import RightCard from "./RightCard"

const RightContent = (props) => {
  // console.log();
  
  return (
    <div className=" rounded-4xl overflow-x-auto h-full w-3/4 gap-4 flex justify-between p-5 mt-15">
      
      {props.users.map(function(elem , idx){
        return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag} color={elem.color} intro={elem.intro}/>

      })}

    </div>
  )
}

export default RightContent
