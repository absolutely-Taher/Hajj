import {
  faCalendarAlt,
  faClock,
  faGift,
  faHandHoldingHeart,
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
        icon: faGift,
        text: "تم التوصيل",
      };
    case "cancelled":
      return {
        color: "bg-red-100 text-red-700 border-red-200",
        icon: faClock,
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

function SurplusOrderDetails({ order }) {
  const currentStatus =
    order.timeline[order.timeline.length - 1]?.status || "pending";
  const statusInfo = getStatusInfo(currentStatus);

  return (
    <article className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header Section */}
      <header className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-12 h-12 bg-primary-50 text-primary-500 rounded-lg border border-primary-200">
              <FontAwesomeIcon icon={faGift} className="text-xl" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                طلب فائض #{order.orderCode}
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

            <div className="flex items-center gap-2 px-4 py-2 rounded-lg border bg-purple-100 text-purple-700 border-purple-200">
              <FontAwesomeIcon icon={faHandHoldingHeart} className="text-sm" />
              <span className="font-medium text-sm">تبرع خيري</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Surplus Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Surplus Information Section */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faGift} className="text-primary-500" />
              تفاصيل الفائض
            </h2>

            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border border-purple-200">
                <h3 className="font-semibold text-gray-900 text-lg mb-2">
                  {order.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {order.description}
                </p>
              </div>
            </div>
          </section>

          {/* Images Section */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faGift} className="text-primary-500" />
              صور الفائض ({order.images.length} صورة)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {order.images.map((image, index) => (
                <div
                  key={image._id}
                  className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 hover:border-primary-300 transition-colors duration-200 group"
                >
                  <Image
                    src={image.secure_url}
                    alt={`صورة الفائض ${index + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Timeline Section */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faClock} className="text-primary-500" />
              سير الطلب
            </h2>

            <div className="relative">
              <div className="absolute right-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>

              <div className="space-y-4">
                {order.timeline.map((event, index) => {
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
          {/* Donation Summary */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FontAwesomeIcon
                icon={faHandHoldingHeart}
                className="text-primary-500"
              />
              ملخص التبرع
            </h2>

            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-green-100 text-green-600 rounded-full">
                    <FontAwesomeIcon icon={faGift} className="text-lg" />
                  </div>
                  <div>
                    <p className="font-semibold text-green-800">تبرع خيري</p>
                    <p className="text-sm text-green-600">
                      فائض متاح للجمعيات الخيرية
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">عدد الصور:</span>
                  <span className="font-medium">{order.images.length}</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">الحالة:</span>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}
                  >
                    {statusInfo.text}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">نوع التبرع:</span>
                  <span className="font-medium text-purple-600">فائض</span>
                </div>
              </div>
            </div>
          </section>

          {/* Parties Information */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faUsers} className="text-primary-500" />
              معلومات الأطراف
            </h2>

            <div className="space-y-4">
              {/* Supplier */}
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <h3 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                  <FontAwesomeIcon
                    icon={faStore}
                    className="text-primary-500 text-sm"
                  />
                  المورد
                </h3>
                <p className="text-gray-700">{order.userData.name}</p>
                <p className="text-sm text-gray-600 mt-1">
                  التقييم: {order.userData.rating}/5
                </p>
              </div>

              {/* Charity */}
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <h3 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                  <FontAwesomeIcon
                    icon={faHandHoldingHeart}
                    className="text-purple-500 text-sm"
                  />
                  الجمعية الخيرية
                </h3>
                <p className="text-gray-700">{order.charityData.name}</p>
                <p className="text-sm text-purple-600 mt-1">
                  نوع الحساب: {order.charityData.role}
                </p>
              </div>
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
                <span className="text-gray-600">عدد الصور:</span>
                <span className="font-medium">{order.images.length}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">نوع الطلب:</span>
                <span className="font-medium text-purple-600">طلب فائض</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}

export default SurplusOrderDetails;
