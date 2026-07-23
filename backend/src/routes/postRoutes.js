import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";

import {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  toggleLike,
  getMyPosts,
  searchPosts,
} from "../controllers/postController.js";

const router = express.Router();

router.get("/", getPosts);

router.post(
  "/",
  protect,
  upload.single("coverImage"),
  createPost
);

router.get("/search", searchPosts);

router.get("/mine", protect, getMyPosts);

router.get("/:id", getPostById);

router.put("/:id", protect, updatePost);

router.delete("/:id", protect, deletePost);

router.put("/:id/like", protect, toggleLike);

router.get("/search", searchPosts);

export default router;