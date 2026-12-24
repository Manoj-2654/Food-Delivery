import React, { useContext, useState } from 'react'
import './LoginPopUp.css'
import { assets } from '../../assets/frontend_assets/assets.js'
import { StoreContext } from '../../context/StoreContext.jsx';
import axios from 'axios';

function LoginPopUp({setShowLogin}){

    const {url,setToken}=useContext(StoreContext);
    const [currState,setCurrState]=useState("Login");


    
    const [data,setData]=useState({
        name:"",
        email:"",
        password:""
    }) 

    const onChangeHandler=(event)=>{
        const name=event.target.name;
        const value=event.target.value;
        setData(data=>({...data,[name]:value}));
    }

    const onLogin=async(event)=>{
        event.preventDefault();
        let newUrl=url;
        if(currState === "Login"){
            newUrl+="/api/user/login";
        }
        else{
            newUrl+="/api/user/register";
        }
        
        const response=await axios.post(newUrl,data);
        if(response.data.success){
            setToken(response.data.token);
            localStorage.setItem("token",response.data.token);
            setShowLogin(false);
        }
        else{
            alert(response.data.message);
        }

    }

  return(
    <div className='login-popup'>
        <form onSubmit={onLogin} className="login-popup-container">
            <div className='login-popup-title'>
                <h2>{currState}</h2>
                <img onClick={()=>setShowLogin(false)} src={assets.cross_icon}/>
            </div>
            <div className="login-popup-inputs">
                {currState==="Login"?<></>:<input name='name' type="text" onChange={onChangeHandler} value={data.name} placeholder='Your Name' required></input>}
                <input name='email' type="email" placeholder='Your Email' onChange={onChangeHandler} value={data.email} required></input>
                <input name='password' type="password" placeholder='Password' onChange={onChangeHandler} value={data.password} required></input>
            </div> 
            <button type='submit'>{currState==="Sign Up"?"Create Account":"Login"}</button>
            <div className="login-popup-condition">
                <input type="checkbox" required></input>
                <p>By Continuing,I Agree To The Terms Of Use & Privacy Policy</p>
            </div>
            {currState==="Login"
                        ?<p>Create A New Account? <span onClick={()=>setCurrState("Sign Up")}>Click Here</span></p>
                        :<p>Already Have an Account? <span onClick={()=>setCurrState("Login")}>Login Here</span></p>
            }
        </form>
    </div>
  )
}

export default LoginPopUp
