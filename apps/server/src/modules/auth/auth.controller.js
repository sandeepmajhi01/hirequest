import * as  authService from './auth.service.js'

const registerUser = async(req,res)=>{
    try{
        result = await authService.registerUser(req.body)

        res.status(201).json({
            success: true,
            message:"user registered successfully",
            data: result,
        })
    }
    catch(error){
        res.status(500).json({
            success:fals,
            message:error
        })

    }
}

export {
  registerUser,
};