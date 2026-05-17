
// import React from 'react'

import { useState } from 'react'
import Navbar from './components/Navbar'


const App = () => {

  // eslint-disable-next-line no-unused-vars
  function themeSet(){
    
    setTheme('dark')
  }
  const [theme, setTheme] = useState('light')

  return (
    <div>
      <Navbar theme={theme}/>
    </div>
  )
}

export default App
