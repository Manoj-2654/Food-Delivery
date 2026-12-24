import React,{useState} from 'react'
import './Navbar.css'
import {assets} from '../../assets/frontend_assets/assets.js'
import {Link, useNavigate} from 'react-router-dom'
import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext.jsx';
function Navbar({setShowLogin}){

  const {getTotalCartAmount,token,setToken,setMenu,menu}=useContext(StoreContext);
  const navigate=useNavigate();

  const logOut=()=>{
    localStorage.removeItem("token");
    setToken("");
    navigate('/');
  }


  return(
    <div className="navbar">
      <Link to='/'><img src={assets.logo} alt="" className='logo'></img></Link>
      <ul className='navbar-menu'>
        <Link to='/' onClick={()=>setMenu("Home")} className={menu==="Home"?"active":""}>Home</Link>
        <a href='#explore-menu' onClick={()=>setMenu("Menu")} className={menu==="Menu"?"active":""}>Menu</a>
        <a href='#app-download' onClick={()=>setMenu("Mobile-App")} className={menu==="Mobile-App"?"active":""}>Mobile-App</a>
        <a href='#footer' onClick={()=>setMenu("Contact Us")} className={menu==="Contact Us"?"active":""}>Contact Us</a>
      </ul>
      <div className='navbar-right'>
        <img src={assets.search_icon} alt=""></img>
        <div className="navbar-search-icon">
          <Link to='/Cart'><img src={assets.basket_icon} alt=""></img></Link>
          <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>
        {!token?<button onClick={()=>setShowLogin(true)}>Sign In</button>
              :<div className='navbar-profile'>
                <img src={assets.profile_icon} alt=""/>
                <ul className='nav-profile-dropdown'>
                  <li onClick={()=>navigate('/myorders')}><img src={assets.bag_icon} alt=""/><p>Orders</p></li>
                  <hr/>
                  <li onClick={logOut}><img src={assets.logout_icon} alt=""/><p>Log Out</p></li>
                </ul>
               </div>
        }
        
      </div>
    </div>
  )
}

export default Navbar
