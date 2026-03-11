import express from 'express';
import { createUser, deleteUser, getUser } from '../controllers/userController.js';

const userRouter= express.Router();

userRouter.post('/', createUser);
userRouter.get('/',getUser);
userRouter.delete('/',deleteUser);

export default userRouter;