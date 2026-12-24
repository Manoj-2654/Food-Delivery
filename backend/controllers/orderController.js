const Order=require('../models/orderModel.js');
const User=require('../models/userModel.js');

const placeOrder=async(req,res)=>{
       
    try{
        const newOrder =new Order({
            userId:req.body.userId,
            items:req.body.items,
            amount:req.body.amount,
            address:req.body.address
        }) 
        await newOrder.save();
        await User.findByIdAndUpdate(req.body.userId,{cartData:{}});
        res.json({success:true,message:"Order Placed"});

    }  
    catch(error){
        console.log(error);
        res.json({success:true,message:`${error}`});
    }
}

const userOrders=async(req,res)=>{
    try{
        const orders=await Order.find({userId:req.body.userId});
        res.json({success:true,data:orders});
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:"Error"});
    }
}

const listOrders=async(req,res)=>{
    try{
        const orders=await Order.find({});
        res.json({success:true,data:orders});
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:`${error}`});
    }
}

const updateStatus=async(req,res)=>{
    try{
        await Order.findByIdAndUpdate(req.body.orderId,{status:req.body.status});
        res.json({success:true,message:"Status Updated"});
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:`${error}`});
    }
}

module.exports={placeOrder,userOrders,listOrders,updateStatus};