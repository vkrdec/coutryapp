import React from 'react'
import { Link } from 'react-router-dom';
import './Navbar.css';

const NavBar = () => {
  return (
    <>
        <nav className='navbar'>
            <div className='logo'>Country App</div>
            <div className='links'>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </div>
        </nav>
    </>
  )
}

export default NavBar