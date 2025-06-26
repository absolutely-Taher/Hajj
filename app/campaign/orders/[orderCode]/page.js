import { getOrder } from "@/app/_lib/api/campaignOrderAPI";
import {
  faBan,
  faBuilding,
  faCalendarAlt,
  faCheckCircle,
  faChevronLeft,
  faClock,
  faClockRotateLeft,
  faExclamationTriangle,
  faLocationDot,
  faMapPin,
  faPhone,
  faShieldAlt,
  faStar,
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
        description: "تم استلام طلبك وجاري معالجته",
      };
    case "shipped":
      return {
        color: "bg-blue-100 text-blue-700",
        icon: faTruck,
        text: "خارج للتوصيل",
        description: "طلبك في الطريق إليك",
      };
    case "delivered":
      return {
        color: "bg-green-100 text-green-700",
        icon: faCheckCircle,
        text: "تم التسليم",
        description: "تم تسليم طلبك بنجاح",
      };
    case "cancelled":
      return {
        color: "bg-red-100 text-red-700",
        icon: faBan,
        text: "تم الرفض",
        description: "تم إلغاء طلبك",
      };
    default:
      return {
        color: "bg-gray-100 text-gray-700",
        icon: faClockRotateLeft,
        text: "قيد الانتظار",
        description: "تم استلام طلبك",
      };
  }
};

// Timeline steps for progress indicator
const timelineSteps = [
  { status: "pending", label: "تم الطلب", icon: faClock },
  { status: "shipped", label: "خارج للتوصيل", icon: faTruck },
  { status: "delivered", label: "تم التسليم", icon: faShieldAlt },
];

export default async function Page({ params }) {
  const { orderCode } = await params;

  try {
    const response = await getOrder(orderCode);
    const order = response.data;

    let currentStatus = order.timeline[order.timeline.length - 1].status;

    const statusInfo = getStatusInfo(currentStatus);
    const paidStatusInfo = order.isPaid ? statusMap.paid : statusMap.unpaid;
    const totalItems = order.orderItems.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    return (
      <div className="px-4 ssm:px-0 pb-6">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 mb-6 text-sm text-gray-600">
          <Link href="/campaign" className="hover:text-primary-500">
            الرئيسية
          </Link>
          <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
          <Link href="/campaign/orders" className="hover:text-primary-500">
            الطلبات
          </Link>
          <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
          <span className="text-primary-500 font-medium">
            طلب #{order.orderCode}
          </span>
        </nav>

        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-primary-500 mb-2">
              تفاصيل الطلب #{order.orderCode}
            </h1>
            <p className="text-gray-600">
              تم الطلب في{" "}
              {format(
                new Date(order.createdAt),
                "EEEE, d MMMM yyyy 'في' HH:mm"
              )}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span
              className={`px-3 py-1 rounded-full text-sm inline-flex items-center gap-2 ${statusInfo.color}`}
            >
              <FontAwesomeIcon icon={statusInfo.icon} />
              <span>{statusInfo.text}</span>
            </span>
            <span
              className={`px-3 py-1 rounded-full text-sm inline-flex items-center gap-2 ${paidStatusInfo.color}`}
            >
              <FontAwesomeIcon icon={paidStatusInfo.icon} />
              <span>{paidStatusInfo.text}</span>
            </span>
          </div>
        </header>

        {/* Order Progress Timeline */}
        <section className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-xl font-semibold text-secondary-800 mb-6">
            حالة الطلب
          </h2>

          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              {timelineSteps.map((step, index) => {
                const isActive =
                  timelineSteps.findIndex((s) => s.status === currentStatus) >=
                  index;
                const isCurrent = step.status === currentStatus;

                return (
                  <div key={step.status} className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                        isActive
                          ? isCurrent
                            ? "bg-primary-500 text-white"
                            : "bg-green-500 text-white"
                          : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      <FontAwesomeIcon icon={step.icon} className="text-sm" />
                    </div>
                    <span
                      className={`text-xs text-center ${
                        isActive ? "text-gray-800" : "text-gray-500"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Progress Bar */}
            <div className="relative h-1 bg-gray-200 rounded-full">
              <div
                className="absolute top-0 right-0 h-full bg-primary-500 rounded-full transition-all duration-500"
                style={{
                  width: `${
                    timelineSteps.findIndex((s) => s.status === currentStatus) *
                    50
                  }%`,
                }}
              ></div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <p className="text-gray-700 text-sm">
              <FontAwesomeIcon icon={statusInfo.icon} className="ml-2" />
              {statusInfo.description}
            </p>
          </div>
        </section>

        {/* Action Buttons */}
        {/* <section className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-xl font-semibold text-secondary-800 mb-4">
            إجراءات الطلب
          </h2>

          <div className="flex flex-wrap gap-3">
            {!order.isPaid && (
              <button className="inline-flex items-center px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors">
                <FontAwesomeIcon icon={faReceipt} className="mr-2" />
                دفع الطلب
              </button>
            )}

            {currentStatus === "pending" && (
              <button className="inline-flex items-center px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors">
                <FontAwesomeIcon icon={faTimes} className="mr-2" />
                إلغاء الطلب
              </button>
            )}

            <button className="inline-flex items-center px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors">
              <FontAwesomeIcon icon={faPrint} className="mr-2" />
              طباعة الفاتورة
            </button>

            <button className="inline-flex items-center px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors">
              <FontAwesomeIcon icon={faDownload} className="mr-2" />
              تحميل PDF
            </button>

            <a
              href={`https://wa.me/${order.shippingAddressData.phone_number}?text=مرحباً، لدي استفسار حول طلبي رقم ${order.orderCode}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              <FontAwesomeIcon icon={faWhatsapp} className="mr-2" />
              تواصل عبر واتساب
            </a>
          </div>
        </section> */}

        {/* Main Content Grid */}
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Items Section */}
          <div className="lg:col-span-2 space-y-6">
            <section className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-secondary-800 mb-2">
                الوجبات المطلوبة ({totalItems}{" "}
                {totalItems === 1 ? "وجبة" : "وجبات"})
              </h2>

              <ul className="space-y-4">
                {order.orderItems.map((item, index) => (
                  <li
                    key={item._id}
                    className="flex gap-4 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <div className="relative w-24 h-24 flex-shrink-0">
                      <Image
                        src={item.image.secure_url}
                        alt={item.title}
                        fill
                        className="object-cover rounded-lg"
                      />
                    </div>

                    <div className="flex-grow">
                      <h3 className="font-medium text-secondary-800">
                        {item.title}
                      </h3>
                      <div className="text-sm text-gray-600 mt-1">
                        <p>
                          الكمية: {item.quantity}{" "}
                          {item.quantity === 1 ? "وجبة" : "وجبات"}
                        </p>
                        <p>السعر: {item.price.toFixed(2)} ر.س</p>
                        {item.note && (
                          <p className="mt-2 text-gray-700">
                            <span className="font-medium">ملاحظات:</span>{" "}
                            {item.note}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="text-left">
                      <p className="font-medium text-primary-500">
                        {(item.price * item.quantity).toFixed(2)} ر.س
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* Timeline Section */}
            <section className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-secondary-800 mb-4">
                سجل الطلب
              </h2>

              <div className="space-y-4">
                {order.timeline
                  .filter((event) => event)
                  .map((event) => (
                    <div key={event._id} className="flex items-start gap-4">
                      <div
                        className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                          getStatusInfo(event.status).color
                        }`}
                      >
                        <FontAwesomeIcon
                          icon={getStatusInfo(event.status).icon}
                          className="text-sm"
                        />
                      </div>

                      <div className="grow">
                        <p className="font-medium text-secondary-800">
                          {getStatusInfo(event.status).text}
                        </p>

                        <p className="text-sm text-gray-600">
                          {format(
                            new Date(event.occuredAt),
                            "EEEE, d MMMM yyyy 'في' HH:mm"
                          )}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Order Summary */}
            <section className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-secondary-800 mb-4">
                ملخص الطلب
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>عدد الوجبات</span>
                  <span>
                    {totalItems} {totalItems === 1 ? "وجبة" : "وجبات"}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>عدد الأصناف</span>
                  <span>
                    {order.orderItems.length}{" "}
                    {order.orderItems.length === 1 ? "صنف" : "أصناف"}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>المجموع الفرعي</span>
                  <span>{order.subtotalPrice.toFixed(2)} ر.س</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>تكلفة الشحن</span>
                  <span>{order.shippingPrice.toFixed(2)} ر.س</span>
                </div>
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between font-semibold text-secondary-800 text-lg">
                    <span>الإجمالي</span>
                    <span>{order.totalPrice.toFixed(2)} ر.س</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Kitchen Information */}
            <section className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-secondary-800 mb-4">
                معلومات المطبخ
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon
                    icon={faBuilding}
                    className="text-primary-500"
                  />
                  <div>
                    <p className="font-medium text-secondary-800">
                      {order.kitchenData.name}
                    </p>
                    <p className="text-sm text-gray-600">المطبخ المقدم</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faStar} className="text-primary-500" />
                  <div>
                    <p className="font-medium text-secondary-800">
                      {order.kitchenData.rating} / 5
                    </p>
                    <p className="text-sm text-gray-600">التقييم</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FontAwesomeIcon
                    icon={faMapPin}
                    className="text-primary-500"
                  />
                  <div>
                    <p className="font-medium text-secondary-800">
                      {order.shippingAddressData.city}
                    </p>
                    <p className="text-sm text-gray-600">الموقع</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Customer Information */}
            <section className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-secondary-800 mb-4">
                معلومات العميل
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faUser} className="text-primary-500" />
                  <div>
                    <p className="font-medium text-secondary-800">
                      {order.shippingAddressData.first_name}{" "}
                      {order.shippingAddressData.last_name}
                    </p>
                    <p className="text-sm text-gray-600">العميل</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="text-primary-500"
                  />
                  <div>
                    <p className="font-medium text-secondary-800">
                      {order.shippingAddressData.phone_number}
                    </p>
                    <p className="text-sm text-gray-600">رقم الهاتف</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Shipping Address */}
            <section className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-secondary-800 mb-4">
                عنوان التوصيل
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="text-primary-500 mt-1"
                  />
                  <div>
                    <p className="font-medium text-secondary-800">
                      {order.shippingAddressData.street}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.shippingAddressData.building} -{" "}
                      {order.shippingAddressData.floor} -{" "}
                      {order.shippingAddressData.apartment}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.shippingAddressData.city},{" "}
                      {order.shippingAddressData.state}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.shippingAddressData.postal_code}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Order Details */}
            <section className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-secondary-800 mb-4">
                تفاصيل إضافية
              </h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon
                    icon={faCalendarAlt}
                    className="text-primary-500"
                  />
                  <div>
                    <p className="font-medium text-secondary-800">
                      تاريخ الطلب
                    </p>
                    <p className="text-sm text-gray-600">
                      {format(new Date(order.createdAt), "d MMM, yyyy")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FontAwesomeIcon
                    icon={faClock}
                    className="text-primary-500"
                  />
                  <div>
                    <p className="font-medium text-secondary-800">وقت الطلب</p>
                    <p className="text-sm text-gray-600">
                      {format(new Date(order.createdAt), "HH:mm")}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    );
  } catch (error) {
    return (
      <div className="px-4 ssm:px-0 py-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
          <div className="text-red-600 text-2xl mb-4">
            <FontAwesomeIcon icon={faExclamationTriangle} />
          </div>
          <h2 className="text-xl font-semibold text-red-800 mb-2">
            حدث خطأ في تحميل الطلب
          </h2>
          <p className="text-red-600 mb-6">
            {error.message || "حدث خطأ في تحميل تفاصيل الطلب"}
          </p>
          <div className="flex gap-3 justify-center">
            <Link href="/campaign/orders">
              <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors">
                العودة للطلبات
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }
}
