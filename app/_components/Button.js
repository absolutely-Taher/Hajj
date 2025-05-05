function Button({
  onClick = () => {},
  classes = "",
  disabled = false,
  children,
}) {
  return (
    <button
      // onClick={onClick}
      disabled={disabled}
      className={`bg-primary-400 text-white py-2 px-4 rounded-lg flex justify-center items-center gap-2 cursor-pointer hover:bg-primary-500 ${classes}`}
    >
      {children}
    </button>
  );
}

export default Button;
