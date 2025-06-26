"use client";

import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { useActionState, useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { updateUserInfoAction } from "../_lib/actions/auth-action";
import Button from "./Button";
import Input from "./Input";

export default function UserProfile() {
  const user = useSelector((state) => state.auth.user);

  const [isClient, setIsClient] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name || "جاري التحميل ...");
  const [pilgrimsCount, setPilgrimsCount] = useState(
    user.pilgrimsCount || "جاري التحميل ..."
  );
  const [phone, setPhone] = useState(user.phone || "جاري التحميل ...");
  const [address, setAddress] = useState(user.address || "جاري التحميل ...");
  const [country, setCountry] = useState(user.country || "جاري التحميل ...");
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

  useEffect(
    function () {
      setIsClient(true);

      setDateJoined(
        format(new Date(user.createdAt || Date.now()), "MMM d, yyyy")
      );
      setDateUpdated(
        format(new Date(user.updatedAt || Date.now()), "MMM d, yyyy")
      );
    },
    [user.createdAt, user.updatedAt]
  );

  const handleCancel = useCallback(
    function () {
      setIsEditing(false);

      setName(user.name);
      setPhone(user.phone);
      if (user.role === "Campaign") setAddress(user.address);
      else setPilgrimsCount();
    },
    [setIsEditing, setPhone, setAddress, user]
  );

  function onSubmit(formData) {
    formData.delete("email");

    formData.append("role", user.role.toLowerCase());
    if (user.role === "Campaign") {
      formData.append("pilgrimsCount", pilgrimsCount);
      formData.append("country", country);
    } else formData.append("address", address);

    if (user.status === "pending") {
      toast.warn("لم يتم الموافقة علي الحساب بعد!");
      handleCancel();
    } else formAction(formData);
  }

  useEffect(() => {
    if (message && !Object.keys(error).length) {
      toast.success(message);
    } else if (error && Object.keys(error).length) {
      toast.error(
        typeof error.message === "string" ? error.message : "حدث خطأ ما"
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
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

          {user.role === "Campaign" && (
            <Input
              name="pilgrimsCount"
              id="pilgrimsCount"
              type="number"
              min={10}
              label="عدد الحجاج/المعتمرين"
              placeholder="عدد الحجاج/المعتمرين"
              autoComplete="pilgrimsCount"
              value={pilgrimsCount}
              onChange={(e) => setPilgrimsCount(e.target.value)}
              error={error?.pilgrimsCount?.errors[0]}
              disabled={isPending}
              disabledNoStyle={!isEditing}
              classes={`font-medium ${
                isEditing
                  ? ""
                  : "px-[0px] py-[0px] border-[0px] cursor-text rounded-none"
              }`}
            />
          )}

          {user.role === "Campaign" && (
            <Input
              name="country"
              id="country"
              label="البلد"
              placeholder="البلد"
              autoComplete="country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              error={error?.country?.errors[0]}
              disabled={isPending}
              disabledNoStyle={!isEditing}
              classes={`font-medium ${
                isEditing
                  ? ""
                  : "px-[0px] py-[0px] border-[0px] cursor-text rounded-none"
              }`}
            />
          )}
          {/* <CountryDropdownMenu
              disabled={!isEditing}
              country={country}
              setCountry={setCountry}
            /> */}

          <Input
            name="email"
            id="email"
            autoComplete="email"
            disabled={isPending}
            label="البريد الإلكتروني"
            placeholder="البريد الإلكتروني"
            value={user.email}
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
            error={error?.phone?.errors[0]}
            disabled={isPending}
            disabledNoStyle={!isEditing}
            classes={`font-medium ${
              isEditing
                ? ""
                : "px-[0px] py-[0px] border-[0px] cursor-text rounded-none"
            }`}
          />

          {user.role !== "Campaign" && (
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
              className={`font-medium py-1 px-2 rounded-full w-fit ${
                user.status === "approved"
                  ? "bg-green-100 text-green-600"
                  : user.status === "pending"
                  ? "bg-yellow-100 text-yellow-600"
                  : "bg-red-100 text-red-600"
              }`}
            >
              {isClient
                ? user.status === "approved"
                  ? "مفعل"
                  : user.status === "pending"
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
