import User from "../models/User.js";
import Post from "../models/Post.js";

// ======================================
// GET LOGGED IN USER PROFILE
// ======================================
export const getMyProfile = async (req, res) => {

  try {

    const user = await User.findById(req.user.id)
      .select("-password");


    if (!user) {

      return res.status(404).json({
        success: false,
        message: "User not found",
      });

    }


    res.status(200).json({

      success: true,
      user,

    });


  } catch (error) {

    res.status(500).json({

      success: false,
      message: error.message,

    });

  }

};





// ======================================
// GET USER PROFILE BY ID
// ======================================
export const getUserProfile = async (req, res) => {

  try {


    const user = await User.findById(req.params.id)
      .select("-password");



    if (!user) {

      return res.status(404).json({

        success: false,
        message: "User not found",

      });

    }



    const posts = await Post.find({

      author: user._id,

    })
    .sort({
      createdAt: -1,
    });



    res.status(200).json({

      success: true,
      user,
      posts,

    });



  } catch(error) {


    res.status(500).json({

      success:false,
      message:error.message,

    });


  }

};







// ======================================
// UPDATE PROFILE
// ======================================
export const updateProfile = async (req,res)=>{


  try{


    const {
      username,
      bio
    } = req.body;



    const user = await User.findById(req.user.id);



    if(!user){


      return res.status(404).json({

        success:false,
        message:"User not found",

      });


    }



    if(username){

      user.username = username;

    }



    if(bio !== undefined){

      user.bio = bio;

    }




    await user.save();



    res.status(200).json({

      success:true,

      message:"Profile updated successfully",

      user,

    });



  }
  catch(error){


    res.status(500).json({

      success:false,

      message:error.message,

    });


  }


};








// ======================================
// UPDATE AVATAR
// ======================================
export const updateAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image",
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.avatar = `/uploads/${req.file.filename}`;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Avatar updated successfully",
      avatar: user.avatar,
      user,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Avatar upload failed",
    });
  }
};

// ======================================
// DELETE USER
// ======================================
export const deleteUser = async(req,res)=>{


  try{


    const user = await User.findById(
      req.params.id
    );



    if(!user){


      return res.status(404).json({

        success:false,

        message:"User not found",

      });


    }

    // delete all posts

    await Post.deleteMany({

      author:user._id,

    });


    await user.deleteOne();


    res.status(200).json({

      success:true,

      message:"User deleted successfully",

    });




  }
  catch(error){


    res.status(500).json({

      success:false,

      message:error.message,

    });


  }


};









// ======================================
// GET ALL USERS (ADMIN)
// ======================================
export const getAllUsers = async(req,res)=>{


  try{


    const users = await User.find()
      .select("-password");



    res.status(200).json({

      success:true,

      count:users.length,

      users,

    });




  }
  catch(error){


    res.status(500).json({

      success:false,

      message:error.message,

    });


  }


};









// ======================================
// SEARCH USERS
// ======================================
export const searchUsers = async(req,res)=>{


  try{


    const keyword = req.query.keyword || "";



    const users = await User.find({

      username:{

        $regex:keyword,

        $options:"i",

      }

    })
    .select("-password");





    res.status(200).json({

      success:true,

      count:users.length,

      users,

    });





  }
  catch(error){


    res.status(500).json({

      success:false,

      message:error.message,

    });


  }


};

// ======================================
// USER DASHBOARD
// ======================================
export const getDashboard = async (req, res) => {

  try {

    const user = await User.findById(req.user.id)
      .select("-password");


    const posts = await Post.find({
      author: req.user.id
    });


    res.status(200).json({

      success: true,

      dashboard: {

        user,

        totalPosts: posts.length,

        posts,

      }

    });


  } catch(error) {


    res.status(500).json({

      success:false,

      message:error.message,

    });


  }

};