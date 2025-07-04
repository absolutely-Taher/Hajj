import OrderProgressTimeline from "@/app/_components/OrderProgressTimeline";
import { getOrderByCode } from "@/app/_lib/api/charityOrderAPI";
import { getStatusInfo } from "@/app/_lib/utils/helpers";
import {
  faBoxesPacking,
  faBuilding,
  faChevronLeft,
  faClockRotateLeft,
  faComment,
  faLocationDot,
  faMailBulk,
  faPhone,
  faStore,
  faTruck,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Page({ params }) {
  const resolvedParams = await params;
  const { donationCode } = resolvedParams;
  const response = await getOrderByCode(donationCode);

  if (!response?.success) {
    return redirect("/charity/donations");
  }

  const order = response?.data;
  const status = order?.timeline?.[order?.timeline?.length - 1]?.status;
  const statusInfo = getStatusInfo(status);

  return (
    <div className="p-4">
      <nav>
        <Link
          href="/charity/donations"
          className="flex items-center gap-2 mb-2 text-primary-400 hover:underline text-sm"
        >
          رجوع لقائمة التبرعات
          <FontAwesomeIcon icon={faChevronLeft} />
        </Link>
      </nav>

      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <h1 className="text-2xl font-bold text-primary-500 mb-2">
          تفاصيل التبرع #{order?.orderCode}
        </h1>

        <div className="flex flex-wrap gap-2">
          <span
            className={`px-3 py-1 rounded-full text-sm inline-flex items-center gap-2 ${statusInfo?.color}`}
          >
            <FontAwesomeIcon icon={statusInfo?.icon} />
            <span>{statusInfo?.text}</span>
          </span>
        </div>
      </header>

      <OrderProgressTimeline currentStatus={status} />

      {/* Main Content Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Details Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Donation Description */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <p className="mb-4 text-lg">{order?.title}</p>

            <h2 className="text-xl font-semibold text-secondary-800 mb-2 flex items-center gap-2">
              <FontAwesomeIcon icon={faComment} className="text-primary-500" />
              وصف التبرع
            </h2>

            <p className="text-gray-700 leading-relaxed text-lgg">
              {order?.description}
            </p>
          </section>

          {/* Donation Images */}
          {order?.images && order?.images?.length > 0 && (
            <section className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faBoxesPacking}
                  className="text-primary-500"
                />
                صور التبرع
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {order?.images?.map((image, index) => (
                  <figure
                    key={index}
                    className="relative aspect-square rounded-lg overflow-hidden border border-gray-200"
                  >
                    <Image
                      src={image}
                      alt={`صورة التبرع ${index + 1}`}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </figure>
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
              {order?.timeline?.map((event, index) => (
                <div key={event?._id} className="flex items-start gap-4">
                  <div
                    className={`flex-shrink-0 w-9 h-9 rounded-full ${
                      getStatusInfo(event?.status)?.color
                    } flex items-center justify-center`}
                  >
                    <FontAwesomeIcon
                      icon={getStatusInfo(event?.status)?.icon}
                    />
                  </div>

                  <div className="flex-grow">
                    <p className="font-medium text-secondary-800">
                      {getStatusInfo(event?.status)?.text}
                    </p>
                    <p className="text-sm text-gray-600">
                      {format(event?.occuredAt || new Date(), "MMM d, yyyy")}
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
                <div className="flex justify-center items-center h-16 w-16 rounded-full overflow-hidden bg-green-100 border-1 border-primary-300">
                  <FontAwesomeIcon
                    icon={
                      order?.userData?.role === "Supplier" ? faTruck : faStore
                    }
                    className="text-2xl text-green-600"
                  />
                </div>

                <div>
                  <p className="font-medium text-secondary-800">
                    {order?.userData?.name}
                  </p>
                  <span className="px-2 py-1 rounded-full bg-gray-100 text-xs text-gray-600 mt-1">
                    <FontAwesomeIcon
                      icon={
                        order?.userData?.role === "Supplier" ? faTruck : faStore
                      }
                      className="ml-1"
                    />
                    {order?.userData?.role === "Supplier"
                      ? "مورد"
                      : "مركز إعاشة"}
                  </span>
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
                    {order?.charityData?.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {order?.charityData?.role}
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
                <span>
                  <p className="font-medium text-secondary-800">
                    {order?.shippingAddressData?.first_name}{" "}
                    {order?.shippingAddressData?.last_name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {order?.shippingAddressData?.street}
                  </p>
                  <p className="text-sm text-gray-600">
                    {order?.shippingAddressData?.district}
                  </p>
                  <p className="text-sm text-gray-600">
                    {order?.shippingAddressData?.state},{" "}
                    {order?.shippingAddressData?.city}
                  </p>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faPhone} className="text-primary-500" />
                <span>
                  <p className="font-medium text-secondary-800">
                    {order?.shippingAddressData?.phone_number}
                  </p>
                  <p className="text-sm text-gray-600">رقم الهاتف</p>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FontAwesomeIcon
                  icon={faMailBulk}
                  className="text-primary-500"
                />
                <span>
                  <p className="font-medium text-secondary-800">
                    {order?.shippingAddressData?.postal_code}
                  </p>
                  <p className="text-sm text-gray-600">الرمز البريدي</p>
                </span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
