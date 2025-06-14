"use client";

function Button({
  onClick = () => {},
  onSubmit = null,
  classes = "",
  type = "regular",
  buttonType = null,
  size = "md",
  rounded = "md",
  disabled = false,
  children,
}) {
  const theme = {
    regular: `bg-primary-400 hover:bg-primary-500 text-white`,
    regular_border: `bg-transparent hover:bg-primary-400 text-primary-500 hover:text-white border border-primary-400`,
    secondary: `bg-gray-100 hover:bg-gray-200 text-gray-900`,
    secondary_border: `bg-transparent hover:bg-gray-200 text-gray-700 hover:text-black border border-gray-300`,
    danger: `bg-red-500 hover:bg-red-700 text-white`,
    danger_border: `bg-transparent hover:bg-red-600 text-red-500 hover:text-white border border-red-500`,
    warning: `bg-yellow-500 hover:bg-yellow-600 text-white`,
    warning_border: `bg-transparent hover:bg-yellow-600 text-yellow-500 hover:text-white border border-yellow-500`,
    gray: `bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200`,
    gray_border: `bg-transparent hover:bg-gray-200 text-gray-700 hover:text-white border border-gray-700`,
    blue: `bg-blue-500 text-white rounded-lg hover:bg-blue-700`,
    blue_border: `bg-transparent hover:bg-blue-500 text-blue-700 hover:text-white border border-blue-700`,
    disabled: `bg-gray-400 text-black`,
    custom: ``,
  };

  const _rounded = {
    md: "rounded-md",
    full: "rounded-full",
    custom: "",
  };

  const _size = {
    sm: "py-1 px-2 text-sm",
    md: "py-1 px-2 md:py-2 md:px-4",
    lg: "py-2 px-4 md:py-3 md:px-6",
    custom: "",
  };

  return (
    <button
      onClick={onClick}
      onSubmit={onSubmit}
      disabled={disabled}
      type={buttonType}
      className={`${theme[disabled ? "disabled" : type]} ${_size[size]} ${
        _rounded[rounded]
      } flex justify-center items-center gap-2 ${
        disabled ? "cursor-not-allowed" : "cursor-pointer"
      } transition duration-100 ${classes}`}
    >
      {children}
    </button>
  );
}

export default Button;
