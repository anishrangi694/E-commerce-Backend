import { JWT_SECRET } from "../configurations/serverConfig.js";
import jwt from 'jsonwebtoken'

const isLoggedIn= (req,res,next)=>{
    const token= req.cookies.authToken;

    if(!token){
        return res.status(401).json({
            success:false,
            message:"token missing",
            data:{},
            error:"no token provided"
        })
    }

    try{
        const decoded= jwt.verify(token,JWT_SECRET);

        if(!decoded){
            throw {reason:"token not validated"};
        }

        req.user={
            email:decoded.email,
            id:decoded.id,
            role:decoded.role
        };


        next()
    }catch(error){
        return res.status(401).json({
            success:false,
            message:"authentication failed",
            data:{},
            error:error
        })
    }
};

const isAdmin= (req,res,next)=>{
    const loggedIn= req.user;

    if(loggedIn.role==="ADMIN"){
        next();
    }
    else{
        return res.status(401).json({
            success:false,
            message:"not authorized for this action",
            data:{},
            error:{
                statusCode:401,
                reason:"unautorized access"
            }
        })
    }

}

export {isLoggedIn,isAdmin};