import {
  faBoxesPacking,
  faBoxOpen,
  faCalendarDay,
  faCheckCircle,
  faClock,
  faClockRotateLeft,
  faEye,
  faLocationDot,
  faMoneyBill,
  faReceipt,
  faTruck,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import Button from "./Button";
import Rating from "./Rating";
import Tag from "./Tag";

// Status badge colors and text
const getStatusInfo = (status) => {
  switch (status) {
    case "pending":
      return {
        color: "bg-yellow-100 text-yellow-700",
        icon: faClockRotateLeft,
        text: "قيد الانتظار",
      };
    case "shipped":
      return {
        color: "bg-yellow-100 text-yellow-700",
        icon: faTruck,
        text: "خارج للتوصيل",
      };
    case "delivered":
      return {
        color: "bg-green-100 text-green-700",
        icon: faCheckCircle,
        text: "تم التسليم",
      };
    default:
      return {
        color: "bg-gray-100 text-gray-700",
        icon: faClockRotateLeft,
        text: "قيد الانتظار",
      };
  }
};

function SupplierRequestsListItem({ request }) {
  const statusInfo = getStatusInfo(request.status);
  const orderData = request.orderData;
  const kitchenData = orderData?.kitchenData;
  const addressData = orderData?.shippingAddressData;

  return (
    <li className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-gray-100">
      <div className="p-4">
        {/* Header: Order Code, Status, Date */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
          <div className="flex items-center flex-wrap gap-2">
            <Tag label={`كود الطلب: ${orderData?.orderCode}`} />

            <span
              className={`px-2 py-1 rounded-full text-xs inline-flex items-center gap-1 ${statusInfo.color}`}
            >
              <FontAwesomeIcon icon={statusInfo.icon} />
              <span>{statusInfo.text}</span>
            </span>

            {orderData?.isPaid !== undefined && (
              <span
                className={`px-2 py-1 rounded-full text-xs inline-flex items-center gap-1 ${
                  orderData.isPaid
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                <FontAwesomeIcon icon={faReceipt} />
                <span>{orderData.isPaid ? "مدفوع" : "غير مدفوع"}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <FontAwesomeIcon
              icon={faCalendarDay}
              className="text-primary-400"
            />
            <span>
              تاريخ الطلب: {format(new Date(request.createdAt), "d MMM, yyyy")}
            </span>
          </div>
        </div>

        <div className="flex items-start lg:items-center flex-col lg:flex-row gap-4">
          {/* Kitchen Info */}
          <div className="flex items-center gap-3">
            <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-primary-300">
              <Image
                src="/default-user.svg"
                width={64}
                height={64}
                alt={`شعار ${kitchenData?.name}`}
                className="object-cover"
              />
            </div>

            <div>
              <h3 className="font-bold text-lg text-secondary-800">
                {kitchenData?.name || "مطبخ غير محدد"}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <Rating
                  rating={kitchenData?.rating || 0}
                  classes="text-amber-400"
                />
                <span className="text-xs text-gray-500">
                  ({kitchenData?.rating || 0})
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 h-12 w-0.5 hidden lg:block" />

          {/* Request Details */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3 w-full lg:w-auto">
            {/* Kitchen Info */}
            <div className="flex flex-col">
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <FontAwesomeIcon icon={faUser} className="text-primary-400" />
                المطبخ
              </span>
              <span className="font-medium">
                {kitchenData?.name || "غير محدد"}
              </span>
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

            {/* Price Info */}
            <div className="flex flex-col">
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <FontAwesomeIcon
                  icon={faMoneyBill}
                  className="text-primary-400"
                />
                القيمة الإجمالية
              </span>
              <span className="font-bold text-primary-600 text-lg">
                {request.totalPrice.toLocaleString()} ر.س
              </span>
            </div>

            {/* Items Count */}
            <div className="flex flex-col">
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <FontAwesomeIcon
                  icon={faBoxesPacking}
                  className="text-primary-400"
                />
                عدد المنتجات
              </span>
              <span className="font-medium">
                {request.orderItems?.length || 0} منتج
              </span>
            </div>

            {/* Timeline Status */}
            <div className="flex flex-col">
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <FontAwesomeIcon icon={faClock} className="text-primary-400" />
                حالة الطلب
              </span>
              <span className="font-medium">
                {orderData?.timeline?.[0]?.status === "pending"
                  ? "قيد الانتظار"
                  : orderData?.timeline?.[0]?.status === "approved"
                  ? "تمت الموافقة"
                  : orderData?.timeline?.[0]?.status === "rejected"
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
            <Link href={`/supplier/requests/${request.orderId}`}>
              <Button type="regular" size="md" classes="whitespace-nowrap">
                <FontAwesomeIcon icon={faEye} />
                <span>عرض التفاصيل</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Order Items Preview */}
        {request.orderItems && request.orderItems.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="text-xs text-gray-500 mb-2 flex items-center gap-1">
              <FontAwesomeIcon icon={faBoxOpen} className="text-primary-400" />
              المنتجات المطلوبة:
            </div>

            <div className="flex flex-wrap gap-3">
              {request.orderItems.slice(0, 3).map((item) => (
                <div
                  key={item._id}
                  className="flex items-center gap-2 bg-gray-50 rounded-lg p-2 border border-gray-100 min-w-[160px]"
                >
                  <Image
                    src={item.image?.secure_url || "/default-image.svg"}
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

                    {item.note && (
                      <span className="text-xs text-gray-400">
                        ملاحظة: {item.note}
                      </span>
                    )}
                  </div>
                </div>
              ))}
              {request.orderItems.length > 3 && (
                <span className="text-xs text-gray-400 self-center">
                  +{request.orderItems.length - 3} منتج آخر
                </span>
              )}
            </div>
          </div>
        )}

        {/* Timeline Information */}
        {orderData?.timeline && orderData.timeline.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <span className="text-xs text-gray-500 mb-1 block">آخر تحديث:</span>
            <p className="text-sm text-secondary-800 bg-gray-50 p-2 rounded flex items-center gap-2">
              <FontAwesomeIcon
                icon={faClockRotateLeft}
                className="text-primary-400"
              />
              {format(
                new Date(orderData.timeline[0].occuredAt),
                "d MMM, yyyy - HH:mm"
              )}
            </p>
          </div>
        )}
      </div>
    </li>
  );
}

export default SupplierRequestsListItem;
