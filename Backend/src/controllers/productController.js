import { createProductService, deleteProductService, findProductService, getAllProductsService, updateDocument } from "../services/productService.js"


const createProduct= async (req,res)=>{
    const imageUrl=req.file?.path;
    try{
        const product= await createProductService({
            productName:req.body.productName,
            price:req.body.price,
            productImage:imageUrl,
            description:req.body.description,
            quantity:req.body.quantity
        })

        return res.status(201).json({
            success:true,
            message:"successfully craeted the product",
            data:product,
            error:{}
        })
    }
    catch(error){
        return res.status(400).json({
            success:false,
            message:"product not created",
            data:{},
            error:error
        })
    }
}

const findProduct= async (req,res)=>{
    try{
        const product= await findProductService(req.params.id);
        if(!product){
            return res.status(400).json({
                success:false,
                message:"product is not avialable in the DB",
                data:null,
                error:error
            })
        }
        return res.status(200).json({
            success:true,
            message:"successfully fetched the product",
            data:product,
            error:{}
        })
    }
    catch(error){
        return res.status(400).json({
            success:false,
            message:"product not fetched",
            data:{},
            error:error
        })
    }

}

const deleteProduct= async (req,res)=>{
    try{
        const product= await deleteProductService(req.params.id);
        return res.status(200).json({
            success:true,
            message:"successfully deleted the product",
            data:product,
            error:{}
        })
    }
    catch(error){
        return res.status(400).json({
            success:false,
            message:"product not deleted",
            data:{},
            error:error
        })
    }

}

const getProducts= async (req,res)=>{
    try{
        const response= await getAllProductsService();
        
        return res.status(200).json({
            success:true,
            message:"All products fetched successfully",
            data:response,
            error:{}
        })
    }catch(error){
        return res.status(401).json({
            success:false,
            message:"prodcuts are not fetched",
            data:{},
            error:error
        })
    }
}

const updateProduct= async (req,res)=>{
    try{
        const response= await updateDocument(req.params.id,req.body);

        return res.status(200).json({
            success:true,
            message:"successfully updated the product",
            data:response,
            error:{}
        })
    }catch(error){
        return res.status(400).json({
            success:false,
            message:"not updated the product",
            data:{},
            error:error
        })
    }
}

export {findProduct,createProduct,deleteProduct,getProducts,updateProduct}