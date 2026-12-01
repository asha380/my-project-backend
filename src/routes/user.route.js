let router=require('express').Router()
let {login,register,getprofile,forgetPassword,getUser}=require('../controller/user.controller')
let {verifyToken}=require('../middleware/authMiddleware')



router.post('/login',login)
router.post('/register',register)
router.post('/forget-password',forgetPassword)
router.get('/get-profile',getprofile)
router.get('/get-user',verifyToken,getUser)


module.exports=router