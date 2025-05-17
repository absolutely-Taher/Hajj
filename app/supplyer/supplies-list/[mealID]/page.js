import Tag from "@/app/_components/Tag";
import Rating from "@/app/_components/Rating";
import {
  faArrowLeft,
  faBasketShopping,
  faCalendarDay,
  faClock,
  faCreditCard,
  faUtensils,
  faBoxOpen,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import Button from "@/app/_components/Button";
import ImageSlider from "@/app/_components/ImageSlider";
import MealOrderBox from "@/app/_components/MealOrderBox";

// Sample data for meals (copied from meals list)
const mealsList = [
  {
    id: 1,
    name: "وجبة إفطار عربية",
    images: ["/default-image.svg", "/default-image.svg", "/default-image.svg"],
    date: "2023-04-15",
    description:
      "وجبة إفطار عربية تقليدية تتضمن فول، حمص، جبنة، زيتون، وخبز عربي",
    price: 25.99,
    discount: 10, // 10% discount
    maxOrders: 200,
    preparationTime: 30,
    rating: 4.8,
    reviewsCount: 125,
    tags: ["حلال", "نباتي", "إفطار", "تقليدي", "عربي"],
  },
  {
    id: 2,
    name: "وجبة غداء - دجاج مشوي",
    images: ["/default-image.svg", "/default-image.svg"],
    date: "2023-04-12",
    description: "صدور دجاج مشوية مع الأرز البسمتي والخضروات المشكلة",
    price: 35.5,
    discount: 0, // no discount
    maxOrders: 150,
    preparationTime: 45,
    rating: 4.6,
    reviewsCount: 98,
    tags: ["حلال", "غني بالبروتين", "غداء", "مشوي", "دجاج"],
  },
  {
    id: 3,
    name: "وجبة عشاء خفيفة",
    images: ["/default-image.svg", "/default-image.svg"],
    date: "2023-04-10",
    description: "وجبة خفيفة تتكون من شوربة عدس، سلطة خضراء، وساندويش جبنة",
    price: 18.75,
    discount: 15, // 15% discount
    maxOrders: 120,
    preparationTime: 25,
    rating: 4.3,
    reviewsCount: 72,
    tags: ["حلال", "منخفض السعرات", "عشاء", "خفيف", "صحي"],
  },
  {
    id: 4,
    name: "وجبة سحور صحية",
    images: ["/default-image.svg", "/default-image.svg"],
    date: "2023-04-08",
    description:
      "وجبة سحور صحية غنية بالبروتين والألياف لتمد الجسم بالطاقة لفترة طويلة",
    price: 22.99,
    discount: 5, // 5% discount
    maxOrders: 100,
    preparationTime: 15,
    rating: 4.5,
    reviewsCount: 84,
    tags: ["حلال", "صحي", "سحور", "غني بالألياف", "مغذي"],
  },
  {
    id: 5,
    name: "وجبة غداء - كبسة لحم",
    images: ["/default-image.svg", "/kabsa.svg", "/meat-dish.svg"],
    date: "2023-04-05",
    description: "كبسة لحم تقليدية مع الأرز والبهارات العربية والمكسرات",
    price: 42.5,
    discount: 8, // 8% discount
    maxOrders: 80,
    preparationTime: 60,
    rating: 4.9,
    reviewsCount: 156,
    tags: ["حلال", "تقليدي", "غداء", "لحم", "حار", "غني بالبروتين"],
  },
];

export default async function Page({ params }) {
  const { mealID } = await params;
  const mealIdNumber = parseInt(mealID);

  // Find the meal in our list
  const meal = mealsList.find((m) => m.id === mealIdNumber) || mealsList[0];

  // Calculate final price after discount
  const finalPrice =
    meal.discount > 0 ? meal.price * (1 - meal.discount / 100) : meal.price;

  return (
    <div className="rtl mb-8 mt-3">
      {/* Breadcrumb */}
      <nav className="flex items-center mb-6 text-sm">
        <Link
          href="/food-center/meals-list"
          className="text-primary-500 flex items-center hover:underline"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="ml-1" />
          العودة إلى قائمة الوجبات
        </Link>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Images and Main Info */}
        <div className="lg:col-span-2">
          {/* Image Slider */}
          <ImageSlider images={meal.images} discount={meal.discount} />

          {/* Meal Sections (Tabs) */}
          <div className="bg-white rounded-lg shadow-sm mb-6">
            <h2 className="border-b border-gray-200 py-4 px-6 text-xl font-medium relative text-primary-500">
              وصف الوجبة
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"></span>
            </h2>

            {/* Description */}
            <div className="p-6">
              <p className="text-secondary-700 leading-relaxed">
                {meal.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {meal.tags.map((tag, index) => (
                  <Tag key={index} label={tag} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Meal Details Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-2xl font-bold text-secondary-800">
              {meal.name}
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
                <span className="text-2xl font-bold text-primary-600">
                  {finalPrice.toFixed(2)} ر.س
                </span>
                <span className="text-gray-400 line-through">
                  {meal.price.toFixed(2)} ر.س
                </span>
              </>
            ) : (
              <span className="text-2xl font-bold text-primary-600">
                {meal.price.toFixed(2)} ر.س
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
                <div className="font-medium">{meal.date}</div>
              </div>
            </div>

            {/* <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faClock} className="text-primary-400" />
              <div>
                <div className="text-xs text-gray-500">وقت التحضير</div>
                <div className="font-medium">
                  {meal.preparationTime} دقيقة
                </div>
              </div>
            </div> */}

            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faBoxOpen} className="text-primary-400" />
              <div>
                <div className="text-xs text-gray-500">متاح للطلب</div>
                <div className="font-medium">{meal.maxOrders} وجبة</div>
              </div>
            </div>

            {/* <div className="flex items-center gap-2">
              <FontAwesomeIcon
                icon={faUtensils}
                className="text-primary-400"
              />
              <div>
                <div className="text-xs text-gray-500">النوع</div>
                <div className="font-medium">
                  {meal.tags.find((tag) =>
                    ["إفطار", "غداء", "عشاء", "سحور"].includes(tag)
                  ) || "وجبة"}
                </div>
              </div>
            </div> */}
          </div>

          {/* Order Box */}
          <MealOrderBox price={finalPrice} max={meal.maxOrders} />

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
      </div>
    </div>
  );
}
