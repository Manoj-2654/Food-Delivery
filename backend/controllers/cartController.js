const User=require('../models/userModel.js');

const addToCart=async(req,res)=>{
    try{
        let userData=await User.findOne({_id:req.body.userId});
        let cartData=await userData.cartData;
        if(!cartData[req.body.itemId]){
            cartData[req.body.itemId]=1;
        } 
        else{
            cartData[req.body.itemId]+=1;
        }
        await User.findByIdAndUpdate(req.body.userId,{cartData});
        res.json({success:true,message:"Item Added To Cart"});
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:"Error"});
    }
}

const removeFromCart=async(req,res)=>{
    try{
        let userData=await User.findById(req.body.userId);
        let cartData=await userData.cartData;
        if(cartData[req.body.itemId]>0){
            cartData[req.body.itemId]-=1;
        }
        await User.findByIdAndUpdate(req.body.userId,{cartData});
        res.json({success:true,message:"Item Removed From Cart"});
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:"Error"});
    }
}

const getCart=async(req,res)=>{
    try{ 
        let userData=await User.findById(req.body.userId);
        let cartData=await userData.cartData;
        res.json({success:true,cartData});
    }
    catch(error){
        console.log(error);
        res.json({sucess:false,message:"Error"});
    }
}

module.exports={addToCart,removeFromCart,getCart};