

import { useContext } from 'react'
import { themeDataContext } from '../contexts/ThemeContexts'

const Nav2 = () => {

  const [theme] = useContext(themeDataContext)
  
  return (
    <div className='Nav2'>

        <h5>Home</h5>
        <h5>About</h5>
        <h5>Contact</h5>
        <h5>More...</h5>
        <h4>{theme}</h4>

    </div>
  )
}

export default Nav2