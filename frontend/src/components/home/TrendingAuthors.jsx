import { FaFire } from "react-icons/fa";

const authors = [
  {
    id: 1,
    name: "Shashank",
    avatar: "https://i.pravatar.cc/150?img=1",
    posts: 24,
    likes: 540,
  },
  {
    id: 2,
    name: "Emma",
    avatar: "https://i.pravatar.cc/150?img=5",
    posts: 18,
    likes: 430,
  },
  {
    id: 3,
    name: "Alex",
    avatar: "https://i.pravatar.cc/150?img=8",
    posts: 32,
    likes: 690,
  },
];

function TrendingAuthors() {
  return (
    <section className="mt-24">
      <h2 className="text-4xl font-bold text-white mb-10">
        🔥 Trending Authors
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {authors.map((author) => (
          <div
            key={author.id}
            className="bg-slate-900 rounded-3xl border border-slate-700 p-8 text-center hover:border-violet-500 transition"
          >
            <img
              src={author.avatar}
              alt={author.name}
              className="w-24 h-24 rounded-full mx-auto ring-4 ring-violet-500 object-cover"
            />

            <h3 className="mt-5 text-2xl text-white font-bold">
              {author.name}
            </h3>

            <div className="mt-5 flex justify-center gap-8 text-slate-300">

              <div>
                <p className="text-2xl font-bold">{author.posts}</p>
                <p className="text-sm">Posts</p>
              </div>

              <div>
                <p className="text-2xl font-bold flex items-center gap-2">
                  <FaFire className="text-orange-500" />
                  {author.likes}
                </p>
                <p className="text-sm">Likes</p>
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TrendingAuthors;