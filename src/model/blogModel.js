let mongoose=require('mongoose')

let blogSchema= mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    userId:{
        type:mongoose.Types.ObjectId,
        ref:"users",
        required:true
    },
     createdAt: {
    type: Date,
    default: Date.now 
  }
})

module.exports =mongoose.model('blogs',blogSchema)