

import { createContext, useState } from 'react'

// eslint-disable-next-line react-refresh/only-export-components
export const themeDataContext = createContext()

const ThemeContexts = (props) => {

  const [theme, setTheme] = useState('light')
  return (
    <div>

      <themeDataContext.Provider value={[theme, setTheme]}>
        {props.children}
      </themeDataContext.Provider>
    </div>
  )
}

export default ThemeContexts