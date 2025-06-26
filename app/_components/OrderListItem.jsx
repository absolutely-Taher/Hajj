"use client";

import {
  faCalendarDay,
  faCheckCircle,
  faClock,
  faEye,
  faHourglassHalf,
  faMapMarkerAlt,
  faReceipt,
  faShoppingBag,
  faTruck,
  faUser,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Link from "next/link";
import { useState } from "react";
import Button from "./Button";

function OrderListItem({ order }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return (
          <FontAwesomeIcon icon={faHourglassHalf} className="text-amber-500" />
        );
      case "shipped":
        return <FontAwesomeIcon icon={faTruck} className="text-blue-500" />;
      case "delivered":
        return (
          <FontAwesomeIcon icon={faCheckCircle} className="text-green-500" />
        );
      default:
        return <FontAwesomeIcon icon={faClock} className="text-gray-500" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "pending":
        return "قيد الانتظار";
      case "shipped":
        return "تم الشحن";
      case "delivered":
        return "تم التوصيل";
      default:
        return "غير محدد";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-amber-100 text-amber-800";
      case "shipped":
        return "bg-blue-100 text-blue-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const currentStatus =
    order.timeline?.[order.timeline.length - 1]?.status || "pending";
  const totalItems = order.orderItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <li className="bg-white rounded-lg shadow-sm border border-gray-100 mb-4 overflow-hidden">
      {/* Order Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex flex-wrap justify-between items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-lg font-bold text-secondary-800">
                طلب #{order.orderCode}
              </h3>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                  currentStatus
                )}`}
              >
                {getStatusIcon(currentStatus)}
                <span className="mr-1">{getStatusText(currentStatus)}</span>
              </span>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <FontAwesomeIcon
                  icon={faCalendarDay}
                  className="text-primary-400"
                />
                <span>
                  تاريخ الطلب:{" "}
                  {format(new Date(order.createdAt), "MMM d, yyyy")}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <FontAwesomeIcon icon={faClock} className="text-primary-400" />
                <span>الوقت: {format(new Date(order.createdAt), "HH:mm")}</span>
              </div>

              <div className="flex items-center gap-1">
                <FontAwesomeIcon
                  icon={faShoppingBag}
                  className="text-primary-400"
                />
                <span>
                  {totalItems} {totalItems === 1 ? "وجبة" : "وجبات"}
                </span>
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-lg font-bold text-primary-500">
              {order.totalPrice.toFixed(2)} ر.س
            </div>
            {order.shippingPrice > 0 && (
              <div className="text-xs text-gray-500">
                الشحن: {order.shippingPrice.toFixed(2)} ر.س
              </div>
            )}
            {!order.isPaid && (
              <div className="text-xs text-red-500 font-medium">
                لم يتم الدفع
              </div>
            )}
          </div>
        </div>

        {/* Kitchen and Address Info */}
        <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <FontAwesomeIcon icon={faUtensils} className="text-primary-400" />
            <span>{order.kitchenData?.name || "مطبخ غير محدد"}</span>
          </div>

          <div className="flex items-center gap-1">
            <FontAwesomeIcon icon={faUser} className="text-primary-400" />
            <span>
              {order.shippingAddressData?.first_name}{" "}
              {order.shippingAddressData?.last_name}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <FontAwesomeIcon
              icon={faMapMarkerAlt}
              className="text-primary-400"
            />
            <span>
              {order.shippingAddressData?.city},{" "}
              {order.shippingAddressData?.state}
            </span>
          </div>
        </div>
      </div>

      {/* Order Items Preview */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-gray-800">الوجبات المطلوبة</h4>
          <Button
            type="custom"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            classes="text-primary-500 hover:bg-primary-50"
          >
            {isExpanded ? "إخفاء التفاصيل" : "عرض التفاصيل"}
          </Button>
        </div>

        {isExpanded ? (
          <div className="space-y-3">
            {order.orderItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
              >
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={item.image.secure_url}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h5 className="font-medium text-gray-800 truncate">
                    {item.title}
                  </h5>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>الكمية: {item.quantity}</span>
                    <span>السعر: {item.price.toFixed(2)} ر.س</span>
                  </div>
                  {item.note && (
                    <p className="text-xs text-gray-500 mt-1">
                      ملاحظة: {item.note}
                    </p>
                  )}
                </div>

                <div className="text-right">
                  <div className="font-semibold text-primary-500">
                    {(item.price * item.quantity).toFixed(2)} ر.س
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {order.orderItems.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg"
              >
                <div className="w-10 h-10 rounded overflow-hidden flex-shrink-0">
                  <img
                    src={item.image.secure_url}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h6 className="font-medium text-gray-800 text-sm truncate">
                    {item.title}
                  </h6>
                  <p className="text-xs text-gray-600">
                    الكمية: {item.quantity}
                  </p>
                </div>
              </div>
            ))}
            {order.orderItems.length > 4 && (
              <div className="flex items-center justify-center p-2 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-500">
                  +{order.orderItems.length - 4} أكثر
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Order Timeline */}
      {order.timeline && order.timeline.length > 0 && (
        <div className="p-4 bg-gray-50 border-t border-gray-100">
          <h4 className="font-semibold text-gray-800 mb-3">حالة الطلب</h4>
          <div className="flex flex-wrap gap-4">
            {order.timeline.map((event, index) => (
              <div
                key={event.id}
                className="flex items-center gap-3 p-4 rounded-2xl bg-white"
              >
                <div className="flex-shrink-0">
                  {getStatusIcon(event.status)}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-800">
                    {getStatusText(event.status)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {format(
                      new Date(event.occuredAt),
                      "MMM d, yyyy 'في' HH:mm"
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="p-4 border-t border-gray-100 bg-gray-50">
        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-600">
            <span>إجمالي الطلب: </span>
            <span className="font-semibold text-primary-500">
              {order.totalPrice.toFixed(2)} ر.س
            </span>
          </div>

          <div className="flex gap-2">
            <Link href={`/campaign/orders/${order.orderCode}`}>
              <Button
                type="custom"
                size="sm"
                classes="bg-primary-500 hover:bg-primary-600 text-white"
              >
                <FontAwesomeIcon icon={faEye} className="mr-1" />
                عرض التفاصيل
              </Button>
            </Link>

            {!order.isPaid && (
              <Button
                type="custom"
                size="sm"
                classes="bg-green-500 hover:bg-green-600 text-white"
              >
                <FontAwesomeIcon icon={faReceipt} className="mr-1" />
                دفع الآن
              </Button>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

export default OrderListItem;
