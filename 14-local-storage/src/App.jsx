import axios from 'axios';
import { useState } from 'react'

const App = () => {

  // const getData = async () => {
  //   const response = await fetch("https://jsonplaceholder.typicode.com/todos/1")

  //   console.log(response);

  //   const data = await response.json();

  //   console.log(data);
    
  // }
 
  

  // const getData = async () => { // this is from the 'lorem picsum side' 
  //   const {data} = await axios.get("https://jsonplaceholder.typicode.com/users");

  //   console.log(data);
    
  // }

const [data, setData] = useState([])

  const getData = async () => {
    const response = await axios.get("https://picsum.photos/v2/list")

    setData(response.data);
  }

  return (
    <div>
      <h1>Hari Bol</h1>
      <button className=' lg:scale-95 rounded-2xl h-20 w-40 bg-gray-400' onClick={getData} >Click Here</button>
     
     <div >
         {data.map(function(elem, idx){
           return <h2>Hello, {elem.author} {idx}</h2>
         })}
     </div>
      
    </div>
  )
}

export default App
