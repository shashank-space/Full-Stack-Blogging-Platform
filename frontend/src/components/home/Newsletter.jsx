function Newsletter() {
  return (
    <section className="mt-24 rounded-3xl bg-gradient-to-r from-indigo-900 via-violet-900 to-purple-900 p-16 text-center">

      <h2 className="text-5xl font-bold text-white">
        Join Our Newsletter
      </h2>

      <p className="mt-5 text-slate-300">
        Get the latest blogs and development tutorials directly in your inbox.
      </p>

      <div className="mt-10 flex flex-col md:flex-row justify-center gap-4">

        <input
          type="email"
          placeholder="Enter your email"
          className="px-6 py-4 rounded-xl bg-slate-800 text-white border border-slate-700 md:w-96"
        />

        <button
          className="bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-4 rounded-xl text-white hover:scale-105 transition"
        >
          Subscribe
        </button>

      </div>
    </section>
  );
}

export default Newsletter;