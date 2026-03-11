import Cart from "../schemas/cartSchema.js"

const createCartRepo= async (userId)=>{
    try{
        const cart= await Cart.create({
            user:userId,
            items:[]
        });
        return cart;
    }catch(error){
        console.log("cart not created at DAO layer");
        console.log("error")
    }
};

const findCart= async (userId)=>{
    try{
        const cart= await Cart.findOne({user:userId}).populate("items.product");
        
        return cart;
    }catch(error){
        console.log("cart not exits and error at DAO layer");
        console.log(error);
    }
}


export {createCartRepo, findCart};