function Input({
  value,
  onChange,
  type = "text",
  name = "",
  id,
  placeholder = "",
  label,
  classes,
}) {
  return (
    <div>
      <label htmlFor={id || name} className="mb-1 text-sm text-gray-700">
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        id={id || name}
        className={`py-2 px-3 bg-white rounded-lg focus:outline-1 ${classes}`}
      />
    </div>
  );
}

export default Input;
