import Tag from "@/app/_components/Tag";
import {
  faCalendarAlt,
  faChevronLeft,
  faClock,
  faEnvelope,
  faFileInvoice,
  faLocationDot,
  faPhone,
  faThumbsUp,
  faUser,
  faUserGroup,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import Button from "../../../_components/Button";
import RequestDetails from "@/app/_components/RequestDetails";

// Sample data - this would typically come from an API call using the requestID
const getRequestDetails = (id) => ({
  id,
  status: "pending", // pending, approved, rejected, completed
  dateSubmitted: "2023-06-15 14:30",
  lastUpdated: "2023-06-16 09:15",
  expectedDelivery: "2023-06-20",
  deliveryTime: "11:00 - 12:30",
  campaign: {
    id: "camp-" + id,
    name: "حملة نور الإيمان",
    contactPerson: "أحمد محمد علي",
    phone: "+966 55 123 4567",
    email: "noor.aleiman@example.com",
    location: "منى - منطقة 5 - مخيم 27",
    pilgrims: 250,
    logo: "/default-user.svg",
    rating: 4.8,
    previousOrders: 12,
  },
  meal: {
    id: "meal-" + id,
    name: "وجبة غداء - دجاج مشوي مع الأرز",
    image: "/default-image.svg",
    price: 35.0,
    description: "صدور دجاج مشوية مع الأرز البسمتي والخضروات المشكلة",
    tags: ["حلال", "غني بالبروتين", "غداء", "مشوي", "دجاج"],
  },
  payment: {
    method: "تحويل بنكي",
    status: "تم الدفع",
    transactionId: "TRX" + id,
    receiptUrl: "#",
  },
  quantity: 250,
  totalPrice: 8750.0,
  specialRequests:
    "يرجى التأكد من تقديم البهارات بشكل منفصل ومراعاة حساسية المكسرات",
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
        return "bg-blue-100 text-blue-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "completed":
        return "bg-green-100 text-green-800";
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
        return "مكتمل";
      default:
        return "غير معروف";
    }
  };

  return (
    <div className="rtl mb-8 mt-3">
      {/* Breadcrumb and back button */}
      <nav className="flex items-center mb-6 text-sm">
        <Link
          href="/food-center/requests"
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
              طلب رقم #{requestID}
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
          <Button
            type="custom"
            classes="bg-primary-500 text-white hover:bg-primary-600"
          >
            <FontAwesomeIcon icon={faThumbsUp} className="ml-2" />
            الموافقة على الطلب
          </Button>

          <Button
            type="custom"
            classes="border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white"
          >
            <FontAwesomeIcon icon={faFileInvoice} className="ml-2" />
            عرض الفاتورة
          </Button>
        </div>
      </header>

      <RequestDetails requestDetails={requestDetails} />
    </div>
  );
}
