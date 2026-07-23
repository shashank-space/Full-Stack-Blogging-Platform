import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 px-8 py-24 shadow-2xl">

      {/* Background Glow */}
      <div className="absolute -top-32 -left-20 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl"></div>

      <div className="relative z-10 max-w-3xl">

        <span className="inline-block rounded-full border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-300">
          🚀 Modern Blogging Platform
        </span>

        <h1 className="mt-8 text-5xl md:text-7xl font-extrabold leading-tight text-white">
          Write.
          <br />
          Share.
          <br />
          Inspire.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          Publish your ideas, connect with developers, share your knowledge,
          and build your personal brand through beautifully crafted blogs.
        </p>

        <div className="mt-10 flex flex-wrap gap-5">

          <Link
            to="/create"
            className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:scale-105"
          >
            Start Writing
          </Link>

          <Link
            to="/search"
            className="flex items-center gap-2 rounded-xl border border-violet-500 px-8 py-4 text-violet-300 transition hover:bg-violet-500/10"
          >
            Explore Blogs
            <FaArrowRight />
          </Link>

        </div>

      </div>
    </section>
  );
}

export default HeroSection;