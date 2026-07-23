import { Link } from "react-router-dom";
import {
  FaPen,
  FaHeart,
  FaComment,
  FaEye,
  FaPlus,
  FaUserEdit,
} from "react-icons/fa";
import useAuth from "../hooks/useAuth";

function Dashboard() {
  const { user } = useAuth();

  const stats = [
    {
      title: "Posts",
      value: 24,
      icon: <FaPen size={24} />,
      color: "from-blue-600 to-cyan-500",
    },
    {
      title: "Likes",
      value: 582,
      icon: <FaHeart size={24} />,
      color: "from-pink-600 to-rose-500",
    },
    {
      title: "Comments",
      value: 143,
      icon: <FaComment size={24} />,
      color: "from-green-600 to-emerald-500",
    },
    {
      title: "Views",
      value: "18.5K",
      icon: <FaEye size={24} />,
      color: "from-violet-600 to-purple-500",
    },
  ];

  const posts = [
    {
      id: 1,
      title: "React Authentication using JWT",
      date: "20 Jul 2026",
      status: "Published",
    },
    {
      id: 2,
      title: "Node.js REST API Best Practices",
      date: "18 Jul 2026",
      status: "Published",
    },
    {
      id: 3,
      title: "MongoDB Aggregation Guide",
      date: "14 Jul 2026",
      status: "Draft",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Header */}

      <div className="flex flex-col md:flex-row justify-between items-center gap-6">

        <div>

          <h1 className="text-4xl font-bold text-white">
            Welcome back,
          </h1>

          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
            {user?.username || "User"}
          </h2>

          <p className="text-slate-400 mt-2">
            Manage your blogs and monitor your growth.
          </p>

        </div>

        <div className="flex gap-4">

          <Link
            to="/create"
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 rounded-xl text-white font-semibold hover:scale-105 transition"
          >
            <FaPlus />
            New Post
          </Link>

          <Link
            to="/profile"
            className="flex items-center gap-2 bg-slate-800 border border-slate-700 px-5 py-3 rounded-xl text-white hover:border-violet-500 transition"
          >
            <FaUserEdit />
            Edit Profile
          </Link>

        </div>

      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-12">

        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-slate-900 border border-slate-700 rounded-3xl p-7 hover:border-violet-500 transition"
          >
            <div
              className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${item.color} flex items-center justify-center text-white`}
            >
              {item.icon}
            </div>

            <h3 className="mt-6 text-slate-400">
              {item.title}
            </h3>

            <p className="text-4xl font-bold text-white mt-2">
              {item.value}
            </p>
          </div>
        ))}

      </div>

      {/* Recent Posts */}

      <div className="mt-14 bg-slate-900 border border-slate-700 rounded-3xl p-8">

        <h2 className="text-3xl font-bold text-white mb-8">
          Recent Posts
        </h2>

        <div className="space-y-5">

          {posts.map((post) => (

            <div
              key={post.id}
              className="flex flex-col md:flex-row justify-between items-center bg-slate-800 rounded-2xl p-5 hover:bg-slate-700 transition"
            >

              <div>

                <h3 className="text-xl font-semibold text-white">
                  {post.title}
                </h3>

                <p className="text-slate-400 mt-1">
                  {post.date}
                </p>

              </div>

              <div className="flex items-center gap-4 mt-4 md:mt-0">

                <span
                  className={`px-4 py-2 rounded-full text-sm ${
                    post.status === "Published"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {post.status}
                </span>

                <Link
                  to={`/edit/${post.id}`}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white"
                >
                  Edit
                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;