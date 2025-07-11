import RequestStatusButton from "@/app/_components/RequestStatusButton";
import { getOrder } from "@/app/_lib/api/charityOrderAPI";
import { getStatusInfo } from "@/app/_lib/utils/helpers";
import {
  faBoxesPacking,
  faCalendarAlt,
  faChevronLeft,
  faClock,
  faClockRotateLeft,
  faHandHoldingDollar,
  faLocationDot,
  faTruck,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Page({ params }) {
  const resolvedParams = await params;
  const { orderID } = resolvedParams;
  const response = await getOrder(orderID);

  if (!response?.success) {
    return redirect("/supplier/surplus-requests");
  }

  const order = response?.data;

  // Get the latest status from timeline
  const latestStatus = order?.timeline?.[order?.timeline?.length - 1];
  const statusInfo = getStatusInfo(latestStatus?.status);

  return (
    <main className="p-4">
      {/* Breadcrumb and back button */}
      <nav className="flex items-center mb-6 text-sm">
        <Link
          href="/supplier/surplus-requests"
          className="text-primary-500 flex items-center gap-1 hover:underline"
        >
          العودة إلى قائمة طلبات الفائض
          <FontAwesomeIcon icon={faChevronLeft} className="mr-2" />
        </Link>
      </nav>

      {/* Header section */}
      <header className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-secondary-800">
                طلب تبرع رقم #{order?.orderCode}
              </h1>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${statusInfo?.color}`}
              >
                <FontAwesomeIcon icon={statusInfo?.icon} />
                {statusInfo?.text}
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
                  {format(order?.createdAt || new Date(), "dd MMM, yyyy", {
                    locale: ar,
                  })}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <FontAwesomeIcon icon={faClock} className="text-primary-500" />
                <span>
                  آخر تحديث:{" "}
                  {format(order?.updatedAt || new Date(), "dd MMM, yyyy", {
                    locale: ar,
                  })}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-2 mt-4 md:mt-0">
            {latestStatus?.status !== "delivered" && (
              <RequestStatusButton
                orderType="surplus"
                orderID={order?.id}
                status={latestStatus.status}
              />
            )}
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
                  {order?.title || "فائض غذائي"}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {order?.description}
                </p>
              </div>

              {/* Surplus Images */}
              {order?.images && order?.images?.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-medium text-secondary-800 mb-3">
                    صور التبرع:
                  </h4>
                  <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {order?.images?.map((image, index) => (
                      <li
                        key={image}
                        className="relative aspect-square rounded-lg overflow-hidden border border-gray-200"
                      >
                        <Image
                          src={image}
                          alt={`صورة التبرع ${index + 1}`}
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </li>
                    ))}
                  </ul>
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
              {order?.timeline?.map((event) => {
                const eventStatus = getStatusInfo(event?.status);
                return (
                  <div key={event?.id} className="flex items-start gap-4">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${eventStatus?.color}`}
                    >
                      <FontAwesomeIcon icon={eventStatus?.icon} />
                    </div>
                    <div>
                      <p className="font-medium text-secondary-800">
                        {eventStatus?.text}
                      </p>
                      <p className="text-sm text-gray-600">
                        {format(
                          event?.occuredAt || new Date(),
                          "dd MMM, yyyy - hh:mm a",
                          {
                            locale: ar,
                          }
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
            <div className="flex items-center gap-3">
              <div className="flex justify-center items-center h-16 w-16 rounded-full overflow-hidden bg-green-100 border-1 border-primary-300">
                <FontAwesomeIcon
                  icon={faTruck}
                  className="text-2xl text-green-600"
                />
              </div>

              <div>
                <p className="text-xl font-medium text-secondary-800">
                  {order?.userData?.name}
                </p>
                <span className="px-2 py-1 rounded-full bg-gray-100 text-xs text-gray-600 mt-1">
                  <FontAwesomeIcon icon={faTruck} className="ml-1" />
                  مورد
                </span>
              </div>
            </div>
          </section>

          {/* Charity Information */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faUser} className="text-primary-500" />
              معلومات الجمعية
            </h2>
            <div className="flex items-center gap-3">
              <span className="flex justify-center items-center h-16 w-16 rounded-full overflow-hidden bg-green-100 border-1 border-primary-300">
                <FontAwesomeIcon
                  icon={faHandHoldingDollar}
                  className="text-2xl text-green-600"
                />
              </span>
              <span>
                <p className="font-medium text-secondary-800">
                  {order?.charityData?.name}
                </p>
                <p className="px-2 py-1 rounded-full bg-gray-100 text-xs text-gray-600 mt-1">
                  <FontAwesomeIcon
                    icon={faHandHoldingDollar}
                    className="ml-1"
                  />
                  دمعية خيرية
                </p>
              </span>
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
            <div className="flex items-start gap-3">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="text-primary-500 mt-1"
              />

              <p className="text-sm text-gray-600">
                {order?.userData?.address || "-"}
              </p>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
