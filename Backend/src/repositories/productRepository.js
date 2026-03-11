import Product from "../schemas/productSchema.js";

const createProductRepository= async (productDetails)=>{
    try{
        const product= await Product.create(productDetails);
        console.log(product);
        return product;
    }catch(error){
        console.log("product is not created at repository level");
        console.log(error)
    }
}

const findProductById= async (productId)=>{
    try{
        const product= await Product.findById(productId);
        return product;
    }catch(error){
        console.log("product is not fetching from repository");
        console.log(error)
    }
}

const deleteProductById= async (productId)=>{
    try{
        const response= await Product.findByIdAndDelete(productId);
        return response;
    }catch(error){
        console.log("not deleted the product at repository layer");
        console.log("error");
    }
}


const getAllProducts= async ()=>{
    try{
        const response= Product.find();
        return response;
    }catch(error){
        console.log("not fetched the all products at DAO layer");
        console.log(error);
    }
}

const updateProdcutsDocument= async (prodcutId,data)=>{
    try{
        const response= await Product.findByIdAndUpdate(prodcutId,data,{new:true});
        return response;
    }catch(error){
        console.log("product not updated at DAO layer");
        return response;
    }
}

export {createProductRepository, 
    findProductById, 
    deleteProductById,
    getAllProducts,
    updateProdcutsDocument
};