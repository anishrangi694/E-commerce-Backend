import express from 'express';
import { cancelOrder, createOrder, getOrder } from '../controllers/orderController.js';
import { isAdmin, isLoggedIn } from '../middlewares/authenticate.js';

const orderRouter= express.Router();

orderRouter.post('/',isLoggedIn,createOrder);

orderRouter.get('/',isLoggedIn,getOrder);

orderRouter.put('/:id',isLoggedIn,isAdmin,cancelOrder);

export default orderRouter;