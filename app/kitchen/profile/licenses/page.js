"use client";

import {
  faBuilding,
  faCalendarAlt,
  faCheckCircle,
  faDownload,
  faFileAlt,
  faIdCard,
  faInfoCircle,
  faShieldAlt,
  faTimesCircle,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Image from "next/image";

const user = {
  commercialRegister: {
    file: {
      secure_url:
        "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747737533/Igatha/Public/Kitchens/z3ahr1nxilogo9zz8ixi.pdf",
      public_id: "Igatha/Public/Kitchens/z3ahr1nxilogo9zz8ixi",
    },
  },
  workPermit: {
    image: {
      secure_url:
        "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747737537/Igatha/Public/Kitchens/hwrcjfi6ny8xrriv5day.png",
      public_id: "Igatha/Public/Kitchens/hwrcjfi6ny8xrriv5day",
    },
  },
  _id: "682c5bc1d018cafe0a7a36ef",
  name: "Kitchen #0",
  email: "kitchen0@igatha.com",
  phone: "01000000000",
  role: "Kitchen",
  isVerified: true,
  status: "approved",
  address: "مكة-السعودية",
  rating: 0,
  sales: 0,
  totalBalance: 0,
  currentBalance: 0,
  createdAt: "2025-05-20T10:38:57.966Z",
  updatedAt: "2025-06-18T16:52:43.548Z",
};

export default function Page() {
  const getStatusColor = (status) => {
    switch (status) {
      case "active":
      case "approved":
        return "bg-green-100 text-green-800";
      case "expired":
      case "rejected":
        return "bg-red-100 text-red-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "active":
      case "approved":
        return faCheckCircle;
      case "expired":
      case "rejected":
        return faTimesCircle;
      case "pending":
        return faInfoCircle;
      default:
        return faInfoCircle;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "active":
      case "approved":
        return "مفعل";
      case "expired":
      case "rejected":
        return "مرفوض";
      case "pending":
        return "قيد المراجعة";
      default:
        return status;
    }
  };

  return (
    <main className="space-y-6">
      {/* Account Status Section */}
      <section className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-800">حالة الحساب</h1>
          <span
            className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 ${getStatusColor(
              user.status
            )}`}
          >
            <FontAwesomeIcon icon={getStatusIcon(user.status)} />
            {getStatusText(user.status)}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3 mb-2">
            <span className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
              <FontAwesomeIcon
                icon={faShieldAlt}
                className="text-primary-500"
              />
            </span>

            <span>
              <h3 className="font-medium text-gray-800">التحقق</h3>
              <p className="text-sm text-gray-600">
                {user.isVerified ? "حساب موثق" : "حساب غير موثق"}
              </p>
            </span>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3 mb-2">
            <span className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
              <FontAwesomeIcon icon={faBuilding} className="text-primary-500" />
            </span>

            <span>
              <h3 className="font-medium text-gray-800">المطبخ</h3>
              <p className="text-sm text-gray-600">{user.name}</p>
            </span>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3 mb-2">
            <span className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
              <FontAwesomeIcon
                icon={faCalendarAlt}
                className="text-primary-500"
              />
            </span>
            <span>
              <h3 className="font-medium text-gray-800">تاريخ التسجيل</h3>
              <p className="text-sm text-gray-600">
                {format(user.createdAt, "MMM d, yyyy")}
              </p>
            </span>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3 mb-2">
            <span className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
              <FontAwesomeIcon
                icon={faCalendarAlt}
                className="text-primary-500"
              />
            </span>
            <span>
              <h3 className="font-medium text-gray-800">تاريخ التعديل</h3>
              <p className="text-sm text-gray-600">
                {format(user.updatedAt, "MMM d, yyyy")}
              </p>
            </span>
          </div>
        </div>
      </section>

      {/* Documents Section */}
      <section className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">
          الوثائق الرسمية
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Commercial Register */}
          <article className="border border-gray-200 rounded-xl overflow-hidden">
            <div className="bg-gray-50 p-4 border-b border-gray-200 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <FontAwesomeIcon
                  icon={faFileAlt}
                  className="text-primary-500"
                />
              </span>
              <h3 className="font-bold text-gray-800">السجل التجاري</h3>
            </div>

            <div className="p-4">
              {user?.commercialRegister?.file ? (
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-gray-100 mb-4">
                  <iframe
                    src={user.commercialRegister.file.secure_url}
                    className="w-full h-full"
                    title="Commercial Register"
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-gray-100 mb-4">
                  <Image
                    src={user.commercialRegister.image.secure_url}
                    alt="Work Permit"
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              <button className="w-full flex items-center justify-center gap-2 text-primary-400 hover:text-primary-800 transition-colors py-2 border border-primary-200 rounded-lg hover:bg-primary-100">
                <FontAwesomeIcon icon={faDownload} />
                <span>تحميل النسخة</span>
              </button>
            </div>
          </article>

          {/* Work Permit */}
          <article className="border border-gray-200 rounded-xl overflow-hidden">
            <div className="bg-gray-50 p-4 border-b border-gray-200 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <FontAwesomeIcon icon={faIdCard} className="text-primary-500" />
              </span>
              <h3 className="font-bold text-gray-800">تصريح العمل</h3>
            </div>

            <div className="p-4">
              {user?.workPermit?.file ? (
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-gray-100 mb-4">
                  <iframe
                    src={user.workPermit.file.secure_url}
                    className="w-full h-full"
                    title="Commercial Register"
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-gray-100 mb-4">
                  <Image
                    src={user.workPermit.image.secure_url}
                    alt="Work Permit"
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              <button className="w-full flex items-center justify-center gap-2 text-primary-400 hover:text-primary-800 transition-colors py-2 border border-primary-200 rounded-lg hover:bg-primary-100">
                <FontAwesomeIcon icon={faDownload} />
                <span>تحميل النسخة</span>
              </button>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
