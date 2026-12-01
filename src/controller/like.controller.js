let likeModel=require('../model/likeModel')
let postModel=require('../model/blogModel')

exports.likePost=async (req,res)=>{
    try{
     
      console.log('userId  :',req.user.id)
       console.log('PostID  :',req.params.postId)
       let ispost=await postModel.find({_id:req.params.postId})
       if(!ispost){
        return res.status(404).json({message:"post not found"})
       }

       let islike=await likeModel.findOne({userId:req.user.id,blogId:req.params.postId})

          if(islike){
        // unlike 
        await  likeModel.deleteOne({userId:req.user.id,blogId:req.params.postId})

        res.json({message:'unlike success'})
    }else{
        // like
      await  likeModel.create({userId:req.user.id,blogId:req.params.postId})
        res.json({message:'like success'})
       }


    }catch(e){
        console.log('errror  :',e)
        res.status(500).json({message:'server error'})
    }
}