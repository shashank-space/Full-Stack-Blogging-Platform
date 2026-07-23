import { useState } from "react";
import api from "../../services/api";

function LikeButton({ post }) {
  const [likes, setLikes] = useState(post.likes.length);

  async function handleLike() {
    try {
      const { data } = await api.put(`/posts/like/${post._id}`);

      setLikes(data.likes);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <button
      onClick={handleLike}
      className="text-red-500 font-semibold"
    >
      ❤️ {likes}
    </button>
  );
}

export default LikeButton;