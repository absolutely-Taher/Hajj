import {
  faBox,
  faCalendarAlt,
  faCheckCircle,
  faClock,
  faCreditCard,
  faExclamationTriangle,
  faMapMarkerAlt,
  faPhone,
  faShippingFast,
  faStore,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import Image from "next/image";

const getStatusInfo = (status) => {
  switch (status) {
    case "pending":
      return {
        color: "bg-yellow-100 text-yellow-700 border-yellow-200",
        icon: faClock,
        text: "قيد الانتظار",
      };
    case "shipped":
      return {
        color: "bg-blue-100 text-blue-700 border-blue-200",
        icon: faShippingFast,
        text: "تم الشحن",
      };
    case "delivered":
      return {
        color: "bg-green-100 text-green-700 border-green-200",
        icon: faCheckCircle,
        text: "تم التوصيل",
      };
    case "cancelled":
      return {
        color: "bg-red-100 text-red-700 border-red-200",
        icon: faExclamationTriangle,
        text: "ملغي",
      };
    default:
      return {
        color: "bg-gray-100 text-gray-700 border-gray-200",
        icon: faClock,
        text: "غير محدد",
      };
  }
};

const getSupplierStatusInfo = (status) => {
  switch (status) {
    case "pending":
      return {
        color: "bg-yellow-100 text-yellow-700",
        icon: faClock,
        text: "قيد الانتظار",
      };
    case "shipped":
      return {
        color: "bg-blue-100 text-blue-700",
        icon: faShippingFast,
        text: "تم الشحن",
      };
    case "delivered":
      return {
        color: "bg-green-100 text-green-700",
        icon: faCheckCircle,
        text: "تم التوصيل",
      };
    default:
      return {
        color: "bg-gray-100 text-gray-700",
        icon: faClock,
        text: "غير محدد",
      };
  }
};

function ProductOrderDetails({ order }) {
  let currentStatus = "pending";

  for (let event = order.timeline.length - 1; event >= 0; event--) {
    if (order.timeline[event].isComplete) {
      currentStatus = order.timeline[event].status;
      break;
    }
  }

  const statusInfo = getStatusInfo(currentStatus);

  // Group products by supplier
  const productsBySupplier = order.orderItems.reduce((acc, item) => {
    const supplierId = item.supplierId;
    if (!acc[supplierId]) {
      acc[supplierId] = [];
    }
    acc[supplierId].push(item);
    return acc;
  }, {});

  return (
    <article className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header Section */}
      <header className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-12 h-12 bg-primary-50 text-primary-500 rounded-lg border border-primary-200">
              <FontAwesomeIcon icon={faBox} className="text-xl" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                طلب منتجات #{order.orderCode}
              </h1>
              <p className="text-gray-600 mt-1">
                تم إنشاؤه في{" "}
                {format(new Date(order.createdAt), "EEEE، d MMMM yyyy", {
                  locale: ar,
                })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${statusInfo.color}`}
            >
              <FontAwesomeIcon icon={statusInfo.icon} className="text-sm" />
              <span className="font-medium text-sm">{statusInfo.text}</span>
            </div>

            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                order.isPaid
                  ? "bg-green-100 text-green-700 border-green-200"
                  : "bg-red-100 text-red-700 border-red-200"
              }`}
            >
              <FontAwesomeIcon icon={faCreditCard} className="text-sm" />
              <span className="font-medium text-sm">
                {order.isPaid ? "مدفوع" : "غير مدفوع"}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Order Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Products by Supplier Section */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faBox} className="text-primary-500" />
              المنتجات المطلوبة ({order.orderItems.length} منتج)
            </h2>

            <div className="space-y-6">
              {Object.entries(productsBySupplier).map(
                ([supplierId, products]) => {
                  const supplier = order.suppliersData.find(
                    (s) => s._id === supplierId
                  );
                  const supplierStatus =
                    order.suppliers.find((s) => s.supplierId === supplierId)
                      ?.status || "pending";
                  const supplierStatusInfo =
                    getSupplierStatusInfo(supplierStatus);

                  return (
                    <div
                      key={supplierId}
                      className="border border-gray-200 rounded-lg overflow-hidden"
                    >
                      {/* Supplier Header */}
                      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-8 h-8 bg-primary-100 text-primary-600 rounded-full">
                              <FontAwesomeIcon
                                icon={faStore}
                                className="text-sm"
                              />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">
                                {supplier?.name || "مورد غير محدد"}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {products.length} منتج
                              </p>
                            </div>
                          </div>
                          <div
                            className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${supplierStatusInfo.color}`}
                          >
                            <FontAwesomeIcon
                              icon={supplierStatusInfo.icon}
                              className="text-xs"
                            />
                            {supplierStatusInfo.text}
                          </div>
                        </div>
                      </div>

                      {/* Products List */}
                      <div className="p-4 space-y-3">
                        {products.map((item) => (
                          <article
                            key={item._id}
                            className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg border border-gray-200"
                          >
                            <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-gray-200 flex-shrink-0">
                              <Image
                                src={item.image.secure_url}
                                alt={item.title}
                                fill
                                className="object-cover"
                              />
                            </div>

                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-gray-900 truncate">
                                {item.title}
                              </h4>
                              <p className="text-sm text-gray-600 mt-1">
                                الكمية: {item.quantity} × {item.price} ر.س ={" "}
                                {item.quantity * item.price} ر.س
                              </p>
                              {item.note && (
                                <p className="text-sm text-gray-500 mt-1">
                                  ملاحظة: {item.note}
                                </p>
                              )}
                            </div>

                            <div className="text-right flex-shrink-0">
                              <p className="font-semibold text-gray-900">
                                {(item.quantity * item.price).toFixed(2)} ر.س
                              </p>
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </section>

          {/* Enhanced Timeline Section */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faClock} className="text-primary-500" />
              سير الطلب
            </h2>

            <div className="relative">
              <div className="absolute right-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>

              <div className="space-y-4">
                {order.timeline
                  .filter((event) => event.isComplete)
                  .map((event, index) => {
                    const eventStatusInfo = getStatusInfo(event.status);
                    const isLast = index === order.timeline.length - 1;

                    return (
                      <div
                        key={event._id}
                        className="relative flex items-start gap-4"
                      >
                        <div
                          className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                            isLast
                              ? "bg-primary-500 border-primary-500 text-white"
                              : "bg-white border-gray-300"
                          } flex-shrink-0 mt-1`}
                        >
                          <FontAwesomeIcon
                            icon={eventStatusInfo.icon}
                            className={`text-xs ${
                              isLast ? "text-white" : "text-gray-400"
                            }`}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div
                            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${eventStatusInfo.color}`}
                          >
                            <FontAwesomeIcon
                              icon={eventStatusInfo.icon}
                              className="text-xs"
                            />
                            {eventStatusInfo.text}
                          </div>
                          <p className="text-sm text-gray-600 mt-1">
                            {format(
                              new Date(event.occuredAt),
                              "EEEE، d MMMM yyyy 'في' h:mm a",
                              { locale: ar }
                            )}
                          </p>
                          {event.count !== undefined && (
                            <p className="text-xs text-gray-500 mt-1">
                              عدد الموردين: {event.count}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </section>
        </div>

        {/* Right Column - Summary & Parties */}
        <div className="space-y-6">
          {/* Financial Summary */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FontAwesomeIcon
                icon={faCreditCard}
                className="text-primary-500"
              />
              ملخص المالية
            </h2>

            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">المجموع الفرعي:</span>
                <span className="font-medium">
                  {order.subtotalPrice.toFixed(2)} ر.س
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">رسوم الشحن:</span>
                <span className="font-medium">
                  {order.shippingPrice.toFixed(2)} ر.س
                </span>
              </div>

              <div className="flex justify-between items-center py-3 border-t-2 border-gray-200">
                <span className="text-lg font-semibold text-gray-900">
                  الإجمالي:
                </span>
                <span className="text-lg font-bold text-primary-600">
                  {order.totalPrice.toFixed(2)} ر.س
                </span>
              </div>

              <div
                className={`mt-4 p-3 rounded-lg border ${
                  order.isPaid
                    ? "bg-green-50 border-green-200 text-green-700"
                    : "bg-red-50 border-red-200 text-red-700"
                }`}
              >
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faCreditCard} className="text-sm" />
                  <span className="font-medium">
                    {order.isPaid ? "تم الدفع بنجاح" : "في انتظار الدفع"}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Suppliers Summary */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faStore} className="text-primary-500" />
              ملخص الموردين
            </h2>

            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">عدد الموردين:</span>
                <span className="font-medium">
                  {order.suppliersData.length}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">عدد المنتجات:</span>
                <span className="font-medium">{order.orderItems.length}</span>
              </div>

              <div className="flex justify-between items-center py-2">
                <span className="text-gray-600">إجمالي الكمية:</span>
                <span className="font-medium">
                  {order.orderItems.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                  )}
                </span>
              </div>
            </div>

            {/* Suppliers Status */}
            <div className="mt-4 space-y-2">
              {order.suppliers.map((supplier) => {
                const supplierData = order.suppliersData.find(
                  (s) => s._id === supplier.supplierId
                );
                const supplierStatusInfo = getSupplierStatusInfo(
                  supplier.status
                );

                return (
                  <div
                    key={supplier._id}
                    className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                  >
                    <span className="text-sm font-medium text-gray-700">
                      {supplierData?.name || "مورد غير محدد"}
                    </span>
                    <div
                      className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${supplierStatusInfo.color}`}
                    >
                      <FontAwesomeIcon
                        icon={supplierStatusInfo.icon}
                        className="text-xs"
                      />
                      {supplierStatusInfo.text}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Parties Information */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faUsers} className="text-primary-500" />
              معلومات الأطراف
            </h2>

            <div className="space-y-4">
              {/* Kitchen */}
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <h3 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                  <FontAwesomeIcon
                    icon={faStore}
                    className="text-primary-500 text-sm"
                  />
                  المطبخ
                </h3>
                <p className="text-gray-700">{order.kitchenData.name}</p>
                <p className="text-sm text-gray-600 mt-1">
                  التقييم: {order.kitchenData.rating}/5
                </p>
              </div>

              {/* Suppliers */}
              {order.suppliersData.map((supplier) => (
                <div
                  key={supplier._id}
                  className="p-4 bg-blue-50 rounded-lg border border-blue-200"
                >
                  <h3 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faStore}
                      className="text-blue-500 text-sm"
                    />
                    المورد
                  </h3>
                  <p className="text-gray-700">{supplier.name}</p>
                  <p className="text-sm text-blue-600 mt-1">
                    نوع الحساب: {supplier.role}
                  </p>
                  <p className="text-sm text-gray-600">
                    التقييم: {supplier.rating}/5
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Shipping Address */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FontAwesomeIcon
                icon={faMapMarkerAlt}
                className="text-primary-500"
              />
              عنوان التوصيل
            </h2>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-gray-700">
                <FontAwesomeIcon
                  icon={faUsers}
                  className="text-gray-400 text-sm"
                />
                <span className="font-medium">
                  {order.shippingAddressData.first_name}{" "}
                  {order.shippingAddressData.last_name}
                </span>
              </div>

              <div className="flex items-center gap-2 text-gray-700">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="text-gray-400 text-sm"
                />
                <span>{order.shippingAddressData.phone_number}</span>
              </div>

              <div className="text-gray-700">
                <p>المبنى: {order.shippingAddressData.building}</p>
                <p>الطابق: {order.shippingAddressData.floor}</p>
                <p>الشقة: {order.shippingAddressData.apartment}</p>
                <p>الشارع: {order.shippingAddressData.street}</p>
                <p>المدينة: {order.shippingAddressData.city}</p>
                <p>المنطقة: {order.shippingAddressData.state}</p>
                <p>الرمز البريدي: {order.shippingAddressData.postal_code}</p>
              </div>
            </div>
          </section>

          {/* Order Information */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FontAwesomeIcon
                icon={faCalendarAlt}
                className="text-primary-500"
              />
              معلومات الطلب
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">رقم الطلب:</span>
                <span className="font-medium">{order.orderCode}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">تاريخ الإنشاء:</span>
                <span className="font-medium">
                  {format(new Date(order.createdAt), "dd/MM/yyyy", {
                    locale: ar,
                  })}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">آخر تحديث:</span>
                <span className="font-medium">
                  {format(new Date(order.updatedAt), "dd/MM/yyyy", {
                    locale: ar,
                  })}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">عدد المنتجات:</span>
                <span className="font-medium">{order.orderItems.length}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">عدد الموردين:</span>
                <span className="font-medium">
                  {order.suppliersData.length}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">إجمالي الكمية:</span>
                <span className="font-medium">
                  {order.orderItems.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                  )}
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}

export default ProductOrderDetails;
