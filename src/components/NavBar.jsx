import React from 'react';
import './NavBar.css'
import { Link } from 'react-router-dom';
import { ShoppingCartIcon } from '@phosphor-icons/react';

export default function NavBar() {
  return (
   <div className="navbar">
    <div className='links'>
      <Link to={'/'}>Shop</Link>
      <Link to={'/cart'}>Cart</Link>
        <ShoppingCartIcon size={32}/>
    </div>
   </div>
  )
}
