"use client";

import Tag from "@/app/_components/Tag";
import {
  faArrowRightArrowLeft,
  faBasketShopping,
  faChevronDown,
  faCoins,
  faFilter,
  faSearch,
  faStar,
  faWarehouse,
  faWeightScale,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { useState } from "react";
import Button from "../../_components/Button";

// Sample data for supplies
const suppliesList = [
  {
    id: 1,
    name: "أرز بسمتي ممتاز",
    image: "/default-image.svg",
    category: "مواد غذائية أساسية",
    supplierName: "شركة الريان للتجارة",
    price: 159.99,
    unit: "كيس 10 كجم",
    inStock: 350,
    minimumOrder: 20,
    rating: 4.8,
    tags: ["أساسي", "أرز", "جودة ممتازة"],
    description:
      "أرز بسمتي هندي ممتاز، مناسب للولائم والمناسبات، حبة طويلة ورائحة عطرية.",
  },
  {
    id: 2,
    name: "دجاج طازج مبرد",
    image: "/default-image.svg",
    category: "لحوم ودواجن",
    supplierName: "مزارع الصفوة",
    price: 22.5,
    unit: "كجم",
    inStock: 500,
    minimumOrder: 50,
    rating: 4.6,
    tags: ["دواجن", "طازج", "مبرد"],
    description:
      "دجاج طازج مبرد، خالي من الهرمونات، مذبوح على الطريقة الإسلامية ومعد وفق أعلى معايير الجودة.",
  },
  {
    id: 3,
    name: "زيت زيتون بكر ممتاز",
    image: "/default-image.svg",
    category: "زيوت وسمن",
    supplierName: "مزارع الجوف",
    price: 89.75,
    unit: "عبوة 3 لتر",
    inStock: 120,
    minimumOrder: 10,
    rating: 4.9,
    tags: ["زيت", "صحي", "جودة عالية"],
    description:
      "زيت زيتون بكر ممتاز من أجود أنواع الزيتون، معصور على البارد، غني بمضادات الأكسدة ومفيد للصحة.",
  },
  {
    id: 4,
    name: "طماطم طازجة",
    image: "/default-image.svg",
    category: "خضروات وفواكه",
    supplierName: "مزارع الخيرات",
    price: 8.99,
    unit: "كجم",
    inStock: 800,
    minimumOrder: 50,
    rating: 4.3,
    tags: ["خضروات", "طازج", "محلي"],
    description:
      "طماطم طازجة من المزارع المحلية، تم قطفها حديثاً، خالية من المبيدات ومناسبة للسلطات والطبخ.",
  },
  {
    id: 5,
    name: "دقيق متعدد الاستخدامات",
    image: "/default-image.svg",
    category: "مواد غذائية أساسية",
    supplierName: "مطاحن الوطنية",
    price: 45.5,
    unit: "كيس 10 كجم",
    inStock: 250,
    minimumOrder: 20,
    rating: 4.7,
    tags: ["دقيق", "خبز", "معجنات"],
    description:
      "دقيق أبيض متعدد الاستخدامات، مناسب للخبز والمعجنات وجميع أنواع الحلويات.",
  },
  {
    id: 6,
    name: "حليب طازج كامل الدسم",
    image: "/default-image.svg",
    category: "ألبان ومنتجات الألبان",
    supplierName: "مزارع الصفاء",
    price: 12.75,
    unit: "لتر",
    inStock: 400,
    minimumOrder: 40,
    rating: 4.5,
    tags: ["ألبان", "طازج", "عالي الجودة"],
    description:
      "حليب بقر طازج كامل الدسم، غير مبستر، غني بالكالسيوم والفيتامينات.",
  },
];

export default function Page() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openFilterMenu, setOpenFilterMenu] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 200 });
  const [sortBy, setSortBy] = useState("name");

  // Filter and sort the supplies
  const filteredSupplies = suppliesList
    .filter((supply) => {
      // Apply search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        return (
          supply.name.toLowerCase().includes(searchLower) ||
          supply.category.toLowerCase().includes(searchLower) ||
          supply.supplierName.toLowerCase().includes(searchLower) ||
          supply.tags.some((tag) => tag.toLowerCase().includes(searchLower))
        );
      }
      return true;
    })
    .filter((supply) => {
      // Apply category filter
      if (categoryFilter === "all") return true;
      return supply.category === categoryFilter;
    })
    .filter((supply) => {
      // Apply price range filter
      return supply.price >= priceRange.min && supply.price <= priceRange.max;
    })
    .sort((a, b) => {
      // Apply sorting
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "in-stock":
          return b.inStock - a.inStock;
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
    setPriceRange(range);
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    setOpenFilterMenu("");
  };

  const resetFilters = () => {
    setCategoryFilter("all");
    setPriceRange({ min: 0, max: 200 });
    setSortBy("name");
    setSearchTerm("");
  };

  // Extract unique categories for the filter
  const categories = [
    "all",
    ...new Set(suppliesList.map((supply) => supply.category)),
  ];

  return (
    <div className="rtl mb-8 mt-3">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-primary-600">
          قائمة التوريدات المتاحة
        </h1>
        <p className="text-gray-600 mt-1">
          اطلع على قائمة المواد والمنتجات المتاحة للطلب من الموردين
        </p>
      </header>

      {/* Filters Section */}
      <section className="bg-white rounded-lg shadow-sm p-4 mb-6">
        {/* Search Bar */}
        <div className="flex items-center bg-gray-100 rounded-lg p-2 mb-4">
          <FontAwesomeIcon icon={faSearch} className="text-gray-400 mr-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="ابحث عن اسم المنتج، المورد، أو الفئة..."
            className="flex-1 px-4 py-2 bg-transparent outline-none text-secondary-800"
            aria-label="بحث عن منتجات"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-2">
          {/* Category Filter */}
          <div className="relative">
            <button
              onClick={() => toggleFilterMenu("category")}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors px-3 py-2 rounded-md text-sm"
              aria-haspopup="true"
              aria-expanded={openFilterMenu === "category"}
            >
              <FontAwesomeIcon icon={faFilter} />
              <span>الفئة</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform ${
                  openFilterMenu === "category" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFilterMenu === "category" && (
              <div
                className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-48 border border-gray-200"
                role="menu"
              >
                <div className="space-y-2">
                  {categories.map((category) => (
                    <div key={category} className="flex items-center">
                      <button
                        onClick={() => handleCategoryFilterChange(category)}
                        className={`flex items-center gap-2 cursor-pointer text-sm py-1 px-2 rounded-md w-full text-right ${
                          categoryFilter === category
                            ? "bg-primary-100 text-primary-500"
                            : "hover:bg-gray-100"
                        }`}
                        role="menuitem"
                      >
                        <span
                          className={`w-4 h-4 rounded-full border mr-2 inline-block relative ${
                            categoryFilter === category
                              ? "border-primary-500"
                              : "border-gray-400"
                          }`}
                        >
                          {categoryFilter === category && (
                            <span className="absolute inset-0.5 rounded-full bg-primary-500"></span>
                          )}
                        </span>
                        {category === "all" ? "جميع الفئات" : category}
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
              aria-haspopup="true"
              aria-expanded={openFilterMenu === "price"}
            >
              <FontAwesomeIcon icon={faCoins} />
              <span>السعر</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform ${
                  openFilterMenu === "price" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFilterMenu === "price" && (
              <div
                className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-56 border border-gray-200"
                role="menu"
              >
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-1">
                      الحد الأدنى: {priceRange.min} ر.س
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      step="5"
                      value={priceRange.min}
                      onChange={(e) =>
                        handlePriceRangeChange({
                          ...priceRange,
                          min: Number(e.target.value),
                        })
                      }
                      className="w-full"
                      aria-label="الحد الأدنى للسعر"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">
                      الحد الأقصى: {priceRange.max} ر.س
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      step="5"
                      value={priceRange.max}
                      onChange={(e) =>
                        handlePriceRangeChange({
                          ...priceRange,
                          max: Number(e.target.value),
                        })
                      }
                      className="w-full"
                      aria-label="الحد الأقصى للسعر"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sort By Filter */}
          <div className="relative">
            <button
              onClick={() => toggleFilterMenu("sortBy")}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors px-3 py-2 rounded-md text-sm"
              aria-haspopup="true"
              aria-expanded={openFilterMenu === "sortBy"}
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
              <div
                className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-48 border border-gray-200"
                role="menu"
              >
                <div className="space-y-2">
                  {[
                    { id: "name", label: "الاسم" },
                    { id: "price-low", label: "السعر: من الأقل" },
                    { id: "price-high", label: "السعر: من الأعلى" },
                    { id: "rating", label: "التقييم" },
                    { id: "in-stock", label: "الكمية المتوفرة" },
                  ].map((sort) => (
                    <div key={sort.id} className="flex items-center">
                      <button
                        onClick={() => handleSortChange(sort.id)}
                        className={`flex items-center cursor-pointer text-sm py-1 px-2 rounded-md w-full ${
                          sortBy === sort.id
                            ? "bg-primary-100 text-primary-500"
                            : "hover:bg-gray-100"
                        }`}
                        role="menuitem"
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
          priceRange.min > 0 ||
          priceRange.max < 200) && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200">
            <div className="text-sm text-gray-500">الفلاتر النشطة:</div>

            {categoryFilter !== "all" && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>{categoryFilter}</span>
                <button
                  onClick={() => handleCategoryFilterChange("all")}
                  className="hover:text-primary-600"
                  aria-label="إزالة فلتر الفئة"
                >
                  <FontAwesomeIcon icon={faChevronDown} />
                </button>
              </div>
            )}

            {(priceRange.min > 0 || priceRange.max < 200) && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>
                  السعر: {priceRange.min} - {priceRange.max} ر.س
                </span>
                <button
                  onClick={() => handlePriceRangeChange({ min: 0, max: 200 })}
                  className="hover:text-primary-600"
                  aria-label="إزالة فلتر السعر"
                >
                  <FontAwesomeIcon icon={faChevronDown} />
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Supplies Grid */}
      <section aria-labelledby="supplies-heading">
        <div className="flex justify-between items-center mb-4">
          <h2
            id="supplies-heading"
            className="text-lg font-bold text-secondary-800"
          >
            المنتجات المتاحة للطلب
          </h2>
          <span className="text-sm text-gray-500">
            إجمالي: {filteredSupplies.length} منتج
          </span>
        </div>

        {filteredSupplies.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center shadow-sm">
            <p className="text-lg text-secondary-800">
              لا توجد منتجات تطابق معايير البحث
            </p>
            <p className="text-sm text-gray-500 mt-2">
              يرجى تغيير معايير البحث أو الفلترة وإعادة المحاولة
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSupplies.map((supply) => (
              <article
                key={supply.id}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-gray-100"
              >
                {/* Supply Image */}
                <div className="relative h-40 w-full overflow-hidden">
                  <Image
                    src={supply.image}
                    alt={supply.name}
                    className="object-cover hover:scale-105 transition-transform duration-300"
                    fill
                  />
                  <div className="absolute top-2 left-2">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-700">
                      {supply.category}
                    </span>
                  </div>
                </div>

                {/* Supply Info */}
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-secondary-800 leading-tight">
                      {supply.name}
                    </h3>
                    <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2 py-1 rounded-full">
                      <FontAwesomeIcon icon={faStar} className="text-xs" />
                      <span className="text-xs font-medium">
                        {supply.rating}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {supply.description}
                  </p>

                  <div className="flex justify-between items-center mb-3">
                    <div className="text-primary-600 font-bold text-lg">
                      {supply.price.toFixed(2)} ر.س
                      <span className="text-xs text-gray-500 font-normal mr-1">
                        / {supply.unit}
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-500">الحد الأدنى: </span>
                      <span className="text-secondary-700 font-medium">
                        {supply.minimumOrder}{" "}
                        {supply.unit.includes("كجم") ? "كجم" : "وحدة"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 mb-3 text-sm text-gray-600">
                    <FontAwesomeIcon
                      icon={faWarehouse}
                      className="text-primary-400"
                    />
                    <span>المورد: {supply.supplierName}</span>
                  </div>

                  <div className="flex items-center gap-1 mb-4 text-sm text-gray-600">
                    <FontAwesomeIcon
                      icon={faWeightScale}
                      className="text-primary-400"
                    />
                    <span>
                      المتوفر: {supply.inStock}{" "}
                      {supply.unit.includes("كجم") ? "كجم" : "وحدة"}
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {supply.tags.map((tag, index) => (
                      <Tag key={index} label={tag} />
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                    <Button
                      type="custom"
                      size="sm"
                      classes="bg-primary-50 text-primary-600 hover:bg-primary-100 w-full"
                    >
                      <FontAwesomeIcon
                        icon={faBasketShopping}
                        className="ml-1"
                      />
                      إضافة للسلة
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
