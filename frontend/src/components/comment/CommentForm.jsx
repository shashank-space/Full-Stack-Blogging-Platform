import { useState } from "react";

function CommentForm({ onSubmit, placeholder = "Write a comment..." }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    onSubmit(text);

    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">

      <textarea
        rows="3"
        className="w-full border rounded-lg p-3"
        placeholder={placeholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
      >
        Comment
      </button>

    </form>
  );
}

export default CommentForm;