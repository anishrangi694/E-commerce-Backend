import { createUserService,  deleteUserService,  getUserService } from "../services/userService.js"

const createUser= async (req,res)=>{
    try{
        const user= await createUserService(req.body)

        return res.status(201).json({
            success:true,
            message:'successfully created the user',
            data:user,
            error:{}
        })
    }catch(error){
        return res.status(401).json({
            success:false,
            message:'user not created',
            data:{},
            error:error
        })
    }
}

const getUser= async (req, res)=>{
    try{
        const user= await getUserService(req.body);

        return res.status(200).json({
            success:true,
            message:'user fetched successfully',
            data:user,
            error:{}
        })
    }catch(error){
        return res.status(400).json({
            success:false,
            message:'user not fetched',
            data:{},
            error:error
        })
    }
}

const deleteUser= async (req, res)=>{
    try{
        const user= await deleteUserService(req.body);
        
        return res.status(200).json({
            success:true,
            message:'user deleted successfully',
            data:user,
            error:{}
        })
    }catch(error){
        return res.status(400).json({
            success:false,
            message:'user not deleted',
            data:{},
            error:error
        })
    }
}


export {createUser,getUser,deleteUser};