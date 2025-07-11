import RequestStatusButton from "@/app/_components/RequestStatusButton";
import ViewInvoiceButton from "@/app/_components/ViewInvoiceButton";
import { getMealsOrder } from "@/app/_lib/api/mealsAPI";
import { getStatusInfo } from "@/app/_lib/utils/helpers";
import {
  faCalendarAlt,
  faChevronLeft,
  faClock,
  faMapMarkerAlt,
  faPhone,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import Image from "next/image";
import Link from "next/link";

export default async function Page({ params }) {
  const resolvedParams = await params;
  const { orderCode } = resolvedParams;
  const order = await getMealsOrder(orderCode);

  // Get the latest status from timeline
  const latestStatus = order?.timeline?.[order?.timeline?.length - 1];
  const statusInfo = getStatusInfo(latestStatus?.status);

  return (
    <main className="rtl mb-8 max-w-7xl mx-auto p-4">
      {/* Breadcrumb and back button */}
      <nav className="flex items-center mb-6 text-sm">
        <Link
          href="/kitchen/requests"
          className="text-primary-500 flex items-center hover:underline"
        >
          العودة إلى قائمة الطلبات
          <FontAwesomeIcon icon={faChevronLeft} className="mr-2" />
        </Link>
      </nav>

      {/* Header section */}
      <header className="bg-white rounded-lg shadow-sm p-6 mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-secondary-800">
              طلب رقم #{order?.orderCode}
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
                {format(order?.updatedAt, "dd MMM, yyyy", { locale: ar })}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-4 md:mt-0">
          {latestStatus?.status !== "delivered" && (
            <div className="flex gap-2">
              <RequestStatusButton
                orderType="meal"
                orderID={order?.id}
                status={order?.timeline?.[order?.timeline?.length - 1]?.status}
              />
            </div>
          )}
          <ViewInvoiceButton type="meal" requestData={order} />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Details Section */}
        <section className="lg:col-span-2 space-y-6">
          {/* Campaign Info */}
          <article className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-secondary-800 mb-4">
              اسم الحملة
            </h2>
            <div className="flex items-center gap-4">
              {/* <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-primary-300">
                <img
                  src={order?.orderItems[0]?.image}
                  alt={order?.campaignData?.name}
                  className="object-cover w-full h-full"
                />
              </div> */}
              <div>
                <h3 className="font-bold text-lg text-secondary-800">
                  {order?.campaignData?.name}
                </h3>
              </div>
            </div>
          </article>

          {/* Order Items */}
          <article className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-secondary-800 mb-4">
              الوجبات المطلوبة
            </h2>
            <ul className="space-y-4">
              {order?.orderItems?.map((item) => (
                <li
                  key={item?.id}
                  className="flex gap-2 items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex text-center md:text-start items-center gap-4">
                    <figure className="w-16 h-16 rounded-lg overflow-hidden relative">
                      <Image
                        src={item?.image}
                        alt={item?.title}
                        fill
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <h4 className="font-medium text-secondary-800">
                        {item?.title}
                      </h4>
                      {item?.note && (
                        <p className="text-sm text-gray-600 mt-1">
                          ملاحظة: {item?.note}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="text-center md:text-right">
                    <p className="font-medium text-secondary-800">
                      {item?.quantity} × {item?.price} ر.س
                    </p>
                    <p className="text-sm text-gray-600">
                      المجموع: {item?.quantity * item?.price} ر.س
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Order Summary */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">إجمالي الوجبات</span>
                  <span className="font-medium">{order?.totalPrice} ر.س</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">رسوم الشحن</span>
                  <span className="font-medium">
                    {order?.shippingPrice} ر.س
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                  <span className="font-bold text-secondary-800">
                    الإجمالي النهائي
                  </span>
                  <span className="font-bold text-primary-500">
                    {order?.totalPrice} ر.س
                  </span>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Shipping Address */}
          <article className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-secondary-800 mb-4">
              عنوان التوصيل
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FontAwesomeIcon
                  icon={faUser}
                  className="text-primary-500 mt-1"
                />
                <span>
                  <p className="text-gray-600 text-sm">الاسم</p>
                  <p className="font-medium">
                    {order?.shippingAddressData?.first_name}{" "}
                    {order?.shippingAddressData?.last_name}
                  </p>
                </span>
              </div>

              <div className="flex items-start gap-3">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="text-primary-500 mt-1"
                />
                <span>
                  <p className="text-gray-600 text-sm">رقم الهاتف</p>
                  <p className="font-medium">
                    {order?.shippingAddressData?.phone_number}
                  </p>
                </span>
              </div>

              <div className="flex items-start gap-3">
                <FontAwesomeIcon
                  icon={faMapMarkerAlt}
                  className="text-primary-500 mt-1"
                />
                <span>
                  <p className="text-gray-600 text-sm">العنوان</p>

                  <p className="font-medium">
                    {order?.shippingAddressData?.district},{" "}
                    {order?.shippingAddressData?.street}
                  </p>

                  <p className="text-gray-600">
                    {order?.shippingAddressData?.state},{" "}
                    {order?.shippingAddressData?.city}
                  </p>

                  <p className="text-gray-600 text-sm">
                    الرمز البريدي: {order?.shippingAddressData?.postal_code}
                  </p>
                </span>
              </div>
            </div>
          </article>

          {/* Order Timeline */}
          <article className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-secondary-800 mb-4">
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
                          { locale: ar }
                        )}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        </aside>
      </div>
    </main>
  );
}
