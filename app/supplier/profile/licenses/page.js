"use client";

import ChangeFiles from "@/app/_components/ChangeFiles";
import {
  faBuilding,
  faCalendarAlt,
  faCheckCircle,
  faFileAlt,
  faIdCard,
  faInfoCircle,
  faShieldAlt,
  faTimesCircle,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { useSelector } from "react-redux";

export default function Page() {
  const user = useSelector((state) => state.auth.user);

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
      <section className="bg-white rounded-2xl shadow-md p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800">حالة الحساب</h1>
          <span
            className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 ${getStatusColor(
              user?.status
            )}`}
          >
            <FontAwesomeIcon icon={getStatusIcon(user?.status)} />
            {getStatusText(user?.status)}
          </span>
        </div>

        {user?.rejectionReason && (
          <div className="flex items-center flex-wrap gap-2 py-2 px-3 rounded-lg bg-gray-100 ">
            <h3 className="text-sm text-gray-600">
              سبب رفض إخر طلب تعديل علي الحساب:
            </h3>
            <p className="text-red-600">{user?.rejectionReason}</p>
          </div>
        )}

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
                {user?.isVerified ? "حساب موثق" : "حساب غير موثق"}
              </p>
            </span>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3 mb-2">
            <span className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
              <FontAwesomeIcon icon={faBuilding} className="text-primary-500" />
            </span>

            <span>
              <h3 className="font-medium text-gray-800">مركز الإعاشة</h3>
              <p className="text-sm text-gray-600">{user?.name}</p>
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
                {user?.createdAt &&
                  format(user?.createdAt || new Date(), "dd MMM, yyyy", {
                    locale: ar,
                  })}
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
                {user?.createdAt &&
                  format(user?.updatedAt || new Date(), "dd MMM, yyyy", {
                    locale: ar,
                  })}
              </p>
            </span>
          </div>
        </div>
      </section>

      {/* Documents Section */}
      <section className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">الوثائق الرسمية</h2>

          <ChangeFiles user={user} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Commercial Register */}
          <article className="border border-gray-200 rounded-xl overflow-hidden flex flex-col">
            <div className="bg-gray-50 p-4 border-b border-gray-200 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <FontAwesomeIcon
                  icon={faFileAlt}
                  className="text-primary-500"
                />
              </span>
              <h3 className="font-bold text-gray-800">السجل التجاري</h3>
            </div>

            <div className="p-6 flex-grow flex flex-col items-center justify-center text-center bg-white">
              {user?.commercialRegister?.file ||
              user?.commercialRegister?.image ? (
                <div className="w-full space-y-6">
                  {user?.commercialRegister?.file && (
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">
                        ملف السجل
                      </h4>
                      <div className="flex items-center justify-center gap-4">
                        <a
                          href={user?.commercialRegister.file}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 text-white bg-primary-500 hover:bg-primary-600 transition-colors py-2 px-4 rounded-lg font-semibold text-sm"
                        >
                          <span>عرض الملف</span>
                        </a>
                      </div>
                    </div>
                  )}
                  {user?.commercialRegister?.image && (
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">
                        صورة السجل
                      </h4>
                      <div className="flex items-center justify-center gap-4">
                        <a
                          href={user?.commercialRegister.image}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 text-white bg-primary-500 hover:bg-primary-600 transition-colors py-2 px-4 rounded-lg font-semibold text-sm"
                        >
                          <span>عرض الصورة</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <FontAwesomeIcon
                    icon={faInfoCircle}
                    className="text-5xl text-gray-300 mb-4"
                  />
                  <h4 className="font-semibold text-gray-700">
                    لم يتم رفع الوثيقة
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    يرجى رفع نسخة من السجل التجاري.
                  </p>
                </>
              )}
            </div>
          </article>

          {/* Work Permit */}
          <article className="border border-gray-200 rounded-xl overflow-hidden flex flex-col">
            <div className="bg-gray-50 p-4 border-b border-gray-200 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <FontAwesomeIcon icon={faIdCard} className="text-primary-500" />
              </span>
              <h3 className="font-bold text-gray-800">تصريح العمل</h3>
            </div>

            <div className="p-6 flex-grow flex flex-col items-center justify-center text-center bg-white">
              {user?.workPermit?.file || user?.workPermit?.image ? (
                <div className="w-full space-y-6">
                  {user?.workPermit?.file && (
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">
                        ملف التصريح
                      </h4>
                      <div className="flex items-center justify-center gap-4">
                        <a
                          href={user?.workPermit.file}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 text-white bg-primary-500 hover:bg-primary-600 transition-colors py-2 px-4 rounded-lg font-semibold text-sm"
                        >
                          <span>عرض الملف</span>
                        </a>
                      </div>
                    </div>
                  )}
                  {user?.workPermit?.image && (
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">
                        صورة التصريح
                      </h4>
                      <div className="flex items-center justify-center gap-4">
                        <a
                          href={user?.workPermit?.image}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 text-white bg-primary-500 hover:bg-primary-600 transition-colors py-2 px-4 rounded-lg font-semibold text-sm"
                        >
                          <span>عرض الصورة</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <FontAwesomeIcon
                    icon={faInfoCircle}
                    className="text-5xl text-gray-300 mb-4"
                  />
                  <h4 className="font-semibold text-gray-700">
                    لم يتم رفع الوثيقة
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    يرجى رفع نسخة من تصريح العمل.
                  </p>
                </>
              )}
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
