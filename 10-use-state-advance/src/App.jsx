

import React, { useState } from 'react'

const App = () => {

  const [num , setNum] = useState({user:"Shivam", age:12})

  const btnClicked = () =>{
    const newNum = {...num};

    newNum.user = "Ronak";
    newNum.age = 10
    setNum(newNum)
    
  }

  return (
    <div>
      <h1>{num.user}, {num.age}</h1>
      <button onClick={btnClicked}>click here</button>
    </div>
  )
}

export default App
