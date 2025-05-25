import ImageSlider from "@/app/_components/ImageSlider";
import {
  faBoxesPacking,
  faChevronLeft,
  faFileInvoice,
  faTemperatureLow,
  faThumbsUp,
  faTruck,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import Button from "../../../_components/Button";

// Sample data - this would typically come from an API call using the requestID
const getRequestDetails = (id) => ({
  id,
  status: "pending", // pending, approved, rejected, completed
  dateSubmitted: "2024-06-15 14:30",
  lastUpdated: "2024-06-16 09:15",
  requestedDeliveryDate: "2024-06-20",
  requestedDeliveryTime: "11:00 - 12:30",
  foodCenter: {
    id: "fc-" + id,
    name: "مركز إعاشة المشاعر المقدسة",
    contactPerson: "أحمد محمد علي",
    phone: "+966 55 123 4567",
    email: "mashair.fc@example.com",
    location: "منى - مستودع 42",
    storageCapacity: "5000 متر مكعب",
    logo: "/default-user.svg",
    rating: 4.8,
    previousDeals: 12,
  },
  supply: {
    id: "sup-" + id,
    name: "أرز بسمتي فاخر",
    images: ["/default-image.svg", "/default-image.svg"],
    pricePerKg: 12.99,
    description: "أرز بسمتي هندي فاخر، حبة طويلة، مناسب للمطاعم والفنادق",
    unit: "كجم",
    storageConditions: "يجب التخزين في مكان جاف وبارد",
    expiryDate: "2025-04-15",
  },
  payment: {
    method: "تحويل بنكي",
    status: "في انتظار الدفع",
    transactionId: "TRX" + id,
    receiptUrl: "#",
    totalAmount: 6495.0,
    deposit: 1000.0,
    remainingAmount: 5495.0,
  },
  quantity: 500,
  totalPrice: 6495.0,
  storageNotes:
    "يجب التسليم في مستودع مبرد، درجة الحرارة المطلوبة: 20-25 درجة مئوية",
  deliveryInstructions:
    "التسليم من خلال البوابة الرئيسية، يجب إحضار تصريح دخول المشاعر المقدسة",
});

export default async function Page({ params }) {
  const { requestID: req } = await params;

  const requestID = 1;

  const requestDetails = getRequestDetails(requestID);

  // Status badge color
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "approved":
        return "bg-emerald-100 text-emerald-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "pending":
        return "قيد المراجعة";
      case "approved":
        return "تمت الموافقة";
      case "rejected":
        return "مرفوض";
      case "completed":
        return "تم التسليم";
      default:
        return "غير معروف";
    }
  };

  const getActionButtons = (status) => {
    switch (status) {
      case "pending":
        return (
          <>
            <Button
              type="custom"
              classes="bg-emerald-500 text-white hover:bg-emerald-600"
            >
              <FontAwesomeIcon icon={faThumbsUp} className="ml-2" />
              قبول الطلب
            </Button>
            <Button
              type="custom"
              classes="bg-red-500 text-white hover:bg-red-600"
            >
              <FontAwesomeIcon icon={faXmark} className="ml-2" />
              رفض الطلب
            </Button>
          </>
        );
      case "approved":
        return (
          <>
            <Button
              type="custom"
              classes="bg-blue-500 text-white hover:bg-blue-600"
            >
              <FontAwesomeIcon icon={faTruck} className="ml-2" />
              تأكيد التسليم
            </Button>
            <Button
              type="custom"
              classes="border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white"
            >
              <FontAwesomeIcon icon={faFileInvoice} className="ml-2" />
              عرض الفاتورة
            </Button>
          </>
        );
      case "completed":
        return (
          <Button
            type="custom"
            classes="border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white"
          >
            <FontAwesomeIcon icon={faFileInvoice} className="ml-2" />
            عرض الفاتورة
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="rtl mb-8 mt-3">
      {/* Breadcrumb and back button */}
      <nav className="flex items-center mb-6 text-sm">
        <Link
          href="/supplier/requests"
          className="text-primary-500 flex items-center hover:underline"
        >
          <FontAwesomeIcon icon={faChevronLeft} className="ml-1" />
          العودة إلى قائمة الطلبات
        </Link>
      </nav>

      {/* Header section */}
      <header className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-secondary-800">
              طلب توريد #{requestID}
            </h1>
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(
                requestDetails.status
              )}`}
            >
              {getStatusText(requestDetails.status)}
            </span>
          </div>
          <p className="text-gray-600">
            تاريخ الطلب: {requestDetails.dateSubmitted} | آخر تحديث:{" "}
            {requestDetails.lastUpdated}
          </p>
        </div>

        <div className="flex gap-2 mt-4 md:mt-0">
          {getActionButtons(requestDetails.status)}
        </div>
      </header>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Supply and Delivery Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Supply Details */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <ImageSlider images={requestDetails.supply.images} />

            <h2 className="text-xl font-semibold text-secondary-800 my-4 flex items-center gap-2">
              <FontAwesomeIcon
                icon={faBoxesPacking}
                className="text-primary-500"
              />
              تفاصيل التوريد
            </h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-500">المنتج</label>
                  <p className="font-medium">{requestDetails.supply.name}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">
                    الكمية المطلوبة
                  </label>
                  <p className="font-medium">
                    {requestDetails.quantity} {requestDetails.supply.unit}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">السعر للوحدة</label>
                  <p className="font-medium">
                    {requestDetails.supply.pricePerKg} ر.س /{" "}
                    {requestDetails.supply.unit}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">
                    القيمة الإجمالية
                  </label>
                  <p className="font-medium text-primary-600">
                    {requestDetails.totalPrice.toLocaleString()} ر.س
                  </p>
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-500">الوصف</label>
                <p className="text-gray-700">
                  {requestDetails.supply.description}
                </p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-blue-700 mb-2">
                  <FontAwesomeIcon icon={faTemperatureLow} />
                  <label className="font-medium">متطلبات التخزين</label>
                </div>
                <p className="text-blue-600">
                  {requestDetails.supply.storageConditions}
                </p>
              </div>
            </div>
          </section>

          {/* Delivery Details */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faTruck} className="text-primary-500" />
              تفاصيل التسليم
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm text-gray-500">
                  تاريخ التسليم المطلوب
                </label>
                <p className="font-medium">
                  {requestDetails.requestedDeliveryDate}
                </p>
              </div>
              <div>
                <label className="text-sm text-gray-500">
                  وقت التسليم المطلوب
                </label>
                <p className="font-medium">
                  {requestDetails.requestedDeliveryTime}
                </p>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm text-gray-500">موقع التسليم</label>
                <p className="font-medium">
                  {requestDetails.foodCenter.location}
                </p>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm text-gray-500">تعليمات التسليم</label>
                <p className="text-gray-700">
                  {requestDetails.deliveryInstructions}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column - Food Center Info and Payment */}
        <div className="space-y-6">
          {/* Food Center Info */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-secondary-800 mb-4">
              معلومات مركز الإعاشة
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-500">اسم المركز</label>
                <p className="font-medium">{requestDetails.foodCenter.name}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">الشخص المسؤول</label>
                <p className="font-medium">
                  {requestDetails.foodCenter.contactPerson}
                </p>
              </div>
              <div>
                <label className="text-sm text-gray-500">رقم الجوال</label>
                <p className="font-medium">{requestDetails.foodCenter.phone}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">
                  البريد الإلكتروني
                </label>
                <p className="font-medium">{requestDetails.foodCenter.email}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">السعة التخزينية</label>
                <p className="font-medium">
                  {requestDetails.foodCenter.storageCapacity}
                </p>
              </div>
            </div>
          </section>

          {/* Payment Details */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-secondary-800 mb-4">
              تفاصيل الدفع
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-500">طريقة الدفع</label>
                <p className="font-medium">{requestDetails.payment.method}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">حالة الدفع</label>
                <p className="font-medium">{requestDetails.payment.status}</p>
              </div>
              <div className="pt-4 border-t border-gray-100">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">المبلغ الإجمالي</span>
                  <span className="font-medium">
                    {requestDetails.payment.totalAmount.toLocaleString()} ر.س
                  </span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">العربون المدفوع</span>
                  <span className="font-medium text-emerald-600">
                    {requestDetails.payment.deposit.toLocaleString()} ر.س
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-100">
                  <span className="font-medium">المبلغ المتبقي</span>
                  <span className="font-medium text-primary-600">
                    {requestDetails.payment.remainingAmount.toLocaleString()}{" "}
                    ر.س
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
