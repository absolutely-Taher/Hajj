import { getOrder } from "@/app/_lib/api/kitchenOrderAPI";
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
  const { orderCode } = await params;
  const response = await getOrder(orderCode);
  const order = response.data;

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
    <div className="px-4 ssm:px-0 py-6">
      <Link
        href="/kitchen/orders"
        className="flex items-center gap-1 mb-2 text-primary-400 hover:underline text-sm"
      >
        <span>رجوع لقائمة المشتريات</span>
        <FontAwesomeIcon icon={faChevronLeft} />
      </Link>

      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <h1 className="text-2xl font-bold text-primary-500 mb-2">
          تفاصيل الطلب #{order.orderCode}
        </h1>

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

      {/* Main Content Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Items Section */}
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-secondary-800 mb-4">
              المنتجات المطلوبة
            </h2>

            <div className="space-y-4">
              {order.orderItems.map((item, index) => (
                <Link
                  href={`/kitchen/supplies/${item.slug}`}
                  key={item._id}
                  className="flex flex-col p-4 bg-gray-50 hover:bg-gray-200 rounded-lg"
                >
                  <div className="flex gap-4 pb-4 mb-2 border-b border-b-gray-400 w-full">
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
                        <p>الكمية: {item.quantity}</p>
                        <p>السعر: {item.price} ريال</p>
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
                        {item.price * item.quantity} ريال
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between gap-2 items-center">
                    <div className="flex items-center gap-2 text-sm text-primary-500">
                      <FontAwesomeIcon icon={faTruck} />
                      <span>المورد: </span>
                      <span className="text-sm font-medium">
                        {order.suppliersData[index].name}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <FontAwesomeIcon
                        icon={faStar}
                        className="text-yellow-500 text-xs"
                      />
                      <span className="text-sm text-gray-600">
                        {order.suppliersData[index].rating}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Timeline Section */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-secondary-800 mb-4">
              سجل الطلب
            </h2>

            <div className="space-y-4">
              {order.timeline
                .filter((event) => event.isComplete)
                .map((event) => (
                  <div key={event._id} className="flex items-start gap-4">
                    <div
                      className={`flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center ${
                        getStatusInfo(event.status).color
                      }`}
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
                        {format(event.occuredAt, "MMM d, yyyy")}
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
                <span>عدد المنتجات</span>
                <span>{order.orderItems.length}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>المجموع الفرعي</span>
                <span>{order.subtotalPrice} ريال</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>تكلفة الشحن</span>
                <span>{order.shippingPrice} ريال</span>
              </div>
              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between font-semibold text-secondary-800">
                  <span>الإجمالي</span>
                  <span>{order.totalPrice} ريال</span>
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
                <FontAwesomeIcon icon={faPhone} className="text-primary-500" />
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
                  <p className="font-medium text-secondary-800">تاريخ الطلب</p>
                  <p className="text-sm text-gray-600">
                    {format(order.createdAt, "d MMM, yyyy")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FontAwesomeIcon
                  icon={faBuilding}
                  className="text-primary-500"
                />
                <div>
                  <p className="font-medium text-secondary-800">المطبخ</p>
                  <p className="text-sm text-gray-600">
                    {order.kitchenData.name}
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
