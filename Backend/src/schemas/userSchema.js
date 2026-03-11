import mongoose from "mongoose";
import bcrypt from 'bcrypt'

const userSchema= new mongoose.Schema({
    firstName:{
        type:String,
        required:[true,'firstName is required'],
        trim:true,
        minlength:[3,'users firstname should be atleast 3 character'],
        maxlength:[12,'users firstname should be atleast 12 character']
    },

    lastName:{
        type:String,
        required:[true,'lastName is required'],
        trim:true,
        minlength:[3,'user name should be atleast 3 character'],
        maxlength:[12,'use firstname should be atleast 12 character']
    },

    email:{
        type:String,
        required:true,
        trim:true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email."]
    },

    mobileNumber:{
        type:String,
        required:true,
        trim:true,
        minlength:[10,'mobile number must be 10 characters'],
        maxlength:[10,'mobile number must be 10 characters only']
    },

    password:{
        type:String,
        required:true,
        trim:true,
        minlength:[6,'password should contain atleast 6 characters'],
        maxlength:[20,'password can be a 20 characaters']
    },

    role:{
        type:String,
        enum:["USER","ADMIN"],
        default:"USER"
    }
    
},{
    timestamps:true
});

userSchema.pre('save', async function(){
    const hashedPassword= await bcrypt.hash(this.password,10);
    this.password=hashedPassword;
});

const User= mongoose.model('User',userSchema);

export default User;