import express from 'express';
import mongoose from 'mongoose';

const productSchema= new mongoose.Schema({
    productName:{
        type:String,
        required:[true,"product name must be required"],
        minlength:[5,"product name must be 5 characters"],
        maxlength:[20,"product name should be a 20 character"],
        trim:true
    },

    price:{
        type:Number,
        required:[true, "price of product is required"],
    },

    description:{
        type:String,
        trim:true
    },

    productImage:{
        type:String,
        trim:true
    },

    quantity:{
        type:Number,
        required:[true,'quantity of product is required'],
    }
},{
    timestamps:true
});

const Product= mongoose.model('Product',productSchema);

export default Product;