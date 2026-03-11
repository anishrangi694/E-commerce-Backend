import { createCartRepo, findCart } from "../repositories/cartRepository.js"
import { findProductById } from "../repositories/productRepository.js";

const createCartService= async (userId)=>{
    const cart= await createCartRepo(userId);

    if(!cart){
        throw {reason:"cart not created at service layer",statusCode:401}
    }

    return cart;
}

const addToCartService= async (userId,productId)=>{
    //1.in first step check cart is exits or not
    const cart= await findCart(userId);
    
    if(!cart){
        throw {reason:"cart not exits",statusCode:401};
    }


    //2.check the product is exits or not
    const product= await findProductById(productId);
    
    if(!product){
        throw {reason:"product not exits", statusCode:401};
    }

    if( product.quantity<=0){
        throw {reason:"product not in stock"}
    }

    //3.check given product is already exits in the cart -->if yes then increase the quantity
    //                                                   -->if No then push the item in it
   let foundProduct= false;
   
   cart.items.forEach((item )=> {
    if(item.product._id.toString()===productId){
        if(item.quantity<product.quantity){
            item.quantity+=1;
            foundProduct=true;
        }else{
            throw {reason:"product is not in stock",statusCode:404}
        }
    }
   })

   if(!foundProduct){
    cart.items.push({
       product:productId,
       quantity:1
    })
   }
    //4. now save the cart
    await cart.save();

    

    //5.return the cart

    return cart;
}


const removeToCartService= async(userId,productId)=>{
    //1. check cart exits or not
    const cart= await findCart(userId);
    if(!cart){
        throw {reason:"cart not exits",statusCode:401}
    }

    //2. if cart exits then find the itemindex which to remove from cart

    const itemIndex= cart.items.findIndex(item => 
       item.product._id.toString()===productId
    )
    console.log(itemIndex)

    if(itemIndex===-1){
        throw {reason:"product not exists ", statusCode:401}
    }

    if(cart.items[itemIndex].quantity>1){
        cart.items[itemIndex].quantity-=1;
    }else{
        cart.items.splice(itemIndex,1)
    }

    //3. save the cart
    await cart.save();

    //4. return the cart
    return cart;
}


const getCartService= async (userId)=>{
    const cart= await findCart(userId);
    if(!cart){
        throw {reason:"cart is not fetched",statusCode:401}
    }

    return cart;
}

const clearCartService= async (userId)=>{
    const cart=await findCart(userId);
    if(!cart){
        throw {reason:"cart is not fetched",statusCode:401}
    }

    cart.items=[];

    await cart.save();

    return cart
}

export {createCartService, addToCartService, removeToCartService,getCartService,clearCartService};