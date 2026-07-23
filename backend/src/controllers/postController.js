import Post from "../models/Post.js";

// ======================================
// Create Post
// ======================================
export const createPost = async (req, res) => {
  try {

    const {
      title,
      content,
      excerpt,
      category,
      tags,
    } = req.body;


    const coverImage = req.file
      ? `/uploads/${req.file.filename}`
      : "";


    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and Content are required",
      });
    }


    const slug =
      title
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-") +
      "-" +
      Date.now();


    const post = await Post.create({
      title,
      slug,
      content,
      excerpt,
      category,
      coverImage,
      tags,
      author: req.user.id,
    });


    const populatedPost = await Post.findById(post._id)
      .populate(
        "author",
        "username email avatar"
      );


    res.status(201).json({
      success: true,
      post: populatedPost,
    });


  } catch (error) {

    res.status(500).json({
      success:false,
      message:error.message,
    });

  }
};



// ======================================
// Get All Posts
// ======================================
export const getPosts = async (req,res)=>{

  try{

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;


    const keyword = req.query.keyword
      ? {
          title:{
            $regex:req.query.keyword,
            $options:"i",
          },
        }
      : {};


    const category = req.query.category
      ? {
          category:req.query.category,
        }
      : {};


    const filter={
      ...keyword,
      ...category,
      isPublished:true,
    };


    const total = await Post.countDocuments(filter);


    const posts = await Post.find(filter)
      .populate(
        "author",
        "username avatar"
      )
      .sort({
        createdAt:-1,
      })
      .skip((page-1)*limit)
      .limit(limit);



    res.json({
      success:true,
      currentPage:page,
      totalPages:Math.ceil(total/limit),
      totalPosts:total,
      posts,
    });


  }catch(error){

    res.status(500).json({
      success:false,
      message:error.message,
    });

  }

};



// ======================================
// Get Single Post
// ======================================
export const getPostById = async(req,res)=>{

  try{

    const post = await Post.findById(req.params.id)
      .populate(
        "author",
        "username avatar bio"
      );


    if(!post){

      return res.status(404).json({
        success:false,
        message:"Post not found",
      });

    }


    post.views +=1;

    await post.save();


    res.json({
      success:true,
      post,
    });


  }catch(error){

    res.status(500).json({
      success:false,
      message:error.message,
    });

  }

};



// ======================================
// Update Post
// ======================================
export const updatePost = async(req,res)=>{

  try{

    const post = await Post.findById(req.params.id);


    if(!post){

      return res.status(404).json({
        success:false,
        message:"Post not found",
      });

    }


    if(post.author.toString() !== req.user.id){

      return res.status(403).json({
        success:false,
        message:"Unauthorized",
      });

    }



    post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;
    post.excerpt = req.body.excerpt || post.excerpt;
    post.category = req.body.category || post.category;
    post.tags = req.body.tags || post.tags;


    if(req.file){

      post.coverImage =
        `/uploads/${req.file.filename}`;

    }



    const updated = await post.save();


    res.json({
      success:true,
      post:updated,
    });



  }catch(error){

    res.status(500).json({
      success:false,
      message:error.message,
    });

  }

};



// ======================================
// Delete Post
// ======================================
export const deletePost = async(req,res)=>{

  try{

    const post = await Post.findById(req.params.id);


    if(!post){

      return res.status(404).json({
        success:false,
        message:"Post not found",
      });

    }



    if(post.author.toString() !== req.user.id){

      return res.status(403).json({
        success:false,
        message:"Unauthorized",
      });

    }



    await post.deleteOne();


    res.json({
      success:true,
      message:"Post deleted successfully",
    });


  }catch(error){

    res.status(500).json({
      success:false,
      message:error.message,
    });

  }

};



// ======================================
// Like / Unlike Post
// ======================================
export const toggleLike = async(req,res)=>{

  try{

    const post = await Post.findById(req.params.id);


    if(!post){

      return res.status(404).json({
        success:false,
        message:"Post not found",
      });

    }


    const liked =
      post.likes.includes(req.user.id);



    if(liked){

      post.likes =
        post.likes.filter(
          id=>id.toString() !== req.user.id
        );

    }
    else{

      post.likes.push(req.user.id);

    }



    await post.save();


    res.json({
      success:true,
      likes:post.likes.length,
      liked:!liked,
    });



  }catch(error){

    res.status(500).json({
      success:false,
      message:error.message,
    });

  }

};



// ======================================
// Get My Posts
// ======================================
export const getMyPosts = async(req,res)=>{

  try{

    const posts = await Post.find({
      author:req.user.id,
    })
    .sort({
      createdAt:-1,
    });



    res.json({
      success:true,
      count:posts.length,
      posts,
    });


  }catch(error){

    res.status(500).json({
      success:false,
      message:error.message,
    });

  }

};



// ======================================
// Search Posts
// ======================================
export const searchPosts = async(req,res)=>{

  try{

    const keyword = req.query.q || "";


    const posts = await Post.find({

      $or:[

        {
          title:{
            $regex:keyword,
            $options:"i",
          },
        },


        {
          content:{
            $regex:keyword,
            $options:"i",
          },
        },


        {
          category:{
            $regex:keyword,
            $options:"i",
          },
        },

      ],

    })
    .populate(
      "author",
      "username avatar"
    );



    res.json({

      success:true,
      posts,

    });



  }catch(error){

    res.status(500).json({

      success:false,
      message:error.message,

    });

  }

};