import AddItemToCart from "@/app/_components/AddItemToCart";
import ImageSlider from "@/app/_components/ImageSlider";
import Rating from "@/app/_components/Rating";
import Tag from "@/app/_components/Tag";
import { getMeal } from "@/app/_lib/api/mealsAPI";
import {
  faArrowLeft,
  faBoxOpen,
  faCalendarDay,
  faClock,
  faCreditCard,
  faMapPin,
  faStar,
  faUser,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Link from "next/link";
import { notFound } from "next/navigation";
import { use } from "react";

export default async function Page({ params }) {
  const resolvedParams = await params;
  const { mealID } = resolvedParams;
  const response = await getMeal(mealID);

  if (!response.success || !response.data) {
    notFound();
  }

  const meal = response.data;
  const images = meal.images.map((image) => image.secure_url);

  return (
    <main className="rtl mb-8 mt-3">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center mb-6 text-sm" aria-label="breadcrumb">
        <ol className="flex items-center space-x-2 space-x-reverse">
          <li>
            <Link
              href="/campaign"
              className="text-primary-500 flex items-center hover:underline transition-colors"
              aria-label="العودة إلى قائمة الوجبات"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="ml-1" />
              العودة إلى قائمة الوجبات
            </Link>
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Images and Description */}
        <article className="lg:col-span-2">
          {/* Image Gallery */}
          <section className="mb-6">
            <ImageSlider
              images={images}
              discount={meal.discount}
              name={meal.title}
            />
          </section>

          {/* Meal Description */}
          <section className="bg-white rounded-lg shadow-sm">
            <header className="border-b border-gray-200 py-4 px-6">
              <h2 className="text-xl font-semibold text-primary-500 relative">
                وصف الوجبة
              </h2>
            </header>

            <div className="p-6">
              <p className="text-secondary-700 leading-relaxed mb-4">
                {meal.desc}
              </p>

              {meal.tags && meal.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {meal.tags.map((tag, index) => (
                    <Tag key={index} label={tag} />
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Kitchen Information */}
          {meal.kitchenData && (
            <section className="bg-white rounded-lg shadow-sm mt-6">
              <header className="border-b border-gray-200 py-4 px-6">
                <h2 className="text-xl font-semibold text-primary-500 relative">
                  معلومات المطبخ
                </h2>
              </header>

              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <span className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                    <FontAwesomeIcon
                      icon={faUtensils}
                      className="text-primary-500 text-xl"
                    />
                  </span>

                  <div>
                    <h3 className="text-lg font-semibold text-secondary-800">
                      {meal.kitchenData.name}
                    </h3>

                    <span className="flex items-center gap-2">
                      <Rating rating={meal.kitchenData.rating} />

                      <span className="text-sm text-gray-600">
                        {meal.kitchenData.rating || 0}/5
                      </span>
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faMapPin}
                      className="text-primary-400"
                    />
                    <span className="text-gray-600">
                      الموقع: الرياض، المملكة العربية السعودية
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faClock}
                      className="text-primary-400"
                    />
                    <span className="text-gray-600">
                      وقت التوصيل: 30-45 دقيقة
                    </span>
                  </div>
                </div>
              </div>
            </section>
          )}
        </article>

        {/* Sidebar - Details and Actions */}
        <aside className="lg:col-span-1 h-fit bg-white rounded-lg shadow-sm p-6 sticky top-25">
          {/* Meal Title and Rating */}
          <header className="mb-4">
            <h1 className="text-2xl font-bold text-secondary-800 mb-2">
              {meal.title}
            </h1>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FontAwesomeIcon icon={faStar} className="text-amber-400" />
              <span className="text-sm text-gray-600">
                {meal.kitchenData.rating || 0}/5
              </span>
            </div>
          </header>

          {/* Pricing */}
          <section className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              {meal.discount > 0 ? (
                <>
                  <span className="font-bold text-primary-500 text-2xl">
                    {meal.appliedPrice.toFixed(2)} ر.س
                  </span>
                  <span className="text-gray-500 text-lg line-through">
                    {meal.price.toFixed(2)} ر.س
                  </span>
                  <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-sm font-medium">
                    خصم {meal.discount}%
                  </span>
                </>
              ) : (
                <span className="font-bold text-primary-500 text-2xl">
                  {meal.appliedPrice.toFixed(2)} ر.س
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600">السعر يشمل الضرائب والرسوم</p>
          </section>

          {/* Meal Statistics */}
          <section className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              معلومات الوجبة
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faBoxOpen}
                  className="text-primary-400"
                />
                <div>
                  <div className="text-xs text-gray-500">المخزون المتاح</div>
                  <div className="font-medium text-secondary-800">
                    {meal.stock} وجبة
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faCalendarDay}
                  className="text-primary-400"
                />
                <div>
                  <div className="text-xs text-gray-500">تاريخ الإضافة</div>
                  <div className="font-medium text-secondary-800">
                    {format(new Date(meal.createdAt), "MMM d, yyyy")}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faUser} className="text-primary-400" />
                <div>
                  <div className="text-xs text-gray-500">الحد الأدنى للطلب</div>
                  <div className="font-medium text-secondary-800">
                    {meal.minimumOrderQuantity} وجبة
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faClock} className="text-primary-400" />
                <div>
                  <div className="text-xs text-gray-500">آخر تحديث</div>
                  <div className="font-medium text-secondary-800">
                    {format(new Date(meal.updatedAt), "MMM d, yyyy")}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Order Box */}
          <AddItemToCart item={meal} role="campaign" />

          {/* Payment Methods */}
          <section className="mt-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              طرق الدفع المقبولة
            </h3>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-gray-600">
                <FontAwesomeIcon icon={faCreditCard} />
                <span className="text-sm">بطاقة ائتمان</span>
              </div>
              <div className="flex items-center gap-1 text-gray-600">
                <FontAwesomeIcon icon={faCreditCard} />
                <span className="text-sm">الدفع عند الاستلام</span>
              </div>
            </div>
          </section>
        </aside>
      </div>

      {/* Admin Notes */}
      <>
        {/* {meal.adminNotes && (
          <section className="mt-8">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <header className="flex items-center gap-2 mb-3">
                <FontAwesomeIcon icon={faUser} className="text-yellow-600" />
                <h3 className="text-lg font-semibold text-yellow-800">
                  ملاحظات الإدارة
                </h3>
              </header>
              <p className="text-yellow-700 leading-relaxed">
                {meal.adminNotes}
              </p>
            </div>
          </section>
        )} */}
      </>
    </main>
  );
}

export async function generateMetadata({ params }) {
  try {
    const resolvedParams = use(params);
    const { mealID } = resolvedParams;
    const response = await getMeal(mealID);

    if (!response.success || !response.data) {
      return {
        title: "وجبة غير موجودة - Campaign Meals",
        description: "الوجبة المطلوبة غير موجودة أو تم حذفها.",
      };
    }

    const meal = response.data;

    return {
      title: `${meal.title} - Campaign Meals`,
      description:
        meal.desc.substring(0, 160) + (meal.desc.length > 160 ? "..." : ""),
      openGraph: {
        title: meal.title,
        description: meal.desc.substring(0, 160),
        images: meal.images.map((img) => img.secure_url),
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: meal.title,
        description: meal.desc.substring(0, 160),
        images: meal.images.map((img) => img.secure_url),
      },
    };
  } catch (error) {
    return {
      title: "خطأ في التحميل - Campaign Meals",
      description: "حدث خطأ أثناء تحميل معلومات الوجبة.",
    };
  }
}
