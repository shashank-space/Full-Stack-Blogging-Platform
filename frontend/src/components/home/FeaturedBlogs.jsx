import { Link } from "react-router-dom";
import { FaHeart, FaCommentDots } from "react-icons/fa";

const featuredPosts = [
  {
    id: 1,
    title: "Complete MERN Authentication Guide",
    description:
      "Learn JWT Authentication, Refresh Tokens, Protected Routes and Role-Based Access.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
    likes: 124,
    comments: 31,
    category: "MERN",
  },
  {
    id: 2,
    title: "Master React in 2026",
    description:
      "Everything from Hooks to Context API, React Router and Performance Optimization.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    likes: 98,
    comments: 24,
    category: "React",
  },
];

function FeaturedBlogs() {
  return (
    <section className="mt-20">

      <div className="flex items-center justify-between mb-8">
        <h2 className="text-4xl font-bold text-white">
          🔥 Featured Blogs
        </h2>

        <Link
          to="/search"
          className="text-violet-400 hover:text-violet-300"
        >
          View All →
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-2">

        {featuredPosts.map((post) => (
          <div
            key={post.id}
            className="overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-xl transition duration-300 hover:-translate-y-2 hover:border-violet-500"
          >
            <img
              src={post.image}
              alt={post.title}
              className="h-64 w-full object-cover"
            />

            <div className="p-6">

              <span className="rounded-full bg-violet-600/20 px-3 py-1 text-sm text-violet-300">
                {post.category}
              </span>

              <h3 className="mt-4 text-2xl font-bold text-white">
                {post.title}
              </h3>

              <p className="mt-3 text-slate-300">
                {post.description}
              </p>

              <div className="mt-6 flex items-center justify-between">

                <div className="flex gap-6 text-slate-400">

                  <span className="flex items-center gap-2">
                    <FaHeart className="text-pink-500" />
                    {post.likes}
                  </span>

                  <span className="flex items-center gap-2">
                    <FaCommentDots className="text-cyan-400" />
                    {post.comments}
                  </span>

                </div>

                <Link
                  to={`/post/${post.id}`}
                  className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2 text-white transition hover:scale-105"
                >
                  Read More
                </Link>

              </div>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

export default FeaturedBlogs;