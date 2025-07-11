"use client";

import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Button from "./Button";
import Input from "./Input";

export default function CampaignProfile() {
  const user = useSelector((state) => state.auth.user);

  const [isClient, setIsClient] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name || "جاري التحميل ...");
  const [email, setEmail] = useState(user.email || "جاري التحميل ...");
  const [phone, setPhone] = useState(user.phone || "جاري التحميل ...");
  const [country, setCountry] = useState(user.country || "جاري التحميل ...");
  const [dateJoined, setDateJoined] = useState("");
  const [dateUpdated, setDateUpdated] = useState("");

  useEffect(
    function () {
      setIsClient(true);

      setDateJoined(
        format(new Date(user.createdAt), "dd MMM, yyyy", { locale: ar })
      );
      setDateUpdated(
        format(new Date(user.updatedAt), "dd MMM, yyyy", { locale: ar })
      );
    },
    [user]
  );

  function handleCancel() {
    setIsEditing(false);

    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone);
    setCountry(user.country);
  }

  function handleEditSave() {
    setIsEditing((pre) => !pre);

    if (!isEditing) return;
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex-2/3">
      <div className="mb-8">
        <div className="flex justify-between items-center pb-3 mb-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-primary">
            المعلومات الشخصية
          </h3>

          <div className="flex gap-3">
            {isEditing && (
              <Button type="danger" onClick={handleCancel}>
                <span>
                  <FontAwesomeIcon icon={faPenToSquare} />
                </span>
                <span>إلغاء</span>
              </Button>
            )}

            <Button onClick={handleEditSave}>
              <span>
                <FontAwesomeIcon icon={faPenToSquare} />
              </span>
              <span>{isEditing ? "حفظ" : "تعديل"}</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Input
            id="name"
            label="الإسم"
            placeholder="الإسم"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabledNoStyle={!isEditing}
            classes={`font-medium ${
              isEditing ? "" : "px-[0px] py-[0px] border-[0px] cursor-text"
            }`}
          />

          <Input
            id="email"
            label="البريد الإلكتروني"
            placeholder="البريد الإلكتروني"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabledNoStyle={!isEditing}
            classes={`font-medium ${
              isEditing ? "" : "px-[0px] py-[0px] border-[0px] cursor-text"
            }`}
          />

          <Input
            id="phone"
            label="رقم الهاتف"
            placeholder="رقم الهاتف"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            disabledNoStyle={!isEditing}
            classes={`font-medium ${
              isEditing ? "" : "px-[0px] py-[0px] border-[0px] cursor-text"
            }`}
          />

          <Input
            id="country"
            label="البلد"
            placeholder="البلد"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            disabledNoStyle={!isEditing}
            classes={`font-medium ${
              isEditing ? "" : "px-[0px] py-[0px] border-[0px] cursor-text"
            }`}
          />
        </div>
      </div>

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
            <span className="font-medium">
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
