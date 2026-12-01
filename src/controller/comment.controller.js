let commentModel=require('../model/commentModel')
exports.createComment=async (req,res)=>{
    try{
        let userId=req.user.id 
       req.body.userId=userId
       req.body.blogId=req.params.postId

       console.log(userId)
       console.log(req.params.postId)

      let comment= await  commentModel.create(req.body)

        res.json({message:'success',comment:comment})
    }catch(e){
        console.log(e)
        res.status(500).json({message:"server error"})
    }
}

exports.getComment=async (req,res)=>{
    try{
       let postId=req.params.postId
       let comments=await commentModel.find({blogId:postId}).populate("userId","name")
       let commentsCount=await commentModel.countDocuments({blogId:postId})
        res.json({message:'success',comments,count:commentsCount})


    }catch(e){
        res.status(500).json({message:"server error"})
    }
}


exports.updateComment=async (req,res)=>{
    try{

       let id=req.params.id

       let commnet= await commentModel.findByIdAndUpdate(id,req.body)


        res.json({message:'success',commnet:commnet})


    }catch(e){
        res.status(500).json({message:"server error"})
    }
}


exports.deleteComment=async (req,res)=>{
    try{
        let id=req.params.id
        
        let iscomment=await commentModel.findOne({_id:id})
        if(!iscomment){
            return res.status(404).json({message:"comment not found"})
        }
        else{
            
            await commentModel.deleteOne({_id:id})


            res.json({message:'success'})
        }



    }catch(e){
        res.status(500).json({message:"server error"})
    }
}
