const User=require('../models/userModel.js');
const jwt=require('jsonwebtoken');
const bcrypt=require('bcrypt');
const validator=require('validator');
require('dotenv').config();

const loginUser=async(req,res)=>{
    const {email,password}=req.body;
    try{ 
        const user =await User.findOne({email});
        if(!user){
            return res.json({success:false,message:"User Does'nt Exist"});
        }

        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.json({success:false,message:"Invalid Credentials"});
        }
        const token=createToken(user._id);
        res.json({success:true,token});

    }
    catch(error){
        console.log(error);
        res.json({success:false,message:error});
    }
}

const createToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET);
}

const registerUser=async(req,res)=>{
    const {name,password,email}=req.body;
    try{
        const exists=await User.findOne({email});
        if(exists){
            return res.json({success:false,message:"User Already Exists"});
        }

        if(!validator.isEmail(email)){
            return res.json({success:false,message:"Please Enter a Valid Email"});
        }
        
        if(password.length < 8){
            return res.json({success:false,message:"Please Enter a Strong Password"});
        }

        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);

        const newUser = new User({
            name:name,
            email:email,
            password:hashedPassword
        });

        const user=await newUser.save();
        const token=createToken(user._id);
        res.json({success:true,token});
    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err});
    }
}

module.exports={loginUser,registerUser}