import { useState } from "react";
import CommentForm from "./CommentForm";

function Comment({
  comment,
  currentUser,
  onReply,
  onDelete,
  onLike,
}) {
  const [showReply, setShowReply] = useState(false);

  return (
    <div className="border rounded-lg p-4 bg-white">

      <div className="flex justify-between">

        <div>
          <h4 className="font-semibold">
            {comment.user?.username}
          </h4>

          <p className="text-gray-700 mt-2">
            {comment.text}
          </p>

          <div className="flex gap-4 mt-3">

            <button
              onClick={() => onLike(comment._id)}
              className="text-blue-600"
            >
              ❤️ {comment.likes?.length || 0}
            </button>

            <button
              onClick={() => setShowReply(!showReply)}
              className="text-green-600"
            >
              Reply
            </button>

            {currentUser?._id === comment.user?._id && (
              <button
                onClick={() => onDelete(comment._id)}
                className="text-red-600"
              >
                Delete
              </button>
            )}

          </div>

        </div>

      </div>

      {showReply && (
        <div className="mt-4 ml-6">
          <CommentForm
            placeholder="Write a reply..."
            onSubmit={(text) => {
              onReply(comment._id, text);
              setShowReply(false);
            }}
          />
        </div>
      )}

      {comment.replies?.length > 0 && (
        <div className="ml-8 mt-5 space-y-4">

          {comment.replies.map((reply) => (
            <Comment
              key={reply._id}
              comment={reply}
              currentUser={currentUser}
              onReply={onReply}
              onDelete={onDelete}
              onLike={onLike}
            />
          ))}

        </div>
      )}
    </div>
  );
}

export default Comment;