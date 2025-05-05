function Input({ value, onChange, type = "text", name = "", id, classes }) {
  return (
    <input
      type={type}
      name={name}
      id={id || name}
      className={`py-2 px-3 bg-white rounded-lg focus:outline-1 ${classes}`}
    />
  );
}

export default Input;
