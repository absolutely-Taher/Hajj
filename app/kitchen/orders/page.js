"use client";

import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import {
  faBan,
  faBoxOpen,
  faCalendarDay,
  faCheckCircle,
  faClock,
  faClockRotateLeft,
  faEye,
  faLocationDot,
  faMoneyBill,
  faReceipt,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";
import Button from "../../_components/Button";
import Rating from "../../_components/Rating";
import Tag from "../../_components/Tag";

const statusMap = {
  pending: {
    color: "bg-yellow-100 text-yellow-700",
    icon: faClock,
    text: "قيد الانتظار",
  },
  paid: {
    color: "bg-green-100 text-green-700",
    icon: faCheckCircle,
    text: "مدفوع",
  },
  unpaid: {
    color: "bg-red-100 text-red-700",
    icon: faBan,
    text: "غير مدفوع",
  },
};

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

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("ar-SA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function Page() {
  const orders = useSelector((state) => state.orders.orders);
  console.log(orders[0]);

  return (
    <div className="mb-8 mt-3">
      <FiltersAndSoretrs includeSearch={true} />

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-secondary-800">قائمة الطلبات</h2>
        <span className="text-sm text-gray-500">
          إجمالي: {orders.length} {orders.length === 1 ? "طلب" : "طلبات"}
        </span>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center shadow-sm">
          <p className="text-lg text-secondary-800">لا توجد طلبات حتى الآن</p>
          <p className="text-sm text-gray-500 mt-2">
            سيتم عرض الطلبات هنا عند توفرها
          </p>
        </div>
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => {
            const paidStatusInfo = order.isPaid
              ? statusMap.paid
              : statusMap.unpaid;

            const statusInfo = getStatusInfo(
              order.timeline[order.timeline.length - 1].status
            );
            return (
              <li
                key={order._id}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-gray-100"
              >
                <div className="p-4 flex flex-col gap-4">
                  {/* Header: Order Code, Status, Date */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div className="flex items-center flex-wrap gap-2">
                      <Tag label={`كود الطلب: ${order.orderCode}`} />

                      <span
                        className={`px-2 py-1 rounded-full text-xs inline-flex items-center gap-1 ${paidStatusInfo.color}`}
                      >
                        <FontAwesomeIcon icon={paidStatusInfo.icon} />
                        <span>{paidStatusInfo.text}</span>
                      </span>

                      <span
                        className={`px-2 py-1 rounded-full text-xs inline-flex items-center gap-1 ${statusInfo.color}`}
                      >
                        <FontAwesomeIcon icon={statusInfo.icon} />
                        <span>{statusInfo.text}</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <FontAwesomeIcon
                        icon={faCalendarDay}
                        className="text-primary-400"
                      />
                      <span>تاريخ الإنشاء: {formatDate(order.createdAt)}</span>
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Kitchen Info */}
                    <div className="flex flex-col gap-2">
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <FontAwesomeIcon
                          icon={faUser}
                          className="text-primary-400"
                        />{" "}
                        المطبخ
                      </span>
                      <span className="font-bold text-secondary-800">
                        {order.kitchenData?.name}
                      </span>
                      <Rating
                        rating={order.kitchenData?.rating || 0}
                        classes="text-amber-400"
                      />
                    </div>

                    {/* Address Info */}
                    <div className="flex flex-col gap-2">
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <FontAwesomeIcon
                          icon={faLocationDot}
                          className="text-primary-400"
                        />{" "}
                        العنوان
                      </span>
                      <span className="font-medium text-secondary-800">
                        {order.shippingAddressData?.city},{" "}
                        {order.shippingAddressData?.state}
                      </span>
                      <span className="text-xs text-gray-500">
                        {order.shippingAddressData?.street}، مبنى{" "}
                        {order.shippingAddressData?.building}، شقة{" "}
                        {order.shippingAddressData?.apartment}
                      </span>
                      <span className="text-xs text-gray-500">
                        هاتف: {order.shippingAddressData?.phone_number}
                      </span>
                    </div>

                    {/* Price Info */}
                    <div className="flex flex-col gap-2">
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <FontAwesomeIcon
                          icon={faMoneyBill}
                          className="text-primary-400"
                        />{" "}
                        السعر الإجمالي
                      </span>
                      <span className="font-bold text-primary-600 text-lg">
                        {order.totalPrice.toLocaleString()} ر.س
                      </span>
                      <span className="text-xs text-gray-500">
                        شامل الشحن: {order.shippingPrice.toLocaleString()} ر.س
                      </span>
                    </div>

                    {/* Payment Status */}
                    <div className="flex flex-col gap-2">
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <FontAwesomeIcon
                          icon={faReceipt}
                          className="text-primary-400"
                        />{" "}
                        حالة الدفع
                      </span>
                      <span
                        className={`font-bold ${
                          order.isPaid ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {order.isPaid ? "مدفوع" : "غير مدفوع"}
                      </span>
                    </div>
                  </div>

                  {/* Order Items Preview */}
                  <div className="mt-2">
                    <div className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                      <FontAwesomeIcon
                        icon={faBoxOpen}
                        className="text-primary-400"
                      />
                      المنتجات:
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {order.orderItems.slice(0, 3).map((item) => (
                        <div
                          key={item._id}
                          className="flex items-center gap-2 bg-gray-50 rounded-lg p-2 border border-gray-100 min-w-[160px]"
                        >
                          <Image
                            src={item.image.secure_url}
                            alt={item.title}
                            width={40}
                            height={40}
                            className="rounded border object-cover"
                          />

                          <div className="flex flex-col">
                            <span className="font-medium text-secondary-800 text-sm">
                              {item.title}
                            </span>
                            <span className="text-xs text-gray-500">
                              {item.quantity} × {item.price} ر.س
                            </span>
                          </div>
                        </div>
                      ))}
                      {order.orderItems.length > 3 && (
                        <span className="text-xs text-gray-400 self-center">
                          +{order.orderItems.length - 3} منتج آخر
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Details Button */}
                  <Link
                    href={`/kitchen/orders/${order.orderCode}`}
                    className="flex justify-end mt-2"
                  >
                    <Button
                      type="regular"
                      size="md"
                      classes="whitespace-nowrap"
                    >
                      <FontAwesomeIcon icon={faEye} />
                      <span>عرض التفاصيل</span>
                    </Button>
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
