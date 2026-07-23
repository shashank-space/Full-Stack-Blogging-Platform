function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-800 py-10">

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-violet-400 to-fuchsia-500 bg-clip-text text-transparent">
            BlogHub
          </h2>

          <p className="mt-3 text-slate-400">
            Share your ideas with the world.
          </p>
        </div>

        <div className="flex gap-8 text-slate-400 mt-6 md:mt-0">

          <a href="#">About</a>

          <a href="#">Contact</a>

          <a href="#">Privacy</a>

          <a href="#">Terms</a>

        </div>

      </div>

      <p className="text-center text-slate-500 mt-8">
        © 2026 BlogHub. All rights reserved.
      </p>

    </footer>
  );
}

export default Footer;