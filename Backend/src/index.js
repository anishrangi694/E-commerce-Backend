import express from 'express';
import { PORT } from './configurations/serverConfig.js';
import connectDB from './configurations/dbConfig.js';
import cookieParser from 'cookie-parser';

import productRouter from './routes/productRoute.js';
import userRouter from './routes/userRoute.js';
import authRouter from './routes/authRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';


const app= express();

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended:true}))
app.use(cookieParser());



app.use('/products',productRouter);
app.use('/users',userRouter);
app.use('/auth',authRouter);
app.use('/carts',cartRouter);
app.use('/orders',orderRouter);


app.listen(PORT, async()=>{
    console.log(`server started at ${PORT}`);
    connectDB();
})