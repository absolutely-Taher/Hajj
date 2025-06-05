"use client";

import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { useSelector } from "react-redux";
import Button from "./Button";
import Input from "./Input";

export default function ProfileDetails() {
  const user = useSelector((state) => state.auth.user);

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);
  const [country, setCountry] = useState(user.country);

  function handleCancel() {
    setIsEditing(false);

    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone);
    setAddress(user.address);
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
            disabled={false}
            classes={`font-medium ${
              isEditing ? "" : "px-[0px] py-[0px] border-[0px]"
            }`}
          />

          <Input
            id="email"
            label="البريد الإلكتروني"
            placeholder="البريد الإلكتروني"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={false}
            classes={`font-medium ${
              isEditing ? "" : "px-[0px] py-[0px] border-[0px]"
            }`}
          />

          <Input
            id="phone"
            label="رقم الهاتف"
            placeholder="رقم الهاتف"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            disabled={false}
            classes={`font-medium ${
              isEditing ? "" : "px-[0px] py-[0px] border-[0px]"
            }`}
          />

          {address && (
            <Input
              id="address"
              label="العنوان"
              placeholder="العنوان"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              disabled={false}
              classes={`font-medium ${
                isEditing ? "" : "px-[0px] py-[0px] border-[0px]"
              }`}
            />
          )}

          {/* {country && (
            <Input
              id="countery"
              label="البلد"
              placeholder="البلد"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              disabled={false}
              classes={`font-medium ${
                isEditing ? "" : "px-[0px] py-[0px] border-[0px]"
              }`}
            />
          )} */}
        </div>
      </div>

      <div className="mb-8">
        <div className="flex justify-between items-center pb-3 mb-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-primary">معلومات الحساب</h3>
          {/* <Button onClick={() => setIsEditing((pre) => !pre)}>
            <span>
              <FontAwesomeIcon icon={faPenToSquare} />
            </span>
            <span>Edit</span>
          </Button> */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* <div className="flex flex-col">
            <span className="text-sm text-gray-500">Username</span>
            <span className="font-medium">johnsmith</span>
          </div> */}

          <div className="flex flex-col">
            <label className="text-sm text-gray-500">تاريخ الانضمام</label>
            <span className="font-medium">March 12, 2023</span>
          </div>

          <div className="flex flex-col">
            <label className="text-sm text-gray-500">حالة الحساب</label>
            <span className="font-medium">مفعل</span>
          </div>

          <div className="flex flex-col">
            <label className="text-sm text-gray-500">آخر تعديل</label>
            <span className="font-medium">May 10, 2025</span>
          </div>
        </div>
      </div>
    </div>
  );
}
