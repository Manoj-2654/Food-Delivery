import React, { useContext, useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom';
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios';

function PlaceOrder(){
  const {getTotalCartAmount,token,food_list,cartItems,url}=useContext(StoreContext);
  const navigate1=useNavigate();

  const [data,setData]=useState({
    firstName:"",
    lastName:"", 
    email:"",
    street:"",
    city:"",
    state:"",
    zipcode:"",
    country:"",
    phone:""
  });

  const onChangeHandler=(event)=>{
    const name=event.target.name;
    const value=event.target.value;
    setData(data=>({...data,[name]:value}));
  }

  const placeOrder=async(event)=>{
    event.preventDefault();
    let orderItems=[];
    food_list.map((item)=>{
      if(cartItems?.[item._id]>0){
        let itemInfo=item;
        itemInfo["quantity"]=cartItems?.[item._id];
        orderItems.push(itemInfo);
      }
    })

    let orderData={
      address:data,
      items:orderItems,
      amount:getTotalCartAmount()+100,
    }

    let response=await axios.post(url+"/api/order/place",orderData,{headers:{token}});
    if(response.data.success){
      alert("Order Placed");
      navigate1('/myorders');
    }
    else{
      alert(`${response.data.message}`);
    }
  }

  const navigate2=useNavigate();

  useEffect(()=>{
    if(!token){
      alert("Please Login To Your Account");
      navigate2('/cart');
    }
    else if(getTotalCartAmount()===0){
      alert("Empty Cart,Order Something");
      navigate2('/cart');
    }
  },[token]);


  return (
    <form onSubmit={placeOrder} className='place-order'>
      <div className='place-order-left'>
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input required name='firstName' onChange={onChangeHandler}  type="text" placeholder='First-Name'/>
          <input required name='lastName' onChange={onChangeHandler} value={data.lastName} type="text" placeholder='Last-Name'/>
        </div>
        <input required name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Email-Address'/>
        <input required name='street' onChange={onChangeHandler} value={data.street} type="text" placeholder='Street'/>
        <div className="multi-fields">
          <input required name='city' onChange={onChangeHandler} value={data.city} type="text" placeholder='City'/>
          <input required name='state' onChange={onChangeHandler} value={data.state} type="text" placeholder='State'/>
        </div>
        <div className="multi-fields">
          <input required name='zipcode' onChange={onChangeHandler} value={data.zipcode} type="text" placeholder='Zip-Code'/>
          <input required name='country' onChange={onChangeHandler} value={data.country} type="text" placeholder='Country'/>
        </div>
        <input required name='phone' onChange={onChangeHandler} value={data.phone} type="text" placeholder='Phone-Number'/>
      </div>

      <div className='place-order-right'>
      <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>SubTotal</p>
              <p>{'\u20B9'}{getTotalCartAmount()}</p>
            </div>
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>{'\u20B9'}{getTotalCartAmount()===0?0:100}</p>
            </div>
            <hr/>
            <div className="cart-total-details">
              <b>Total</b>
              <b>{'\u20B9'}{getTotalCartAmount()===0?0:getTotalCartAmount()+100}</b>
            </div>
            <button type='submit'>PLACE ORDER</button>
          </div>
      </div>
      </div>
    </form>
  )
}

export default PlaceOrder
