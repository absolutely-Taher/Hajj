"use client";

import { faEye, faEyeSlash, faLock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useActionState, useEffect, useReducer, useState } from "react";
import { toast } from "react-toastify";
import { updateUserPasswordAction } from "../_lib/actions/auth-action";
import Button from "./Button";
import Spinner from "./Spinner";

// Form state reducer
const formStateReducer = (state, action) => {
  switch (action.type) {
    case "SET_MESSAGE":
      return { ...state, message: action.payload, error: {} };
    case "SET_ERROR":
      return { ...state, error: action.payload, message: "" };
    case "RESET":
      return { ...state, message: "", error: {} };
    default:
      return state;
  }
};

function UpdateUserPassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmError, setConfirmError] = useState("");

  // useReducer for form state
  const [formState, dispatch] = useReducer(formStateReducer, {
    error: {},
    message: "",
  });

  const [actionState, formAction, isPending] = useActionState(
    updateUserPasswordAction,
    {
      error: {},
      message: "",
    }
  );

  const { error, message } = actionState;

  // Show toast and clear messages
  useEffect(() => {
    if (message) {
      dispatch({ type: "SET_MESSAGE", payload: message });
    }
    if (error && Object.keys(error).length) {
      dispatch({ type: "SET_ERROR", payload: error });
    }
  }, [message, error]);

  useEffect(() => {
    if (formState.error.message) {
      toast.error(
        typeof formState.error.message === "string"
          ? formState.error.message
          : "حدث خطأ ما"
      );
    }
    if (formState.message) {
      toast.success(formState.message);
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
    // Reset local form state
    if (formState.message || formState.error.message) {
      dispatch({ type: "RESET" });
    }
  }, [formState.message, formState.error]);

  function onSubmit(formData) {
    setConfirmError("");

    if (newPassword !== confirmPassword) {
      setConfirmError("كلمة المرور غير متطابقة");
      return;
    }

    formAction(formData);
  }

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-8 text-right">
      <header className="mb-6 flex flex-col items-center gap-2">
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-500 mb-2">
          <FontAwesomeIcon icon={faLock} size="lg" />
        </span>
        <h1 className="text-2xl font-bold text-primary-600">
          تغيير كلمة المرور
        </h1>
        <p className="text-gray-500 text-sm">
          قم بتحديث كلمة المرور الخاصة بك للحفاظ على أمان حسابك.
        </p>
      </header>

      <form
        action={onSubmit}
        className="space-y-6"
        aria-label="نموذج تغيير كلمة المرور"
      >
        <OldPasswordField
          oldPassword={oldPassword}
          setOldPassword={setOldPassword}
          error={formState.error?.oldPassword?.errors?.[0] ?? ""}
        />

        <NewPasswordField
          newPassword={newPassword}
          setNewPassword={setNewPassword}
          error={formState.error?.newPassword?.errors?.[0] ?? ""}
        />

        <ConfirmPasswordField
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
          confirmError={confirmError}
        />

        <div className="pt-2">
          <Button className="w-full" disabled={isPending} aria-busy={isPending}>
            {isPending ? <Spinner size="sm" /> : "تحديث كلمة المرور"}
          </Button>
        </div>
      </form>
    </div>
  );
}

function OldPasswordField({ oldPassword, setOldPassword, error }) {
  const [showOld, setShowOld] = useState(false);

  return (
    <div>
      <label
        htmlFor="oldPassword"
        className="block mb-1 font-medium text-secondary-800"
      >
        كلمة المرور الحالية
      </label>
      <div className="relative">
        <input
          id="oldPassword"
          name="oldPassword"
          type={showOld ? "text" : "password"}
          autoComplete="current-password"
          className={`w-full rounded-lg border px-4 py-2 pr-10 focus:outline-none focus:ring-1 focus:ring-primary-300 transition text-secondary-900 bg-gray-50 ${
            error.oldPassword ? "border-red-400" : "border-gray-300"
          }`}
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          required
          aria-invalid={!!error.oldPassword}
          aria-describedby={error ? "oldPassword-error" : undefined}
        />
        <button
          type="button"
          tabIndex={0}
          className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary-500 focus:outline-none"
          onClick={() => setShowOld((v) => !v)}
          aria-label={showOld ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
        >
          <FontAwesomeIcon icon={!showOld ? faEyeSlash : faEye} />
        </button>
      </div>
      {error && (
        <span
          id="oldPassword-error"
          className="text-xs text-red-500 mt-1 block"
        >
          {error}
        </span>
      )}
    </div>
  );
}

function NewPasswordField({ newPassword, setNewPassword, error }) {
  const [showNew, setShowNew] = useState(false);

  return (
    <div>
      <label
        htmlFor="newPassword"
        className="block mb-1 font-medium text-secondary-800"
      >
        كلمة المرور الجديدة
      </label>
      <div className="relative">
        <input
          id="newPassword"
          name="newPassword"
          type={showNew ? "text" : "password"}
          autoComplete="new-password"
          className={`w-full rounded-lg border px-4 py-2 pr-10 focus:outline-none focus:ring-1 focus:ring-primary-300 transition text-secondary-900 bg-gray-50 ${
            error.newPassword ? "border-red-400" : "border-gray-300"
          }`}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
          // minLength={8}
          aria-invalid={!!error.newPassword}
          aria-describedby={error ? "newPassword-error" : undefined}
        />
        <button
          type="button"
          tabIndex={0}
          className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary-500 focus:outline-none"
          onClick={() => setShowNew((v) => !v)}
          aria-label={showNew ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
        >
          <FontAwesomeIcon icon={!showNew ? faEyeSlash : faEye} />
        </button>
      </div>
      {error && (
        <span
          id="newPassword-error"
          className="text-xs text-red-500 mt-1 block"
        >
          {error}
        </span>
      )}
    </div>
  );
}

function ConfirmPasswordField({
  confirmPassword,
  setConfirmPassword,
  confirmError,
}) {
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div>
      <label
        htmlFor="confirmPassword"
        className="block mb-1 font-medium text-secondary-800"
      >
        تأكيد كلمة المرور الجديدة
      </label>
      <div className="relative">
        <input
          id="confirmPassword"
          name="confirmPassword"
          type={showConfirm ? "text" : "password"}
          autoComplete="new-password"
          className={`w-full rounded-lg border px-4 py-2 pr-10 focus:outline-none focus:ring-1 focus:ring-primary-300 transition text-secondary-900 bg-gray-50 ${
            confirmError ? "border-red-400" : "border-gray-300"
          }`}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          // minLength={8}
          aria-invalid={!!confirmError}
          aria-describedby={confirmError ? "confirmPassword-error" : undefined}
        />
        <button
          type="button"
          tabIndex={0}
          className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary-500 focus:outline-none"
          onClick={() => setShowConfirm((v) => !v)}
          aria-label={showConfirm ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
        >
          <FontAwesomeIcon icon={!showConfirm ? faEyeSlash : faEye} />
        </button>
      </div>
      {confirmError && (
        <span
          id="confirmPassword-error"
          className="text-xs text-red-500 mt-1 block"
        >
          {confirmError}
        </span>
      )}
    </div>
  );
}

export default UpdateUserPassword;
