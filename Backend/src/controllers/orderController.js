import { cancelOrderService, createOrderService, findOrderService } from "../services/orderService.js"


const createOrder= async (req,res)=>{
    try{
        const order= await createOrderService(req.user.id,req.body);

        return res.status(200).json({
            success:true,
            message:"order successfully created",
            data:order,
            error:{}
        })
    }catch(error){
        return res.status(400).json({
            success:false,
            message:"order not created",
            data:{},
            error:error
        })
    }
}

const getOrder= async (req,res)=>{
    
    try{
        const response= await findOrderService(req.user.id);

        return res.status(200).json({
            success:true,
            message:"order fetched successfully",
            data:response,
            error:{}
        })
    }catch(error){
        return res.status(400).json({
            success:false,
            message:"order not fetched",
            data:{},
            error:error
        })
    }
}

const cancelOrder= async (req,res)=>{
    try{
        const response= await cancelOrderService(req.params.id,req.body);
        
        return res.status(200).json({
            success:true,
            message:"order cancelled",
            data:response,
            error:{}
        })
    }catch(error){
        return res.status(400).json({
            success:false,
            message:"order not cancelled",
            data:{},
            error:error
        })
    }
}

export {createOrder, getOrder, cancelOrder};