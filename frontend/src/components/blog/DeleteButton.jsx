import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function DeleteButton({ id }) {

  const navigate = useNavigate();

  async function handleDelete() {

    if (!window.confirm("Delete this post?")) return;

    try {

      await api.delete(`/posts/${id}`);

      navigate("/");

    } catch (error) {

      console.error(error);

    }

  }

  return (

    <button
      onClick={handleDelete}
      className="bg-red-600 text-white px-4 py-2 rounded"
    >
      Delete
    </button>

  );

}

export default DeleteButton;