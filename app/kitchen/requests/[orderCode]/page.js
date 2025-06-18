import { getMealsOrder } from "@/app/_lib/api/mealsAPI";
import {
  faBox,
  faCalendarAlt,
  faCheckCircle,
  faChevronLeft,
  faClock,
  faFileInvoice,
  faMapMarkerAlt,
  faPhone,
  faThumbsUp,
  faTruck,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import Button from "../../../_components/Button";

// const order = {
//   _id: "6845b7eb6c97578a31b770c2",
//   orderCode: "436642",
//   kitchenId: "682c5bc1d018cafe0a7a36ef",
//   campaignId: "6845ad832202231151429f4c",
//   shippingAddressId: "682c631f255386c6f86ed510",
//   orderItems: [
//     {
//       image: {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749395435/Igatha/Public/Meals/pqoihmlaz2lq5gohu0rv.jpg",
//         public_id: "Igatha/Public/Meals/pqoihmlaz2lq5gohu0rv",
//       },
//       mealId: "6845a7eb2202231151429f28",
//       title: "meal 0 from kitchen  0",
//       slug: "meal-0-from-kitchen--0",
//       price: 100,
//       quantity: 10,
//       note: "اي حاجة",
//       _id: "6845b7eb6c97578a31b770c3",
//       id: "6845b7eb6c97578a31b770c3",
//     },
//     {
//       image: {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749395435/Igatha/Public/Meals/pqoihmlaz2lq5gohu0rv.jpg",
//         public_id: "Igatha/Public/Meals/pqoihmlaz2lq5gohu0rv",
//       },
//       mealId: "6845a7eb2202231151429f28",
//       title: "meal 0 from kitchen  0",
//       slug: "meal-0-from-kitchen--0",
//       price: 100,
//       quantity: 10,
//       note: "اي حاجة",
//       _id: "6845b7eb6c97578a31b770c33",
//       id: "6845b7eb6c97578a31b770c33",
//     },
//   ],
//   subtotalPrice: 1000,
//   shippingPrice: 0,
//   totalPrice: 2000,
//   timeline: [
//     {
//       status: "pending",
//       occuredAt: "2025-06-08T16:18:51.980Z",
//       _id: "6845b7eb6c97578a31b770c4",
//       id: "6845b7eb6c97578a31b770c4",
//     },
//     {
//       status: "shipped",
//       occuredAt: "2025-06-08T16:24:27.520Z",
//       _id: "6845b93b160f9e85d49b4149",
//       id: "6845b93b160f9e85d49b4149",
//     },
//     {
//       status: "delivered",
//       occuredAt: "2025-06-08T16:24:42.179Z",
//       _id: "6845b94a160f9e85d49b4158",
//       id: "6845b94a160f9e85d49b4158",
//     },
//   ],
//   isPaid: false,
//   createdAt: "2025-06-08T16:18:52.004Z",
//   updatedAt: "2025-06-08T16:24:42.181Z",
//   kitchenData: {
//     _id: "682c5bc1d018cafe0a7a36ef",
//     name: "Kitchen #0",
//     role: "Kitchen",
//     rating: 0,
//   },
//   campaignData: {
//     _id: "6845ad832202231151429f4c",
//     name: "Campaign #0",
//     role: "Campaign",
//   },
//   shippingAddressData: {
//     _id: "682c631f255386c6f86ed510",
//     userId: "682c5bc1d018cafe0a7a36ef",
//     first_name: "Abdelrahman",
//     last_name: "Mohamad",
//     phone_number: "01020187993",
//     apartment: "1",
//     floor: "2",
//     building: "2",
//     street: "2",
//     city: "Mecca",
//     state: "Mecca",
//     postal_code: "45645",
//     createdAt: "2025-05-20T11:10:23.057Z",
//     updatedAt: "2025-06-08T06:47:13.238Z",
//     id: "682c631f255386c6f86ed510",
//   },
//   id: "6845b7eb6c97578a31b770c2",
// };

export default async function Page({ params }) {
  const { orderCode } = await params;
  const order = await getMealsOrder(orderCode);

  // Status badge color and text
  const getStatusInfo = (status) => {
    switch (status) {
      case "pending":
        return {
          text: "قيد الانتظار",
          color: "bg-amber-100 text-amber-600",
          icon: faBox,
        };
      case "shipped":
        return {
          text: "تم الشحن",
          color: "bg-blue-100 text-blue-600",
          icon: faTruck,
        };
      case "delivered":
        return {
          text: "تم التوصيل",
          color: "bg-green-100 text-green-600",
          icon: faCheckCircle,
        };
      default:
        return {
          text: "غير معروف",
          color: "bg-gray-100 text-gray-600",
          icon: faBox,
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
          href="/kitchen/requests"
          className="text-primary-500 flex items-center hover:underline"
        >
          <FontAwesomeIcon icon={faChevronLeft} className="ml-1" />
          العودة إلى قائمة الطلبات
        </Link>
      </nav>

      {/* Header section */}
      <header className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-secondary-800">
                طلب رقم #{order.orderCode}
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
            {latestStatus.status === "pending" && (
              <Button
                type="custom"
                classes="bg-primary-500 text-white hover:bg-primary-600"
              >
                <FontAwesomeIcon icon={faThumbsUp} className="ml-2" />
                الموافقة على الطلب
              </Button>
            )}

            <Button
              type="custom"
              classes="border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white"
            >
              <FontAwesomeIcon icon={faFileInvoice} className="ml-2" />
              عرض الفاتورة
            </Button>
          </div>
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
                  src={order.orderItems[0].image.secure_url}
                  alt={order.campaignData.name}
                  className="object-cover w-full h-full"
                />
              </div> */}
              <div>
                <h3 className="font-bold text-lg text-secondary-800">
                  {order.campaignData.name}
                </h3>
                {/* <p className="text-sm text-gray-600">
                  {order.campaignData.role}
                </p> */}
              </div>
            </div>
          </article>

          {/* Order Items */}
          <article className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-secondary-800 mb-4">
              الوجبات المطلوبة
            </h2>
            <div className="space-y-4">
              {order.orderItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col md:flex-row gap-2 items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex flex-col text-center md:text-start md:flex-row items-center gap-4">
                    <figure className="w-16 h-16 rounded-lg overflow-hidden relative">
                      <Image
                        src={item.image.secure_url}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <h4 className="font-medium text-secondary-800">
                        {item.title}
                      </h4>
                      {item.note && (
                        <p className="text-sm text-gray-600 mt-1">
                          ملاحظة: {item.note}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="text-center md:text-right">
                    <p className="font-medium text-secondary-800">
                      {item.quantity} × {item.price} ر.س
                    </p>
                    <p className="text-sm text-gray-600">
                      المجموع: {item.quantity * item.price} ر.س
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">إجمالي الوجبات</span>
                  <span className="font-medium">{order.totalPrice} ر.س</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">رسوم الشحن</span>
                  <span className="font-medium">{order.shippingPrice} ر.س</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                  <span className="font-bold text-secondary-800">
                    الإجمالي النهائي
                  </span>
                  <span className="font-bold text-primary-500">
                    {order.totalPrice} ر.س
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
                <div>
                  <p className="text-gray-600 text-sm">الاسم</p>
                  <p className="font-medium">
                    {order.shippingAddressData.first_name}{" "}
                    {order.shippingAddressData.last_name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="text-primary-500 mt-1"
                />
                <div>
                  <p className="text-gray-600 text-sm">رقم الهاتف</p>
                  <p className="font-medium">
                    {order.shippingAddressData.phone_number}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FontAwesomeIcon
                  icon={faMapMarkerAlt}
                  className="text-primary-500 mt-1"
                />
                <div>
                  <p className="text-gray-600 text-sm">العنوان</p>

                  <p className="font-medium">
                    {order.shippingAddressData.street},{" "}
                    {order.shippingAddressData.building},{" "}
                    {order.shippingAddressData.apartment}
                  </p>

                  <p className="text-gray-600">
                    {order.shippingAddressData.city},{" "}
                    {order.shippingAddressData.state}
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Order Timeline */}
          <article className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-secondary-800 mb-4">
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
        </aside>
      </div>
    </main>
  );
}
