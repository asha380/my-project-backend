const router = require('express').Router()
const {chatbot}= require('../controller/chatbot.controller')


router.post('/',chatbot)

module.exports=router