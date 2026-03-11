import Order from "../schemas/orderSchema.js"


const createOrderRepo= async (orderDetails)=>{
    try{
        const order= Order.create(orderDetails);
        return order;
    }catch(error){
        console.log("order not created at DAO layer");
        console.log(error);
    }
}

const findOrderRepo= async (userId)=>{
    try{
        const order= await Order.find({user:userId}).populate("items.product");
        return order;
    }catch(error){
        console.log("order not fetched at DAO layer");
        console.log(error);
    }
}

const getOrderWithId=async (orderId)=>{
    try{
        const order= await Order.findById(orderId);
        return order;
    }catch(error){
        console.log("order not fetched using id at DAO layer");
        console.log(error);
    }
}

const updateStatus= async (orderId,status)=>{
    try{
        const order= await Order.findByIdAndUpdate(orderId,status,{new:true});
        console.log(order)
        return order;
    }catch(error){
        console.log("order not updated at dao layer");
        console.log(error);
    }
}


export {createOrderRepo,findOrderRepo, getOrderWithId,updateStatus};