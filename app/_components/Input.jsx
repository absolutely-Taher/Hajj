"use client";

import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

function Input({
  value,
  defaultValue,
  onChange,
  type = "text",
  name = "",
  id,
  placeholder = "",
  label,
  min = null,
  max = null,
  required,
  classes,
  containerClasses = "",
  autoComplete = "",
  disabled = false,
  disabledNoStyle = false,

  error = "",
}) {
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className={containerClasses}>
      {label && (
        <label
          htmlFor={id || name}
          className="block mb-1 text-sm text-gray-700"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type={
            type === "password" ? (showConfirm ? "text" : "password") : type
          }
          name={name}
          placeholder={placeholder}
          id={id || name}
          value={value}
          min={min}
          max={max}
          required={required}
          defaultValue={defaultValue}
          onChange={onChange}
          autoComplete={autoComplete}
          disabled={disabled || disabledNoStyle}
          className={`py-2 px-3 rounded-lg border-1 border-gray-300 focus:outline-none focus:border-primary-400 w-full ${
            disabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"
          } ${classes}`}
        />
        {type === "password" && (
          <button
            type="button"
            tabIndex={0}
            className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary-500 focus:outline-none"
            onClick={() => setShowConfirm((v) => !v)}
            aria-label={showConfirm ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
          >
            <FontAwesomeIcon icon={!showConfirm ? faEyeSlash : faEye} />
          </button>
        )}
      </div>
      {error && (
        <p className="text-sm px-3 py-1 bg-red-100 border-r-3 border-r-red-500 text-red-500 ">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
