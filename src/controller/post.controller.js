let postModel = require('../model/blogModel')
let likeModel=require('../model/likeModel')
let commentModel=require('../model/commentModel')
let mongoose=require('mongoose')

exports.createPost = async (req, res) => {
    try {
        // user middle
        req.body.userId = req.user.id
        console.log(req.body)
        
        let post = await postModel.create(req.body)
        res.json({ message: "success", post: post })        
    } catch (e) {
        res.status(500).json({ message: "server error" })
    }
}



exports.getPost = async (req, res) => {
    try {
        // let posts = await postModel.find()
        let userId=req.user.id
       
        console.log(userId)
         let posts =await postModel.aggregate([
             {
                $lookup: {
                    from: "likes", // Must match your MongoDB collection name for likes
                    localField: "_id",
                    foreignField: "blogId",
                    as: "likesData"
                }
            },
            // 2. Look up comments for each post
            {
                $lookup: {
                    from: "comments", // Must match your MongoDB collection name for comments
                    localField: "_id",
                    foreignField: "blogId",
                    as: "commentsData"
                }
            },
   // 3. Reshape the final output data  [{},{}]  =2
            {
                $project: {
                    title: 1,       // Include your original post fields here
                    description: 1,     // Add/remove fields based on your postModel schema
                    createdAt: 1,
                    image:1,
                    // Count total items in the arrays  check list no item
                    // likesData:1,
                    // commentsData:1,

                    likeCount: { $size: "$likesData" },
                    commentCount: { $size: "$commentsData" },

                    // Check if current user's ID exists in the likes array
                    // like true 
                
                    isLiked: {
                        $cond: {
                            if: { $and: [ { $not: [ { $eq: [ userId, null ] } ] }, { $in: [new mongoose.Types.ObjectId(userId) , "$likesData.userId" ] } ] },
                            then: true,
                            else: false
                        }
                    }
                }
            },
            // 4. Sort posts by newest first (Optional)
            { $sort: { createdAt: -1 } }


        ])
        
        res.json({ message: "success", posts: posts })

    } catch (e) {
        console.log('error :',e)
        res.status(500).json({ message: "server error" })
    }
}

exports.getUserPost = async (req, res) => {
    try {

        // token
        let userId=req.user.id
        let posts = await postModel.find({userId:userId})
        res.json({ message: "success", posts: posts })

    } catch (e) {
        res.status(500).json({ message: "server error" })
    }
}

exports.getPostById = async (req, res) => {
    try {
        let postId = req.params.id
        let userId=req.user.id
        // let post = await postModel.findById(postId)
        let [post] = await postModel.aggregate([
            {$match:{
                _id: new mongoose.Types.ObjectId(postId)
            }

            },
             {
                $lookup: {
                    from: "likes", // Must match your MongoDB collection name for likes
                    localField: "_id",
                    foreignField: "blogId",
                    as: "likesData"
                }
            },
            // 2. Look up comments for each post
            {
                $lookup: {
                    from: "comments", // Must match your MongoDB collection name for comments
                    localField: "_id",
                    foreignField: "blogId",
                    as: "commentsData"
                }
            },
   // 3. Reshape the final output data  [{},{}]  =2
            {
                $project: {
                    title: 1,       // Include your original post fields here
                    description: 1,     // Add/remove fields based on your postModel schema
                    createdAt: 1,
                    image:1,
                    // Count total items in the arrays  check list no item
                    // likesData:1,
                    // commentsData:1,

                    likeCount: { $size: "$likesData" },
                    commentCount: { $size: "$commentsData" },

                    // Check if current user's ID exists in the likes array
                    // like true 
                
                    isLiked: {
                        $cond: {
                            if: { $and: [ { $not: [ { $eq: [ userId, null ] } ] }, { $in: [new mongoose.Types.ObjectId(userId) , "$likesData.userId" ] } ] },
                            then: true,
                            else: false
                        }
                    }
                }
            },
            // 4. Sort posts by newest first (Optional)
            { $sort: { createdAt: -1 } }


        ])



        res.json({ message: "success", post })
    } catch (e) {
        console.log('error :',e)
        res.status(500).json({ message: "server error" })
    }
}

// name categroy


exports.searchPost = async (req, res) => {
    try {
        let {title,category} = req.body
        let userId=req.user.id
        // let post = await postModel.findById(postId)
        // by title ,category 

        console.log(title,category)
       const searchObj = {
  ...(title && { title: { $regex: title, $options: "i" } }),
  ...(category && { category: { $regex: category, $options: "i" } }) // Or keep exact: { category }
};

        console.log(searchObj)
        let post = await postModel.aggregate([
            {$match:searchObj

            },
             {
                $lookup: {
                    from: "likes", // Must match your MongoDB collection name for likes
                    localField: "_id",
                    foreignField: "blogId",
                    as: "likesData"
                }
            },
            // 2. Look up comments for each post
            {
                $lookup: {
                    from: "comments", // Must match your MongoDB collection name for comments
                    localField: "_id",
                    foreignField: "blogId",
                    as: "commentsData"
                }
            },
   // 3. Reshape the final output data  [{},{}]  =2
            {
                $project: {
                    title: 1,       // Include your original post fields here
                    description: 1,     // Add/remove fields based on your postModel schema
                    createdAt: 1,
                    image:1,
                    // Count total items in the arrays  check list no item
                    // likesData:1,
                    // commentsData:1,

                    likeCount: { $size: "$likesData" },
                    commentCount: { $size: "$commentsData" },

                    // Check if current user's ID exists in the likes array
                    // like true 
                
                    isLiked: {
                        $cond: {
                            if: { $and: [ { $not: [ { $eq: [ userId, null ] } ] }, { $in: [new mongoose.Types.ObjectId(userId) , "$likesData.userId" ] } ] },
                            then: true,
                            else: false
                        }
                    }
                }
            },
            // 4. Sort posts by newest first (Optional)
            { $sort: { createdAt: -1 } }


        ])
        console.log(post)
        if(post){
            
         return   res.json({ message: "success",post })
        }else{
            res.json({message:"not found"})
        }



    } catch (e) {
        console.log('error :',e)
        res.status(500).json({ message: "server error" })
    }
}


exports.updatePost = async (req, res) => {
    try {
        let postId = req.params.id
        let post =await postModel.findById(postId)
        if (!post) {
            return res.status(404).json({ message: "post not found" })
        } 
        // await postModel.updateOne({ _id: postId }, { $set: req.body })
       let updatepost= await postModel.findByIdAndUpdate(postId, req.body)

        res.json({ message: "success" ,post:updatepost })

    } catch (e) {
        console.log(e)
        res.status(500).json({ message: "server error" })
    }
}

exports.deletePost = async (req, res) => {
    try {
        let postId = req.params.id
        let post =await postModel.findById(postId)
        if (!post) {
            return res.status(404).json({ message: "post not found" })
        } else {
            await postModel.deleteOne({ _id: postId })

          return  res.json({ message: "sucsess" })
        }

    } catch (e) {
        res.status(500).json({ message: "server error" })
    }
}
