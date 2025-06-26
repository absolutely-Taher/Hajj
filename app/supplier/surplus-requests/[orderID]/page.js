import Rating from "@/app/_components/Rating";
import RequestStatusButton from "@/app/_components/RequestStatusButton";
import { getOrder } from "@/app/_lib/api/charityOrderAPI";
import {
  faBan,
  faBoxesPacking,
  faBuilding,
  faCalendarAlt,
  faCheckCircle,
  faChevronLeft,
  faClock,
  faClockRotateLeft,
  faLocationDot,
  faPhone,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Page({ params }) {
  const { orderID } = await params;
  const response = await getOrder(orderID);

  if (!response.success) {
    return redirect("/supplier/surplus-requests");
  }

  const order = response.data;

  // Status badge color and text
  const getStatusInfo = (status) => {
    switch (status) {
      case "pending":
        return {
          text: "قيد الانتظار",
          color: "bg-amber-100 text-amber-600",
          icon: faClockRotateLeft,
        };
      case "approved":
        return {
          text: "تمت الموافقة",
          color: "bg-green-100 text-green-600",
          icon: faCheckCircle,
        };
      case "rejected":
        return {
          text: "تم الرفض",
          color: "bg-red-100 text-red-600",
          icon: faBan,
        };
      default:
        return {
          text: "غير معروف",
          color: "bg-gray-100 text-gray-600",
          icon: faClockRotateLeft,
        };
    }
  };

  // Get the latest status from timeline
  const latestStatus = order.timeline[order.timeline.length - 1];
  const statusInfo = getStatusInfo(latestStatus.status);

  return (
    <main className="rtl mb-8 mt-3 max-w-7xl mx-auto px-4">
      {/* Breadcrumb and back button */}
      <nav className="flex items-center mb-6 text-sm">
        <Link
          href="/supplier/surplusRequests"
          className="text-primary-500 flex items-center gap-1 hover:underline"
        >
          <span>العودة إلى قائمة طلبات التبرعات</span>
          <FontAwesomeIcon icon={faChevronLeft} className="ml-1" />
        </Link>
      </nav>

      {/* Header section */}
      <header className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-secondary-800">
                طلب تبرع رقم #{order.orderCode}
              </h1>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${statusInfo.color}`}
              >
                <FontAwesomeIcon icon={statusInfo.icon} />
                {statusInfo.text}
              </span>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <FontAwesomeIcon
                  icon={faCalendarAlt}
                  className="text-primary-500"
                />
                <span>
                  تاريخ الطلب:{" "}
                  {format(new Date(order.createdAt), "MMM d, yyyy")}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <FontAwesomeIcon icon={faClock} className="text-primary-500" />
                <span>
                  آخر تحديث: {format(new Date(order.updatedAt), "MMM d, yyyy")}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-2 mt-4 md:mt-0">
            <RequestStatusButton
              orderType="surplus"
              orderID={order.id}
              status={order.timeline[order.timeline.length - 1].status}
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Details Section */}
        <section className="lg:col-span-2 space-y-6">
          {/* Surplus Details */}
          <article className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-secondary-800 mb-4 flex items-center gap-2">
              <FontAwesomeIcon
                icon={faBoxesPacking}
                className="text-primary-500"
              />
              تفاصيل التبرع
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-lg text-secondary-800 mb-2">
                  {order.title || "فائض غذائي"}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {order.description}
                </p>
              </div>

              {/* Surplus Images */}
              {order.images && order.images.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-medium text-secondary-800 mb-3">
                    صور التبرع:
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {order.images.map((image, index) => (
                      <div
                        key={image._id}
                        className="relative aspect-square rounded-lg overflow-hidden border border-gray-200"
                      >
                        <Image
                          src={image.secure_url}
                          alt={`صورة التبرع ${index + 1}`}
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>

          {/* Timeline Section */}
          <article className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-secondary-800 mb-4 flex items-center gap-2">
              <FontAwesomeIcon
                icon={faClockRotateLeft}
                className="text-primary-500"
              />
              سجل الطلب
            </h2>
            <div className="space-y-4">
              {order.timeline.map((event) => {
                const eventStatus = getStatusInfo(event.status);
                return (
                  <div key={event.id} className="flex items-start gap-4">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${eventStatus.color}`}
                    >
                      <FontAwesomeIcon icon={eventStatus.icon} />
                    </div>
                    <div>
                      <p className="font-medium text-secondary-800">
                        {eventStatus.text}
                      </p>
                      <p className="text-sm text-gray-600">
                        {format(
                          new Date(event.occuredAt),
                          "MMM d, yyyy 'at' h:mm a"
                        )}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        </section>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Donor Information */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-secondary-800 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faUser} className="text-primary-500" />
              معلومات المتبرع
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-primary-300">
                  <Image
                    src="/default-user.svg"
                    width={48}
                    height={48}
                    alt={`شعار ${order.userData.name}`}
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-medium text-secondary-800">
                    {order.userData.name}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <Rating
                      rating={order.userData.rating || 0}
                      classes="text-amber-400"
                    />
                    <span className="text-sm text-gray-600">
                      ({order.userData.rating || 0})
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Charity Information */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-secondary-800 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faBuilding} className="text-primary-500" />
              معلومات الجمعية
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FontAwesomeIcon
                  icon={faBuilding}
                  className="text-primary-500"
                />
                <div>
                  <p className="font-medium text-secondary-800">
                    {order.charityData.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {order.charityData.role}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Shipping Address */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-secondary-800 mb-4 flex items-center gap-2">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="text-primary-500"
              />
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
                    {order.shippingAddressData.first_name}{" "}
                    {order.shippingAddressData.last_name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {order.shippingAddressData.street}
                  </p>
                  <p className="text-sm text-gray-600">
                    مبنى {order.shippingAddressData.building} - طابق{" "}
                    {order.shippingAddressData.floor} - شقة{" "}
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

          {/* Order Details */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-secondary-800 mb-4 flex items-center gap-2">
              <FontAwesomeIcon
                icon={faCalendarAlt}
                className="text-primary-500"
              />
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
                    {format(new Date(order.createdAt), "MMM d, yyyy")}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FontAwesomeIcon
                  icon={faCalendarAlt}
                  className="text-primary-500"
                />
                <div>
                  <p className="font-medium text-secondary-800">آخر تحديث</p>
                  <p className="text-sm text-gray-600">
                    {format(new Date(order.updatedAt), "MMM d, yyyy")}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
