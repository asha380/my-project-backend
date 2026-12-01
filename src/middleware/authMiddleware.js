let jwt=require('jsonwebtoken')
require('dotenv').config();

let jwtSecret=process.env.JWTsecretKey

exports.verifyToken=(req,res,next)=>{
    try{
        let token=req.headers.authorization
        if(!token){
            return res.status(401).json({message:"token is required"})
        }
            //  decode    data encode
        let user=jwt.verify(token,jwtSecret)
        console.log(user)
        req.user={
            id:user.id
        }
        next()

    }catch(e){
        res.status(401).json({message:'invalid token',error:e})
    }

}