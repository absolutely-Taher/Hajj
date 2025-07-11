"use client";

import { faBox, faStore, faTruck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import Image from "next/image";
import Link from "next/link";
import { getStatusInfo } from "../_lib/utils/helpers";
import Button from "./Button";
import ViewInvoiceButton from "./ViewInvoiceButton";

function ProductsOrdersListItem({ order }) {
  // Order summary
  const orderCode = order?.orderCode || order?._id || order?.id;
  const date = order?.createdAt
    ? format(order?.createdAt || new Date(), "dd MMM, yyyy", {
        locale: ar,
      })
    : "-";
  const total = order?.totalPrice || order?.subtotalPrice || 0;
  let status = "pending";

  for (let event = order?.timeline?.length - 1; event >= 0; event--) {
    if (order?.timeline?.[event]?.isComplete) {
      status = order?.timeline?.[event]?.status;
      break;
    }
  }

  const items = order?.orderItems || [];
  const lastUpdated = order?.updatedAt
    ? format(order?.updatedAt || new Date(), "dd MMM, yyyy", {
        locale: ar,
      })
    : "-";
  const isPaid = order?.isPaid;
  const shippingAddress = order?.shippingAddressData
    ? `${order?.shippingAddressData?.city || ""}، ${
        order?.shippingAddressData?.state || ""
      }، ${order?.shippingAddressData?.street || ""}`
    : "-";

  const profitPercent = order?.paymentData?.systemProfitPercent ?? 5;
  const profit = Math.round(total * profitPercent) / 100;

  return (
    <li className="bg-white rounded-lg shadow-lg p-6 border border-gray-100 flex flex-col">
      {/* Header: Type and Parties */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="flex justify-center items-center rounded-full w-10 h-10 text-lg shadow bg-primary-50 text-primary-500 border border-primary-200">
            <FontAwesomeIcon icon={faBox} />
          </span>
          <span className="text-xs text-gray-500">طلب منتجات</span>
        </div>
        <span className="text-xs font-bold text-gray-700">
          كود الطلب: {orderCode}
        </span>
      </div>

      <div className="deal-direction mb-5">
        <div className="flex flex-col items-center z-10">
          <span className="flex justify-center items-center rounded-full w-12 lg:w-20 lg:h-20 h-12 text-lg shadow-md mb-2 bg-green-100 lg:text-2xl text-primary-400 border border-grey-200">
            <FontAwesomeIcon icon={faTruck} />
          </span>

          <p className="text-xs font-medium text-gray-700">
            {order?.suppliers?.length === 0
              ? "0؟؟"
              : order?.suppliers?.length === 1
              ? order?.suppliersData?.[0]?.name ?? "مورد واحد"
              : order?.suppliers?.length === 2
              ? "موردان"
              : order?.suppliers?.length <= 10
              ? `${order?.suppliers?.length} موردين`
              : `${order?.suppliers?.length} مورد`}
          </p>
          <p className="text-xs text-gray-500">مورد</p>
        </div>

        <div className="flex flex-col items-center z-10">
          <span className="flex justify-center items-center rounded-full w-12 lg:w-20 lg:h-20 h-12 text-lg shadow-md mb-2 bg-green-100 lg:text-2xl text-primary-400">
            <FontAwesomeIcon icon={faStore} />
          </span>

          <p className="text-xs font-medium text-gray-700">
            {order?.kitchenData?.name}
          </p>
          <p className="text-xs text-gray-500">مزكز إعاشة</p>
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
              {total?.toFixed(2) || "-"} ر.س
              <span className="text-xs font-normal text-green-600 bg-green-50 px-2 py-1 rounded-full ml-2">
                ربح: {profit?.toFixed(2) || "-"} ر.س ({profitPercent}%)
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
                getStatusInfo(status)?.color
              }`}
            >
              <FontAwesomeIcon
                icon={getStatusInfo(status)?.icon}
                className="ml-1"
              />
              {getStatusInfo(status)?.text}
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
              عدد المنتجات
            </p>
            <p className="font-bold text-gray-800">
              {items?.reduce((sum, item) => sum + item?.quantity, 0)}
            </p>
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
              المنتجات المطلوبة ({items?.length} منتج)
            </h3>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              إجمالي الكمية:{" "}
              {items?.reduce((sum, item) => sum + item?.quantity, 0)}
            </span>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
            <ul className="space-y-3">
              {items?.slice(0, 2)?.map((item, index) => (
                <li
                  key={item?._id || index}
                  className="bg-white rounded-lg p-3 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 group"
                >
                  <div className="flex items-start gap-3">
                    {/* Image Container */}
                    <div className="relative flex-shrink-0">
                      <div className="w-16 h-16 rounded-lg overflow-hidden border-2 border-gray-100 group-hover:border-primary-200 transition-colors duration-200">
                        <Image
                          src={item?.image}
                          alt={item?.title}
                          width={64}
                          height={64}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      {/* Quantity Badge */}
                      <div className="absolute -top-2 -right-2 bg-primary-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-md">
                        {item?.quantity}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-800 text-sm mb-1 line-clamp-2 group-hover:text-primary-600 transition-colors duration-200">
                        {item?.title}
                      </h4>

                      <div className="flex items-center justify-between flex-wrap text-xs text-gray-600">
                        <div className="flex items-center gap-2">
                          <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded-full font-medium">
                            {item?.price?.toFixed(2)} ر.س
                          </span>
                          <span className="text-gray-500">للمنتج</span>
                        </div>

                        <div className="text-right">
                          <div className="font-semibold text-gray-800">
                            {(item?.price * item?.quantity)?.toFixed(2)} ر.س
                          </div>
                          <div className="text-gray-500">إجمالي</div>
                        </div>
                      </div>

                      {/* Note if exists */}
                      {item?.note && (
                        <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded-md">
                          <p className="text-xs text-yellow-800">
                            <span className="font-medium">
                              ملاحظة من مركز الإعاشة:
                            </span>{" "}
                            {item?.note}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Show more indicator */}
            {items?.length > 2 && (
              <div className="mt-4 mx-auto text-center w-fit bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm text-sm font-medium text-gray-700">
                +{items?.length - 2} منتجات إضافية
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-xs text-gray-500 text-right border-t border-gray-100 pt-3 flex justify-between items-center">
        <span>آخر تحديث: {lastUpdated}</span>

        <span className="flex items-center gap-2">
          <Link href={`/admin/bills/product-order/${order?.orderCode}`}>
            <Button>عرض التفاصيل</Button>
          </Link>
          <ViewInvoiceButton type="product" requestData={order} />
        </span>
      </div>
    </li>
  );
}

export default ProductsOrdersListItem;
