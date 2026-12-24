const mongoose=require('mongoose');
const {uri} = require('./uri');
const connectDB = async() =>{
    try{
        await mongoose.connect(uri).then(()=>console.log('Connected To DataBase')).
        catch(err => console.error('Error In Connecting To DataBase:', err));
    } 
    catch(err){
        console.error("Database Connection Error:", err);
    }
};

module.exports=connectDB;