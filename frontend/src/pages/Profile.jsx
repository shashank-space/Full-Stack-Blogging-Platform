import { useState } from "react";
import { FaCamera, FaSave } from "react-icons/fa";
import api from "../services/api";
import useAuth from "../hooks/useAuth";

const BASE_URL = "http://localhost:5000";

function Profile() {
  const { user } = useAuth();

  const [username, setUsername] = useState(user?.username || "");
  const [bio, setBio] = useState(user?.bio || "");

  const [avatar, setAvatar] = useState(
    user?.avatar
      ? `${BASE_URL}${user.avatar}`
      : "https://i.pravatar.cc/300"
  );

  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      const res = await api.put(
        "/users/profile",
        {
          username,
          bio,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      alert(res.data.message || "Profile updated successfully");
    } catch (error) {
      console.log(error.response?.data || error);

      alert(
        error.response?.data?.message ||
          "Profile update failed"
      );
    }
  };

  const uploadAvatar = async (e) => {
    try {
      const file = e.target.files[0];

      if (!file) return;

      const formData = new FormData();
      formData.append("avatar", file);

      const res = await api.put(
        "/users/avatar",
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data.avatar) {
        setAvatar(`${BASE_URL}${res.data.avatar}`);
      }

      alert(res.data.message);
    } catch (error) {
      console.log(error.response?.data || error);

      alert(
        error.response?.data?.message ||
          "Avatar upload failed"
      );
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-10">
      <div className="bg-slate-900 rounded-3xl p-10">

        <div className="relative w-40 h-40 mx-auto">

          <img
            src={avatar}
            alt="avatar"
            className="w-full h-full rounded-full object-cover border-4 border-violet-500"
          />

          <label className="absolute bottom-2 right-2 bg-violet-600 p-3 rounded-full cursor-pointer hover:bg-violet-700">

            <FaCamera className="text-white" />

            <input
              type="file"
              hidden
              accept="image/*"
              onChange={uploadAvatar}
            />

          </label>

        </div>

        <form
          onSubmit={updateProfile}
          className="mt-10 space-y-6"
        >

          <input
            type="text"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            placeholder="Username"
            className="w-full bg-slate-800 text-white p-4 rounded-xl outline-none"
          />

          <textarea
            rows={5}
            value={bio}
            onChange={(e) =>
              setBio(e.target.value)
            }
            placeholder="Write your bio..."
            className="w-full bg-slate-800 text-white p-4 rounded-xl outline-none"
          />

          <button
            type="submit"
            className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-xl flex items-center gap-2"
          >
            <FaSave />
            Save Changes
          </button>

        </form>

      </div>
    </div>
  );
}

export default Profile;