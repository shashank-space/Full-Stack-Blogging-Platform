import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import BlogList from "../components/blog/BlogList";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";

function Search() {

  const [searchParams] = useSearchParams();

  const keyword = searchParams.get("q");

  const [posts, setPosts] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function searchPosts() {

      try {

        const { data } = await api.get(`/posts/search?q=${keyword}`);

        setPosts(data.posts);

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }

    }

    searchPosts();

  }, [keyword]);

  if (loading) {

    return <Loader text="Searching..." />;

  }

  return (

    <div className="max-w-6xl mx-auto">

      <h1 className="text-3xl font-bold mb-8">

        Search Results

      </h1>

      {posts.length === 0 ? (

        <EmptyState
          title="No Results"
          description="Try another keyword."
        />

      ) : (

        <BlogList posts={posts} />

      )}

    </div>

  );

}

export default Search;