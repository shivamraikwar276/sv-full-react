
// import React from 'react'

const App = () => {

  return (
    <div onWheel={(elem)=>{
      console.log(elem.deltaY);
      
    }}>
      <div className="page1">a</div>
      <div className="page2">b</div>
      <div className="page3">c</div>
    </div>
  )
}

export default App
