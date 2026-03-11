import { createProductRepository, deleteProductById, findProductById, getAllProducts, updateProdcutsDocument } from "../repositories/productRepository.js"


const createProductService= async (productDetails)=>{
    const product= await createProductRepository(productDetails);
    if(!product){
        throw new Error("product not created");
    }

    return product;
}

const findProductService= async (productId)=>{
  const response= await findProductById(productId);
  if(!response){
    throw new Error("product not found");
  }
  return response;
}

const deleteProductService= async (productId)=>{
    const product= await findProductService(productId);
    if(!product){
        throw new Error("prduct not available");
    }
    const response= await deleteProductById(productId);
    return response;
}

const getAllProductsService= async ()=>{
    const response= await getAllProducts();

    if(!response){
        throw {reason:"products not fetched at service layer",statusCode:404}
    }

    return response;
}

const updateDocument= async (productId, data)=>{
    const response= await updateProdcutsDocument(productId,data);
    
    if(!response){
        throw {reason:"document not updated at service layer",statusCode:404}
    }

    return response;
}

export {createProductService, 
    findProductService, 
    deleteProductService, 
    getAllProductsService,
    updateDocument
};