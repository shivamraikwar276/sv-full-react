

import{ useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  const getData = async () => {

      const response =  await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`)
      setUserData(response.data)
      console.log(response.data);
      
    }

    useEffect(function(){  // ye optional hai, isse data automatically show hine lagta hai.
      getData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [index])


    let printUserData = <div className='bg-white text-2xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 '>
                         Loading...
                        </div>

    if(userData.length > 0){
      printUserData = userData.map(function (elem ,idx){
        return <div key={idx}>
              <a href={elem.url} target='_blank'>
          <div className='h-40 w-44 bg-white rounded-2xl'>
           <img className='h-full w-full object-cover' src={elem.download_url} alt="" />
        </div>
        
        <div className='flex'>
           <h6 className='text-lg'>{elem.author}</h6>
        <h4 className='text-lg'> {elem.id}</h4>
        </div>
              </a>
        </div>
      })
    }


  return (
    <div className='bg-black h-screen overflow-auto p-4 text-white'>

      <div className=' text-4xl h-[80%] flex flex-wrap gap-8'>
          {printUserData}
      </div>

      <div className='flex gap-7 justify-center mt-10 items-center'>

            <button
             className=" px-8 py-3 rounded-2xl bg-gradient-to-r from-gray-700 to-gray-900 text-white font-semibold text-lg shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border border-gray-500"
            onClick={()=>{
              if(index>1){
                setIndex(index-1)
                setUserData([])
              }
            }}
            >
              ← Prev
            </button>

            <h2>page {index}</h2>

            <button 
            className='  px-8 py-3 rounded-2xl bg-gradient-to-r from-gray-900 to-gray-700 text-white font-bold text-lg shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border border-gray-500'
            onClick={()=>{
                setIndex(index+1)
                setUserData([])
            }}
            >
              Next →
            </button>   

      </div>

    </div>
  )
}

export default App

 
