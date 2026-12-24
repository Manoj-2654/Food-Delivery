const express=require('express');
const app=express();
const cors=require('cors');
require('dotenv').config();
const connectDB = require('./config/db.js');
const foodRouter = require('./routes/foodRoute.js');
const userRouter = require('./routes/userRoute.js');
const cartRouter = require('./routes/cartRoute.js');
const orderRouter = require('./routes/orderRoute.js');

const port=4000;
app.use(express.json());
app.use(cors());

//DB Connection
connectDB();

app.use('/images',express.static('uploads'));
app.use('/api/food',foodRouter);
app.use('/api/user',userRouter);
app.use('/api/cart',cartRouter);
app.use('/api/order',orderRouter);

app.get('/',(req,res)=>{
    res.send("API Working");
})

app.listen(port,()=>{
    console.log(`Server Running on http://localhost:${port}`);
})

