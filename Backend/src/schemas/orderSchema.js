import mongoose from 'mongoose';

const orderSchema= new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    items:[
        {
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"Product",
                required:true
            },
            quantity:{
                type:Number,
                default:1,
                required:true
            },
            
            price:{
                type:Number,
                required:true
            }
        }
    ],

    status:{
        type:String,
        enum:["ORDERED","CANCELLED","DELIVERED","PROCESSING","OUT FOR DELIVERY"],
        default:"ORDERED"
    },

    totalPrice:{
        type:Number,
        required:true,
    },

    address:{
        type:String,
        required:true,
        minlength:[10,'address must be 10 character']
    },

    paymentMethod:{
        type:String,
        enum:["CASH","ONLINE"],
        default:"CASH"
    }
},{
    timestamps:true
})

const Order= mongoose.model("Order",orderSchema);

export default Order;