import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar.jsx'
import './App.css'
import { Route,Routes } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
import Cart from './pages/Cart/Cart.jsx'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder.jsx'
import Footer from './components/Footer/Footer.jsx'
import LoginPopUp from './components/LoginPopUp/LoginPopUp.jsx'
import MyOrders from './pages/MyOrders/myOrders.jsx'

function App(){

  const [showLogin,setShowLogin]=useState(false);

  return(
    <>
    {showLogin?<LoginPopUp setShowLogin={setShowLogin}/>:<></>}
    <div className="app">
      <Navbar setShowLogin={setShowLogin} />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Cart' element={<Cart/>}/>
        <Route path='/Order' element={<PlaceOrder/>}/>
        <Route path='/myorders' element={<MyOrders/>}/>
      </Routes>    
    </div>
    <Footer/>
    </>
  
  )
}

export default App
