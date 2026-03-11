import express from 'express';
import { addToCart, clearCarts, getCarts, removeToCart } from '../controllers/cartController.js';
import { isLoggedIn } from '../middlewares/authenticate.js';

const cartRouter= express.Router();

cartRouter.post('/add/:id',isLoggedIn,addToCart);
cartRouter.delete('/remove/:id',isLoggedIn,removeToCart);
cartRouter.get('/:id',isLoggedIn,getCarts);
cartRouter.delete('/:id',isLoggedIn,clearCarts);

export default cartRouter;