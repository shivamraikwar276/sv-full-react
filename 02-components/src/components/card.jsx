
// import React from 'react'

const card = (user) => {
  return (
    <div className="parent">
      <div className="card">
        <img src={user.img} alt="" />
        <h1>{user.name} age : {user.age}</h1>
        <p>Lorem ipsum dolor sit amet nm consectetur adipisicing elit. Minus.</p>
        <button>Vew product</button>
      </div>
    </div>
  )
}

export default card

