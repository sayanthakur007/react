import React from 'react'

const Nav = () => {
  return (
    <div className=' flex bg-amber-600 w-full items-center justify-between'>
      <div className=' m-4 font-semibold bg-amber-300 rounded-full p-2'>
        <span>Logo</span>
      </div>
      <div >
        <ul className=' flex items-center justify-between w-75 p-3 m-4 font-bold'>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </div>
  )
}

export default Nav
