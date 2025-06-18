"use client";

import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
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
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import Button from "../../_components/Button";

export default function Page() {
  const mealOrders = useSelector((state) => state.mealsOrder.mealsOrder);

  const searchParams = useSearchParams();

  // Get filter parameters from URL
  const searchFilter = searchParams.get("search");
  const sortBy = searchParams.get("sortBy");
  const statusFilter = searchParams.get("status");

  // Filter and sort the orders
  let filteredOrders = mealOrders.filter((order) => {
    // Apply search filter
    if (searchFilter) {
      const searchLower = searchFilter.toLowerCase();
      return (
        order.orderCode.toLowerCase().includes(searchLower) ||
        order.orderItems.some((item) =>
          item.title.toLowerCase().includes(searchLower)
        ) ||
        order.campaignData.name.toLowerCase().includes(searchLower)
      );
    }
    return true;
  });

  // Apply status filter
  if (statusFilter && statusFilter !== "all") {
    filteredOrders = filteredOrders.filter((order) => {
      const latestStatus = order.timeline[order.timeline.length - 1].status;
      return latestStatus === statusFilter;
    });
  }

  // Apply sorting
  if (sortBy) {
    let [field, direction] = sortBy.split("-");
    filteredOrders.sort((a, b) => {
      let valueA, valueB;

      switch (field) {
        case "date":
          valueA = new Date(a.createdAt);
          valueB = new Date(b.createdAt);
          break;
        case "price":
          valueA = a.totalPrice;
          valueB = b.totalPrice;
          break;
        case "code":
          valueA = a.orderCode;
          valueB = b.orderCode;
          break;
        default:
          return 0;
      }

      return direction === "asc"
        ? valueA > valueB
          ? 1
          : -1
        : valueA < valueB
        ? 1
        : -1;
    });
  }

  return (
    <div className="rtl mb-8 mt-3">
      <h1 className="text-2xl font-bold text-primary-500 mb-6">
        طلبات الوجبات
      </h1>

      {/* Filters Header */}
      <FiltersAndSoretrs
        includeSearch={true}
        sorters={[
          { value: "date-desc", label: "التاريخ (الأحدث)" },
          { value: "date-asc", label: "التاريخ (الأقدم)" },
          { value: "price-desc", label: "السعر (من الأعلى)" },
          { value: "price-asc", label: "السعر (من الأقل)" },
          { value: "code-asc", label: "رقم الطلب (تصاعدي)" },
          { value: "code-desc", label: "رقم الطلب (تنازلي)" },
        ]}
        statuses={[
          { value: "all", label: "جميع الحالات" },
          { value: "pending", label: "قيد الانتظار" },
          { value: "shipped", label: "تم الشحن" },
          { value: "delivered", label: "تم التوصيل" },
        ]}
      />

      {/* Meal Requests List */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-secondary-800">
            قائمة طلبات الوجبات
          </h2>
          <span className="text-sm text-gray-500">
            إجمالي: {filteredOrders.length}{" "}
            {filteredOrders.length === 1 ? "طلب" : "طلبات"}
          </span>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center shadow-sm">
            <p className="text-lg text-secondary-800">
              لا توجد طلبات تطابق معايير البحث
            </p>

            <p className="text-sm text-gray-500 mt-2">
              يرجى تغيير معايير البحث أو الفلترة وإعادة المحاولة
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {filteredOrders.map((order) => {
              const latestStatus = order.timeline[order.timeline.length - 1];
              const statusInfo = {
                pending: {
                  text: "قيد الانتظار",
                  color: "bg-amber-100 text-amber-600",
                },
                shipped: {
                  text: "تم الشحن",
                  color: "bg-blue-100 text-blue-600",
                },
                delivered: {
                  text: "تم التوصيل",
                  color: "bg-green-100 text-green-600",
                },
              }[latestStatus.status];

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
                    <div className="flex items-center gap-3">
                      <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-primary-300">
                        <Image
                          src={order.orderItems[0].image.secure_url}
                          width={64}
                          height={64}
                          alt={`شعار ${order.campaignData.name}`}
                          className="object-cover"
                        />
                      </div>

                      <div>
                        <h3 className="font-bold text-lg text-secondary-800">
                          {order.campaignData.name}
                        </h3>
                        <div
                          className={`px-2 py-1 mt-1 rounded-full text-xs inline-flex items-center gap-1 ${statusInfo.color}`}
                        >
                          <span>{statusInfo.text}</span>
                        </div>
                      </div>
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
                          <FontAwesomeIcon
                            icon={faUtensils}
                            className="text-primary-400"
                          />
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
                          {format(order.createdAt, "MMM d, yyyy")}
                        </span>
                      </div>

                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <FontAwesomeIcon
                            icon={faClock}
                            className="text-primary-400"
                          />
                          وقت الطلب
                        </span>
                        <span className="font-medium">
                          {format(order.createdAt, "a h:mm:ss")}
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
                          {`${order.shippingAddressData.street}, ${order.shippingAddressData.city}`}
                        </span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="w-full lg:w-auto flex justify-end">
                      <Link href={`/kitchen/requests/${order.orderCode}`}>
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
                  </div>

                  {/* Order Items Summary */}
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <span className="text-xs text-gray-500 mb-1 block">
                      تفاصيل الطلب:
                    </span>

                    <div className="text-sm text-secondary-800 bg-gray-50 p-2 rounded">
                      {order.orderItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex justify-between items-center"
                        >
                          <span>{item.title}</span>
                          <span className="text-gray-600">
                            {item.quantity} × {item.price} ر.س
                          </span>
                        </div>
                      ))}

                      <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-200">
                        <span className="font-bold">الإجمالي</span>
                        <span className="font-bold text-primary-500">
                          {order.totalPrice} ر.س
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
