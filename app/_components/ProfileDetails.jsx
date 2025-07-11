"use client";

import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import {
  useActionState,
  useCallback,
  useEffect,
  useReducer,
  useState,
} from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { updateUserInfoAction } from "../_lib/actions/auth-action";
import Button from "./Button";
import Input from "./Input";

// Form state reducer
const formStateReducer = (state, action) => {
  switch (action?.type) {
    case "SET_MESSAGE":
      return { ...state, message: action?.payload, error: {} };
    case "SET_ERROR":
      return { ...state, error: action?.payload, message: "" };
    case "RESET":
      return { ...state, message: "", error: {} };
    default:
      return state;
  }
};

export default function ProfileDetails() {
  const user = useSelector((state) => state.auth.user);

  const [isClient, setIsClient] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "جاري التحميل ...");
  const [phone, setPhone] = useState(user?.phone || "جاري التحميل ...");
  const [dateJoined, setDateJoined] = useState("");
  const [dateUpdated, setDateUpdated] = useState("");

  // useReducer for form state
  const [formState, dispatch] = useReducer(formStateReducer, {
    message: "",
    error: {},
  });

  const [actionState, formAction, isPending] = useActionState(
    updateUserInfoAction,
    {
      name: name,
      phone: phone,
      error: {},
      message: "",
    }
  );

  const { error, message } = actionState;

  const handleCancel = useCallback(
    function () {
      setIsEditing(false);
      setName(user?.name);
      setPhone(user?.phone);
    },
    [user]
  );

  function onSubmit(formData) {
    formData.delete("email");
    formData.append("role", user?.role);
    if (user?.status === "pending") {
      toast.warn("لم يتم الموافقة علي الحساب بعد!");
      handleCancel();
    } else if (user?.status === "rejected") {
      toast.error("تم رفض الموافقة علي الحساب!");
      handleCancel();
    } else formAction(formData);
    setIsEditing(false);
  }

  useEffect(
    function () {
      setIsClient(true);
      setDateJoined(
        format(new Date(user?.createdAt || Date.now()), "dd MMM, yyyy", {
          locale: ar,
        })
      );
      setDateUpdated(
        format(new Date(user?.updatedAt || Date.now()), "dd MMM, yyyy", {
          locale: ar,
        })
      );
    },
    [user?.createdAt, user?.updatedAt]
  );

  // Update local form state from action state
  useEffect(() => {
    if (message) {
      dispatch({ type: "SET_MESSAGE", payload: message });
    }
    if (error && Object.keys(error).length) {
      dispatch({ type: "SET_ERROR", payload: error });
    }
  }, [message, error]);

  useEffect(() => {
    if (formState.message && !Object.keys(formState.error).length) {
      toast.success(formState.message);
    } else if (formState.error && Object.keys(formState.error).length) {
      handleCancel();
      toast.error(
        formState.error.message
          ? formState.error.message
          : formState.error.name?.errors?.[0]
          ? formState.error.name?.errors?.[0]
          : formState.error.phone?.errors?.[0]
      );
    }
    // Reset local form state
    if (
      formState.message ||
      (formState.error && Object.keys(formState.error).length)
    ) {
      dispatch({ type: "RESET" });
    }
  }, [formState.message, formState.error, handleCancel]);

  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex-2/3">
      <form action={onSubmit} className="mb-8">
        <div className="flex justify-between items-center pb-3 mb-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-primary">
            المعلومات الشخصية
          </h3>

          <div className="flex gap-3">
            {isEditing && (
              <Button
                disabled={isPending}
                buttonType="button"
                type="danger"
                onClick={handleCancel}
              >
                <span>
                  <FontAwesomeIcon icon={faPenToSquare} />
                </span>
                <span>إلغاء</span>
              </Button>
            )}

            {!isEditing && (
              <Button
                disabled={isPending}
                buttonType="button"
                onClick={() => setIsEditing((pre) => !pre)}
              >
                <span>
                  <FontAwesomeIcon icon={faPenToSquare} />
                </span>
                <span>تعديل</span>
              </Button>
            )}

            {isEditing && (
              <Button
                disabled={isPending}
                // buttonType={!isEditing ? "submit" : "button"}
                // onClick={() => setIsEditing((pre) => !pre)}
              >
                <span>
                  <FontAwesomeIcon icon={faPenToSquare} />
                </span>
                <span>حفظ</span>
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Input
            name="name"
            id="name"
            label="الإسم"
            placeholder="الإسم"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={formState.error?.name?.errors[0]}
            disabled={isPending}
            disabledNoStyle={!isEditing}
            classes={`font-medium ${
              isEditing
                ? ""
                : "px-[0px] py-[0px] border-[0px] cursor-text rounded-none"
            }`}
          />

          <Input
            name="email"
            id="email"
            autoComplete="email"
            disabled={isPending}
            label="البريد الإلكتروني"
            placeholder="البريد الإلكتروني"
            value={user?.email || "جاري التحميل ..."}
            disabledNoStyle={!isEditing}
            classes={`font-medium px-[0px] py-[0px] border-[0px] cursor-text rounded-none`}
          />

          <Input
            name="phone"
            id="phone"
            label="رقم الهاتف"
            placeholder="رقم الهاتف"
            autoComplete="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            error={formState.error?.phone?.errors[0]}
            disabled={isPending}
            disabledNoStyle={!isEditing}
            classes={`font-medium ${
              isEditing
                ? ""
                : "px-[0px] py-[0px] border-[0px] cursor-text rounded-none"
            }`}
          />
        </div>
      </form>

      <div className="mb-8">
        <div className="flex justify-between items-center pb-3 mb-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-primary">معلومات الحساب</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <span className="text-sm text-gray-500">تاريخ الانضمام</span>
            <span className="font-medium">
              {isClient ? dateJoined : "جاري التحميل ..."}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-sm text-gray-500">حالة الحساب</span>
            <span
              className={`font-medium py-1 px-2 w-fit rounded-full ${
                isClient
                  ? user?.status === "approved"
                    ? "bg-green-100 text-green-600"
                    : user?.status === "pending"
                    ? "bg-gray-100 text-gray-600"
                    : "bg-red-100 text-red-600"
                  : "جاري التحميل ..."
              }`}
            >
              {isClient
                ? user?.status === "approved"
                  ? "مفعل"
                  : user?.status === "pending"
                  ? "جاري المعاينة"
                  : "غير مفعل"
                : "جاري التحميل ..."}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-sm text-gray-500">آخر تعديل</span>
            <span className="font-medium">
              {isClient ? dateUpdated : "جاري التحميل ..."}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
