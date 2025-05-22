function Input({
  value,
  onChange,
  type = "text",
  name = "",
  id,
  placeholder = "",
  label,
  classes,
  disabled = false,
  error = "",
}) {
  return (
    <div>
      {label && (
        <label htmlFor={id || name} className="mb-1 text-sm text-gray-700">
          {label}
        </label>
      )}
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        id={id || name}
        value={value}
        onChange={onChange}
        className={`py-2 px-3 rounded-lg border-1 border-gray-300 focus:outline-none focus:border-primary-400 ${
          disabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"
        } ${classes}`}
      />
      {error && (
        <div className="mt-1 py-2 pr-2 border-3 border-red-500 rounded-lg">
          {error}
        </div>
      )}
    </div>
  );
}

export default Input;
