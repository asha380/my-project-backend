let router=require('express').Router()
let {createComment,getComment,updateComment,deleteComment}=require('../controller/comment.controller')
let {verifyToken}=require('../middleware/authMiddleware')


router.post('/:postId',verifyToken,createComment)
router.get('/:postId',verifyToken,getComment)
// admin
router.put('/:id',verifyToken,updateComment)
router.delete('/:id',verifyToken,deleteComment)






module.exports=router