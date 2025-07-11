import Button from "@/app/_components/Button";
import ImageSlider from "@/app/_components/ImageSlider";
import { getProduct } from "@/app/_lib/api/productAPI";
import {
  faBoxesPacking,
  faBoxOpen,
  faCartShopping,
  faChevronLeft,
  faCircleCheck,
  faSackDollar,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import Link from "next/link";

export default async function Page({ params }) {
  const resolvedParams = await params;
  const { supplyID } = resolvedParams;

  const response = await getProduct(supplyID);
  const supply = response?.data;

  return (
    <div className="p-4">
      {/* Breadcrumb */}
      <nav className="flex items-center mb-6 text-sm">
        <Link
          href="/supplier/supplies-list"
          className="text-primary-500 flex items-center hover:underline"
        >
          العودة إلى قائمة التوريدات
          <FontAwesomeIcon icon={faChevronLeft} className="mr-2" />
        </Link>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Right Column - Images and Main Info */}
        <div className="lg:col-span-2">
          {/* Image Slider */}
          <ImageSlider images={supply?.images} discount={supply?.discount} />

          {/* Supply Description */}
          <div className="bg-white rounded-lg shadow-sm mt-6">
            <h2 className="border-b border-gray-200 py-4 px-6 text-xl font-medium relative text-primary-500">
              وصف المنتج
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"></span>
            </h2>

            {/* Description */}
            <div className="p-6">
              <p className="text-secondary-700 leading-relaxed">
                {supply?.desc}
              </p>

              {/* Storage Information */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-semibold text-secondary-800 mb-3">
                  معلومات المنتج
                </h3>
                <div className="flex items-center gap-2 text-gray-700">
                  <FontAwesomeIcon
                    icon={faSackDollar}
                    className="text-primary-400"
                  />
                  <span>{supply?.saleCounter}</span>
                  <span>وحدة تم بيعها</span>
                </div>

                <div className="flex items-center gap-2 text-gray-700">
                  <FontAwesomeIcon
                    icon={faCircleCheck}
                    className={
                      supply?.isActive
                        ? "text-primary-400"
                        : "text-secondary-400"
                    }
                  />
                  {supply?.isActive ? (
                    <span>تم تفعيل هذا المنتج للعرض</span>
                  ) : (
                    <span>لم يتم تفعيل المنتج للعرض بعد</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Supply Details Card */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="mb-4">
            <h1 className="text-2xl font-bold text-secondary-800 mb-2">
              {supply?.title}
            </h1>
            <div className="text-sm text-gray-600">
              تاريخ الإضافة:{" "}
              {format(supply?.createdAt || new Date(), "dd MMM, yyyy", {
                locale: ar,
              })}
            </div>
          </div>

          {/* Pricing */}
          <div className="flex flex-wrap items-center mt-4 mb-6 gap-2">
            {supply?.discount > 0 ? (
              <>
                <span className="text-2xl font-bold text-primary-600">
                  {supply?.appliedPrice?.toFixed(2)} ر.س
                </span>
                <span className="text-gray-400 line-through">
                  {supply?.price?.toFixed(2)} ر.س
                </span>
                <span className="text-sm text-primary-600">
                  ({supply?.discount}% خصم)
                </span>
              </>
            ) : (
              <span className="text-2xl font-bold text-primary-600">
                {supply?.appliedPrice?.toFixed(2)} ر.س
              </span>
            )}
            <span className="text-sm text-gray-500">/ وحدة</span>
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
                  {supply?.stock} وحدة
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
                  {supply?.minimumOrderQuantity} وحدة
                </div>
              </div>
            </div>
          </div>

          {/* Order Actions */}
          <Button
            type="custom"
            classes="w-full flex justify-center items-center gap-2 text-white font-bold py-2 rounded-full shadow-md transition-colors bg-primary-500 hover:bg-primary-600"
          >
            <FontAwesomeIcon icon={faCartShopping} className="ml-2" />
            <span>أضف المنتج إلى السلة</span>
          </Button>
        </div>

        {supply?.adminNotes && (
          <div className="col-span-full bg-white rounded-lg shadow-sm p-6 mb-6">
            <h3 className="border-b border-gray-200 py-3 px-6 text-xl font-medium relative text-primary-500">
              ملاحظات الإدارة
            </h3>
            <p className="py-3 px-6 text-sm text-gray-600 font-bold">
              {supply?.adminNotes}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
