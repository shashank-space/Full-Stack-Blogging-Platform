import { useState } from "react";

function BlogForm({
  initialValues,
  onSubmit,
  buttonText = "Submit",
}) {
  const [form, setForm] = useState(
    initialValues || {
      title: "",
      excerpt: "",
      content: "",
      category: "",
      tags: "",
    }
  );

  const [coverImage, setCoverImage] = useState(null);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, value);
    });

    if (coverImage) {
      formData.append("coverImage", coverImage);
    }

    onSubmit(formData);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >

      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="excerpt"
        value={form.excerpt}
        onChange={handleChange}
        placeholder="Excerpt"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="category"
        value={form.category}
        onChange={handleChange}
        placeholder="Category"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="tags"
        value={form.tags}
        onChange={handleChange}
        placeholder="Tags"
        className="w-full border rounded-lg p-3"
      />

      <textarea
        rows="10"
        name="content"
        value={form.content}
        onChange={handleChange}
        placeholder="Write your blog..."
        className="w-full border rounded-lg p-3"
      />

      <input
        type="file"
        onChange={(e) =>
          setCoverImage(e.target.files[0])
        }
      />

      <button
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
      >
        {buttonText}
      </button>

    </form>
  );
}

export default BlogForm;