import { JWT_SECRET } from "../configurations/serverConfig.js";
import { findUserRepo } from "../repositories/userRepository.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const loginUserService= async (userDetails)=>{
    const email= userDetails.email;
    const plainPassword= userDetails.password;

    //1. find the user is exists or not with the given email
    const user= await findUserRepo({email});

    if(!user){
        throw {reason:"user not exits in the database",statusCode:404};
    }

    //2. if user is available for given email validate the password
    const isPassweordValidated= await bcrypt.compare(plainPassword,user.password);

    if(!isPassweordValidated){
        throw {reason:"password not matched",statusCode:400};
    }

    //3. if password also validate then generate the token
    const userRole= user.role ? user.role : "USER"

    const token= await jwt.sign({email:user.email,id:user._id,role:user.role},JWT_SECRET,{ expiresIn: "1d" });
    console.log(token);

    return token;

}

export default loginUserService;

