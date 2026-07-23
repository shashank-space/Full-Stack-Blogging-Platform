import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="text-center py-20">

      <h1 className="text-7xl font-bold">
        404
      </h1>

      <p className="text-2xl my-6">
        Page Not Found
      </p>

      <Link
        to="/"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Go Home
      </Link>

    </div>
  );
}

export default NotFound;