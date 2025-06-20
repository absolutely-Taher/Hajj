import {
  faBan,
  faBoxOpen,
  faCalendarDay,
  faCheckCircle,
  faClock,
  faClockRotateLeft,
  faEye,
  faLocationDot,
  faMoneyBill,
  faReceipt,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import Button from "./Button";
import Rating from "./Rating";
import Tag from "./Tag";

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

const order = {
  _id: "68557237416b9eb22cc06aa6",
  orderCode: "338780",
  kitchenId: "682c5bc1d018cafe0a7a36ef",
  shippingAddressId: "684530e44770de5981fe3723",
  orderItems: [
    {
      image: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733407/Igatha/Public/Products/ylubvxh0ybanglrzd7cr.jpg",
        public_id: "Igatha/Public/Products/ylubvxh0ybanglrzd7cr",
      },
      productId: "682c4b9f4c5281f3f9984395",
      supplierId: "6825a2d50d1c1398ecc68596",
      title: "product 2 from supplier-0",
      slug: "product-2-from-supplier-0",
      price: 100,
      quantity: 9,
      note: "ملاحظة!!!!",
      _id: "68557237416b9eb22cc06aa7",
      id: "68557237416b9eb22cc06aa7",
    },
  ],
  subtotalPrice: 900,
  shippingPrice: 0,
  totalPrice: 900,
  timeline: [
    {
      status: "pending",
      occuredAt: "2025-06-20T14:37:43.516Z",
      _id: "68557237416b9eb22cc06aa8",
      id: "68557237416b9eb22cc06aa8",
    },
  ],
  isPaid: false,
  createdAt: "2025-06-20T14:37:43.519Z",
  updatedAt: "2025-06-20T14:37:43.519Z",
  kitchenData: {
    _id: "682c5bc1d018cafe0a7a36ef",
    name: "Kitchen #0",
    role: "Kitchen",
    rating: 0,
  },
  shippingAddressData: {
    _id: "684530e44770de5981fe3723",
    userId: "682c5bc1d018cafe0a7a36ef",
    first_name: "عبدالرحمن",
    last_name: "محمد",
    phone_number: "01020348458",
    apartment: "5",
    floor: "2",
    building: "4",
    street: "البوابة",
    city: "المدينة",
    state: "مكة",
    postal_code: "61681",
    createdAt: "2025-06-08T06:42:44.565Z",
    updatedAt: "2025-06-08T06:42:44.565Z",
    id: "684530e44770de5981fe3723",
  },
  suppliersData: [
    {
      _id: "6825a2d50d1c1398ecc68596",
      name: "Supplier #0",
      role: "Supplier",
      rating: 0,
    },
    {
      _id: "6825a2d50d1c1398ecc685961",
      name: "Supplier #0",
      role: "Supplier",
      rating: 0,
    },
    {
      _id: "6825a2d50d1c1398ecc685962",
      name: "Supplier #0",
      role: "Supplier",
      rating: 0,
    },
    {
      _id: "6825a2d50d1c1398ecc685963",
      name: "Supplier #0",
      role: "Supplier",
      rating: 0,
    },
  ],
  id: "68557237416b9eb22cc06aa6",
};

function KitchenOrdersListItem({ order }) {
  const paidStatusInfo = order.isPaid ? statusMap.paid : statusMap.unpaid;

  const statusInfo = getStatusInfo(
    order.timeline[order.timeline.length - 1].status
  );

  return (
    <li
      key={order._id}
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-gray-100"
    >
      <div className="p-4 flex flex-col gap-4">
        {/* Header: Order Code, Status, Date */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div className="flex items-center flex-wrap gap-2">
            <Tag label={`كود الطلب: ${order.orderCode}`} />

            <span
              className={`px-2 py-1 rounded-full text-xs inline-flex items-center gap-1 ${paidStatusInfo.color}`}
            >
              <FontAwesomeIcon icon={paidStatusInfo.icon} />
              <span>{paidStatusInfo.text}</span>
            </span>

            <span
              className={`px-2 py-1 rounded-full text-xs inline-flex items-center gap-1 ${statusInfo.color}`}
            >
              <FontAwesomeIcon icon={statusInfo.icon} />
              <span>{statusInfo.text}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <FontAwesomeIcon
              icon={faCalendarDay}
              className="text-primary-400"
            />
            <span>تاريخ الإنشاء: {format(order.createdAt, "d MMM, yyyy")}</span>
          </div>
        </div>

        {/* Order Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Supplier Info */}
          <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon icon={faUser} className="text-primary-400" />{" "}
              المورد{order.suppliersData?.length > 1 ? "ون" : ""}
            </span>
            {order.suppliersData?.length === 1 ? (
              <>
                <span className="font-bold text-secondary-800">
                  {order.suppliersData[0].name}
                </span>
                <Rating
                  rating={order.suppliersData[0].rating || 0}
                  classes="text-amber-400"
                />
              </>
            ) : (
              <ul className="space-y-1">
                {order.suppliersData.slice(0, 1).map((supplier) => (
                  <li
                    key={supplier._id + order._id}
                    className="flex items-center gap-2"
                  >
                    <span className="font-bold text-secondary-800">
                      {supplier.name}
                    </span>
                    <Rating
                      rating={supplier.rating || 0}
                      classes="text-amber-400"
                    />
                  </li>
                ))}
                {order.suppliersData.length > 2 && (
                  <li>
                    <span className="text-sm text-gray-500">
                      {order.suppliersData.length - 2}+
                    </span>
                  </li>
                )}
              </ul>
            )}
          </div>

          {/* Address Info */}
          <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="text-primary-400"
              />{" "}
              العنوان
            </span>

            <span className="font-medium text-secondary-800">
              {order.shippingAddressData?.city},{" "}
              {order.shippingAddressData?.state}
            </span>

            <span className="text-xs text-gray-500">
              {order.shippingAddressData?.street}، مبنى{" "}
              {order.shippingAddressData?.building}، شقة{" "}
              {order.shippingAddressData?.apartment}
            </span>

            <span className="text-xs text-gray-500">
              هاتف: {order.shippingAddressData?.phone_number}
            </span>
          </div>

          {/* Price Info */}
          <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon
                icon={faMoneyBill}
                className="text-primary-400"
              />{" "}
              السعر الإجمالي
            </span>

            <span className="font-bold text-primary-600 text-lg">
              {order.totalPrice.toLocaleString()} ر.س
            </span>

            <span className="text-xs text-gray-500">
              شامل الشحن: {order.shippingPrice.toLocaleString()} ر.س
            </span>
          </div>

          {/* Payment Status */}
          <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon icon={faReceipt} className="text-primary-400" />{" "}
              حالة الدفع
            </span>

            <span
              className={`font-bold ${
                order.isPaid ? "text-green-600" : "text-red-600"
              }`}
            >
              {order.isPaid ? "مدفوع" : "غير مدفوع"}
            </span>
          </div>
        </div>

        {/* Order Items Preview */}
        <div className="mt-2">
          <div className="text-xs text-gray-500 mb-2 flex items-center gap-1">
            <FontAwesomeIcon icon={faBoxOpen} className="text-primary-400" />
            المنتجات:
          </div>

          <div className="flex flex-wrap gap-3">
            {order.orderItems.slice(0, 3).map((item) => (
              <div
                key={item._id}
                className="flex items-center gap-2 bg-gray-50 rounded-lg p-2 border border-gray-100 min-w-[160px]"
              >
                <Image
                  src={item.image.secure_url}
                  alt={item.title}
                  width={40}
                  height={40}
                  className="rounded border object-cover"
                />

                <div className="flex flex-col">
                  <span className="font-medium text-secondary-800 text-sm">
                    {item.title}
                  </span>

                  <span className="text-xs text-gray-500">
                    {item.quantity} × {item.price} ر.س
                  </span>
                </div>
              </div>
            ))}
            {order.orderItems.length > 3 && (
              <span className="text-xs text-gray-400 self-center">
                +{order.orderItems.length - 3} منتج آخر
              </span>
            )}
          </div>
        </div>

        {/* Details Button */}
        <Link
          href={`/kitchen/orders/${order.orderCode}`}
          className="flex justify-end mt-2"
        >
          <Button type="regular" size="md" classes="whitespace-nowrap">
            <FontAwesomeIcon icon={faEye} />
            <span>عرض التفاصيل</span>
          </Button>
        </Link>
      </div>
    </li>
  );
}

export default KitchenOrdersListItem;
