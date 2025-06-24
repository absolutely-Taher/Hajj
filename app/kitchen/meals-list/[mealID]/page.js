import Button from "@/app/_components/Button";
import ImageSlider from "@/app/_components/ImageSlider";
import Tag from "@/app/_components/Tag";
import { getMeal } from "@/app/_lib/api/mealsAPI";
import {
  faArrowLeft,
  faBoxOpen,
  faCalendarDay,
  faCartShopping,
  faCreditCard,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Link from "next/link";

export default async function Page({ params }) {
  const { mealID } = await params;

  const response = await getMeal(mealID);
  const meal = response.data;

  const images = meal.images.map((image) => image.secure_url);

  return (
    <div className="rtl mb-8 mt-3">
      {/* Breadcrumb */}
      <nav className="flex items-center mb-6 text-sm">
        <Link
          href="/kitchen/meals-list"
          className="text-primary-500 flex items-center hover:underline"
        >
          العودة إلى قائمة الوجبات
          <FontAwesomeIcon icon={faArrowLeft} className="ml-1" />
        </Link>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Right Column - Images and Main Info */}
        <div className="lg:col-span-2">
          {/* Image Slider */}
          <ImageSlider images={images} discount={meal.discount} />

          {/* Meal Sections (Tabs) */}
          <div className="bg-white rounded-lg shadow-sm mt-6">
            <h2 className="border-b border-gray-200 py-4 px-6 text-xl font-medium relative text-primary-500">
              وصف الوجبة
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"></span>
            </h2>

            {/* Description */}
            <div className="p-6">
              <p className="text-secondary-700 leading-relaxed">{meal.desc}</p>

              {meal.tags && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {meal.tags.map((tag, index) => (
                    <Tag key={index} label={tag} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Meal Details Card */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-2xl font-bold text-secondary-800">
              {meal.title}
            </h1>
            {/* <div className="flex items-center gap-1">
              <Rating rating={meal.rating} classes="text-amber-400" />
              <span className="text-gray-500 text-sm">
                ({meal.reviewsCount})
              </span>
            </div> */}
          </div>

          {/* Pricing */}
          <div className="flex items-center mt-4 mb-6 gap-2">
            {meal.discount > 0 ? (
              <>
                <span className="font-bold text-primary-500 text-lg">
                  {meal.appliedPrice.toFixed(2)} ر.س
                </span>

                <span className="text-gray-500 text-sm line-through">
                  {meal.price.toFixed(2)} ر.س
                </span>
              </>
            ) : (
              <span className="font-bold text-primary-500 text-lg">
                {meal.appliedPrice.toFixed(2)} ر.س
              </span>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-2">
              <FontAwesomeIcon
                icon={faCalendarDay}
                className="text-primary-400"
              />
              <div>
                <div className="text-xs text-gray-500">تاريخ الإضافة</div>
                <div className="font-medium">
                  {format(meal.createdAt, "MMM d, yyyy")}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faBoxOpen} className="text-primary-400" />
              <div>
                <div className="text-xs text-gray-500">متاح للطلب</div>
                <div className="font-medium">{meal.stock} وجبة</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <FontAwesomeIcon
                icon={faCalendarDay}
                className="text-primary-400"
              />
              <div>
                <div className="text-xs text-gray-500">تاريخ التعديل</div>
                <div className="font-medium">
                  {format(meal.updatedAt, "MMM d, yyyy")}
                </div>
              </div>
            </div>
          </div>

          {/* Order Box */}
          <Button
            type="custom"
            classes="w-full flex justify-center items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-bold py-2 rounded-full shadow-md transition-colors mb-8"
          >
            <FontAwesomeIcon icon={faCartShopping} className="ml-2" />
            <span>أضف الوجبة إلى السلة</span>
          </Button>
          {/* <MealOrderBox price={meal.appliedPrice} max={meal.stock} /> */}

          {/* Payment Methods */}
          <div>
            <div className="text-sm text-gray-500 mb-2">طرق الدفع المقبولة</div>

            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faCreditCard} className="text-gray-400" />
              <FontAwesomeIcon icon={faCreditCard} className="text-gray-400" />
              <FontAwesomeIcon icon={faCreditCard} className="text-gray-400" />
            </div>
          </div>
        </div>

        {meal.adminNotes && (
          <div className="col-span-full bg-white rounded-lg shadow-sm p-6 mb-6">
            <h3 className="border-b border-gray-200 py-3 px-6 text-xl font-medium relative text-primary-500">
              ملاحظات الإدارة
            </h3>
            <p className="py-3 px-6 text-sm text-gray-600 font-bold">
              {meal.adminNotes}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
