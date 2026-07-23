import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import useAuth from "../hooks/useAuth";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);

      await register(form);

      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-5 py-10">

      <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl p-8">

        <div className="text-center mb-8">

          <h1 className="text-4xl font-extrabold text-gray-900">
            Create Account
          </h1>

          <p className="text-gray-500 mt-2">
            Join BlogHub and start sharing your ideas.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Username */}

          <div className="relative">

            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Username"
              required
              value={form.username}
              onChange={(e) =>
                setForm({
                  ...form,
                  username: e.target.value,
                })
              }
              className="w-full rounded-xl border border-gray-300 py-3 pl-12 pr-4 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-gray-900"
            />

          </div>

          {/* Email */}

          <div className="relative">

            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="email"
              placeholder="Email Address"
              required
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              className="w-full rounded-xl border border-gray-300 py-3 pl-12 pr-4 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-gray-900"
            />

          </div>

          {/* Password */}

          <div className="relative">

            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="password"
              placeholder="Password"
              required
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
              className="w-full rounded-xl border border-gray-300 py-3 pl-12 pr-4 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-gray-900"
            />

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02] hover:shadow-purple-400 disabled:opacity-70"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>

        </form>

        <div className="my-8 flex items-center">

          <div className="flex-1 border-t"></div>

          <span className="mx-4 text-sm text-gray-400">
            OR
          </span>

          <div className="flex-1 border-t"></div>

        </div>

        <p className="text-center text-gray-600">

          Already have an account?{" "}

          <Link
            to="/login"
            className="font-semibold text-indigo-600 hover:text-purple-600"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Register;