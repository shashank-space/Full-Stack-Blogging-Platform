function EmptyState({
  title = "Nothing Found",
  description = "There is no data available."
}) {
  return (
    <div className="text-center py-16">

      <h2 className="text-3xl font-bold">
        {title}
      </h2>

      <p className="text-gray-500 mt-3">
        {description}
      </p>

    </div>
  );
}

export default EmptyState;