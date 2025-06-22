"use client";

import Button from "@/app/_components/Button";
import Rating from "@/app/_components/Rating";
import Tag from "@/app/_components/Tag";
import {
  faBan,
  faBoxesPacking,
  faCalendarDay,
  faCheckCircle,
  faCircle,
  faClock,
  faClockRotateLeft,
  faEye,
  faLocationDot,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";

const getStatusInfo = (status) => {
  switch (status) {
    case "pending":
      return {
        color: "bg-yellow-100 text-yellow-700",
        icon: faClockRotateLeft,
        text: "قيد الانتظار",
      };
    case "approved":
      return {
        color: "bg-green-100 text-green-700",
        icon: faCheckCircle,
        text: "تمت الموافقة",
      };
    case "rejected":
      return {
        color: "bg-red-100 text-red-700",
        icon: faBan,
        text: "تم الرفض",
      };
    default:
      return {
        color: "bg-gray-100 text-gray-700",
        icon: faClockRotateLeft,
        text: "قيد الانتظار",
      };
  }
};

function DonationsOrderListItem({ order }) {
  const statusInfo = getStatusInfo(order.status);
  const userData = order.userData;
  const addressData = order.shippingAddressData;

  return (
    <li className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 p-4 transition-all duration-300 border border-gray-100">
      {/* Header: Order Code, Status, Date */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
        <div className="flex items-center flex-wrap gap-2">
          <Tag label={`كود الطلب: ${order.orderCode}`} />

          <span
            className={`px-2 py-1 rounded-full text-xs inline-flex items-center gap-1 ${statusInfo.color}`}
          >
            <FontAwesomeIcon icon={statusInfo.icon} />
            <span>{statusInfo.text}</span>
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <FontAwesomeIcon icon={faCalendarDay} className="text-primary-400" />
          <span>
            تاريخ الطلب: {format(new Date(order.createdAt), "d MMM, yyyy")}
          </span>
        </div>
      </div>

      <div className="flex items-start lg:items-center flex-col lg:flex-row gap-4">
        {/* Donor Info */}
        <div className="flex items-center gap-3">
          <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-primary-300">
            <Image
              src="/default-user.svg"
              width={64}
              height={64}
              alt={`شعار ${userData?.name}`}
              className="object-cover"
            />
          </div>

          <div>
            <h3 className="font-bold text-lg text-secondary-800">
              {userData?.name || "مستخدم غير محدد"}
            </h3>

            <div className="flex items-center gap-2 mt-1">
              <Rating rating={userData?.rating || 0} classes="text-amber-400" />
              <span className="text-xs text-gray-500">
                ({userData?.rating || 0})
              </span>
            </div>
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

            <span className="font-medium">
              {addressData?.city}, {addressData?.state}
            </span>

            <span className="text-xs text-gray-500">
              {addressData?.street}، مبنى {addressData?.building}، شقة{" "}
              {addressData?.apartment}
            </span>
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

            <span className="font-medium text-sm">
              {order.description?.length > 50
                ? `${order.description.substring(0, 50)}...`
                : order.description}
            </span>
          </div>

          {/* Timeline Status */}
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon icon={faClock} className="text-primary-400" />
              حالة الطلب
            </span>

            <span className="font-medium">
              {order.timeline?.[0]?.status === "pending"
                ? "قيد الانتظار"
                : order.timeline?.[0]?.status === "approved"
                ? "تمت الموافقة"
                : order.timeline?.[0]?.status === "rejected"
                ? "تم الرفض"
                : "غير محدد"}
            </span>
          </div>

          {/* Phone Number */}
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon icon={faUser} className="text-primary-400" />
              رقم الهاتف
            </span>

            <span className="font-medium">
              {addressData?.phone_number || "غير محدد"}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <div className="w-full lg:w-auto flex justify-end">
          <Link href={`/charity/donations/${order.orderCode}`}>
            <Button type="regular" size="md" classes="whitespace-nowrap">
              <FontAwesomeIcon icon={faEye} />
              <span>عرض التفاصيل</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Order Image Preview */}
      <>
        {/* {order.images && order.images.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="text-xs text-gray-500 mb-2 flex items-center gap-1">
              <FontAwesomeIcon
                icon={faBoxesPacking}
                className="text-primary-400"
              />
              صورة التبرع:
            </div>

            <div className="flex gap-3">
              {order.images.slice(0, 3).map((image, index) => (
                <div
                  key={image._id}
                  className="relative w-16 h-16 rounded-lg overflow-hidden border border-gray-200"
                >
                  <Image
                    src={image.secure_url}
                    alt={`صورة ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
              {order.images.length > 3 && (
                <div className="w-16 h-16 rounded-lg border border-gray-200 flex items-center justify-center bg-gray-50">
                  <span className="text-xs text-gray-500">
                    +{order.images.length - 3}
                  </span>
                </div>
              )}
            </div>
          </div>
        )} */}
      </>

      {/* Timeline Information */}
      {order.timeline && order.timeline.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <span className="text-xs text-gray-500 mb-1 block">آخر تحديث:</span>

          <p className="flex flex-row-reverse justify-end flex-wrap gap-2">
            {order.timeline.map((event) => (
              <span
                key={event.id}
                className="text-sm text-secondary-800 bg-gray-50 p-2 rounded flex items-center gap-2"
              >
                <FontAwesomeIcon
                  icon={faCircle}
                  className={
                    event.status === "pending"
                      ? "text-yellow-400"
                      : event.status === "approved"
                      ? "text-primary-400"
                      : "text-red-400"
                  }
                />
                {format(new Date(event.occuredAt), "MMM d, yyyy - HH:mm")}
              </span>
            ))}
          </p>
        </div>
      )}
    </li>
  );
}

export default DonationsOrderListItem;
