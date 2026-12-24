import React from 'react'
import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext.jsx';
import './Header.css'
function Header(){
  const {setMenu,menu}=useContext(StoreContext);

  return (
    <div className="header">
        <div className="header-contents">
            <h2>Order Your Favorite Food Here</h2>
            <p></p>
            <a href='#explore-menu' onClick={()=>setMenu("Menu")} className={menu==="Menu"?"active":""}><button>View Menu</button></a>
        </div>
    
    </div>
  )
}

export default Header
