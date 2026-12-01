let router=require('express').Router()
let {createPost,getPost,getPostById,updatePost,deletePost,searchPost}=require('../controller/post.controller')
let {verifyToken}=require('../middleware/authMiddleware')

//post create
router.post('/',verifyToken,createPost)
// post get
router.get('/',verifyToken,getPost)

router.get('/user',verifyToken,getPost)
// by name by category
router.post('/search',verifyToken,searchPost)
// specific post by id
router.get('/:id',verifyToken,getPostById)
// update post 
router.put('/:id',verifyToken,updatePost)
// post delete 
router.delete('/:id',verifyToken,deletePost)


module.exports=router