function Input({
  value,
  defaultValue,
  onChange,
  type = "text",
  name = "",
  id,
  placeholder = "",
  label,
  required,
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
        required={required}
        defaultValue={defaultValue}
        onChange={onChange}
        className={`py-2 px-3 rounded-lg border-1 border-gray-300 focus:outline-none focus:border-primary-400 ${
          disabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"
        } ${classes}`}
      />
      {error && (
        <p className="text-sm px-3 py-1 bg-red-100 border-r-3 border-r-red-500 text-red-500 ">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
