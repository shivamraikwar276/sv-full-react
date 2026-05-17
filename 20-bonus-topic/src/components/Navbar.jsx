

const Navbar = (props) => {

  function themeChange(){
    props.setTheme('light')
  }
  
  return (
    <div>
      <button onClick={themeChange}><h1>Change</h1></button>
    </div>
  )
}

export default Navbar
