 
//  import React from 'react'
import { useState } from 'react';
 
 const App = () => {

  const [title, setTitle] = useState("")

  function formSubmit(e){
    e.preventDefault(e);
    console.log("form submitted");
    setTitle('')
  }


   return (
     <form onSubmit={formSubmit}>
        <input 
        type="text" placeholder='Enter Name'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value);
        }}
         />
        <button>Submit</button>
     </form>
   )
 }
 
 export default App
 