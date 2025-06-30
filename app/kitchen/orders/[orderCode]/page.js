import PayButton from "@/app/_components/PayButton";
import { getOrderByCode } from "@/app/_lib/api/kitchenOrderAPI";
import {
  faBan,
  faBuilding,
  faCalendarAlt,
  faCheckCircle,
  faChevronLeft,
  faClock,
  faClockRotateLeft,
  faLocationDot,
  faPhone,
  faTruck,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";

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

export default async function Page({ params }) {
  const resolvedParams = await params;
  const { orderCode } = resolvedParams;
  const response = await getOrderByCode(orderCode);
  const order = response.data;

  // Defensive: fallback if order or suppliersData is missing
  if (!order || !order.suppliersData || !order.suppliers) {
    return (
      <div role="alert" className="p-6 text-center text-red-600">
        تعذر تحميل تفاصيل الطلب. يرجى المحاولة لاحقًا.
      </div>
    );
  }

  // Preprocess suppliers into a map for O(1) lookup and grouping
  const supplierMap = {};
  order.suppliersData.forEach((supplier, idx) => {
    supplierMap[supplier._id] = {
      ...supplier,
      status: order.suppliers[idx]?.status || "pending",
      items: [],
    };
  });
  // Group items by supplier
  order.orderItems.forEach((item) => {
    if (supplierMap[item.supplierId]) {
      supplierMap[item.supplierId].items.push(item);
    }
  });
  const suppliersList = Object.values(supplierMap);

  let status = "pending";
  let event;
  for (event = order.timeline.length - 1; event >= 0; event--) {
    if (order.timeline[event].isComplete) {
      status = order.timeline[event].status;
      break;
    }
  }
  const statusInfo = getStatusInfo(status);
  const paidStatusInfo = order.isPaid ? statusMap.paid : statusMap.unpaid;

  return (
    <div className="px-4 ssm:px-0 py-6" role="main">
      <Link
        href="/kitchen/orders"
        className="flex items-center gap-1 mb-2 text-primary-400 hover:underline text-sm"
        aria-label="رجوع لقائمة المشتريات"
      >
        <span>رجوع لقائمة المشتريات</span>
        <FontAwesomeIcon icon={faChevronLeft} />
      </Link>

      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <h1 className="text-2xl font-bold text-primary-500 mb-2" tabIndex={0}>
          تفاصيل الطلب #{order.orderCode}
        </h1>
        <div className="flex flex-wrap gap-2" aria-label="حالة الطلب والدفع">
          <span
            className={`px-3 py-1 rounded-full text-sm inline-flex items-center gap-2 ${statusInfo.color}`}
            role="status"
            aria-label={`حالة الطلب: ${statusInfo.text}`}
          >
            <FontAwesomeIcon icon={statusInfo.icon} />
            <span>{statusInfo.text}</span>
          </span>
          <span
            className={`px-3 py-1 rounded-full text-sm inline-flex items-center gap-2 ${paidStatusInfo.color}`}
            role="status"
            aria-label={`حالة الدفع: ${paidStatusInfo.text}`}
          >
            <FontAwesomeIcon icon={paidStatusInfo.icon} />
            <span>{paidStatusInfo.text}</span>
          </span>
          {!order.isPaid && (
            <PayButton orderType="productOrder" orderID={order.id} />
          )}
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Items Section - Grouped by Supplier */}
        <div className="lg:col-span-2 space-y-6">
          <section
            className="bg-white rounded-lg shadow-sm p-6"
            aria-labelledby="order-items-heading"
          >
            <h2
              id="order-items-heading"
              className="text-xl font-semibold text-secondary-800 mb-4"
            >
              المنتجات المطلوبة
            </h2>
            <div className="space-y-8">
              {suppliersList.map((supplier) => (
                <div
                  key={supplier._id}
                  className="mb-6"
                  aria-label={`مورد: ${supplier.name}`}
                >
                  <div className="flex items-center gap-2 mb-2 pb-2 border-b-2 border-b-gray-700">
                    <FontAwesomeIcon
                      icon={faTruck}
                      className="text-primary-500"
                      aria-hidden="true"
                    />
                    <span
                      className="font-medium text-primary-700 text-lg"
                      tabIndex={0}
                    >
                      {supplier.name}
                    </span>
                    <span
                      className={`ml-2 px-2 py-1 rounded-full text-xs inline-flex items-center gap-1 ${
                        getStatusInfo(supplier.status).color
                      }`}
                      role="status"
                      aria-label={`حالة المورد: ${
                        getStatusInfo(supplier.status).text
                      }`}
                    >
                      <FontAwesomeIcon
                        icon={getStatusInfo(supplier.status).icon}
                      />
                      <span>{getStatusInfo(supplier.status).text}</span>
                    </span>
                  </div>

                  <ul className="space-y-4" role="list">
                    {supplier.items.length === 0 ? (
                      <li className="text-gray-500 text-sm">
                        لا توجد منتجات لهذا المورد.
                      </li>
                    ) : (
                      supplier.items.map((item) => (
                        <li
                          key={item._id}
                          className="bg-gray-50 hover:bg-gray-200 rounded-lg"
                          tabIndex={0}
                        >
                          <Link
                            href={`/kitchen/supplies/${item.slug}`}
                            className="flex flex-col p-4 focus:outline-primary-400"
                            aria-label={`تفاصيل المنتج: ${item.title}`}
                          >
                            <div className="flex gap-4 w-full">
                              <div className="relative w-24 h-24 flex-shrink-0">
                                <Image
                                  src={
                                    item.image?.secure_url ||
                                    "/default-image.webp"
                                  }
                                  alt={
                                    item.title
                                      ? `صورة ${item.title}`
                                      : "صورة المنتج"
                                  }
                                  fill
                                  className="object-cover rounded-lg"
                                  sizes="(max-width: 768px) 100vw, 200px"
                                  priority={true}
                                />
                              </div>
                              <div className="flex-grow">
                                <h3
                                  className="font-medium text-secondary-800"
                                  tabIndex={0}
                                >
                                  {item.title || "منتج بدون اسم"}
                                </h3>
                                <div className="text-sm text-gray-600 mt-1">
                                  <p>الكمية: {item.quantity ?? "-"}</p>
                                  <p>السعر: {item.price ?? "-"} ريال</p>
                                  {item.note && (
                                    <p className="mt-2 text-gray-700">
                                      <span className="font-medium">
                                        ملاحظات:
                                      </span>{" "}
                                      {item.note}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="text-left">
                                <p className="font-medium text-primary-500">
                                  {item.price && item.quantity
                                    ? item.price * item.quantity
                                    : "-"}{" "}
                                  ريال
                                </p>
                              </div>
                            </div>
                          </Link>
                        </li>
                      ))
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Timeline Section */}
          <section
            className="bg-white rounded-lg shadow-sm p-6"
            aria-labelledby="timeline-heading"
          >
            <h2
              id="timeline-heading"
              className="text-xl font-semibold text-secondary-800 mb-4"
            >
              سجل الطلب
            </h2>
            <div className="space-y-4">
              {order.timeline &&
              order.timeline.filter((event) => event.isComplete).length > 0 ? (
                order.timeline
                  .filter((event) => event.isComplete)
                  .map((event) => (
                    <div key={event._id} className="flex items-start gap-4">
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center ${
                          getStatusInfo(event.status).color
                        }`}
                        aria-label={`حالة: ${getStatusInfo(event.status).text}`}
                      >
                        <FontAwesomeIcon
                          icon={getStatusInfo(event.status).icon}
                        />
                      </div>
                      <div className="flex-grow">
                        <p className="font-medium text-secondary-800">
                          {getStatusInfo(event.status).text}
                        </p>
                        <p className="text-sm text-gray-600">
                          {event.occuredAt
                            ? format(event.occuredAt, "MMM d, yyyy")
                            : "-"}
                        </p>
                      </div>
                    </div>
                  ))
              ) : (
                <div className="text-gray-500 text-sm">لا يوجد سجل للطلب.</div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Order Summary */}
          <section
            className="bg-white rounded-lg shadow-sm p-6"
            aria-labelledby="summary-heading"
          >
            <h2
              id="summary-heading"
              className="text-xl font-semibold text-secondary-800 mb-4"
            >
              ملخص الطلب
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>عدد المنتجات</span>
                <span>{order.orderItems?.length ?? "-"}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>المجموع الفرعي</span>
                <span>{order.subtotalPrice ?? "-"} ريال</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>تكلفة الشحن</span>
                <span>{order.shippingPrice ?? "-"} ريال</span>
              </div>
              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between font-semibold text-secondary-800">
                  <span>الإجمالي</span>
                  <span>{order.totalPrice ?? "-"} ريال</span>
                </div>
              </div>
            </div>
          </section>

          {/* Customer Information */}
          <section
            className="bg-white rounded-lg shadow-sm p-6"
            aria-labelledby="customer-info-heading"
          >
            <h2
              id="customer-info-heading"
              className="text-xl font-semibold text-secondary-800 mb-4"
            >
              معلومات العميل
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FontAwesomeIcon
                  icon={faUser}
                  className="text-primary-500"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-secondary-800">
                    {order.shippingAddressData?.first_name || "-"}{" "}
                    {order.shippingAddressData?.last_name || ""}
                  </p>
                  <p className="text-sm text-gray-600">العميل</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="text-primary-500"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-secondary-800">
                    {order.shippingAddressData?.phone_number || "-"}
                  </p>
                  <p className="text-sm text-gray-600">رقم الهاتف</p>
                </div>
              </div>
            </div>
          </section>

          {/* Shipping Address */}
          <section
            className="bg-white rounded-lg shadow-sm p-6"
            aria-labelledby="address-heading"
          >
            <h2
              id="address-heading"
              className="text-xl font-semibold text-secondary-800 mb-4"
            >
              عنوان التوصيل
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="text-primary-500 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-secondary-800">
                    {order.shippingAddressData?.street || "-"}
                  </p>
                  <p className="text-sm text-gray-600">
                    {order.shippingAddressData?.building || "-"} -{" "}
                    {order.shippingAddressData?.floor || "-"} -{" "}
                    {order.shippingAddressData?.apartment || "-"}
                  </p>
                  <p className="text-sm text-gray-600">
                    {order.shippingAddressData?.city || "-"},{" "}
                    {order.shippingAddressData?.state || "-"}
                  </p>
                  <p className="text-sm text-gray-600">
                    {order.shippingAddressData?.postal_code || "-"}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Order Details */}
          <section
            className="bg-white rounded-lg shadow-sm p-6"
            aria-labelledby="details-heading"
          >
            <h2
              id="details-heading"
              className="text-xl font-semibold text-secondary-800 mb-4"
            >
              تفاصيل إضافية
            </h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <FontAwesomeIcon
                  icon={faCalendarAlt}
                  className="text-primary-500"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-secondary-800">تاريخ الطلب</p>
                  <p className="text-sm text-gray-600">
                    {order.createdAt
                      ? format(order.createdAt, "d MMM, yyyy")
                      : "-"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FontAwesomeIcon
                  icon={faBuilding}
                  className="text-primary-500"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-secondary-800">المطبخ</p>
                  <p className="text-sm text-gray-600">
                    {order.kitchenData?.name || "-"}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
