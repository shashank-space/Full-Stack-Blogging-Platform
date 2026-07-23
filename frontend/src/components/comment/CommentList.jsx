import { useEffect, useState } from "react";
import api from "../../services/api";
import Comment from "./Comment";
import CommentForm from "./CommentForm";
import useAuth from "../../hooks/useAuth";

function CommentList({ postId }) {
  const { user } = useAuth();

  const [comments, setComments] = useState([]);

  async function fetchComments() {
    try {
      const { data } = await api.get(`/comments/post/${postId}`);
      setComments(data.comments);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function loadComments() {
      try {
        const { data } = await api.get(`/comments/post/${postId}`);

        if (!cancelled) {
          setComments(data.comments);
        }
      } catch (error) {
        console.error(error);
      }
    }

    loadComments();

    return () => {
      cancelled = true;
    };
  }, [postId]);

  async function addComment(text) {
    try {
      await api.post(`/comments/${postId}`, {
        text,
      });

      fetchComments();
    } catch (error) {
      console.error(error);
    }
  }

  async function addReply(parentComment, text) {
    try {
      await api.post(`/comments/${postId}`, {
        text,
        parentComment,
      });

      fetchComments();
    } catch (error) {
      console.error(error);
    }
  }

  async function deleteComment(id) {
    try {
      await api.delete(`/comments/${id}`);

      fetchComments();
    } catch (error) {
      console.error(error);
    }
  }

  async function likeComment(id) {
    try {
      await api.put(`/comments/like/${id}`);

      fetchComments();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="mt-10">

      <h2 className="text-2xl font-bold mb-5">
        Comments
      </h2>

      {user && (
        <CommentForm onSubmit={addComment} />
      )}

      <div className="space-y-5 mt-6">

        {comments.map((comment) => (
          <Comment
            key={comment._id}
            comment={comment}
            currentUser={user}
            onReply={addReply}
            onDelete={deleteComment}
            onLike={likeComment}
          />
        ))}

      </div>

    </div>
  );
}

export default CommentList;