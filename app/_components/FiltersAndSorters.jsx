"use client";

import {
  faArrowRightArrowLeft,
  faChevronDown,
  faCoins,
  faFilter,
  faSearch,
  faStar,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useQueryState } from "nuqs";
import { useState } from "react";
import Button from "./Button";

function FiltersAndSoretrs({
  includeSearch,
  price, // = { min: 0, max: 500 },
  categories = [],
  ratings,
  statuses = [], // ==> [
  //   {value, label},
  //   {value, label},
  // ]

  sorters = [], // ==> [
  //   {value, label},
  //   {value, label},
  // ]
}) {
  const [openFilterMenu, setOpenFilterMenu] = useState("");

  const [searchTerm, setSearchTerm] = useQueryState("search", {
    defaultValue: "",
  });
  const [category, setCategory] = useQueryState("category", {
    defaultValue: "all",
  });
  const [rating, setRating] = useQueryState("rating");
  const [status, setStatus] = useQueryState("status", { defaultValue: "all" });
  const [minPrice, setMinPrice] = useQueryState("minPrice", {
    defaultValue: price?.min || 0,
  });
  const [maxPrice, setMaxPrice] = useQueryState("maxPrice", {
    defaultValue: price?.max || 1000000,
  });
  const [sortBy, setSortBy] = useQueryState("sortBy");

  // const searchParams = useSearchParams();
  // const params = new URLSearchParams(searchParams);
  // params.set("search", searchTerm);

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
    setCategory(category);
    setOpenFilterMenu("");
  };

  const handleStatusFilterChange = (status) => {
    setStatus(status);
    setOpenFilterMenu("");
  };

  const handleRatingFilterChange = (rating) => {
    setRating(rating);
    setOpenFilterMenu("");
  };

  const handlePriceRangeChange = (range) => {
    setMinPrice(range.min);
    setMaxPrice(range.max);
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    setOpenFilterMenu("");
  };

  const resetFilters = () => {
    setCategory(null);
    setMinPrice(null);
    setMaxPrice(null);
    setRating(null);
    setSortBy(null);
    setSearchTerm(null);
    setStatus(null);
  };

  return (
    <section className="bg-white rounded-lg shadow-sm p-4 mb-6">
      {/* Search Bar */}
      {includeSearch && (
        <div className="flex items-center bg-gray-100 rounded-lg p-2 mb-4">
          <FontAwesomeIcon icon={faSearch} className="text-gray-400 mr-3" />
          <input
            type="text"
            value={searchTerm || ""}
            onChange={handleSearchChange}
            placeholder="ابحث عن اسم المنتج، المورد، أو الفئة..."
            className="flex-1 px-4 py-2 bg-transparent outline-none text-secondary-800"
            aria-label="بحث عن منتجات"
          />
          {/* {searchTerm && <Button onClick={}>
          بحث
          <FontAwesomeIcon icon={faSearch}/>
        </Button>} */}
        </div>
      )}

      {/* Filter Controls */}
      <div className="flex flex-wrap gap-2">
        {/* Category Filter */}
        {Boolean(categories.length) && (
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
                {categories.map((cat) => (
                  <div key={cat} className="flex items-center">
                    <button
                      onClick={() => handleCategoryFilterChange(cat)}
                      className={`flex items-center gap-2 cursor-pointer text-sm py-1 px-2 rounded-md w-full text-right ${
                        category === cat
                          ? "bg-primary-100 text-primary-500"
                          : "hover:bg-gray-100"
                      }`}
                      role="menuitem"
                    >
                      <span
                        className={`w-4 h-4 rounded-full border mr-2 inline-block relative ${
                          category === cat
                            ? "border-primary-500"
                            : "border-gray-400"
                        }`}
                      >
                        {category === cat && (
                          <span className="absolute inset-0.5 rounded-full bg-primary-500"></span>
                        )}
                      </span>
                      {cat === "all" ? "جميع الفئات" : cat}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Status Filter */}
        {Boolean(statuses.length) && (
          <div className="relative">
            <button
              onClick={() => toggleFilterMenu("status")}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors px-3 py-2 rounded-md text-sm"
              aria-haspopup="true"
              aria-expanded={openFilterMenu === "status"}
            >
              <FontAwesomeIcon
                icon={faArrowRightArrowLeft}
                className="rotate-90"
              />
              <span>الحالة</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform ${
                  openFilterMenu === "status" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFilterMenu === "status" && (
              <div
                className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-48 border border-gray-200"
                role="menu"
              >
                {statuses.map((stus, index) => (
                  <div key={index} className="flex items-center">
                    <button
                      onClick={() => handleStatusFilterChange(stus.value)}
                      className={`flex items-center gap-2 cursor-pointer text-sm py-1 px-2 rounded-md w-full ${
                        status === stus.value
                          ? "bg-primary-100 text-primary-500"
                          : "hover:bg-gray-100"
                      }`}
                      role="menuitem"
                    >
                      <span
                        className={`w-4 h-4 rounded-full border mr-2 inline-block relative ${
                          status === stus.value
                            ? "border-primary-500"
                            : "border-gray-400"
                        }`}
                      >
                        {status === stus.value && (
                          <span className="absolute inset-0.5 rounded-full bg-primary-500"></span>
                        )}
                      </span>
                      {stus.label}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Rating Filter */}
        {ratings && (
          <div className="relative">
            <button
              onClick={() => toggleFilterMenu("rating")}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors px-3 py-2 rounded-md text-sm"
              aria-haspopup="true"
              aria-expanded={openFilterMenu === "rating"}
            >
              <FontAwesomeIcon icon={faStar} />
              <span>التقييم</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform ${
                  openFilterMenu === "rating" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFilterMenu === "rating" && (
              <div
                className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-48 border border-gray-200"
                role="menu"
              >
                {["0", "1", "2", "3", "4", "5"].map((rate) => (
                  <div key={rate} className="flex items-center">
                    <button
                      onClick={() => handleRatingFilterChange(rate)}
                      className={`flex items-center gap-2 cursor-pointer text-sm py-1 px-2 rounded-md w-full text-right ${
                        rating === rate
                          ? "bg-primary-100 text-primary-500"
                          : "hover:bg-gray-100"
                      }`}
                      role="menuitem"
                    >
                      <span
                        className={`w-4 h-4 rounded-full border mr-2 inline-block relative ${
                          rating === rate
                            ? "border-primary-500"
                            : "border-gray-400"
                        }`}
                      >
                        {rating === rate && (
                          <span className="absolute inset-0.5 rounded-full bg-primary-500"></span>
                        )}
                      </span>
                      {rate}
                      <FontAwesomeIcon icon={faStar} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Price Range Filter */}
        {price && (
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
                      الحد الأدنى: {minPrice} ر.س
                    </label>
                    <input
                      type="range"
                      min={price.min}
                      max={price.max}
                      step="1"
                      value={minPrice}
                      onChange={(e) =>
                        handlePriceRangeChange({
                          max: maxPrice,
                          min: Number(e.target.value),
                        })
                      }
                      className="w-full"
                      aria-label="الحد الأدنى للسعر"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-1">
                      الحد الأقصى: {maxPrice} ر.س
                    </label>
                    <input
                      type="range"
                      min={price.min}
                      max={price.max}
                      step="1"
                      value={maxPrice}
                      onChange={(e) =>
                        handlePriceRangeChange({
                          min: minPrice,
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
        )}

        {/* Sort By Filter */}
        {Boolean(sorters.length) && (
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
                {sorters.map((sort, index) => (
                  <div key={index} className="flex items-center">
                    <button
                      onClick={() => handleSortChange(sort.value)}
                      className={`flex items-center gap-2 cursor-pointer text-sm py-1 px-2 rounded-md w-full ${
                        sortBy === sort.value
                          ? "bg-primary-100 text-primary-500"
                          : "hover:bg-gray-100"
                      }`}
                      role="menuitem"
                    >
                      <span
                        className={`w-4 h-4 rounded-full border mr-2 inline-block relative ${
                          sortBy === sort.value
                            ? "border-primary-500"
                            : "border-gray-400"
                        }`}
                      >
                        {sortBy === sort.value && (
                          <span className="absolute inset-0.5 rounded-full bg-primary-500"></span>
                        )}
                      </span>
                      {sort.label}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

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
      {category !== "all" ||
        (minPrice > price?.min ?? 0) ||
        (maxPrice < price?.max ?? 1000000) ||
        rating ||
        (status !== "all" && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200">
            <div className="text-sm text-gray-500">الفلاتر النشطة:</div>

            {category !== "all" && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>{category}</span>
                <button
                  onClick={() => setCategory(null)}
                  className="hover:text-primary-600"
                  title="إزالة فلتر الفئة"
                  aria-label="إزالة فلتر الفئة"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
            )}

            {status !== "all" && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>{status}</span>
                <button
                  onClick={() => setStatus(null)}
                  className="hover:text-primary-600"
                  title="إزالة فلتر الحالة"
                  aria-label="إزالة فلتر الحالة"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
            )}

            {rating && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>{rating}</span>
                <button
                  onClick={() => setRating(null)}
                  className="hover:text-primary-600"
                  title="إزالة فلتر التقييم"
                  aria-label="إزالة فلتر التقييم"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
            )}

            {(minPrice > price?.min || maxPrice < price?.max) && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>
                  السعر: {minPrice} - {maxPrice} ر.س
                </span>

                <button
                  onClick={() =>
                    handlePriceRangeChange({ min: price.min, max: price.max })
                  }
                  className="hover:text-primary-600"
                  title="إزالة فلتر السعر"
                  aria-label="إزالة فلتر السعر"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
            )}
          </div>
        ))}
    </section>
  );
}

export default FiltersAndSoretrs;
