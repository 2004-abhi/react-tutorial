import React from 'react'
import {Link} from "react-router-dom"
const Navbar = () => {
  return (
    <div>
        <Link className='l' to="/Home" >Home</Link>
        <Link className='l' to="/About" >About</Link>
        <Link className='l' to="/Contact" >Contact</Link>
        <Link className='l' to="/Serv" >Services</Link>
        
    </div>
  )
}

export default Navbar