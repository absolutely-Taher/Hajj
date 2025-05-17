"use client";

import {
  faArrowRightArrowLeft,
  faCalendarDay,
  faCheckCircle,
  faChevronDown,
  faDonate,
  faFilter,
  faPen,
  faPlus,
  faSearch,
  faTrash,
  faUsers,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "../../_components/Button";

// Sample data for leftovers
const leftoversList = [
  {
    id: 1,
    mealName: "وجبة إفطار عربية",
    image: "/default-image.svg",
    category: "إفطار",
    quantity: 25,
    quality: "جيدة",
    expiryDate: "2023-06-16",
    storageLocation: "ثلاجة رقم 3",
    dateAdded: "2023-06-15",
    availableForDonation: true,
    notes: "يمكن إعادة استخدامها في وجبة سحور",
  },
  {
    id: 2,
    mealName: "وجبة غداء - دجاج مشوي",
    image: "/default-image.svg",
    category: "غداء",
    quantity: 50,
    quality: "ممتازة",
    expiryDate: "2023-06-17",
    storageLocation: "ثلاجة رقم 1",
    dateAdded: "2023-06-15",
    availableForDonation: true,
    notes: "وجبات مغلفة بشكل فردي",
  },
  {
    id: 3,
    mealName: "وجبة عشاء خفيفة",
    image: "/default-image.svg",
    category: "عشاء",
    quantity: 15,
    quality: "متوسطة",
    expiryDate: "2023-06-16",
    storageLocation: "ثلاجة رقم 2",
    dateAdded: "2023-06-15",
    availableForDonation: false,
    notes: "يفضل استخدامها سريعاً",
  },
  {
    id: 4,
    mealName: "وجبة سحور صحية",
    image: "/default-image.svg",
    category: "سحور",
    quantity: 30,
    quality: "جيدة",
    expiryDate: "2023-06-18",
    storageLocation: "ثلاجة رقم 4",
    dateAdded: "2023-06-14",
    availableForDonation: true,
    notes: "",
  },
];

export default function Page() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openFilterMenu, setOpenFilterMenu] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [donationFilter, setDonationFilter] = useState("all");
  const [qualityFilter, setQualityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("expiry-soon");

  // Filter and sort the leftovers
  const filteredLeftovers = leftoversList
    .filter((leftover) => {
      // Apply search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        return (
          leftover.mealName.toLowerCase().includes(searchLower) ||
          leftover.category.toLowerCase().includes(searchLower) ||
          leftover.storageLocation.toLowerCase().includes(searchLower)
        );
      }
      return true;
    })
    .filter((leftover) => {
      // Apply category filter
      if (categoryFilter === "all") return true;
      return leftover.category === categoryFilter;
    })
    .filter((leftover) => {
      // Apply donation filter
      if (donationFilter === "all") return true;
      return leftover.availableForDonation === (donationFilter === "available");
    })
    .filter((leftover) => {
      // Apply quality filter
      if (qualityFilter === "all") return true;
      return leftover.quality === qualityFilter;
    })
    .sort((a, b) => {
      // Apply sorting
      switch (sortBy) {
        case "expiry-soon":
          return new Date(a.expiryDate) - new Date(b.expiryDate);
        case "expiry-later":
          return new Date(b.expiryDate) - new Date(a.expiryDate);
        case "quantity-high":
          return b.quantity - a.quantity;
        case "quantity-low":
          return a.quantity - b.quantity;
        case "date-new":
          return new Date(b.dateAdded) - new Date(a.dateAdded);
        case "date-old":
          return new Date(a.dateAdded) - new Date(b.dateAdded);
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

  const handleDonationFilterChange = (status) => {
    setDonationFilter(status);
    setOpenFilterMenu("");
  };

  const handleQualityFilterChange = (quality) => {
    setQualityFilter(quality);
    setOpenFilterMenu("");
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    setOpenFilterMenu("");
  };

  const resetFilters = () => {
    setCategoryFilter("all");
    setDonationFilter("all");
    setQualityFilter("all");
    setSortBy("expiry-soon");
    setSearchTerm("");
  };

  return (
    <div className="rtl mb-8 mt-3">
      {/* Filters Header */}
      <section className="bg-white rounded-lg shadow-sm p-4 mb-6">
        {/* Search Bar */}
        <div className="flex items-center bg-gray-100 rounded-lg p-2 mb-4">
          <FontAwesomeIcon icon={faSearch} className="text-gray-400 mr-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="ابحث عن اسم الوجبة، أو موقع التخزين..."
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
              aria-haspopup="true"
              aria-expanded={openFilterMenu === "category"}
            >
              <FontAwesomeIcon icon={faFilter} />
              <span>نوع الوجبة</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform ${
                  openFilterMenu === "category" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFilterMenu === "category" && (
              <div
                className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-44 border border-gray-200"
                role="menu"
              >
                <div className="space-y-2">
                  {[
                    { id: "all", label: "جميع الأنواع" },
                    { id: "إفطار", label: "إفطار" },
                    { id: "غداء", label: "غداء" },
                    { id: "عشاء", label: "عشاء" },
                    { id: "سحور", label: "سحور" },
                  ].map((category) => (
                    <div key={category.id} className="flex items-center">
                      <button
                        onClick={() => handleCategoryFilterChange(category.id)}
                        className={`flex items-center gap-2 cursor-pointer text-sm py-1 px-2 rounded-md w-full ${
                          categoryFilter === category.id
                            ? "bg-primary-100 text-primary-500"
                            : "hover:bg-gray-100"
                        }`}
                        role="menuitem"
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

          {/* Quality Filter */}
          <div className="relative">
            <button
              onClick={() => toggleFilterMenu("quality")}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors px-3 py-2 rounded-md text-sm"
              aria-haspopup="true"
              aria-expanded={openFilterMenu === "quality"}
            >
              <FontAwesomeIcon icon={faCheckCircle} />
              <span>جودة الطعام</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform ${
                  openFilterMenu === "quality" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFilterMenu === "quality" && (
              <div
                className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-44 border border-gray-200"
                role="menu"
              >
                <div className="space-y-2">
                  {[
                    { id: "all", label: "الكل" },
                    { id: "ممتازة", label: "ممتازة" },
                    { id: "جيدة", label: "جيدة" },
                    { id: "متوسطة", label: "متوسطة" },
                  ].map((quality) => (
                    <div key={quality.id} className="flex items-center">
                      <button
                        onClick={() => handleQualityFilterChange(quality.id)}
                        className={`flex items-center gap-2 cursor-pointer text-sm py-1 px-2 rounded-md w-full ${
                          qualityFilter === quality.id
                            ? "bg-primary-100 text-primary-500"
                            : "hover:bg-gray-100"
                        }`}
                        role="menuitem"
                      >
                        <span
                          className={`w-4 h-4 rounded-full border mr-2 inline-block relative ${
                            qualityFilter === quality.id
                              ? "border-primary-500"
                              : "border-gray-400"
                          }`}
                        >
                          {qualityFilter === quality.id && (
                            <span className="absolute inset-0.5 rounded-full bg-primary-500"></span>
                          )}
                        </span>
                        {quality.label}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Donation Status Filter */}
          <div className="relative">
            <button
              onClick={() => toggleFilterMenu("donation")}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors px-3 py-2 rounded-md text-sm"
              aria-haspopup="true"
              aria-expanded={openFilterMenu === "donation"}
            >
              <FontAwesomeIcon icon={faDonate} />
              <span>متاح للتبرع</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform ${
                  openFilterMenu === "donation" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFilterMenu === "donation" && (
              <div
                className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-44 border border-gray-200"
                role="menu"
              >
                <div className="space-y-2">
                  {[
                    { id: "all", label: "الكل" },
                    { id: "available", label: "متاح للتبرع" },
                    { id: "unavailable", label: "غير متاح للتبرع" },
                  ].map((status) => (
                    <div key={status.id} className="flex items-center">
                      <button
                        onClick={() => handleDonationFilterChange(status.id)}
                        className={`flex items-center gap-2 cursor-pointer text-sm py-1 px-2 rounded-md w-full ${
                          donationFilter === status.id
                            ? "bg-primary-100 text-primary-500"
                            : "hover:bg-gray-100"
                        }`}
                        role="menuitem"
                      >
                        <span
                          className={`w-4 h-4 rounded-full border mr-2 inline-block relative ${
                            donationFilter === status.id
                              ? "border-primary-500"
                              : "border-gray-400"
                          }`}
                        >
                          {donationFilter === status.id && (
                            <span className="absolute inset-0.5 rounded-full bg-primary-500"></span>
                          )}
                        </span>
                        {status.label}
                      </button>
                    </div>
                  ))}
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
                className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-56 border border-gray-200"
                role="menu"
              >
                <div className="space-y-2">
                  {[
                    { id: "expiry-soon", label: "تاريخ الانتهاء: الأقرب" },
                    { id: "expiry-later", label: "تاريخ الانتهاء: الأبعد" },
                    { id: "quantity-high", label: "الكمية: من الأعلى" },
                    { id: "quantity-low", label: "الكمية: من الأقل" },
                    { id: "date-new", label: "تاريخ الإضافة: الأحدث" },
                    { id: "date-old", label: "تاريخ الإضافة: الأقدم" },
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
          donationFilter !== "all" ||
          qualityFilter !== "all") && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200">
            <div className="text-sm text-gray-500">الفلاتر النشطة:</div>

            {categoryFilter !== "all" && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>{categoryFilter}</span>
                <button
                  onClick={() => handleCategoryFilterChange("all")}
                  className="hover:text-primary-600"
                  aria-label="إزالة فلتر نوع الوجبة"
                >
                  <FontAwesomeIcon icon={faChevronDown} />
                </button>
              </div>
            )}

            {qualityFilter !== "all" && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>{qualityFilter}</span>
                <button
                  onClick={() => handleQualityFilterChange("all")}
                  className="hover:text-primary-600"
                  aria-label="إزالة فلتر الجودة"
                >
                  <FontAwesomeIcon icon={faChevronDown} />
                </button>
              </div>
            )}

            {donationFilter !== "all" && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>
                  {donationFilter === "available"
                    ? "متاح للتبرع"
                    : "غير متاح للتبرع"}
                </span>
                <button
                  onClick={() => handleDonationFilterChange("all")}
                  className="hover:text-primary-600"
                  aria-label="إزالة فلتر حالة التبرع"
                >
                  <FontAwesomeIcon icon={faChevronDown} />
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      <div className="flex justify-end items-center mb-6">
        <Link href="/food-center/leftovers/add">
          <Button type="regular" size="md">
            <FontAwesomeIcon icon={faPlus} />
            <span>إضافة فائض جديد</span>
          </Button>
        </Link>
      </div>

      {/* Leftovers List */}
      <section className="mb-4" aria-labelledby="leftovers-title">
        <div className="flex justify-between items-center mb-4">
          <h2
            id="leftovers-title"
            className="text-lg font-bold text-secondary-800"
          >
            قائمة فائض الوجبات
          </h2>
          <span className="text-sm text-gray-500">
            إجمالي: {filteredLeftovers.length}{" "}
            {filteredLeftovers.length === 1 ? "عنصر" : "عناصر"}
          </span>
        </div>

        {filteredLeftovers.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center shadow-sm">
            <p className="text-lg text-secondary-800">
              لا يوجد فائض وجبات يطابق معايير البحث
            </p>
            <p className="text-sm text-gray-500 mt-2">
              يرجى تغيير معايير البحث أو الفلترة وإعادة المحاولة
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLeftovers.map((leftover) => {
              // Calculate days until expiry
              const today = new Date();
              const expiryDate = new Date(leftover.expiryDate);
              const daysUntilExpiry = Math.ceil(
                (expiryDate - today) / (1000 * 60 * 60 * 24)
              );

              // Determine expiry status color
              let expiryStatusColor = "";
              if (daysUntilExpiry <= 0) {
                expiryStatusColor = "bg-red-100 text-red-700";
              } else if (daysUntilExpiry <= 1) {
                expiryStatusColor = "bg-yellow-100 text-yellow-700";
              } else {
                expiryStatusColor = "bg-green-100 text-green-700";
              }

              return (
                <article
                  key={leftover.id}
                  className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
                >
                  {/* Leftover Image */}
                  <div className="relative h-40 w-full overflow-hidden">
                    <Image
                      src={leftover.image}
                      alt={leftover.mealName}
                      className="object-cover hover:scale-105 transition-transform duration-300"
                      fill
                    />
                    <div className="absolute top-2 right-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${expiryStatusColor}`}
                      >
                        {daysUntilExpiry <= 0
                          ? "منتهي الصلاحية"
                          : daysUntilExpiry === 1
                          ? "ينتهي اليوم"
                          : `ينتهي خلال ${daysUntilExpiry} يوم`}
                      </span>
                    </div>
                    <div className="absolute top-2 left-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          leftover.availableForDonation
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {leftover.availableForDonation
                          ? "متاح للتبرع"
                          : "غير متاح للتبرع"}
                      </span>
                    </div>
                  </div>

                  {/* Leftover Info */}
                  <div className="p-4">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-bold text-lg text-secondary-800">
                        {leftover.mealName}
                      </h3>
                      <span className="px-2 py-1 text-xs rounded-full bg-primary-100 text-primary-700">
                        {leftover.category}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-y-2 mb-4">
                      <div className="flex items-center gap-1">
                        <FontAwesomeIcon
                          icon={faUsers}
                          className="text-primary-400"
                        />
                        <span className="text-sm text-gray-700">
                          {leftover.quantity} وجبة
                        </span>
                      </div>

                      <div className="flex items-center gap-1">
                        <FontAwesomeIcon
                          icon={faCheckCircle}
                          className="text-primary-400"
                        />
                        <span className="text-sm text-gray-700">
                          {leftover.quality}
                        </span>
                      </div>

                      <div className="flex items-center gap-1">
                        <FontAwesomeIcon
                          icon={faCalendarDay}
                          className="text-primary-400"
                        />
                        <span className="text-sm text-gray-700">
                          {leftover.expiryDate}
                        </span>
                      </div>

                      <div className="flex items-center gap-1">
                        <FontAwesomeIcon
                          icon={faUtensils}
                          className="text-primary-400"
                        />
                        <span className="text-sm text-gray-700">
                          {leftover.storageLocation}
                        </span>
                      </div>
                    </div>

                    {leftover.notes && (
                      <div className="mb-4">
                        <span className="text-xs text-gray-500 mb-1 block">
                          ملاحظات:
                        </span>
                        <p className="text-sm text-secondary-800 bg-gray-50 p-2 rounded">
                          {leftover.notes}
                        </p>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
                      <Button
                        type="custom"
                        size="sm"
                        classes="bg-amber-50 text-amber-600 hover:bg-amber-100"
                      >
                        <FontAwesomeIcon icon={faPen} />
                      </Button>
                      <Button
                        type="custom"
                        size="sm"
                        classes="bg-red-50 text-red-600 hover:bg-red-100"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
