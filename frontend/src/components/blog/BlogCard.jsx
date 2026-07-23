import { Link } from "react-router-dom";

function BlogCard({ post }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">

      {post.coverImage && (
        <img
          src={`http://localhost:5000${post.coverImage}`}
          alt={post.title}
          className="w-full h-52 object-cover"
        />
      )}

      <div className="p-5">

        <h2 className="text-2xl font-bold mb-2">
          {post.title}
        </h2>

        <p className="text-gray-600 line-clamp-3">
          {post.excerpt}
        </p>

        <div className="flex justify-between items-center mt-4 text-sm text-gray-500">

          <span>
            👤 {post.author?.username}
          </span>

          <span>
            ❤️ {post.likes?.length || 0}
          </span>

        </div>

        <Link
          to={`/post/${post._id}`}
          className="inline-block mt-5 text-blue-600 font-semibold"
        >
          Read More →
        </Link>

      </div>
    </div>
  );
}

export default BlogCard;