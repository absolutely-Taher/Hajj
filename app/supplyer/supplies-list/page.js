"use client";

import ImageSlider from "@/app/_components/ImageSlider";
import {
  faArrowRightArrowLeft,
  faBoxesPacking,
  faCalendarDay,
  faChevronDown,
  faCoins,
  faEdit,
  faFilter,
  faPlus,
  faSearch,
  faTrash,
  faWarehouse,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useState } from "react";
import Button from "../../_components/Button";

// Sample data for supplies
const suppliesList = [
  {
    id: 1,
    name: "أدوات مطبخ متعددة الاستخدام",
    images: ["/default-image.svg", "/default-image.svg", "/default-image.svg"],
    availableUntil: "2025-06-30",
    description:
      "مجموعة أدوات مطبخ متعددة الاستخدام، تشمل سكاكين، ملاعق، شوك، وأدوات تقطيع عالية الجودة",
    pricePerUnit: 120.5,
    discount: 15, // 15% discount
    availableQuantity: 50,
    minOrderQuantity: 5,
    unit: "مجموعة",
    location: "المستودع الرئيسي - الرياض",
    category: "أدوات مطبخ",
    tags: ["مطبخ", "عالي الجودة", "ستانلس ستيل", "متعدد الاستخدام"],
  },
];

export default function Page() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openFilterMenu, setOpenFilterMenu] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date-new");
  const [priceRangeFilter, setPriceRangeFilter] = useState({
    min: 0,
    max: 500,
  });

  // Filter and sort the supplies
  const filteredSupplies = suppliesList
    .filter((supply) => {
      // Apply search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        return (
          supply.name.toLowerCase().includes(searchLower) ||
          supply.description.toLowerCase().includes(searchLower) ||
          supply.category.toLowerCase().includes(searchLower) ||
          supply.tags.some((tag) => tag.toLowerCase().includes(searchLower))
        );
      }
      return true;
    })
    .filter((supply) => {
      // Apply category filter
      if (categoryFilter === "all") return true;
      return (
        supply.category === categoryFilter ||
        supply.tags.includes(categoryFilter)
      );
    })
    .filter((supply) => {
      // Apply price range filter
      return (
        supply.pricePerUnit >= priceRangeFilter.min &&
        supply.pricePerUnit <= priceRangeFilter.max
      );
    })
    .sort((a, b) => {
      // Apply sorting
      switch (sortBy) {
        case "date-new":
          return new Date(b.availableUntil) - new Date(a.availableUntil);
        case "date-old":
          return new Date(a.availableUntil) - new Date(b.availableUntil);
        case "price-low":
          return a.pricePerUnit - b.pricePerUnit;
        case "price-high":
          return b.pricePerUnit - a.pricePerUnit;
        case "discount-high":
          return b.discount - a.discount;
        case "quantity-high":
          return b.availableQuantity - a.availableQuantity;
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
    setPriceRangeFilter({ min: 0, max: 500 });
  };

  return (
    <div className="rtl mb-8 mt-3">
      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-secondary-800">
          إدارة التوريدات
        </h1>
        <p className="text-gray-600">
          إدارة وعرض جميع التوريدات المتاحة من قبلك
        </p>
      </div>

      {/* Filters Header */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        {/* Search Bar */}
        <div className="flex items-center bg-gray-100 rounded-lg p-2 mb-4">
          <FontAwesomeIcon icon={faSearch} className="text-gray-400 mr-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="ابحث عن اسم التوريد، الوصف، الفئة..."
            className="flex-1 px-4 py-2 bg-transparent outline-none text-secondary-800"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-2">
          {/* Category Filter */}
          <div className="relative">
            <button
              onClick={() => toggleFilterMenu("category")}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors px-3 py-2 rounded-md text-sm"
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
              <div className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-44 border border-gray-200">
                <div className="space-y-2">
                  {[
                    { id: "all", label: "جميع الفئات" },
                    { id: "أدوات مطبخ", label: "أدوات مطبخ" },
                    { id: "معدات تنظيف", label: "معدات تنظيف" },
                    { id: "مواد غذائية", label: "مواد غذائية" },
                    { id: "أثاث", label: "أثاث" },
                    { id: "مستلزمات طبية", label: "مستلزمات طبية" },
                    { id: "قرطاسية", label: "قرطاسية" },
                    { id: "إلكترونيات", label: "إلكترونيات" },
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
                      max="500"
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
                      max="500"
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
                    { id: "date-new", label: "تاريخ الصلاحية: الأبعد" },
                    { id: "date-old", label: "تاريخ الصلاحية: الأقرب" },
                    { id: "price-low", label: "السعر: من الأقل" },
                    { id: "price-high", label: "السعر: من الأعلى" },
                    { id: "discount-high", label: "الخصم: من الأعلى" },
                    {
                      id: "quantity-high",
                      label: "الكمية المتاحة: من الأعلى",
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
          priceRangeFilter.max < 500) && (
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

            {(priceRangeFilter.min > 0 || priceRangeFilter.max < 500) && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>
                  السعر: {priceRangeFilter.min} - {priceRangeFilter.max} ر.س
                </span>
                <button
                  onClick={() => setPriceRangeFilter({ min: 0, max: 500 })}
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
        href="/supplyer/supplies/add"
        className="flex justify-end items-center mb-6"
      >
        <Button type="regular" size="md">
          <FontAwesomeIcon icon={faPlus} />
          <span>إضافة توريد جديد</span>
        </Button>
      </Link>

      {/* Supplies Grid */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-secondary-800">
            التوريدات المتاحة
          </h2>
          <span className="text-sm text-gray-500">
            إجمالي: {filteredSupplies.length}{" "}
            {filteredSupplies.length === 1 ? "توريد" : "توريدات"}
          </span>
        </div>

        {filteredSupplies.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center shadow-sm">
            <p className="text-lg text-secondary-800">
              لا توجد توريدات تطابق معايير البحث
            </p>
            <p className="text-sm text-gray-500 mt-2">
              يرجى تغيير معايير البحث أو الفلترة وإعادة المحاولة
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSupplies.map((supply) => (
              <div
                key={supply.id}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
              >
                {/* Supply Image with carousel */}
                <ImageSlider images={supply.images} />

                {/* Supply Info */}
                <div className="p-4">
                  <h3 className="font-bold text-lg text-secondary-800 mb-2">
                    {supply.name}
                  </h3>

                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {supply.description}
                  </p>

                  {/* Price and discount */}
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      {supply.discount > 0 ? (
                        <>
                          <span className="font-bold text-primary-500 text-lg">
                            {(
                              supply.pricePerUnit *
                              (1 - supply.discount / 100)
                            ).toFixed(2)}{" "}
                            ر.س
                          </span>
                          <span className="text-gray-500 text-sm line-through">
                            {supply.pricePerUnit.toFixed(2)} ر.س
                          </span>
                        </>
                      ) : (
                        <span className="font-bold text-primary-500 text-lg">
                          {supply.pricePerUnit.toFixed(2)} ر.س
                        </span>
                      )}
                      <span className="text-xs text-gray-500">
                        / {supply.unit}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 flex items-center gap-1">
                      <FontAwesomeIcon
                        icon={faBoxesPacking}
                        className="text-primary-400"
                      />
                      <span>متاح: {supply.availableQuantity}</span>
                    </div>
                  </div>

                  {/* Location and Date */}
                  <div className="flex flex-col gap-1 mb-3 text-sm">
                    <div className="flex items-center gap-1">
                      <FontAwesomeIcon
                        icon={faCalendarDay}
                        className="text-primary-400"
                      />
                      <span className="text-gray-700">
                        متاح حتى: {supply.availableUntil}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FontAwesomeIcon
                        icon={faWarehouse}
                        className="text-primary-400"
                      />
                      <span className="text-gray-700">{supply.location}</span>
                    </div>
                  </div>

                  {/* Category and Tags */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-primary-100 text-primary-600 rounded-full text-xs">
                      {supply.category}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {supply.tags.map((tag, index) => (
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
                    <Link href={`/supplyer/supplies/${supply.id}`}>
                      <Button
                        type="custom"
                        size="sm"
                        classes="bg-primary-50 text-primary-600 hover:bg-primary-100"
                      >
                        عرض التفاصيل
                      </Button>
                    </Link>

                    <div className="flex gap-2">
                      <Link href={`/supplyer/supplies/edit/${supply.id}`}>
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
