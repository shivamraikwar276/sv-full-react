
import { useContext } from 'react'
import { themeDataContext } from '../contexts/ThemeContexts'

const Button = () => {

   const [theme, setTheme] = useContext(themeDataContext)

    const changeTheme = () => {
        setTheme('dark')
    }
  return (
    <div>
        <button onClick={changeTheme}>Click {theme}</button>
    </div>
  )
}

export default Button