const express=require('express');
const authMiddleware=require('../middleware/auth.js');
const { placeOrder,userOrders,listOrders,updateStatus} =require('../controllers/orderController.js');

const orderRouter=express.Router();

orderRouter.post('/place',authMiddleware,placeOrder);
orderRouter.post('/userorders',authMiddleware,userOrders);
orderRouter.get('/list',listOrders);
orderRouter.post('/status',updateStatus);

module.exports=orderRouter; 