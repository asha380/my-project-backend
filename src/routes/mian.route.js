let router=require('express').Router()
let userRoute=require('./user.route')
let postRoute=require('./post.route')
let commentRoute=require('./comment.route')
let likeRoute=require('./like.route')
let chatbotRoute=require('./chat.routes')


router.use('/user',userRoute)
router.use('/post',postRoute)
router.use('/post/like',likeRoute)
router.use('/post/comment',commentRoute)
router.use('/chatbot',chatbotRoute)
// router.use('post')
// router.use('admin')

module.exports=router