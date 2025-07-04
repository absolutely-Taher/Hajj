"use client";

import {
  faBuilding,
  faCalendarDay,
  faClock,
  faEye,
  faLocationDot,
  faNoteSticky,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";
import { getStatusInfo } from "../_lib/utils/helpers";
import Button from "./Button";

function SurplusRequestsListItem({ order }) {
  const user = useSelector((state) => state.auth.user);

  return (
    <li
      key={order?.id}
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-gray-100 p-4"
    >
      <div className="flex items-start lg:items-center flex-col lg:flex-row gap-4">
        {/* Charity Info */}
        <div className="flex items-center gap-3">
          <span className="flex justify-center items-center h-16 w-16 rounded-full overflow-hidden bg-green-100 border-1 border-primary-300">
            <FontAwesomeIcon
              icon={faTruck}
              className="text-2xl text-green-600"
            />
          </span>

          <span>
            <h3 className="font-bold text-lg text-secondary-800 lg:max-w-20 truncate">
              {order?.userData?.name}
            </h3>

            <span className="px-2 py-1 rounded-full bg-gray-100 text-xs text-gray-600 mt-1">
              <FontAwesomeIcon icon={faTruck} className="ml-1" />
              مورد
            </span>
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
            <span className="font-medium">{order?.orderCode}</span>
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
              {format(order?.createdAt || new Date(), "MMM d, yyyy")}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon icon={faClock} className="text-primary-400" />
              وقت الطلب
            </span>
            <span className="font-medium">
              {format(order?.createdAt || new Date(), "a h:mm:ss")}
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
              {order?.shippingAddressData?.district},{" "}
              {order?.shippingAddressData?.street}
            </span>
            <span className="font-medium">
              {order?.shippingAddressData?.state},{" "}
              {order?.shippingAddressData?.city}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon icon={faBuilding} className="text-primary-400" />
              الجمعية
            </span>
            <span className="font-medium">{order?.charityData?.name}</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="w-full lg:w-auto flex justify-end">
          <Link
            href={`/${user?.role?.toLowerCase()}/surplus-requests/${order?.id}`}
          >
            <Button type="regular" size="md" classes="whitespace-nowrap">
              <FontAwesomeIcon icon={faEye} />
              <span>عرض التفاصيل</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Surplus Details Summary */}
      <div className="mt-3 pt-3 border-t border-gray-100">
        <span className="text-xs text-gray-500 mb-1 block">تفاصيل التبرع:</span>

        <div className="text-sm text-secondary-800 bg-gray-50 p-2 rounded">
          <div className="flex justify-between items-center">
            <span className="font-medium">الوصف:</span>
            <span className="text-gray-600 line-clamp-1">
              {order?.description}
            </span>
          </div>

          {order?.images && order?.images?.length > 0 && (
            <div className="flex gap-2 mt-2 pt-2 border-t border-gray-200">
              <span className="text-xs text-gray-500">الصور:</span>
              <ul className="flex gap-1">
                {order?.images?.slice(0, 3)?.map((image, index) => (
                  <li
                    key={image?._id}
                    className="relative w-25 h-25 rounded overflow-hidden border border-gray-200"
                  >
                    <Image
                      src={image}
                      alt={`صورة ${index + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </li>
                ))}
                {order?.images?.length > 3 && (
                  <li className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center bg-gray-50">
                    <span className="text-xs text-gray-500">
                      +{order?.images?.length - 3}
                    </span>
                  </li>
                )}
              </ul>
            </div>
          )}

          <ul className="flex gap-2 items-center mt-2 pt-2 border-t border-gray-200">
            <span className="font-bold">الحالة:</span>
            {order?.timeline?.map((event) => (
              <li
                key={event?.id}
                className={`font-bold px-2 py-1 ml-2 rounded text-xs ${
                  getStatusInfo(event?.status)?.color
                }`}
              >
                <FontAwesomeIcon
                  icon={getStatusInfo(event?.status)?.icon}
                  className="ml-1"
                />
                {getStatusInfo(event?.status)?.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

export default SurplusRequestsListItem;
