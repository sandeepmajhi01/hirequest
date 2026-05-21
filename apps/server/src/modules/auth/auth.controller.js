import * as  authService from './auth.service.js'

const registerUser = async(req,res)=>{
    try{
       const result = await authService.registerUser(req.body)  // sending data to service and storing what returns the function inside result

        res.status(201).json({
            success: true,
            message:"user registered successfully",
            data: result,
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
        

    }
}

const loginUser =async(req,res) =>{
    try{
        const result = await authService.loginUser(req.body)

        console.log("login successfull")
        res.status(200).json({
            success:true,
            message:"Login successful",
            data: result,
        })
    }
    catch(error){

        res.status(500).json({
            success:false,
            message: error.message,
        })

    }
}

const getMe = async(req,res) =>{
    res.status(200).json({
        success:true,
        user:req.user,
    })
}

export {
  registerUser, loginUser, getMe ,
};