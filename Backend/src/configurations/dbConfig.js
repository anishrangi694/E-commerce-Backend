import mongoose from 'mongoose';
import { DB_URL } from './serverConfig.js';

const connectDB =async ()=>{
    
    try{
        await mongoose.connect(DB_URL);
        console.log("successfully connect with the mongoDB")
    }catch(error){
        console.log("can't connect with the mongodb");
    }
}

export default connectDB;