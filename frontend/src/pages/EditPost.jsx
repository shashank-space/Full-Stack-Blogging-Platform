import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "",
    tags: "",
  });

  const [coverImage, setCoverImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadPost() {
      try {
        const { data } = await api.get(`/posts/${id}`);

        if (!isMounted) return;

        const post = data.post;

        setForm({
          title: post.title || "",
          excerpt: post.excerpt || "",
          content: post.content || "",
          category: post.category || "",
          tags: Array.isArray(post.tags)
            ? post.tags.join(", ")
            : "",
        });
      } catch (error) {
        console.error(error);
        alert("Failed to load post.");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadPost();

    return () => {
      isMounted = false;
    };
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("title", form.title);
      formData.append("excerpt", form.excerpt);
      formData.append("content", form.content);
      formData.append("category", form.category);
      formData.append("tags", form.tags);

      if (coverImage) {
        formData.append("coverImage", coverImage);
      }

      await api.put(`/posts/${id}`, formData);

      navigate(`/post/${id}`);
    } catch (error) {
      console.error(error);
      alert("Failed to update post.");
    }
  }

  if (loading) {
    return (
      <h2 className="text-center text-2xl mt-10">
        Loading...
      </h2>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white shadow rounded-xl p-8">

      <h1 className="text-3xl font-bold mb-6">
        Edit Blog Post
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">

        <input
          type="text"
          placeholder="Title"
          className="w-full border rounded p-3"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Excerpt"
          className="w-full border rounded p-3"
          value={form.excerpt}
          onChange={(e) =>
            setForm({ ...form, excerpt: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Category"
          className="w-full border rounded p-3"
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Tags (comma separated)"
          className="w-full border rounded p-3"
          value={form.tags}
          onChange={(e) =>
            setForm({ ...form, tags: e.target.value })
          }
        />

        <textarea
          rows="10"
          placeholder="Write your blog..."
          className="w-full border rounded p-3"
          value={form.content}
          onChange={(e) =>
            setForm({ ...form, content: e.target.value })
          }
        />

        <input
          type="file"
          onChange={(e) =>
            setCoverImage(e.target.files[0])
          }
        />

        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded"
        >
          Update Post
        </button>

      </form>
    </div>
  );
}

export default EditPost;