"use client";

import Button from "@/app/_components/Button";
import Tag from "@/app/_components/Tag";
import {
  faBoxesPacking,
  faCalendarDay,
  faClock,
  faEye,
  faLocationDot,
  faStore,
  faTruck,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import Link from "next/link";
import { getStatusInfo } from "../_lib/utils/helpers";

function DonationsOrderListItem({ order }) {
  const statusInfo = getStatusInfo(
    order?.timeline?.[order?.timeline?.length - 1]?.status || "pending"
  );
  const userData = order?.userData;

  return (
    <li className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 p-4 transition-all duration-300 border border-gray-100">
      {/* Header: Order Code, Status, Date */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
        <div className="flex items-center flex-wrap gap-2">
          <Tag label={`كود الطلب: ${order?.orderCode}`} />

          <span
            className={`px-2 py-1 rounded-full text-xs inline-flex items-center gap-1 ${statusInfo?.color}`}
          >
            <FontAwesomeIcon icon={statusInfo?.icon} />
            <span>{statusInfo?.text}</span>
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <FontAwesomeIcon icon={faCalendarDay} className="text-primary-400" />
          <span>
            تاريخ الطلب:{" "}
            {format(new Date(order?.createdAt || new Date()), "dd MMM, yyyy", {
              locale: ar,
            })}
          </span>
        </div>
      </div>

      <div className="flex items-start lg:items-center flex-col lg:flex-row gap-4">
        {/* Donor Info */}
        <div className="flex items-center gap-3">
          <div className="flex justify-center items-center h-16 w-16 rounded-full overflow-hidden bg-green-100 border-1 border-primary-300">
            <FontAwesomeIcon
              icon={userData?.role === "Supplier" ? faTruck : faStore}
              className="text-2xl text-green-600"
            />
          </div>

          <div>
            <h3 className="font-bold text-lg text-secondary-800">
              {userData?.name || "مستخدم غير محدد"}
            </h3>

            <span className="px-2 py-1 rounded-full bg-gray-100 text-xs text-gray-600 mt-1">
              <FontAwesomeIcon
                icon={userData?.role === "Supplier" ? faTruck : faStore}
                className="ml-1"
              />
              {userData?.role === "Supplier" ? "مورد" : "مركز إعاشة"}
            </span>
          </div>
        </div>

        <div className="bg-gray-100 h-12 w-0.5 hidden lg:block" />

        {/* Order Details */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3 w-full lg:w-auto">
          {/* Donor Info */}
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon icon={faUser} className="text-primary-400" />
              المتبرع
            </span>

            <span className="font-medium">{userData?.name || "غير محدد"}</span>
          </div>

          {/* Address Info */}
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="text-primary-400"
              />
              العنوان
            </span>

            <span className="font-medium">{order?.userData?.address}</span>
          </div>

          {/* Description */}
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon
                icon={faBoxesPacking}
                className="text-primary-400"
              />
              الوصف
            </span>

            <span className="font-medium text-sm line-clamp-4">
              {order?.description?.length > 50
                ? `${order?.description?.substring(0, 50)}...`
                : order?.description}
            </span>
          </div>

          {/* Timeline Status */}
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon icon={faClock} className="text-primary-400" />
              حالة الطلب
            </span>

            <span className="font-medium">
              {order?.timeline?.[0]?.status === "pending"
                ? "قيد الانتظار"
                : order?.timeline?.[0]?.status === "approved"
                ? "تمت الموافقة"
                : order?.timeline?.[0]?.status === "rejected"
                ? "تم الرفض"
                : "غير محدد"}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <div className="w-full lg:w-auto flex justify-end">
          <Link href={`/charity/donations/${order?.orderCode}`}>
            <Button type="regular" size="md" classes="whitespace-nowrap">
              <FontAwesomeIcon icon={faEye} />
              <span>عرض التفاصيل</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Timeline Information */}
      {order?.timeline && order?.timeline?.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <span className="text-xs text-gray-500 mb-1 block">آخر تحديث:</span>

          <p className="flex flex-row-reverse justify-end flex-wrap gap-2">
            {order?.timeline?.map((event) => (
              <span
                key={event?.id}
                className={`text-sm text-secondary-800 bg-gray-50 p-2 rounded-lg flex items-center gap-2 ${
                  getStatusInfo(event?.status)?.color
                }`}
              >
                <FontAwesomeIcon
                  icon={getStatusInfo(event?.status)?.icon}
                  className={getStatusInfo(event?.status)?.color}
                />
                {format(new Date(event?.occuredAt), "dd MMM, yyyy - HH:mm", {
                  locale: ar,
                })}
              </span>
            ))}
          </p>
        </div>
      )}
    </li>
  );
}

export default DonationsOrderListItem;
