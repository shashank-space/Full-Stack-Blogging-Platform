import express from "express";

import {
  addComment,
  getComments,
  updateComment,
  deleteComment,
  toggleCommentLike,
  getReplies,
} from "../controllers/commentController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/replies/:commentId", getReplies);

router.get("/:postId", getComments);

router.post("/:postId", protect, addComment);

router.put("/:id", protect, updateComment);

router.delete("/:id", protect, deleteComment);

router.put("/:id/like", protect, toggleCommentLike);

export default router;