import User from "../schemas/userSchema.js";

const createUserRepo= async (userDetails)=>{
    try{
        const user= await User.create(userDetails);
        return user;
    }catch(error){
        console.log("error at users repository layer");
        console.log(error);
    }
}

const findUserRepo= async (parameters)=>{
    try{
        const user= await User.findOne({...parameters});
        return user;
    }catch(error){
        console.log("error while creating user at Dao layer");
        console.log(error);
    }
}

const deleteUserRepo= async (parameters)=>{
    try{
        const response= await User.deleteOne({...parameters});
        return response;
    }catch(error){
        console.log("user not deleted at DAO layer");
        console.log(error);
    }
}

export {createUserRepo, findUserRepo,deleteUserRepo};