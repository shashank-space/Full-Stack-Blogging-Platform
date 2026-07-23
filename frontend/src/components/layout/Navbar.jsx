import { Link, NavLink } from "react-router-dom";
import {
  FaHome,
  FaPlusCircle,
  FaUserCircle,
  FaChartBar,
  FaSignOutAlt,
} from "react-icons/fa";

import useAuth from "../../hooks/useAuth";
import SearchBar from "../common/SearchBar";

function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();

  const active =
    "text-violet-300 font-semibold border-b-2 border-violet-500 pb-1";

  const normal =
    "text-slate-300 hover:text-violet-300 transition duration-300";

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto h-20 px-8 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-violet-400 to-fuchsia-500 bg-clip-text text-transparent"
        >
          BlogHub
        </Link>

        {/* Search */}
        <div className="hidden lg:block w-96">
          <SearchBar />
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-8">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? active : normal
            }
          >
            <div className="flex items-center gap-2">
              <FaHome />
              Home
            </div>
          </NavLink>

          {isAuthenticated && (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  isActive ? active : normal
                }
              >
                <div className="flex items-center gap-2">
                  <FaChartBar />
                  Dashboard
                </div>
              </NavLink>

              <NavLink
                to="/create"
                className={({ isActive }) =>
                  isActive ? active : normal
                }
              >
                <div className="flex items-center gap-2">
                  <FaPlusCircle />
                  Write
                </div>
              </NavLink>

              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  isActive ? active : normal
                }
              >
                <div className="flex items-center gap-3">

                  {user?.avatar?.url ? (
                    <img
                      src={user.avatar.url}
                      alt="avatar"
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-violet-500"
                    />
                  ) : (
                    <FaUserCircle className="text-3xl text-violet-400" />
                  )}

                  <span>{user?.username}</span>

                </div>
              </NavLink>

              <button
                onClick={logout}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-pink-600 px-5 py-2 text-white shadow-lg transition hover:scale-105 hover:shadow-red-500/30"
              >
                <FaSignOutAlt />
                Logout
              </button>
            </>
          )}

          {!isAuthenticated && (
            <>
              <Link
                to="/login"
                className="text-slate-300 hover:text-violet-300 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-5 py-2 text-white shadow-lg transition hover:scale-105 hover:shadow-violet-500/40"
              >
                Register
              </Link>
            </>
          )}

        </nav>

      </div>
    </header>
  );
}

export default Navbar;