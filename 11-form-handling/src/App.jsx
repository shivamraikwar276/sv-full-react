
// import React from 'react'

const App = () => {

  function formSubmit(e){

    e.preventDefault(e);
    console.log("Form Submitted");
    
  }
  return (
    
      <form onSubmit={formSubmit}>
      <input type="text" placeholder='Enter Name' />
      <button>Submit</button>
      </form>
    
  )
}

export default App
