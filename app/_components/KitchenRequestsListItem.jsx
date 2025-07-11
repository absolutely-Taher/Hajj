import {
  faCalendarDay,
  faClock,
  faEye,
  faLocationDot,
  faNoteSticky,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import Link from "next/link";
import { getStatusInfo } from "../_lib/utils/helpers";
import Button from "./Button";

function KitchenRequestsListItem({ order }) {
  const latestStatus = order.timeline[order.timeline.length - 1];
  const statusInfo = getStatusInfo(latestStatus.status);

  const quantity = order.orderItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <li
      key={order.id}
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-gray-100 p-4"
    >
      <div className="flex items-start lg:items-center flex-col lg:flex-row gap-4">
        {/* Campaign Info */}
        <div className="flex flex-col items-start">
          <h3 className="font-bold text-lg text-secondary-800">
            {order.campaignData.name}
          </h3>
          <span
            className={`px-2 py-1 mt-1 rounded-full text-xs inline-flex items-center gap-1 ${statusInfo.color}`}
          >
            <FontAwesomeIcon
              icon={statusInfo.icon}
              className={statusInfo.color}
            />
            <span>{statusInfo.text}</span>
          </span>
        </div>

        <div className="bg-gray-100 h-12 w-0.5 hidden lg:block" />

        {/* Order Details */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3 w-full lg:w-auto">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon
                icon={faNoteSticky}
                className="text-primary-400"
              />
              رقم الطلب
            </span>
            <span className="font-medium">{order.orderCode}</span>
          </div>

          <div className="flex flex-col">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon icon={faUtensils} className="text-primary-400" />
              الوجبات
            </span>

            <span className="font-medium">
              {quantity === 1
                ? "وجبة واحدة"
                : quantity === 2
                ? "وجبتين"
                : quantity > 2
                ? `${quantity} وجبات`
                : `${quantity} وجبة`}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon
                icon={faCalendarDay}
                className="text-primary-400"
              />
              تاريخ الطلب
            </span>
            <span className="font-medium">
              {format(order.createdAt, "dd MMM, yyyy", { locale: ar })}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon icon={faClock} className="text-primary-400" />
              وقت الطلب
            </span>
            <span className="font-medium">
              {format(order.createdAt, "a hh:mm:ss", { locale: ar })}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="text-primary-400"
              />
              العنوان
            </span>
            <span className="font-medium">
              {`${order.shippingAddressData.first_name} ${order.shippingAddressData.last_name}`}
            </span>
            <span className="text-sm text-gray-600">
              {`${order.shippingAddressData.state}, ${order.shippingAddressData.city}`}
            </span>
            <span className="text-sm text-gray-600">
              {`${order.shippingAddressData.district}, ${order.shippingAddressData.street}`}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <div className="w-full lg:w-auto flex justify-end">
          <Link href={`/kitchen/requests/${order.orderCode}`}>
            <Button type="regular" size="md" classes="whitespace-nowrap">
              <FontAwesomeIcon icon={faEye} />
              <span>عرض التفاصيل</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Order Items Summary */}
      <div className="mt-3 pt-3 border-t border-gray-100">
        <span className="text-xs text-gray-500 mb-1 block">تفاصيل الطلب:</span>

        <ul className="text-sm text-secondary-800 bg-gray-50 p-2 rounded">
          {order.orderItems.slice(0, 3).map((item) => (
            <li key={item.id} className="flex justify-between items-center">
              <span>{item.title}</span>
              <span className="text-gray-600">
                {item.quantity} × {item.price} ر.س
              </span>
            </li>
          ))}
          {order.orderItems.length > 3 && (
            <li className="flex justify-between items-center">
              <span>{order.orderItems.length}+</span>
              <span className="text-gray-600">...</span>
            </li>
          )}

          <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-200">
            <span className="font-bold">الإجمالي</span>
            <span className="font-bold text-primary-500">
              {order.totalPrice} ر.س
            </span>
          </div>
        </ul>
      </div>
    </li>
  );
}

export default KitchenRequestsListItem;
