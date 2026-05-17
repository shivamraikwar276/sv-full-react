
// import React from 'react'

import LeftContent from "./LeftContent"
import RightContent from "./RightContent"


const Page1Content = (props) => {
  return (
    <div className="gap-10 items-center flex justify-between pb-20 pt-2 h-[90vh]">

      <LeftContent />
      <RightContent users={props.users} />
    </div>
  )
}

export default Page1Content
