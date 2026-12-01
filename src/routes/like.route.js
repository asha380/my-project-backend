let router=require('express').Router()
let {likePost}=require('../controller/like.controller')
let {verifyToken}=require('../middleware/authMiddleware')

//post create
router.post('/:postId',verifyToken,likePost)
// router.post('/likeCount/:postId',)
// router.post('/unlike/:postId',)





module.exports=router