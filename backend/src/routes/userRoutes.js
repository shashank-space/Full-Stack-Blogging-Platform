import express from "express";


import {

 getMyProfile,
 getUserProfile,
 updateProfile,
 updateAvatar,
 deleteUser,
 getAllUsers,
 searchUsers,

} from "../controllers/userController.js";


import {
 protect,
 authorize
} from "../middleware/authMiddleware.js";


import upload from "../middleware/uploadMiddleware.js";



const router = express.Router();




// profile

router.get(
 "/profile",
 protect,
 getMyProfile
);



router.put(
 "/profile",
 protect,
 updateProfile
);




// avatar upload

router.put(

 "/avatar",

 protect,

 upload.single("avatar"),

 updateAvatar

);




// search

router.get(

 "/search",

 protect,

 searchUsers

);




// admin

router.get(

 "/",

 protect,

 authorize("admin"),

 getAllUsers

);



// user by id

router.get(

 "/:id",

 protect,

 getUserProfile

);



router.delete(

 "/:id",

 protect,

 deleteUser

);



export default router;