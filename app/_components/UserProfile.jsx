"use client";

import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import {
  useActionState,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { updateUserInfoAction } from "../_lib/actions/auth-action";
import Button from "./Button";
import Input from "./Input";

export default function UserProfile() {
  const userData = useSelector((state) => state.auth.user);

  // Create a stable user object that only changes when actual data changes
  const user = useMemo(() => userData ?? {}, [userData]);

  const [isClient, setIsClient] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "جاري التحميل ...");
  const [phone, setPhone] = useState(user?.phone || "جاري التحميل ...");
  const [address, setAddress] = useState(user?.address || "جاري التحميل ...");
  const [dateJoined, setDateJoined] = useState("");
  const [dateUpdated, setDateUpdated] = useState("");

  const [formState, formAction, isPending] = useActionState(
    updateUserInfoAction,
    {
      name: name,
      phone: phone,

      error: {},
      message: "",
    }
  );

  const { error, message } = formState;

  // Memoize user data for stable useCallback dependencies
  const memoizedUser = useMemo(
    () => ({
      name: user?.name,
      phone: user?.phone,
      address: user?.address,
      email: user?.email,
      role: user?.role,
      status: user?.status,
      totalBalance: user?.totalBalance ?? 0,
      currentBalance: user?.currentBalance ?? 0,
      createdAt: user?.createdAt,
      updatedAt: user?.updatedAt,
    }),
    [user]
  );

  useEffect(
    function () {
      setIsClient(true);

      setDateJoined(
        format(
          new Date(memoizedUser?.createdAt || Date.now()),
          "dd MMM, yyyy",
          { locale: ar }
        )
      );
      setDateUpdated(
        format(
          new Date(memoizedUser?.updatedAt || Date.now()),
          "dd MMM, yyyy",
          { locale: ar }
        )
      );
    },
    [memoizedUser?.createdAt, memoizedUser?.updatedAt]
  );

  const handleCancel = useCallback(
    function () {
      setIsEditing(false);

      setName(memoizedUser?.name);
      setPhone(memoizedUser?.phone);
      setAddress(memoizedUser?.address);
    },
    [setIsEditing, setPhone, setAddress, memoizedUser]
  );

  function onSubmit(formData) {
    formData.delete("email");

    formData.append("role", memoizedUser?.role?.toLowerCase());

    if (memoizedUser?.status === "pending") {
      toast.warn("لم يتم الموافقة علي الحساب بعد!");
      handleCancel();
    } else formAction(formData);
  }

  useEffect(() => {
    if (message && !Object.keys(error).length) {
      toast.success(message);
    } else if (error && Object.keys(error).length) {
      toast.error(
        error?.phone?.errors?.[0] ||
          error?.address?.errors?.[0] ||
          error?.name?.errors?.[0] ||
          error?.message ||
          "حدث خطأ ما"
      );
    }

    handleCancel();
    formState.message = "";
    formState.error = {};
  }, [message, error, formState, handleCancel]);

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
          <Input
            name="name"
            id="name"
            label="الإسم"
            placeholder="الإسم"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={error?.name?.errors[0]}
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
            label="البريد الإلكتروني"
            placeholder="البريد الإلكتروني"
            value={memoizedUser?.email}
            disabledNoStyle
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
            error={error?.phone?.errors[0]}
            disabled={isPending}
            disabledNoStyle={!isEditing}
            classes={`font-medium ${
              isEditing
                ? ""
                : "px-[0px] py-[0px] border-[0px] cursor-text rounded-none"
            }`}
          />

          {memoizedUser?.role !== "Campaign" &&
            memoizedUser?.role !== "Admin" && (
              <Input
                name="address"
                id="address"
                label="العنوان"
                placeholder="العنوان"
                autoComplete="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                error={error?.address?.errors[0]}
                disabled={isPending}
                disabledNoStyle={!isEditing}
                classes={`font-medium ${
                  isEditing
                    ? ""
                    : "px-[0px] py-[0px] border-[0px] cursor-text rounded-none"
                }`}
              />
            )}
        </div>
      </form>

      <div className="mb-8">
        <div className="flex justify-between items-center pb-3 mb-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-primary">معلومات الحساب</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex flex-col">
            <span className="text-sm text-gray-500">حالة الحساب</span>
            <span
              className={`font-medium py-1 px-2 rounded-full w-fit ${
                isClient
                  ? memoizedUser?.status === "approved"
                    ? "bg-green-100 text-green-600"
                    : memoizedUser?.status === "pending"
                    ? "bg-yellow-100 text-yellow-600"
                    : "bg-red-100 text-red-600"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {isClient
                ? memoizedUser?.status === "approved"
                  ? "مفعل"
                  : memoizedUser?.status === "pending"
                  ? "جاري المعاينة"
                  : "غير مفعل"
                : "جاري التحميل ..."}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-sm text-gray-500">تاريخ الانضمام</span>
            <span className="font-medium">
              {isClient ? dateJoined : "جاري التحميل ..."}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-sm text-gray-500">آخر تعديل</span>
            <span className="font-medium">
              {isClient ? dateUpdated : "جاري التحميل ..."}
            </span>
          </div>

          {memoizedUser?.role !== "Campaign" &&
            memoizedUser?.role !== "Admin" && (
              <>
                <div className="flex flex-col">
                  <span className="text-sm text-gray-500">الرصيد الكلي</span>
                  <span className="font-medium">
                    {isClient
                      ? (memoizedUser?.totalBalance).toFixed(2) + " ر.س"
                      : "جاري التحميل ..."}
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-sm text-gray-500">القيمة المستحقة</span>
                  <span className="font-medium text-green-800 px-2 py-1 rounded-full bg-green-100 w-fit">
                    {isClient
                      ? (memoizedUser?.currentBalance).toFixed(2) + " ر.س"
                      : "جاري التحميل ..."}
                  </span>
                </div>
              </>
            )}
        </div>
      </div>
    </div>
  );
}
