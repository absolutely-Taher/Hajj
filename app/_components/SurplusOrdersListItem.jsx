"use client";

import {
  faBan,
  faCheckCircle,
  faClockRotateLeft,
  faGift,
  faHandHoldingDollar,
  faTruck,
  faTruckLoading,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import Button from "./Button";

const getStatusInfo = (status) => {
  switch (status) {
    case "pending":
      return {
        color: "bg-yellow-100 text-yellow-700",
        icon: faClockRotateLeft,
        text: "جاري التجهيز",
      };
    case "shipped":
      return {
        color: "bg-blue-100 text-blue-700",
        icon: faTruck,
        text: "خارج للتوصيل",
      };
    case "delivered":
      return {
        color: "bg-green-100 text-green-700",
        icon: faCheckCircle,
        text: "تم التسليم",
      };
    case "cancelled":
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

function SurplusOrdersListItem({ order }) {
  // Order summary
  const orderCode = order.orderCode || order._id || order.id;
  const date = order.createdAt ? format(order.createdAt, "MMM dd, yyyy") : "-";
  const total = order.totalPrice || order.subtotalPrice || 0;
  const status =
    order.timeline?.[order.timeline.length - 1]?.status || order.status || "-";
  const images = order.images || [];
  const lastUpdated = order.updatedAt
    ? format(order.updatedAt, "MMM dd, yyyy")
    : "-";
  const isPaid = order.isPaid;
  const shippingAddress = order.shippingAddressData
    ? `${order.shippingAddressData.city || ""}، ${
        order.shippingAddressData.state || ""
      }، ${order.shippingAddressData.street || ""}`
    : "-";
  const profit = Math.round(total * 0.15 * 100) / 100;

  return (
    <li className="bg-white rounded-lg shadow-lg p-6 border border-gray-100 flex flex-col">
      {/* Header: Type and Parties */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="flex justify-center items-center rounded-full w-10 h-10 text-lg shadow bg-primary-50 text-primary-500 border border-primary-200">
            <FontAwesomeIcon icon={faGift} />
          </span>
          <span className="text-xs text-gray-500">طلب فائض</span>
        </div>
        <span className="text-xs font-bold text-gray-700">
          كود الطلب: {orderCode}
        </span>
      </div>

      <div className="deal-direction mb-5">
        <div className="flex flex-col items-center z-10">
          <span className="flex justify-center items-center rounded-full w-12 lg:w-20 lg:h-20 h-12 text-lg shadow-md mb-2 bg-green-100 lg:text-2xl text-primary-400">
            <FontAwesomeIcon
              icon={
                order.userData?.role ?? "Kitchen" === "Supplier"
                  ? faTruck
                  : faTruckLoading
              }
            />
          </span>

          <p className="text-xs font-medium text-gray-700">
            {order.userData?.name}
          </p>
          <p className="text-xs text-gray-500">
            {order.userData?.role ?? "Kitchen" === "Supplier"
              ? "مورد"
              : "مركز إعاشة"}
          </p>
        </div>

        <div className="flex flex-col items-center z-10">
          <span className="flex justify-center items-center rounded-full w-12 lg:w-20 lg:h-20 h-12 text-lg shadow-md mb-2 bg-green-100 lg:text-2xl text-primary-400">
            <FontAwesomeIcon icon={faHandHoldingDollar} />
          </span>

          <p className="text-xs font-medium text-gray-700">
            {order.charityData?.name || "جمعية خيرية"}
          </p>
          <p className="text-xs text-gray-500">جمعية خيرية</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-3 grow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-5">
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
              المبلغ الإجمالي
            </p>
            <p className="font-bold text-gray-800 text-lg flex items-center gap-2">
              {total} ر.س
              <span className="text-xs font-normal text-green-600 bg-green-50 px-2 py-1 rounded-full ml-2">
                ربح: {profit} ر.س (15%)
              </span>
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
              حالة الدفع
            </p>

            <p
              className={`font-bold text-lg ${
                isPaid ? "text-green-600" : "text-red-500"
              }`}
            >
              <span
                className={`ml-2 text-xs px-2 py-1 rounded-full ${
                  isPaid
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {isPaid ? "مدفوع" : "غير مدفوع"}
              </span>
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
              حالة الطلب
            </p>

            <p
              className={`font-bold w-fit ml-2 text-xs px-2 py-1 rounded-full ${
                getStatusInfo(status).color
              }`}
            >
              <FontAwesomeIcon
                icon={getStatusInfo(status).icon}
                className="ml-1"
              />
              {getStatusInfo(status).text}
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
              تاريخ الإنشاء
            </p>
            <p className="font-bold text-gray-800">{date}</p>
          </div>

          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
              عدد الصور
            </p>
            <p className="font-bold text-gray-800">{images.length}</p>
          </div>

          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
              العنوان
            </p>
            <p className="font-bold text-gray-800">{shippingAddress}</p>
          </div>
        </div>

        {/* Enhanced Items Section */}
        <div className="mb-6 grow">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-700">
              تفاصيل الفائض
            </h3>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              {order.title || "فائض"}
            </span>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
            {/* Description */}
            {order.description && (
              <div className="mb-4 p-3 bg-white rounded-lg border border-gray-100">
                <p className="text-sm text-gray-700 leading-relaxed">
                  {order.description}
                </p>
              </div>
            )}

            {/* Images Section */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-700 mb-3">
                صور الفائض ({images.length} صورة)
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {images.slice(0, 2).map((image, index) => (
                  <div
                    key={image._id || index}
                    className="relative aspect-square rounded-lg overflow-hidden border-2 border-gray-100 hover:border-primary-200 transition-colors duration-200 group"
                  >
                    <Image
                      src={image.secure_url}
                      alt={`صورة الفائض ${index + 1}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    {/* Show additional images count on second image */}
                    {index === 1 && images.length > 2 && (
                      <div className="absolute inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center">
                        <div className="bg-gray-800 text-white text-sm font-bold px-3 py-2 rounded-full">
                          +{images.length - 2}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-xs text-gray-500 text-right border-t border-gray-100 pt-3 flex justify-between items-center">
        <span>آخر تحديث: {lastUpdated}</span>
        <Link href={`/admin/bills/surplus-order/${order.orderCode}`}>
          <Button>عرض التفاصيل</Button>
        </Link>
      </div>
    </li>
  );
}

export default SurplusOrdersListItem;
