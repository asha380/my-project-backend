let mongoose=require('mongoose')

let commentSchema= mongoose.Schema({
       userId:{
        type:mongoose.Types.ObjectId,
        ref:"users",
        required:true
    },
    blogId:{
        type:mongoose.Types.ObjectId,
        ref:"blogs",
        required:true
    },
    comment:{
        type:String,       
        required:true
    },
     createdAt: {
    type: Date,
    default: Date.now 
  }
})

module.exports =mongoose.model('comments',commentSchema)