"use client";

import {
  faCalendarAlt,
  faCheck,
  faDownload,
  faFileAlt,
  faInfoCircle,
  faWarning,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

export default function Page() {
  const [licenses, setLicenses] = useState([
    {
      id: "LIC-2023-001",
      name: "تصريح حملة عمرة",
      issueDate: "2023-05-15",
      expiryDate: "2024-05-14",
      status: "active",
      type: "عمرة",
      authority: "وزارة الحج والعمرة",
    },
    {
      id: "LIC-2023-002",
      name: "رخصة نقل الحجاج",
      issueDate: "2023-06-10",
      expiryDate: "2024-06-09",
      status: "active",
      type: "نقل",
      authority: "وزارة النقل",
    },
    {
      id: "LIC-2022-045",
      name: "تصريح حملة حج",
      issueDate: "2022-03-20",
      expiryDate: "2023-03-19",
      status: "expired",
      type: "حج",
      authority: "وزارة الحج والعمرة",
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "expired":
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
        return faCheck;
      case "expired":
        return faWarning;
      case "pending":
        return faInfoCircle;
      default:
        return faInfoCircle;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "active":
        return "سارية";
      case "expired":
        return "منتهية";
      case "pending":
        return "قيد المراجعة";
      default:
        return status;
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="mb-6">
          <h1 className="text-xl font-bold text-gray-800">رخص المحملة</h1>
          {/* <button className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition-all flex items-center gap-2">
          <FontAwesomeIcon icon={faFileAlt} />
          <span>طلب رخصة جديدة</span>
        </button> */}
        </div>

        {licenses.length === 0 ? (
          <div className="text-center py-12">
            <FontAwesomeIcon
              icon={faFileAlt}
              className="text-gray-400 text-4xl mb-3"
            />
            <p className="text-gray-500">لا توجد رخص مسجلة حالياً</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {licenses.map((license) => (
              <div
                key={license.id}
                className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="bg-gray-50 p-4 border-b border-gray-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-800">
                        {license.name}
                      </h3>
                      <p className="text-sm text-gray-500">{license.id}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${getStatusColor(
                        license.status
                      )}`}
                    >
                      <FontAwesomeIcon icon={getStatusIcon(license.status)} />
                      {getStatusText(license.status)}
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <div className="grid grid-cols-2 gap-y-3 text-sm">
                    <div className="text-gray-500">النوع</div>
                    <div className="font-medium text-gray-800">
                      {license.type}
                    </div>

                    <div className="text-gray-500">الجهة المصدرة</div>
                    <div className="font-medium text-gray-800">
                      {license.authority}
                    </div>

                    <div className="text-gray-500 flex items-center gap-1">
                      <FontAwesomeIcon
                        icon={faCalendarAlt}
                        className="text-gray-400"
                      />
                      تاريخ الإصدار
                    </div>
                    <div className="font-medium text-gray-800">
                      {license.issueDate}
                    </div>

                    <div className="text-gray-500 flex items-center gap-1">
                      <FontAwesomeIcon
                        icon={faCalendarAlt}
                        className="text-gray-400"
                      />
                      تاريخ الانتهاء
                    </div>
                    <div
                      className={`font-medium ${
                        license.status === "expired"
                          ? "text-red-600"
                          : "text-gray-800"
                      }`}
                    >
                      {license.expiryDate}
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 p-3 bg-gray-50">
                  <button className="w-full flex items-center justify-center gap-2 text-blue-600 hover:text-blue-800 transition-colors py-1">
                    <FontAwesomeIcon icon={faDownload} />
                    <span className="text-sm">تحميل نسخة</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6 mt-6">
        <h2 className="text-2xl text-center">PDF Viewer</h2>
      </div>
    </>
  );
}
