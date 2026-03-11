import express from 'express'
import  {loginUser, logoutUser } from '../controllers/authController.js';

const authRouter= express.Router();

authRouter.post('/login',loginUser);

authRouter.post('/logout',logoutUser);

export default authRouter;