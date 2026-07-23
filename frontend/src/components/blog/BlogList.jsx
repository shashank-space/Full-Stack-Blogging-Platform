import BlogCard from "./BlogCard";

function BlogList({ posts }) {

  if (!posts.length) {
    return (
      <div className="text-center py-10">
        No posts found.
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

      {posts.map((post) => (
        <BlogCard
          key={post._id}
          post={post}
        />
      ))}

    </div>
  );
}

export default BlogList;