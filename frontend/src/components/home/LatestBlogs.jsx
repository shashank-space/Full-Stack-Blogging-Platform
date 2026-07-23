import { Link } from "react-router-dom";
import {
  FaHeart,
  FaCommentDots,
  FaClock,
} from "react-icons/fa";

const latestPosts = [
  {
    id: 1,
    title: "Getting Started with React 19",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800",
    author: "Shashank",
    category: "React",
    likes: 42,
    comments: 12,
    readTime: "5 min",
  },
  {
    id: 2,
    title: "Master Node.js Backend Development",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
    author: "Alex",
    category: "Node.js",
    likes: 31,
    comments: 8,
    readTime: "7 min",
  },
  {
    id: 3,
    title: "MongoDB Aggregation Explained",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800",
    author: "John",
    category: "MongoDB",
    likes: 56,
    comments: 19,
    readTime: "6 min",
  },
  {
    id: 4,
    title: "JWT Authentication using MERN",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800",
    author: "Emma",
    category: "Authentication",
    likes: 73,
    comments: 26,
    readTime: "8 min",
  },
  {
    id: 5,
    title: "Build Responsive UI with Tailwind CSS",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    author: "David",
    category: "Tailwind",
    likes: 49,
    comments: 15,
    readTime: "4 min",
  },
  {
    id: 6,
    title: "Java DSA Roadmap for Placements",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
    author: "Sarah",
    category: "Java",
    likes: 91,
    comments: 34,
    readTime: "10 min",
  },
];

function LatestBlogs() {
  return (
    <section className="mt-24">

      <div className="flex items-center justify-between mb-10">

        <div>
          <h2 className="text-4xl font-bold text-white">
            📰 Latest Blogs
          </h2>

          <p className="mt-2 text-slate-400">
            Discover the newest articles from our community.
          </p>
        </div>

        <Link
          to="/search"
          className="text-violet-400 hover:text-violet-300"
        >
          View All →
        </Link>

      </div>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        {latestPosts.map((post) => (

          <div
            key={post.id}
            className="overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 transition duration-300 hover:-translate-y-2 hover:border-violet-500 hover:shadow-xl hover:shadow-violet-500/20"
          >

            <img
              src={post.image}
              alt={post.title}
              className="h-56 w-full object-cover"
            />

            <div className="p-6">

              <span className="rounded-full bg-violet-600/20 px-3 py-1 text-sm text-violet-300">
                {post.category}
              </span>

              <h3 className="mt-4 text-2xl font-bold text-white">
                {post.title}
              </h3>

              <p className="mt-3 text-slate-400">
                By {post.author}
              </p>

              <div className="mt-6 flex items-center justify-between text-slate-400">

                <div className="flex items-center gap-5">

                  <span className="flex items-center gap-2">
                    <FaHeart className="text-pink-500" />
                    {post.likes}
                  </span>

                  <span className="flex items-center gap-2">
                    <FaCommentDots className="text-cyan-400" />
                    {post.comments}
                  </span>

                  <span className="flex items-center gap-2">
                    <FaClock className="text-yellow-400" />
                    {post.readTime}
                  </span>

                </div>

              </div>

              <Link
                to={`/post/${post.id}`}
                className="mt-6 inline-block rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 font-semibold text-white transition duration-300 hover:scale-105"
              >
                Read Article
              </Link>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default LatestBlogs;