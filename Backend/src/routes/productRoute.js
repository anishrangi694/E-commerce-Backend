import express from 'express';
import upload from '../middlewares/upload.js';
import { createProduct, findProduct, deleteProduct, getProducts, updateProduct } from '../controllers/productController.js';
import { isAdmin, isLoggedIn } from '../middlewares/authenticate.js';

const productRouter= express.Router();

productRouter.post('/',isLoggedIn,isAdmin, upload.single('productImage'), createProduct);

productRouter.get('/:id', findProduct);

productRouter.delete('/:id', deleteProduct);

productRouter.get('/',getProducts);

productRouter.put('/:id',updateProduct);

export default productRouter;