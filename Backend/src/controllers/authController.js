import loginUserService from "../services/authServices.js";

const loginUser = async (req, res) => {
  try {
    const response = await loginUserService(req.body);

    res.cookie("authToken", response, {
      httpOnly: true,
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "logged in successfully",
      data: response,
      error: {},
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "logged in failed",
      data: {},
      error: error,
    });
  }
};

const logoutUser= async (req,res)=>{
    try{
      res.clearCookie("authToken");

      return res.status(200).json({
        success:true,
        message:"logged out successfully",
        data:{},
        error:{}
      })
    }catch(error){
      return res.status(400).json({
        success:false,
        message:"logged out failed",
        data:{},
        error:error
      })
    }
}

export {loginUser,logoutUser};
