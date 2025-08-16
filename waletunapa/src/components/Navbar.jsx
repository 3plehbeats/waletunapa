import React, { useState } from 'react';
import { Link } from 'react-router-dom';
export default function Navbar() {
  const [open,setOpen] = useState(false);
  return (
    <nav className='navbar'>
      <div className='logo'>SpeakUp</div>
      <div className={'nav-links '+(open ? 'open':'')}>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/volunteers'>Volunteers</Link>
        <Link to='/contact'>Contact</Link>
        <Link to='/gallery'>Gallery</Link>
        <Link to='/admin/login'>Admin Login</Link>
      </div>
      <div className='toggle' onClick={()=>setOpen(!open)}>
        &#9776;
      </div>
    </nav>
  );
}
