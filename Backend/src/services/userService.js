import { createUserRepo,deleteUserRepo,findUserRepo } from "../repositories/userRepository.js"
import { createCartService } from "./cartService.js";

const createUserService= async (userDetails)=>{
    
    const user= await findUserRepo({
        email : userDetails.email,
        mobileNumber :userDetails.mobileNumber
    })

    if(user){
        throw {reason:"user already exits",statusCode:400}
    }

    const newUser= await createUserRepo(userDetails);

    if(!newUser){
        throw {reason:"something went wrong user not created",statusCode:400};
    }

    await createCartService(newUser._id);

    return newUser;
}

const getUserService= async (userDetails)=>{
    const user= await findUserRepo({
        email:userDetails.email,
        mobileNumber:userDetails.mobileNumber
    });
    
    if(!user){
        throw new Error("user not exists  on the given email or mobile number",statusCode=400);
    }
    return user;
}

const deleteUserService= async (userDetails)=>{
    const user= await findUserRepo({
        email:userDetails.email,
        mobileNumber:userDetails.mobileNumber
    })

    if(!user){
        throw new Error("user not exits for deleting",statusCode=404)
    }

    const response= await deleteUserRepo({
        email:userDetails.email,
        mobileNumber:userDetails.mobileNumber
    })

    if(!response){
        throw new error("user not deleted at sevice layer",statusCode=404)
    }

    return response;
}



export {createUserService, getUserService,deleteUserService};