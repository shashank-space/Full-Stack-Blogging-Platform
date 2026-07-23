function TextArea({
  label,
  name,
  value,
  onChange,
  rows = 6,
  placeholder,
}) {
  return (
    <div className="space-y-2">

      {label && (
        <label className="font-medium">
          {label}
        </label>
      )}

      <textarea
        rows={rows}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
      />

    </div>
  );
}

export default TextArea;