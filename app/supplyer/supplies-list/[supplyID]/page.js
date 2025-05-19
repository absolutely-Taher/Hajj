import Button from "@/app/_components/Button";
import ImageSlider from "@/app/_components/ImageSlider";
import {
  faArrowLeft,
  faBoxesPacking,
  faBoxOpen,
  faCreditCard,
  faTemperatureLow,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

// Sample data for meals (copied from meals list)
const suppliesList = [
  {
    id: 1,
    name: "أرز بسمتي فاخر",
    images: ["/default-image.svg", "/default-image.svg"],
    availableDate: "2024-04-15",
    description: "أرز بسمتي هندي فاخر، حبة طويلة، مناسب للمطاعم والفنادق",
    pricePerKg: 12.99,
    discount: 5, // 5% discount
    availableQuantity: 1000, // in KG
    minimumOrder: 100, // in KG
    storageConditions: "مكان جاف وبارد",
    expiryDate: "2025-04-15",
  },
  {
    id: 2,
    name: "زيت زيتون بكر ممتاز",
    images: ["/default-image.svg", "/default-image.svg"],
    availableDate: "2024-04-12",
    description: "زيت زيتون بكر ممتاز، معصور على البارد، إنتاج محلي",
    pricePerLiter: 45.5,
    discount: 0,
    availableQuantity: 500, // in Liters
    minimumOrder: 50, // in Liters
    storageConditions: "بعيداً عن أشعة الشمس المباشرة",
    expiryDate: "2025-12-31",
  },
  {
    id: 3,
    name: "دقيق القمح الفاخر",
    images: ["/default-image.svg", "/default-image.svg"],
    availableDate: "2024-04-10",
    description: "دقيق قمح فاخر متعدد الاستخدامات، مناسب للمخابز والمطاعم",
    pricePerKg: 8.75,
    discount: 10,
    availableQuantity: 2000, // in KG
    minimumOrder: 200, // in KG
    storageConditions: "مكان جاف",
    expiryDate: "2024-10-10",
  },
  {
    id: 4,
    name: "لحم بقري مجمد",
    images: ["/default-image.svg", "/default-image.svg"],
    availableDate: "2024-04-08",
    description: "لحم بقري مجمد عالي الجودة، مناسب للمطاعم والفنادق",
    pricePerKg: 85.99,
    discount: 0,
    availableQuantity: 300, // in KG
    minimumOrder: 50, // in KG
    storageConditions: "مجمد تحت -18 درجة مئوية",
    expiryDate: "2024-07-08",
  },
];

export default async function Page({ params }) {
  const { supplyID } = await params;
  const supplyIdNumber = parseInt(supplyID);

  // Find the supply in our list
  const supply =
    suppliesList.find((s) => s.id === supplyIdNumber) || suppliesList[0];

  // Calculate final price after discount
  const finalPrice =
    supply.discount > 0
      ? (supply.pricePerKg || supply.pricePerLiter) *
        (1 - supply.discount / 100)
      : supply.pricePerKg || supply.pricePerLiter;

  return (
    <div className="rtl mb-8 mt-3">
      {/* Breadcrumb */}
      <nav className="flex items-center mb-6 text-sm">
        <Link
          href="/supplyer/supplies-list"
          className="text-primary-500 flex items-center hover:underline"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="ml-1" />
          العودة إلى قائمة التوريدات
        </Link>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Images and Main Info */}
        <div className="lg:col-span-2">
          {/* Image Slider */}
          <ImageSlider images={supply.images} discount={supply.discount} />

          {/* Supply Description */}
          <div className="bg-white rounded-lg shadow-sm mb-6">
            <h2 className="border-b border-gray-200 py-4 px-6 text-xl font-medium relative text-primary-500">
              وصف المنتج
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"></span>
            </h2>

            {/* Description */}
            <div className="p-6">
              <p className="text-secondary-700 leading-relaxed">
                {supply.description}
              </p>

              {/* Storage Information */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-semibold text-secondary-800 mb-3">
                  معلومات التخزين
                </h3>
                <div className="flex items-center gap-2 text-gray-700">
                  <FontAwesomeIcon
                    icon={faTemperatureLow}
                    className="text-primary-400"
                  />
                  <span>{supply.storageConditions}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Supply Details Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="mb-4">
            <h1 className="text-2xl font-bold text-secondary-800 mb-2">
              {supply.name}
            </h1>
            <div className="text-sm text-gray-600">
              تاريخ الإضافة:{" "}
              {new Date(supply.availableDate).toLocaleDateString("ar-SA")}
            </div>
          </div>

          {/* Pricing */}
          <div className="flex items-center mt-4 mb-6 gap-2">
            {supply.discount > 0 ? (
              <>
                <span className="text-2xl font-bold text-primary-600">
                  {finalPrice.toFixed(2)} ر.س
                </span>
                <span className="text-gray-400 line-through">
                  {(supply.pricePerKg || supply.pricePerLiter).toFixed(2)} ر.س
                </span>
                <span className="text-sm text-primary-600">
                  ({supply.discount}% خصم)
                </span>
              </>
            ) : (
              <span className="text-2xl font-bold text-primary-600">
                {finalPrice.toFixed(2)} ر.س
              </span>
            )}
            <span className="text-sm text-gray-500">
              / {supply.pricePerKg ? "كجم" : "لتر"}
            </span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 gap-4 mb-6">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <FontAwesomeIcon
                icon={faBoxesPacking}
                className="text-primary-400 text-xl"
              />
              <div>
                <div className="text-sm text-gray-500">الكمية المتوفرة</div>
                <div className="font-medium text-secondary-800">
                  {supply.availableQuantity} {supply.pricePerKg ? "كجم" : "لتر"}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <FontAwesomeIcon
                icon={faBoxOpen}
                className="text-primary-400 text-xl"
              />
              <div>
                <div className="text-sm text-gray-500">الحد الأدنى للطلب</div>
                <div className="font-medium text-secondary-800">
                  {supply.minimumOrder} {supply.pricePerKg ? "كجم" : "لتر"}
                </div>
              </div>
            </div>

            {/* <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <FontAwesomeIcon
                icon={faCalendarDay}
                className="text-primary-400 text-xl"
              />
              <div>
                <div className="text-sm text-gray-500">
                  تاريخ انتهاء الصلاحية
                </div>
                <div className="font-medium text-secondary-800">
                  {new Date(supply.expiryDate).toLocaleDateString("ar-SA")}
                </div>
              </div>
            </div> */}
          </div>

          {/* Order Actions */}
          <div className="space-y-3">
            <Button type="primary" className="w-full justify-center">
              طلب التوريد
            </Button>

            <Button type="secondary" className="w-full justify-center">
              استفسار عن المنتج
            </Button>
          </div>

          {/* Payment Methods */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="text-sm text-gray-500 mb-2">طرق الدفع المقبولة</div>
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faCreditCard} className="text-gray-400" />
              <span className="text-sm text-gray-600">الدفع عند الاستلام</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
