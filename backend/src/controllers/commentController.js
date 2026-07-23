import Comment from "../models/Comment.js";
import Post from "../models/Post.js";

// ======================================
// Add Comment / Reply
// ======================================
export const addComment = async (req, res) => {
  try {
    const { text, parentComment } = req.body;
    const { postId } = req.params;

    if (!text || text.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Comment text is required",
      });
    }

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    if (parentComment) {
      const parent = await Comment.findById(parentComment);

      if (!parent) {
        return res.status(404).json({
          success: false,
          message: "Parent comment not found",
        });
      }
    }

    const comment = await Comment.create({
      text: text.trim(),
      post: postId,
      user: req.user.id,
      parentComment: parentComment || null,
    });

    const populated = await Comment.findById(comment._id).populate(
      "user",
      "username avatar"
    );

    res.status(201).json({
      success: true,
      message: "Comment added successfully",
      comment: populated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Get Comments of a Post
// ======================================
export const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      post: req.params.postId,
    })
      .populate("user", "username avatar")
      .sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      count: comments.length,
      comments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Update Comment
// ======================================
export const updateComment = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Comment text is required",
      });
    }

    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    if (comment.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    comment.text = text.trim();

    await comment.save();

    const updatedComment = await Comment.findById(comment._id).populate(
      "user",
      "username avatar"
    );

    res.status(200).json({
      success: true,
      message: "Comment updated successfully",
      comment: updatedComment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Delete Comment
// ======================================
export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    if (comment.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // Delete replies
    await Comment.deleteMany({
      parentComment: comment._id,
    });

    await comment.deleteOne();

    res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Like / Unlike Comment
// ======================================
export const toggleCommentLike = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    const liked = comment.likes.some(
      (id) => id.toString() === req.user.id
    );

    if (liked) {
      comment.likes = comment.likes.filter(
        (id) => id.toString() !== req.user.id
      );
    } else {
      comment.likes.push(req.user.id);
    }

    await comment.save();

    res.status(200).json({
      success: true,
      liked: !liked,
      totalLikes: comment.likes.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Get Replies
// ======================================
export const getReplies = async (req, res) => {
  try {
    const replies = await Comment.find({
      parentComment: req.params.commentId,
    })
      .populate("user", "username avatar")
      .sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      count: replies.length,
      replies,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};