import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!keyword.trim()) return;

    navigate(`/search?q=${encodeURIComponent(keyword)}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-2"
    >
      <input
        type="text"
        placeholder="Search blogs..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        className="border rounded-lg px-4 py-2 w-64"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-5 rounded-lg"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;