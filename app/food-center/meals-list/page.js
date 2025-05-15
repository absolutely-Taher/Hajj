"use client";

import {
  faArrowRightArrowLeft,
  faCalendarDay,
  faChevronDown,
  faCoins,
  faEdit,
  faFilter,
  faPlus,
  faSearch,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "../../_components/Button";

// Sample data for meals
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
    tags: ["حلال", "تقليدي", "غداء", "لحم", "حار", "غني بالبروتين"],
  },
];

export default function Page() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openFilterMenu, setOpenFilterMenu] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date-new");
  const [priceRangeFilter, setPriceRangeFilter] = useState({
    min: 0,
    max: 100,
  });

  // Filter and sort the meals
  const filteredMeals = mealsList
    .filter((meal) => {
      // Apply search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        return (
          meal.name.toLowerCase().includes(searchLower) ||
          meal.description.toLowerCase().includes(searchLower) ||
          meal.tags.some((tag) => tag.toLowerCase().includes(searchLower))
        );
      }
      return true;
    })
    .filter((meal) => {
      // Apply category filter based on tags
      if (categoryFilter === "all") return true;
      return meal.tags.includes(categoryFilter);
    })
    .filter((meal) => {
      // Apply price range filter
      return (
        meal.price >= priceRangeFilter.min && meal.price <= priceRangeFilter.max
      );
    })
    .sort((a, b) => {
      // Apply sorting
      switch (sortBy) {
        case "date-new":
          return new Date(b.date) - new Date(a.date);
        case "date-old":
          return new Date(a.date) - new Date(b.date);
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "discount-high":
          return b.discount - a.discount;
        case "max-orders-high":
          return b.maxOrders - a.maxOrders;
        default:
          return 0;
      }
    });

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const toggleFilterMenu = (menuName) => {
    if (openFilterMenu === menuName) {
      setOpenFilterMenu("");
    } else {
      setOpenFilterMenu(menuName);
    }
  };

  const handleCategoryFilterChange = (category) => {
    setCategoryFilter(category);
    setOpenFilterMenu("");
  };

  const handlePriceRangeChange = (range) => {
    setPriceRangeFilter(range);
    setOpenFilterMenu("");
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    setOpenFilterMenu("");
  };

  const resetFilters = () => {
    setCategoryFilter("all");
    setSortBy("date-new");
    setSearchTerm("");
    setPriceRangeFilter({ min: 0, max: 100 });
  };

  return (
    <div className="rtl mb-8 mt-3">
      {/* Filters Header */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        {/* Search Bar */}
        <div className="flex items-center bg-gray-100 rounded-lg p-2 mb-4">
          <FontAwesomeIcon icon={faSearch} className="text-gray-400 mr-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="ابحث عن اسم الوجبة، المكونات، أو الفئة..."
            className="flex-1 px-4 py-2 bg-transparent outline-none text-secondary-800"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-2">
          {/* Category/Tags Filter */}
          <div className="relative">
            <button
              onClick={() => toggleFilterMenu("category")}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors px-3 py-2 rounded-md text-sm"
            >
              <FontAwesomeIcon icon={faFilter} />
              <span>الوسوم</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform ${
                  openFilterMenu === "category" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFilterMenu === "category" && (
              <div className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-44 border border-gray-200">
                <div className="space-y-2">
                  {[
                    { id: "all", label: "جميع الوسوم" },
                    { id: "إفطار", label: "إفطار" },
                    { id: "غداء", label: "غداء" },
                    { id: "عشاء", label: "عشاء" },
                    { id: "سحور", label: "سحور" },
                    { id: "حلال", label: "حلال" },
                    { id: "نباتي", label: "نباتي" },
                    { id: "صحي", label: "صحي" },
                    { id: "حار", label: "حار" },
                    { id: "غني بالبروتين", label: "غني بالبروتين" },
                  ].map((category) => (
                    <div key={category.id} className="flex items-center">
                      <button
                        onClick={() => handleCategoryFilterChange(category.id)}
                        className={`flex items-center gap-2 cursor-pointer text-sm py-1 px-2 rounded-md w-full ${
                          categoryFilter === category.id
                            ? "bg-primary-100 text-primary-500"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full border mr-2 inline-block relative ${
                            categoryFilter === category.id
                              ? "border-primary-500"
                              : "border-gray-400"
                          }`}
                        >
                          {categoryFilter === category.id && (
                            <span className="absolute inset-0.5 rounded-full bg-primary-500"></span>
                          )}
                        </span>
                        {category.label}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Price Range Filter */}
          <div className="relative">
            <button
              onClick={() => toggleFilterMenu("price")}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors px-3 py-2 rounded-md text-sm"
            >
              <FontAwesomeIcon icon={faCoins} />
              <span>نطاق السعر</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform ${
                  openFilterMenu === "price" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFilterMenu === "price" && (
              <div className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-56 border border-gray-200">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-1">
                      الحد الأدنى: {priceRangeFilter.min} ر.س
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={priceRangeFilter.min}
                      onChange={(e) =>
                        setPriceRangeFilter({
                          ...priceRangeFilter,
                          min: Number(e.target.value),
                        })
                      }
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">
                      الحد الأقصى: {priceRangeFilter.max} ر.س
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={priceRangeFilter.max}
                      onChange={(e) =>
                        setPriceRangeFilter({
                          ...priceRangeFilter,
                          max: Number(e.target.value),
                        })
                      }
                      className="w-full"
                    />
                  </div>
                  <button
                    onClick={() => handlePriceRangeChange(priceRangeFilter)}
                    className="bg-primary-500 text-white py-1 px-3 rounded-md text-sm w-full"
                  >
                    تطبيق
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sort By Filter */}
          <div className="relative">
            <button
              onClick={() => toggleFilterMenu("sortBy")}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors px-3 py-2 rounded-md text-sm"
            >
              <FontAwesomeIcon
                icon={faArrowRightArrowLeft}
                className="rotate-90"
              />
              <span>ترتيب حسب</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform ${
                  openFilterMenu === "sortBy" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFilterMenu === "sortBy" && (
              <div className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-56 border border-gray-200">
                <div className="space-y-2">
                  {[
                    { id: "date-new", label: "تاريخ الإضافة: الأحدث" },
                    { id: "date-old", label: "تاريخ الإضافة: الأقدم" },
                    { id: "price-low", label: "السعر: من الأقل" },
                    { id: "price-high", label: "السعر: من الأعلى" },
                    { id: "discount-high", label: "الخصم: من الأعلى" },
                    {
                      id: "max-orders-high",
                      label: "الطلبات المتاحة: من الأعلى",
                    },
                  ].map((sort) => (
                    <div key={sort.id} className="flex items-center">
                      <button
                        onClick={() => handleSortChange(sort.id)}
                        className={`flex items-center cursor-pointer text-sm py-1 px-2 rounded-md w-full ${
                          sortBy === sort.id
                            ? "bg-primary-100 text-primary-500"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full border mr-2 inline-block relative ${
                            sortBy === sort.id
                              ? "border-primary-500"
                              : "border-gray-400"
                          }`}
                        >
                          {sortBy === sort.id && (
                            <span className="absolute inset-0.5 rounded-full bg-primary-500"></span>
                          )}
                        </span>
                        {sort.label}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex-1"></div>

          {/* Filter menu overlay */}
          {openFilterMenu && (
            <div
              onClick={() => setOpenFilterMenu("")}
              className="fixed inset-0 bg-transparent z-25"
            ></div>
          )}

          {/* Reset Button */}
          <Button
            onClick={resetFilters}
            type="custom"
            classes="border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white"
          >
            إعادة ضبط الفلاتر
          </Button>
        </div>

        {/* Active Filters Display */}
        {(categoryFilter !== "all" ||
          priceRangeFilter.min > 0 ||
          priceRangeFilter.max < 100) && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200">
            <div className="text-sm text-gray-500">الفلاتر النشطة:</div>

            {categoryFilter !== "all" && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>{categoryFilter}</span>
                <button
                  onClick={() => handleCategoryFilterChange("all")}
                  className="hover:text-primary-600"
                >
                  <FontAwesomeIcon icon={faChevronDown} />
                </button>
              </div>
            )}

            {(priceRangeFilter.min > 0 || priceRangeFilter.max < 100) && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>
                  السعر: {priceRangeFilter.min} - {priceRangeFilter.max} ر.س
                </span>
                <button
                  onClick={() => setPriceRangeFilter({ min: 0, max: 100 })}
                  className="hover:text-primary-600"
                >
                  <FontAwesomeIcon icon={faChevronDown} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <Link
        href="/food-center/meals-list/add"
        className="flex justify-end items-center mb-6"
      >
        <Button type="regular" size="md">
          <FontAwesomeIcon icon={faPlus} />
          <span>إضافة وجبة جديدة</span>
        </Button>
      </Link>

      {/* Meals Grid */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-secondary-800">
            الوجبات المتاحة
          </h2>
          <span className="text-sm text-gray-500">
            إجمالي: {filteredMeals.length}{" "}
            {filteredMeals.length === 1 ? "وجبة" : "وجبات"}
          </span>
        </div>

        {filteredMeals.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center shadow-sm">
            <p className="text-lg text-secondary-800">
              لا توجد وجبات تطابق معايير البحث
            </p>
            <p className="text-sm text-gray-500 mt-2">
              يرجى تغيير معايير البحث أو الفلترة وإعادة المحاولة
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMeals.map((meal) => (
              <div
                key={meal.id}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
              >
                {/* Meal Image with carousel */}
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={meal.images[0]} // Display the first image
                    alt={meal.name}
                    className="object-cover hover:scale-105 transition-transform duration-300"
                    fill
                  />
                  {meal.discount > 0 && (
                    <div className="absolute top-2 right-2">
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                        خصم {meal.discount}%
                      </span>
                    </div>
                  )}
                  {/* <div className="absolute top-2 left-2">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-700">
                      {meal.tags.includes("إفطار")
                        ? "إفطار"
                        : meal.tags.includes("غداء")
                        ? "غداء"
                        : meal.tags.includes("عشاء")
                        ? "عشاء"
                        : meal.tags.includes("سحور")
                        ? "سحور"
                        : "وجبة"}
                    </span>
                  </div> */}
                  {meal.images.length > 1 && (
                    <div className="absolute bottom-2 left-0 right-0 flex justify-center">
                      <div className="flex gap-1">
                        {meal.images.map((_, index) => (
                          <span
                            key={index}
                            className={`w-2 h-2 rounded-full ${
                              index === 0 ? "bg-white" : "bg-white/50"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Meal Info */}
                <div className="p-4">
                  <h3 className="font-bold text-lg text-secondary-800 mb-2">
                    {meal.name}
                  </h3>

                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {meal.description}
                  </p>

                  {/* Price and discount */}
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      {meal.discount > 0 ? (
                        <>
                          <span className="font-bold text-primary-500 text-lg">
                            {(meal.price * (1 - meal.discount / 100)).toFixed(
                              2
                            )}{" "}
                            ر.س
                          </span>
                          <span className="text-gray-500 text-sm line-through">
                            {meal.price.toFixed(2)} ر.س
                          </span>
                        </>
                      ) : (
                        <span className="font-bold text-primary-500 text-lg">
                          {meal.price.toFixed(2)} ر.س
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-600">
                      متاح: {meal.maxOrders} طلب
                    </div>
                  </div>

                  <div className="flex items-center gap-1 mb-3">
                    <FontAwesomeIcon
                      icon={faCalendarDay}
                      className="text-primary-400"
                    />
                    <span className="text-sm text-gray-700">{meal.date}</span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {meal.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                    <Link href={`/food-center/meals-list/${meal.id}`}>
                      <Button
                        type="custom"
                        size="sm"
                        classes="bg-primary-50 text-primary-600 hover:bg-primary-100"
                      >
                        عرض التفاصيل
                      </Button>
                    </Link>

                    <div className="flex gap-2">
                      <Link href={`/food-center/meals-list/edit/${meal.id}`}>
                        <Button
                          type="custom"
                          size="sm"
                          classes="bg-amber-50 text-amber-600 hover:bg-amber-100"
                        >
                          <FontAwesomeIcon icon={faEdit} />
                        </Button>
                      </Link>

                      <Button
                        type="custom"
                        size="sm"
                        classes="bg-red-50 text-red-600 hover:bg-red-100"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
