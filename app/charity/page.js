"use client";

import {
  faArrowRightArrowLeft,
  faChevronDown,
  faSearch,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import Button from "../_components/Button";
import IncomingDonationsList from "../_components/IncomingDonationsList";

export default function Page() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openFilterMenu, setOpenFilterMenu] = useState("");
  const [filters, setFilters] = useState({
    rating: null,
    dateRange: "all",
  });
  const [sortBy, setSortBy] = useState("date-new");

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleRatingChange = (rating) => {
    setFilters((prev) => ({
      ...prev,
      rating: prev.rating === rating ? null : rating,
    }));
    setOpenFilterMenu("");
  };

  const handleDateRangeChange = (range) => {
    setFilters((prev) => ({
      ...prev,
      dateRange: range,
    }));
    setOpenFilterMenu("");
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    setOpenFilterMenu("");
  };

  const resetFilters = () => {
    setFilters({
      rating: null,
      dateRange: "all",
    });
    setSortBy("date-new");
    setSearchTerm("");
  };

  const toggleFilterMenu = (menuName) => {
    if (openFilterMenu === menuName) {
      setOpenFilterMenu("");
    } else {
      setOpenFilterMenu(menuName);
    }
  };

  return (
    <div className="rtl mb-8 mt-3">
      {/* Header with filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        {/* Search Bar */}
        <div className="flex items-center bg-grey-200 rounded-lg p-2 mb-4">
          <FontAwesomeIcon icon={faSearch} className="text-gray-400 mr-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="ابحث عن متبرع أو نوع تبرع..."
            className="flex-1 px-4 py-2 bg-transparent outline-none text-secondary-800"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-2">
          {/* Rating Filter */}
          <div className="relative">
            <button
              onClick={() => toggleFilterMenu("rating")}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors px-3 py-2 rounded-md text-sm"
            >
              <span>تقييم المتبرعين</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform ${
                  openFilterMenu === "rating" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFilterMenu === "rating" && (
              <div className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-44 border border-grey-200">
                <div className="flex flex-wrap gap-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => handleRatingChange(rating)}
                      className={`px-3 py-1 rounded-full text-sm cursor-pointer ${
                        filters.rating === rating
                          ? "bg-primary-500 text-white"
                          : "bg-primary-50 text-primary-500 hover:bg-green-100"
                      } transition-colors`}
                    >
                      {rating} نجوم{rating < 5 ? " وأعلى" : ""}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Date Range Filter */}
          <div className="relative">
            <button
              onClick={() => toggleFilterMenu("dateRange")}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors px-3 py-2 rounded-md text-sm"
            >
              <span>الفترة الزمنية</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform ${
                  openFilterMenu === "dateRange" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFilterMenu === "dateRange" && (
              <div className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-44 border border-grey-200">
                <div className="space-y-2">
                  {[
                    { id: "all", label: "جميع التبرعات" },
                    { id: "today", label: "اليوم" },
                    { id: "week", label: "الأسبوع الماضي" },
                    { id: "month", label: "الشهر الماضي" },
                    { id: "year", label: "السنة الماضية" },
                  ].map((period) => (
                    <div key={period.id} className="flex items-center">
                      <button
                        onClick={() => handleDateRangeChange(period.id)}
                        className={`flex items-center gap-2 cursor-pointer text-sm py-1 px-2 rounded-md w-full ${
                          filters.dateRange === period.id
                            ? "bg-primary-100 text-primary-500"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full border mr-2 inline-block relative ${
                            filters.dateRange === period.id
                              ? "border-primary-500"
                              : "border-gray-400"
                          }`}
                        >
                          {filters.dateRange === period.id && (
                            <span className="absolute inset-0.5 rounded-full bg-primary-500"></span>
                          )}
                        </span>
                        {period.label}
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
              <div className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-48 border border-grey-200">
                <div className="space-y-2">
                  {[
                    { id: "date-new", label: "الأحدث" },
                    { id: "date-old", label: "الأقدم" },
                    {
                      id: "rating-high",
                      label: "التقييم: من الأعلى إلى الأقل",
                    },
                    { id: "rating-low", label: "التقييم: من الأقل إلى الأعلى" },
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
                            <span className="absolute inset-1 rounded-full bg-primary-500"></span>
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

          {/* Active Filters */}
          <div className="flex-1"></div>

          {/* Filter menu overlay */}
          {openFilterMenu && (
            <div
              onClick={() => setOpenFilterMenu("")}
              className="absolute top-0 bottom-0 left-0 right-0 bg-transparent z-25"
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
        {(filters.rating || filters.dateRange !== "all") && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-grey-200">
            <div className="text-sm text-gray-500">الفلاتر النشطة:</div>

            {filters.rating && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>{filters.rating} نجوم وأعلى</span>
                <button
                  onClick={() => handleRatingChange(filters.rating)}
                  className="hover:text-primary-600"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
            )}

            {filters.dateRange !== "all" && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>
                  {filters.dateRange === "today" && "اليوم"}
                  {filters.dateRange === "week" && "الأسبوع الماضي"}
                  {filters.dateRange === "month" && "الشهر الماضي"}
                  {filters.dateRange === "year" && "السنة الماضية"}
                </span>
                <button
                  onClick={() => handleDateRangeChange("all")}
                  className="hover:text-primary-600"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-secondary-800">
          قائمة التبرعات المتاحة
        </h2>
        <span className="text-sm text-gray-500">إجمالي: 20</span>
      </div>

      <IncomingDonationsList
        searchTerm={searchTerm}
        filters={filters}
        sortBy={sortBy}
      />
    </div>
  );
}
