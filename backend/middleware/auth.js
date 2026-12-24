const jwt=require('jsonwebtoken');
require('dotenv').config();

const authMiddleware=async(req,res,next)=>{
    const {token}=req.headers;
    if(!token){
        return res.json({success:false,message:"Not Authorised,Login Again"});
    }
    try{
        const token_decade=jwt.verify(token,process.env.JWT_SECRET);
        req.body.userId=token_decade.id;
        next();
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:`${error}`});
    }
}

module.exports=authMiddleware;