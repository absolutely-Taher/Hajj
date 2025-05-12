"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import Input from "./Input";
import Button from "./Button";
import { useState } from "react";

export default function ProfileRightSide({ user }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("فهد سريع");
  const [email, setEmail] = useState("fahad@gmail.com");
  const [phone, setPhone] = useState("0599999999");
  const [dateOfBirth, setDateOfBirth] = useState("2000-01-01");

  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex-2/3">
      <div className="mb-8">
        <div className="flex justify-between items-center pb-3 mb-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-primary">
            المعلومات الشخصية
          </h3>
          <Button onClick={() => setIsEditing((pre) => !pre)}>
            <span>
              <FontAwesomeIcon icon={faPenToSquare} />
            </span>
            <span>Edit</span>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label htmlFor="name" className="text-sm text-gray-500">
              الإسم الكامل
            </label>
            <Input
              id="name"
              placeholder="الإسم"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={false}
              classes={`font-medium ${
                isEditing ? "" : "px-[0px] py-[0px] border-[0px]"
              }`}
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="email" className="text-sm text-gray-500">
              البريد الإلكتروني
            </label>
            <Input
              id="email"
              placeholder="البريد الإلكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={false}
              classes={`font-medium ${
                isEditing ? "" : "px-[0px] py-[0px] border-[0px]"
              }`}
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="phone" className="text-sm text-gray-500">
              رقم الهاتف
            </label>
            <Input
              id="phone"
              placeholder="رقم الهاتف"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={false}
              classes={`font-medium ${
                isEditing ? "" : "px-[0px] py-[0px] border-[0px]"
              }`}
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="dateOfBirth" className="text-sm text-gray-500">
              تاريخ الميلاد
            </label>
            <Input
              id="dateOfBirth"
              placeholder="تاريخ الميلاد"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              disabled={false}
              classes={`font-medium ${
                isEditing ? "" : "px-[0px] py-[0px] border-[0px]"
              }`}
            />
          </div>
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

      {/* <div className="mb-8">
        <div className="flex justify-between items-center pb-3 mb-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-primary">
            Address Information
          </h3>
          <Button onClick={() => setIsEditing((pre) => !pre)}>
            <span>
              <FontAwesomeIcon icon={faPenToSquare} />
            </span>
            <span>Edit</span>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col md:col-span-2">
            <span className="text-sm text-gray-500">Street Address</span>
            <span className="font-medium">123 Main Street, Apt 4B</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-gray-500">City</span>
            <span className="font-medium">New York</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-gray-500">State/Province</span>
            <span className="font-medium">NY</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-gray-500">Postal Code</span>
            <span className="font-medium">10001</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-gray-500">Country</span>
            <span className="font-medium">United States</span>
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center pb-3 mb-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-primary">Preferences</h3>
          <button className="bg-primary text-white px-4 py-2 rounded flex items-center gap-1 text-sm hover:bg-primary/90 transition duration-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
            </svg>
            Edit
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <span className="text-sm text-gray-500">Language</span>
            <span className="font-medium">English</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-gray-500">Time Zone</span>
            <span className="font-medium">Eastern Time (ET)</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-gray-500">Email Notifications</span>
            <span className="font-medium">Enabled</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-gray-500">
              Two-Factor Authentication
            </span>
            <span className="font-medium">Enabled</span>
          </div>
        </div>
      </div> */}
    </div>
  );
}
