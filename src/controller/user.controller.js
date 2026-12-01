let userModel=require('../model/UserModel')
let bcrypt=require('bcrypt')
let jwt=require('jsonwebtoken')
require('dotenv').config();

let jwtSecret=process.env.JWTsecretKey

exports.login=async (req,res)=>{
     try {
        let {email,password}=req.body

        let isuser=await userModel.findOne({email:email})

        if(!isuser){
            return res.status(404).json({message:"user not found"})
        }else{
            //  console.log(req.body)
         
            let checkpassword=await bcrypt.compare(password,isuser.password)
            console.log(checkpassword)
            if(checkpassword){
                //                    data generate  same          , valid expire
                let token=await jwt.sign({id:isuser._id},jwtSecret,{expiresIn:"2d"})
            
                res.json({ message: "success",user:isuser,token })
            }else{
                res.json({message:"please right password"})
            }
        }
       
    } catch (e) {
        console.log(e)
        res.status(500).json({ message: "error", error: e })
    }
}

exports.register=async (req,res)=>{
    try{
        //   await  userValidator.validateAsync(req.body)
      let {email,password}=req.body
    
      let isuser=await userModel.findOne({email:email})
    
      if(isuser){
      return  res.json({message:"user already exist"})
      }
// hash encrypt
      let hashPassword=await bcrypt.hash(password,12)
    //   console.log(hashPassword)
      req.body.password=hashPassword

      let user=await userModel.create(req.body)
    //   await  user.save()

        res.json({ message: "success",user:user })

    }catch(e){
        res.status(500).json({message:"server error"})
    }
}

exports.forgetPassword=(req,res)=>{
    try{
        res.json({message:"login"})

    }catch(e){
        res.status(500).json({message:"server error"})
    }
}

exports.getprofile=(req,res)=>{
    try{
        res.json({message:"login"})

    }catch(e){
        res.status(500).json({message:"server error"})
    }
}
exports.getUser=async (req,res)=>{
    try{
        let users=await userModel.find()
        res.json({message:"success",users:users})

    }catch(e){
        res.status(500).json({message:"server error"})
    }
}