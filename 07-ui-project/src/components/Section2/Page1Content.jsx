
// import React from 'react'

import LeftContent from "./LeftContent"
import RightContent from "./RightContent"

const Page1Content = () => {
  return (
    <div className=" h-190 mt-10 w-full flex gap-10 justify-between">

  <div className=" flex-1 bg-blue-500 h-full w-full">
    <LeftContent />
  </div>

  <div className=" flex-1 bg-green-300">
    <RightContent />
  </div>

</div>
  )
}

export default Page1Content
