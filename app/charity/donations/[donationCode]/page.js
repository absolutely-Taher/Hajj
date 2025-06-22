import Rating from "@/app/_components/Rating";
import { getOrder } from "@/app/_lib/api/charityOrderAPI";
import {
  faBan,
  faBoxesPacking,
  faBuilding,
  faCalendarAlt,
  faCheckCircle,
  faChevronLeft,
  faClockRotateLeft,
  faInfoCircle,
  faLocationDot,
  faPhone,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

const getStatusInfo = (status) => {
  switch (status) {
    case "pending":
      return {
        color: "bg-yellow-100 text-yellow-700",
        icon: faClockRotateLeft,
        text: "قيد الانتظار",
      };
    case "approved":
      return {
        color: "bg-green-100 text-green-700",
        icon: faCheckCircle,
        text: "تمت الموافقة",
      };
    case "rejected":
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
  const { donationCode } = await params;
  const response = await getOrder(donationCode);

  if (!response.success) {
    return redirect("/charity/donations");
  }

  const order = response.data;
  const statusInfo = getStatusInfo(
    order.timeline[order.timeline.length - 1].status
  );

  return (
    <div className="px-4 ssm:px-0 py-6">
      <Link
        href="/charity/donations"
        className="flex items-center gap-1 mb-2 text-primary-400 hover:underline text-sm"
      >
        <span>رجوع لقائمة التبرعات</span>
        <FontAwesomeIcon icon={faChevronLeft} />
      </Link>

      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <h1 className="text-2xl font-bold text-primary-500 mb-2">
          تفاصيل التبرع #{order.orderCode}
        </h1>

        <div className="flex flex-wrap gap-2">
          <span
            className={`px-3 py-1 rounded-full text-sm inline-flex items-center gap-2 ${statusInfo.color}`}
          >
            <FontAwesomeIcon icon={statusInfo.icon} />
            <span>{statusInfo.text}</span>
          </span>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Details Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Donation Description */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <p className="mb-4 text-lg">{order.title}</p>

            <h2 className="text-xl font-semibold text-secondary-800 mb-2 flex items-center gap-2">
              <FontAwesomeIcon
                icon={faBoxesPacking}
                className="text-primary-500"
              />
              وصف التبرع
            </h2>

            <p className="text-gray-700 leading-relaxed text-lgg">
              {order.description}
            </p>
          </section>

          {/* Donation Images */}
          {order.images && order.images.length > 0 && (
            <section className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faBoxesPacking}
                  className="text-primary-500"
                />
                صور التبرع
              </h2>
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
            </section>
          )}

          {/* Timeline Section */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center gap-2">
              <FontAwesomeIcon
                icon={faClockRotateLeft}
                className="text-primary-500"
              />
              سجل التبرع
            </h2>
            <div className="space-y-4">
              {order.timeline.map((event, index) => (
                <div key={event._id} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                    <FontAwesomeIcon
                      icon={getStatusInfo(event.status).icon}
                      className="text-primary-500"
                    />
                  </div>

                  <div className="flex-grow">
                    <p className="font-medium text-secondary-800">
                      {getStatusInfo(event.status).text}
                    </p>
                    <p className="text-sm text-gray-600">
                      {format(event.occuredAt, "d MMM, yyyy")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Donor Information */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center gap-2">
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
            <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center gap-2">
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
            <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center gap-2">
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
            <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center gap-2">
              <FontAwesomeIcon
                icon={faInfoCircle}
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
                    {format(order.createdAt, "d MMM, yyyy")}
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
                    {format(order.updatedAt, "d MMM, yyyy")}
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
