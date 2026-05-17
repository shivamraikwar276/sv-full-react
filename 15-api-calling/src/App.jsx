

// import React from 'react'

import { useState } from "react"
import axios from 'axios'

const App = () => {

  // eslint-disable-next-line no-unused-vars
  const [data, setData] = useState([]);

  const getData = async() => {
     const response = await axios.get("https://picsum.photos/v2/list")

     setData(response.data)
  
  }

  return (
    <div>
      <button onClick={()=>{
        getData()
      }}>Click Here</button>
    </div>
  )
}

export default App
