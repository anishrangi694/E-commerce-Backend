import {  findCart } from "../repositories/cartRepository.js";
import { createOrderRepo, findOrderRepo, getOrderWithId, updateStatus } from "../repositories/orderRepository.js";

const createOrderService = async (userId, orderDetails) => {
        const cart = await findCart(userId);

        if (!cart || cart.items.length == 0) {
            throw { reason: "cart is empty", statusCode: 401 };
        }

        let totalPrice = 0;

        const orderItems = cart.items.map((item) => {
            totalPrice += item.product.price * item.quantity;

            return {
            product: item.product._id,
            price: item.product.price,
            quantity: item.quantity,
            };
        });

        const order = await createOrderRepo({
            user: userId,
            items: orderItems,
            totalPrice: totalPrice,
            status: orderDetails.status,
            paymentMethod: orderDetails.paymentMethod,
            address: orderDetails.address,
        });

        console.log(order);

        if(!order){
            throw {reason:"order not created at service layer",statusCode:401}
        }

        cart.items=[];
        await cart.save();

        return order;
};


const findOrderService= async (userId)=>{
    const order= await findOrderRepo(userId);

    if(!order){
        throw {reason:"order not fetched",statusCode:401}
    }

    return order;
}

const cancelOrderService= async (orderId,status)=>{
    const order= await getOrderWithId(orderId);

    if(!order){
        throw {reasoon:"order not fetched",statusCode:401}
    }

    if(order.status=="DELIVERED" || order.status=="CANCELLED"){
        throw {reason:"the order is nt cancelled",statusCode:401}
    }

    const updatedOrder= await updateStatus(orderId,status);

    if(!updatedOrder){
        throw {reason:"order is not updated",statusCode:401}
    }

    return updatedOrder;
}

export {createOrderService,findOrderService, cancelOrderService};
