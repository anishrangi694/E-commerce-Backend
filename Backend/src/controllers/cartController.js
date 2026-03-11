import { addToCartService,clearCartService,getCartService,removeToCartService } from "../services/cartService.js"

const addToCart= async (req,res)=>{
    try{
        const response= await addToCartService(req.user.id,req.params.id);
        
        return res.status(200).json({
            success:true,
            message:"product added successfully",
            data:response,
            error:{}
        })
    }catch(error){
        return res.status(400).json({
            success:false,
            message:"product not added in the cart",
            data:{},
            error:error
        })
    }
}

const removeToCart= async (req,res)=>{
    try{
        const response= await removeToCartService(req.user.id,req.params.id);
        
        return res.status(200).json({
            success:true,
            message:"product remove successfully",
            data:response,
            error:{}
        })
    }catch(error){
        return res.status(400).json({
            success:false,
            message:"product not removed from the cart",
            data:{},
            error:error
        })
    }
}

const getCarts= async (req,res)=>{
    try{
        const cart= await getCartService(req.user.id);

        return res.status(200).json({
            success:true,
            message:"successfuly get the cart",
            data:cart,
            error:{}
        })
    }catch(error){
        return res.status(400).json({
            success:false,
            message:"can not get the cart",
            data:{},
            error:error
        })
    }
}


const clearCarts= async (req,res)=>{
    try{
        const cart= await clearCartService(req.user.id);

        return res.status(200).json({
            success:true,
            message:"successfuly cleared the cart",
            data:cart,
            error:{}
        })
    }catch(error){
        return res.status(400).json({
            success:false,
            message:"can not get the cart",
            data:{},
            error:error
        })
    }
}

export {addToCart,removeToCart,getCarts,clearCarts};