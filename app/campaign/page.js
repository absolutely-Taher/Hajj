"use client";

import {
  faArrowRightArrowLeft,
  faChevronLeft,
  faChevronRight,
  faFilter,
  faSearch,
  faShoppingCart,
  faSliders,
  faUtensils,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Button from "../_components/Button";

import default_image from "@/public/default-image.svg";
import Image from "next/image";
import { useState } from "react";
import { useSelector } from "react-redux";

export default function Page() {
  const [openFilter, setOpenFilter] = useState(false);
  const [selectedFoodCenter, setSelectedFoodCenter] = useState(null);
  const [cart, setCart] = useState([]);

  const user = useSelector((state) => state.auth);

  const meals = Array.from({ length: 10 }).map((_, index) => ({
    id: index + 1,
    name: "وجبة غداء كاملة",
    price: 20,
    originalPrice: 25,
    description:
      "وجبة متكاملة مكونة من رز وصدر دجاج مطهو بالأعشاب مع سلطة خضراء طازجة...",
    foodCenterId: index < 5 ? 1 : 2,
    available: true,
  }));

  // Dummy food centers for filter
  const foodCenters = [
    { id: 1, name: "مركز إعاشة 1" },
    { id: 2, name: "مركز إعاشة 2" },
  ];
  const [foodCenterFilter, setFoodCenterFilter] = useState(null);

  // Filter meals based on selected food center
  const filteredMeals = foodCenterFilter
    ? meals.filter((meal) => meal.foodCenterId === foodCenterFilter)
    : meals;

  function handleAddToCart(meal) {
    if (!selectedFoodCenter) {
      setSelectedFoodCenter(meal.foodCenterId);
      setCart((prev) => [...prev, meal]);
    } else if (meal.foodCenterId === selectedFoodCenter) {
      setCart((prev) => [...prev, meal]);
    } else {
      alert("يمكنك اختيار وجبات من مركز إعاشة واحد فقط في الحملة.");
    }
  }

  return (
    <div className="flex flex-col gap-6 md:flex-row">
      <aside
        className={`bg-white p-4 fixed z-99 top-0 right-0 md:translate-x-0 ${
          openFilter ? "" : "translate-x-full"
        } transition-transform transition-300 h-screen max-w-60 md:sticky md:top-0 md:h-screen shadow-md rounded-lg overflow-hidden`}
      >
        <section className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-primary-500 flex gap-2 items-center">
            <FontAwesomeIcon icon={faFilter} />
            فلترة حسب
          </h2>

          <button
            onClick={() => setOpenFilter(false)}
            className="flex justify-center md:hidden cursor-pointer items-center h-8 w-8 rounded-full hover:bg-gray-100"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </section>

        <section className="mb-6">
          <h3 className="flex gap-2 items-center font-semibold text-gray-800">
            <FontAwesomeIcon icon={faSliders} />
            نطاق السعر
          </h3>

          <div className="py-3">
            <input
              type="range"
              min="0"
              max="100"
              className="w-full accent-primary-500"
            />

            <div className="flex mt-3 gap-3">
              <div className="relative flex-1">
                <input
                  type="number"
                  placeholder="0"
                  min="0"
                  className="w-full border border-gray-300 rounded-lg py-2 px-3 text-center"
                />
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                  ر.س
                </span>
              </div>

              <div className="relative flex-1">
                <input
                  type="number"
                  placeholder="100"
                  min="0"
                  className="w-full border border-gray-300 rounded-lg py-2 px-3 text-center"
                />
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                  ر.س
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-6">
          <h3 className="flex gap-2 items-center font-semibold mb-3 text-gray-800">
            <FontAwesomeIcon
              icon={faArrowRightArrowLeft}
              className="rotate-90"
            />
            ترتيب حسب
          </h3>

          <div className="space-y-2">
            <CustomRadio
              label="السعر: من الأقل إلى الأعلى"
              name="sort"
              id="price-low-high"
            />

            <CustomRadio
              label="السعر: من الأعلى إلى الأقل"
              name="sort"
              id="price-high-low"
            />

            <CustomRadio
              label="الكمية: من الأعلى إلى الأقل"
              name="sort"
              id="amount-high-low"
            />

            <CustomRadio
              label="الكمية: من الأعلى إلى الأقل"
              name="sort"
              id="amount-high-low"
            />
          </div>
        </section>

        {/* <section className="mb-6">
          <h3 className="flex gap-2 items-center font-semibold mb-3 text-gray-800">
            <FontAwesomeIcon icon={faList} />
            التصنيفات
          </h3>

          <div className="space-y-2">
            <CustomCheckbox id="category-main" label="وجبات رئيسية" />
            <CustomCheckbox id="category-side" label="أطباق جانبية" />
            <CustomCheckbox id="category-dessert" label="حلويات" />
            <CustomCheckbox id="category-drinks" label="مشروبات" />
          </div>
        </section> */}

        <section className="mb-6">
          <h3 className="flex gap-2 items-center font-semibold mb-3 text-gray-800">
            <FontAwesomeIcon icon={faUtensils} />
            خيارات غذائية
          </h3>

          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 text-xs rounded-full bg-primary-500 text-white cursor-pointer">
              الكل
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-primary-50 text-primary-500 cursor-pointer hover:bg-primary-100 transition-colors">
              نباتي
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-primary-50 text-primary-500 cursor-pointer hover:bg-primary-100 transition-colors">
              قليل الدسم
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-primary-50 text-primary-500 cursor-pointer hover:bg-primary-100 transition-colors">
              حار
            </span>
          </div>
        </section>

        <Button
          type="custom"
          classes="w-full border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white"
        >
          إعادة ضبط الفلاتر
        </Button>
      </aside>

      <div
        onClick={() => setOpenFilter(false)}
        className={`absolute top-0 left-0 bottom-0 right-0 z-80 bg-black opacity-50 md:hidden ${
          openFilter ? "" : "hidden"
        }`}
      ></div>

      <main>
        <section className="flex items-center bg-white rounded-lg shadow-sm p-2 mb-6 relative">
          <Button>
            <FontAwesomeIcon icon={faSearch} />
            بحث
          </Button>
          <input
            type="text"
            placeholder="ابحث عن وجبة..."
            className="flex-1 px-4 py-2 outline-none"
          />
          <Button
            onClick={() => setOpenFilter((pre) => !pre)}
            size="custom"
            classes="p-2 absolute md:hidden top-1/2 left-2 -translate-y-1/2"
          >
            <FontAwesomeIcon icon={faSliders} />
          </Button>
        </section>

        {/* Food Center Filter */}
        <section className="mb-6 flex flex-wrap gap-2 items-center justify-start">
          <span className="text-gray-700 font-medium mr-2">مراكز الإعاشة:</span>
          <button
            className={`px-4 py-1 rounded-full border transition-all text-sm font-semibold
              ${
                foodCenterFilter === null
                  ? "bg-primary-500 text-white border-primary-500 shadow-md"
                  : "bg-white text-primary-500 border-primary-200 hover:bg-primary-50"
              }
            `}
            onClick={() => setFoodCenterFilter(null)}
          >
            الكل
          </button>
          {foodCenters.map((center) => (
            <button
              key={center.id}
              className={`px-4 py-1 rounded-full border transition-all text-sm font-semibold
                ${
                  foodCenterFilter === center.id
                    ? "bg-primary-500 text-white border-primary-500 shadow-md"
                    : "bg-white text-primary-500 border-primary-200 hover:bg-primary-50"
                }
              `}
              onClick={() => setFoodCenterFilter(center.id)}
            >
              {center.name}
            </button>
          ))}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMeals.map((meal) => (
            <article
              key={meal.id}
              className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:bg-gray-100 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-48 p-2">
                <Image
                  src={default_image}
                  alt={meal.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-primary-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  متاح
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">{meal.name}</h3>
                <div className="flex justify-between text-sm text-gray-600 mb-3">
                  <span className="font-bold text-primary-500">
                    {meal.price} ر.س
                  </span>
                  <span>السعر الأصلي: {meal.originalPrice}</span>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {meal.description}
                </p>
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <Button
                    type="custom"
                    classes="bg-primary-500 hover:bg-green-700 text-white w-full"
                    onClick={() => handleAddToCart(meal)}
                  >
                    إضافة للسلة
                    <FontAwesomeIcon icon={faShoppingCart} />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="flex justify-center mt-10 gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-primary-50 hover:border-primary-500 transition-colors">
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-500 text-white">
            1
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-primary-50 hover:border-primary-500 transition-colors">
            2
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-primary-50 hover:border-primary-500 transition-colors">
            3
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-primary-50 hover:border-primary-500 transition-colors">
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
        </section>
      </main>
    </div>
  );
}

function CustomRadio({ label, name, id }) {
  return (
    <div className="custom-radio flex items-center gap-2">
      <label className="cursor-pointer">
        <input type="radio" name={name} id={id} />
        <span></span>
      </label>
      <span className="">{label}</span>
    </div>
  );
}
