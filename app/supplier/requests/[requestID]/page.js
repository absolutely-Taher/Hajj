import RequestStatusButton from "@/app/_components/RequestStatusButton";
import { getRequest } from "@/app/_lib/api/supplierRequestsAPI";
import {
  faBoxesPacking,
  faBoxOpen,
  faCalendarDay,
  faChevronLeft,
  faClock,
  faFileInvoice,
  faLocationDot,
  faMoneyBill,
  faPhone,
  faReceipt,
  faStore,
  faTruck,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import Button from "../../../_components/Button";

export default async function Page({ params }) {
  const resolvedParams = await params;
  const { requestID } = resolvedParams;

  const request = await getRequest(requestID);

  // Use the new request data structure
  const requestData = request;
  const orderData = requestData.orderData;
  const kitchenData = orderData?.kitchenData;
  const addressData = orderData?.shippingAddressData;

  // Status badge color
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "shipped":
        return "bg-blue-100 text-blue-800";
      case "delivered":
        return "bg-emerald-100 text-emerald-800";
      // return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "pending":
        return "يتم تجهيزه";
      case "shipped":
        return "خارج للتوصيل";
      case "delivered":
        return "تم التسليم";
      default:
        return "غير معروف";
    }
  };

  const getActionButtons = (status) => {
    switch (status) {
      case "pending":
        return (
          <>
            <RequestStatusButton
              orderType="product"
              status={status}
              orderID={request.orderId}
            />

            {/* <Button
              type="custom"
              classes="bg-red-500 text-white hover:bg-red-600"
            >
              <FontAwesomeIcon icon={faXmark} className="ml-2" />
              رفض الطلب
            </Button> */}
          </>
        );
      case "shipped":
        return (
          <>
            <RequestStatusButton
              orderType="product"
              status={status}
              orderID={request.orderId}
            />

            <Button
              type="custom"
              classes="border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white"
            >
              <FontAwesomeIcon icon={faFileInvoice} className="ml-2" />
              عرض الفاتورة
            </Button>
          </>
        );
      case "delivered":
        return (
          <Button
            type="custom"
            classes="border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white"
          >
            <FontAwesomeIcon icon={faFileInvoice} className="ml-2" />
            عرض الفاتورة
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="rtl mb-8 mt-3">
      {/* Breadcrumb and back button */}
      <nav className="flex items-center mb-6 text-sm">
        <Link
          href="/supplier/requests"
          className="text-primary-500 flex items-center gap-1 hover:underline"
        >
          <span>العودة إلى قائمة الطلبات</span>
          <FontAwesomeIcon icon={faChevronLeft} className="ml-1" />
        </Link>
      </nav>

      {/* Header section */}
      <header className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-secondary-800">
              طلب توريد #{orderData?.orderCode}
            </h1>

            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(
                request.status
              )}`}
            >
              {getStatusText(request.status)}
            </span>

            {orderData?.isPaid !== undefined && (
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  orderData.isPaid
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                <FontAwesomeIcon icon={faReceipt} className="ml-1" />
                {orderData.isPaid ? "مدفوع" : "غير مدفوع"}
              </span>
            )}
          </div>

          <p className="text-gray-600">
            تاريخ الطلب:{" "}
            {format(new Date(requestData.createdAt), "MMM d, yyyy - HH:mm")} |
            آخر تحديث:{" "}
            {format(new Date(requestData.updatedAt), "MMM d, yyyy - HH:mm")}
          </p>
        </div>

        <div className="flex gap-2 mt-4 md:mt-0">
          {getActionButtons(requestData.status)}
        </div>
      </header>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Right Column - Products and Delivery Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Products Details */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center gap-2">
              <FontAwesomeIcon
                icon={faBoxesPacking}
                className="text-primary-500"
              />
              المنتجات المطلوبة
            </h2>

            <div className="space-y-4">
              {requestData.orderItems.map((item, index) => (
                <div
                  key={item._id}
                  className="border flex items-start gap-4 border-gray-200 rounded-lg p-4"
                >
                  <Image
                    src={item.image?.secure_url || "/default-image.svg"}
                    alt={item.title}
                    width={80}
                    height={80}
                    className="rounded-lg border object-cover"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold text-secondary-800 mb-2">
                      {item.title}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                      <div>
                        <label className="text-sm text-gray-500">الكمية</label>
                        <p className="font-medium">{item.quantity} وحدة</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">
                          السعر للوحدة
                        </label>
                        <p className="font-medium">{item.price} ر.س</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">المجموع</label>
                        <p className="font-medium text-primary-600">
                          {(item.quantity * item.price).toLocaleString()} ر.س
                        </p>
                      </div>
                    </div>

                    {item.note && (
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <div className="flex items-center gap-2 text-blue-700 mb-1">
                          <FontAwesomeIcon icon={faBoxOpen} />
                          <label className="font-medium text-sm">ملاحظة</label>
                        </div>
                        <p className="text-blue-600 text-sm">{item.note}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Total Summary */}
              <div className="bg-gray-50 flex justify-between items-center p-4 rounded-lg">
                <span className="font-semibold text-secondary-800">
                  المجموع الإجمالي
                </span>
                <span className="font-bold text-primary-600 text-xl">
                  {requestData.totalPrice.toLocaleString()} ر.س
                </span>
              </div>
            </div>
          </section>

          {/* Delivery Details */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faTruck} className="text-primary-500" />
              تفاصيل التسليم
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm text-gray-500 flex items-center gap-1">
                  <FontAwesomeIcon icon={faUser} className="text-primary-400" />
                  اسم المستلم
                </label>
                <p className="font-medium">
                  {addressData?.first_name} {addressData?.last_name}
                </p>
              </div>

              <div>
                <label className="text-sm text-gray-500 flex items-center gap-1">
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="text-primary-400"
                  />
                  رقم الهاتف
                </label>
                <p className="font-medium">{addressData?.phone_number}</p>
              </div>

              <div className="md:col-span-2">
                <label className="text-sm text-gray-500 flex items-center gap-1">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="text-primary-400"
                  />
                  العنوان
                </label>
                <p className="font-medium">
                  {addressData?.city}, {addressData?.state}
                </p>
                <p className="text-gray-600 text-sm">
                  {addressData?.street}، مبنى {addressData?.building}، طابق{" "}
                  {addressData?.floor}، شقة {addressData?.apartment}
                </p>
                {addressData?.postal_code && (
                  <p className="text-gray-600 text-sm">
                    الرمز البريدي: {addressData.postal_code}
                  </p>
                )}
              </div>

              <div>
                <label className="text-sm text-gray-500 flex items-center gap-1">
                  <FontAwesomeIcon
                    icon={faCalendarDay}
                    className="text-primary-400"
                  />
                  تاريخ الطلب
                </label>
                <p className="font-medium">
                  {format(new Date(requestData.createdAt), "MMM d, yyyy")}
                </p>
              </div>

              <div>
                <label className="text-sm text-gray-500 flex items-center gap-1">
                  <FontAwesomeIcon
                    icon={faClock}
                    className="text-primary-400"
                  />
                  وقت الطلب
                </label>
                <p className="font-medium">
                  {format(new Date(requestData.createdAt), "HH:mm")}
                </p>
              </div>
            </div>
          </section>

          {/* Timeline Status */}
          {orderData?.timeline && orderData.timeline.length > 0 && (
            <section className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center gap-2">
                <FontAwesomeIcon icon={faClock} className="text-primary-500" />
                سجل حالة الطلب
              </h2>
              <div className="space-y-3">
                {/* {orderData.timeline
                  .filter((event) => event.isComplete)
                  .map((timeline, index) => ( */}
                <div
                  key={request._id}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                >
                  <div
                    className={`w-3 h-3 rounded-full ${
                      request.status === "pending"
                        ? "bg-yellow-500"
                        : request.status === "shipped"
                        ? "bg-blue-500"
                        : request.status === "delivered"
                        ? "bg-emerald-500"
                        : "bg-gray-500"
                    }`}
                  ></div>

                  <div className="flex-1">
                    <p className="font-medium text-secondary-800">
                      {request.status === "pending"
                        ? "قيد الانتظار"
                        : request.status === "shipped"
                        ? "خارج للتوصيل"
                        : request.status === "delivered"
                        ? "تم التسليم"
                        : request.status}
                    </p>
                    <p className="text-sm text-gray-500">
                      {format(
                        new Date(request.updatedAt),
                        "MMM d, yyyy - HH:mm"
                      )}
                    </p>
                  </div>
                </div>
                {/* ))} */}
              </div>
            </section>
          )}
        </div>

        {/* Left Column - Kitchen Info and Payment */}
        <div className="space-y-6">
          {/* Kitchen Info */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faUser} className="text-primary-500" />
              معلومات المطبخ
            </h2>

            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex justify-center items-center h-16 w-16 rounded-full overflow-hidden bg-green-100 border-1 border-primary-300">
                  <FontAwesomeIcon
                    icon={faStore}
                    className="text-2xl text-green-600"
                  />
                </div>

                <div>
                  <h3 className="font-bold text-lg text-secondary-800">
                    {kitchenData?.name || "مطبخ غير محدد"}
                  </h3>
                  <span className="px-2 py-1 rounded-full bg-gray-100 text-xs text-gray-600 mt-1">
                    <FontAwesomeIcon icon={faStore} className="ml-1" />
                    مركز إعاشة
                  </span>
                </div>
              </div>

              {/* <div>
                <label className="text-sm text-gray-500">معرف المطبخ</label>
                <p className="font-medium text-sm text-gray-600">
                  {kitchenData?._id}
                </p>
              </div> */}

              {/* <div>
                <label className="text-sm text-gray-500">الدور</label>
                <p className="font-medium">{kitchenData?.role || "مطبخ"}</p>
              </div> */}

              <div>
                <label className="text-sm text-gray-500">رقم الهاتف</label>
                <p className="font-medium">
                  {addressData?.phone_number || "غير محدد"}
                </p>
              </div>

              {/* <div>
                <label className="text-sm text-gray-500">
                  البريد الإلكتروني
                </label>
                <p className="font-medium text-gray-600">غير متوفر</p>
              </div> */}
            </div>
          </section>

          {/* Payment Details */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center gap-2">
              <FontAwesomeIcon
                icon={faMoneyBill}
                className="text-primary-500"
              />
              تفاصيل الدفع
            </h2>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-500">حالة الدفع</label>
                <p
                  className={`font-medium ${
                    orderData?.isPaid ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {orderData?.isPaid ? "مدفوع" : "غير مدفوع"}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">المبلغ الإجمالي</span>
                  <span className="font-medium">
                    {requestData.totalPrice.toLocaleString()} ر.س
                  </span>
                </div>

                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">رسوم الشحن</span>
                  <span className="font-medium text-emerald-600">
                    {orderData?.shippingPrice || 0} ر.س
                  </span>
                </div>

                <div className="flex justify-between pt-2 border-t border-gray-100">
                  <span className="font-medium">المجموع النهائي</span>
                  <span className="font-medium text-primary-600">
                    {orderData?.totalPrice?.toLocaleString() ||
                      requestData.totalPrice.toLocaleString()}{" "}
                    ر.س
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Request Information */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center gap-2">
              <FontAwesomeIcon
                icon={faFileInvoice}
                className="text-primary-500"
              />
              معلومات الطلب
            </h2>

            <div className="space-y-4">
              {/* <div>
                <label className="text-sm text-gray-500">معرف الطلب</label>
                <p className="font-medium text-sm text-gray-600">
                  {requestData._id}
                </p>
              </div>

              <div>
                <label className="text-sm text-gray-500">
                  معرف الطلب الأصلي
                </label>
                <p className="font-medium text-sm text-gray-600">
                  {requestData.orderId}
                </p>
              </div>

              <div>
                <label className="text-sm text-gray-500">معرف المورد</label>
                <p className="font-medium text-sm text-gray-600">
                  {requestData.supplierId}
                </p>
              </div> */}

              <div>
                <label className="text-sm text-gray-500">عدد المنتجات</label>
                <p className="font-medium">
                  {requestData.orderItems?.length || 0} منتج
                </p>
              </div>

              <div>
                <label className="text-sm text-gray-500">تاريخ الإنشاء</label>
                <p className="font-medium">
                  {format(new Date(requestData.createdAt), "MMM d, yyyy")}
                </p>
              </div>

              <div>
                <label className="text-sm text-gray-500">آخر تحديث</label>
                <p className="font-medium">
                  {format(new Date(requestData.updatedAt), "MMM d, yyyy")}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
