
import { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submitHolder = (e) => {
    e.preventDefault();

    const copyTask = [...task]

    copyTask.push({title, details})
     
    setTask(copyTask)
    console.log(copyTask);
    
    setTitle('')
    setDetails('')
  }

const deletNote = (idx) => {
    const copyTask = [...task]

    copyTask.splice(idx, 1)

    setTask(copyTask)
}

  return (
    <div className=' lg:flex h-screen bg-black text-white'>
      <form onSubmit={(e)=>{
          submitHolder(e)
      }}  
       className=' lg:w-1/2 flex flex-col gap-5 items-start p-10'>

      <h1 className='bg-gray-800 w-full py-4 text-center text-3xl font-bold border-3 rounded-xl'>
        add notes</h1>

          <input 
         type="text" 
         placeholder='Enter task'
         className='px-5 py-2 w-full h-20 text-2xl outline-none rounded-xl border-2'
         value={title}
         onChange={(e)=>{
           setTitle(e.target.value)
         }}
         />

         <textarea
          type="text" 
          placeholder='Enter Details'
         className='px-5 py-4 text-2xl w-full h-50 outline-none rounded-xl border-2'
         value={details}
         onChange={(e)=>{
           setDetails(e.target.value);
         }}

        />

          <button className='active:bg-gray-400 active:scale-95 w-full h-15 text-2xl bg-white text-black px-5 py-2 rounded-xl font-bold'>
          Add Note
          </button>
         
      </form>

      <div className=' lg:border-l-2  lg:w-1/2 p-10 bg-gray-800'>
          <h1 className='py-5 px-full rounded-xl border-2 text-center text-2xl font-bold'>Your Notes</h1>
         
          <div className='flex flex-wrap gap-4 mt-5 h-full overflow-auto items-start justify-start'>
            
            {task.map(function(elem , idx){
              return <div key={idx} className=" p-4 w-40 text-black bg-cover rounded-2xl bg-[url('data:image/png;base64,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')]">
             
                 <h3 className=' leading-tight text-xl font-bold'>{elem.title}</h3>
                 
                 <div className='mt-2 flex-1  '>
                 <p className=' leading-tight font-medium text-gray-900'>{elem.details}</p>
                
                 <button onClick={()=>{
                   deletNote(idx)
                 }}
                 className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded-2xl font-bold text-white '>
                  Delete</button>

                 </div>
              </div>
            })}
           
          </div>
      
      </div>

    </div>
  )
}
export default App
