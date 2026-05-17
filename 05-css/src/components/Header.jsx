// import React from 'react'

import styles from "./header/Header.module.css"

const Header = () => {
  return (
    <div className={styles.header}>
        <h2>Good Morning</h2>
        <button className={styles.btn}>login</button>
    </div>
  )
}

export default Header
