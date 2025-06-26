"use client";

import ChangeFiles from "@/app/_components/ChangeFiles";
import Modal from "@/app/_components/Modal";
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
import { useState } from "react";
import { useSelector } from "react-redux";

export default function Page() {
  const user = useSelector((state) => state.auth.user);
  const role = (user?.role ?? "").toLowerCase();

  const [openModal1, setOpenModal1] = useState(false);
  const [openModal2, setOpenModal2] = useState(false);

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
      <section className="bg-white rounded-2xl shadow-md p-6 space-y-3">
        <div className="flex items-center justify-between">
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

        {user.rejectionReason && (
          <div className="flex items-center flex-wrap gap-2 py-2 px-3 rounded-lg bg-gray-100 ">
            <h3 className="text-sm text-gray-600">سبب الرفض:</h3>
            <p className="text-red-600">{user.rejectionReason}</p>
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
                {user.createdAt && format(user.createdAt, "MMM d, yyyy")}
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
                {user.updatedAt && format(user.updatedAt, "MMM d, yyyy")}
              </p>
            </span>
          </div>
        </div>
      </section>

      {/* Documents Section */}
      <section className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">الوثائق الرسمية</h2>

          <ChangeFiles role={role} />
        </div>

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
              {!Object.keys(user).length ? (
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-gray-100 mb-4"></div>
              ) : !user?.commercialRegister?.file ? (
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-gray-100 mb-4">
                  <iframe
                    src={user?.commercialRegister?.file?.secure_url}
                    className="w-full h-full"
                    title="Commercial Register"
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-gray-100 mb-4">
                  <button onClick={() => setOpenModal2(true)}>
                    <Image
                      src={user?.commercialRegister?.image?.secure_url}
                      alt="Work Permit"
                      fill
                      className="object-cover hover:scale-110 transition cursor-pointer"
                    />
                  </button>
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
              {!Object.keys(user).length ? (
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-gray-100 mb-4"></div>
              ) : !user?.workPermit?.file ? (
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-gray-100 mb-4">
                  <iframe
                    src={user?.workPermit?.file?.secure_url}
                    className="w-full h-full"
                    title="Commercial Register"
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-gray-100 mb-4">
                  <button onClick={() => setOpenModal1(true)}>
                    <Image
                      src={user?.workPermit?.image?.secure_url}
                      alt="Work Permit"
                      fill
                      className="object-cover hover:scale-110 transition cursor-pointer"
                    />
                  </button>
                </div>
              )}

              <button className="w-full flex items-center justify-center gap-2 text-primary-400 hover:text-primary-800 transition-colors py-2 border border-primary-200 rounded-lg hover:bg-primary-100">
                <FontAwesomeIcon icon={faDownload} />
                <span>تحميل النسخة</span>
              </button>
            </div>
          </article>

          <Modal
            size="xl"
            isOpen={openModal1}
            onClose={() => setOpenModal1(false)}
            customClasses="overflow-y-auto"
          >
            <Modal.Body>
              <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-gray-100 mb-4">
                {!Object.keys(user).length ? (
                  <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-gray-100 mb-4"></div>
                ) : (
                  <Image
                    src={user?.workPermit?.image?.secure_url}
                    alt="Work Permit"
                    fill
                    className="object-cover object-bottom"
                  />
                )}
              </div>
            </Modal.Body>
          </Modal>

          <Modal
            size="xl"
            isOpen={openModal2}
            onClose={() => setOpenModal2(false)}
            customClasses=""
          >
            <Modal.Body>
              <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-gray-100 mb-4">
                {!Object.keys(user).length ? (
                  <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-gray-100 mb-4"></div>
                ) : (
                  <Image
                    src={user?.commercialRegister?.image?.secure_url}
                    alt="Work Permit"
                    fill
                    className="object-cover"
                  />
                )}
              </div>
            </Modal.Body>
          </Modal>
        </div>
      </section>
    </main>
  );
}
