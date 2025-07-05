"use client";

import {
  faArrowRightArrowLeft,
  faFilter,
  faSliders,
  faUtensils,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useQueryState } from "nuqs";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeFilters } from "../_lib/_store/slices/campaignFiltersAndSortersSlice";
import Button from "./Button";

function CampaignFilterAndSorters({
  priceRange,
  mealTypes,
  isFiltering = false,
}) {
  const [localFilters, setLocalFilters] = useState({
    minPrice: priceRange?.min || 0,
    maxPrice: priceRange?.max || 1000,
    sortBy: "",
    mealType: "all",
  });

  const isOpen = useSelector(
    (state) => state?.campaignFiltersAndSorters?.isOpen ?? false
  );
  const dispatch = useDispatch();

  // URL state management
  const [minPrice, setMinPrice] = useQueryState("minPrice", {
    defaultValue: priceRange?.min || 0,
  });
  const [maxPrice, setMaxPrice] = useQueryState("maxPrice", {
    defaultValue: priceRange?.max || 1000,
  });
  const [sortBy, setSortBy] = useQueryState("sortBy");
  const [mealType, setMealType] = useQueryState("mealType", {
    defaultValue: "all",
  });

  // Sync local state with URL state
  useEffect(() => {
    setLocalFilters({
      minPrice: Number(minPrice) || priceRange?.min || 0,
      maxPrice: Number(maxPrice) || priceRange?.max || 1000,
      sortBy: sortBy || "",
      mealType: mealType || "all",
    });
  }, [minPrice, maxPrice, sortBy, mealType, priceRange]);

  const handlePriceRangeChange = (type, value) => {
    const newValue = Number(value);
    setLocalFilters((prev) => ({
      ...prev,
      [type]: newValue,
    }));
  };

  const handleSortChange = (sortValue) => {
    setLocalFilters((prev) => ({
      ...prev,
      sortBy: sortValue,
    }));
    setSortBy(sortValue);
  };

  const handleDietChange = (dietValue) => {
    setLocalFilters((prev) => ({
      ...prev,
      mealType: dietValue,
    }));
    setMealType(dietValue);
  };

  const applyFilters = () => {
    setMinPrice(localFilters.minPrice);
    setMaxPrice(localFilters.maxPrice);
    setSortBy(localFilters.sortBy);
    setMealType(localFilters.mealType);
  };

  const resetFilters = () => {
    const defaultMin = priceRange?.min || 0;
    const defaultMax = priceRange?.max || 1000;

    setLocalFilters({
      minPrice: defaultMin,
      maxPrice: defaultMax,
      sortBy: "",
      mealType: "all",
    });

    setMinPrice(defaultMin);
    setMaxPrice(defaultMax);
    setSortBy(null);
    setMealType("all");
  };

  const sortOptions = [
    { value: "price-asc", label: "السعر: من الأقل إلى الأعلى" },
    { value: "price-desc", label: "السعر: من الأعلى إلى الأقل" },
    // { value: "rating-desc", label: "التقييم: من الأعلى إلى الأقل" },
    // { value: "rating-asc", label: "التقييم: من الأقل إلى الأعلى" },
    { value: "name-asc", label: "الاسم: أ-ي" },
    { value: "name-desc", label: "الاسم: ي-أ" },
    { value: "date-desc", label: "الأحدث أولاً" },
    { value: "date-asc", label: "الأقدم أولاً" },
  ];

  // console.log(mealTypes);
  const tags = [...mealTypes];

  return (
    <aside
      aria-label="خيارات الفلترة"
      className={`bg-white p-4 fixed mt-20 z-87 top-0 right-0 md:translate-x-0 ${
        isOpen ? "" : "translate-x-full"
      } transition-transform transition-300 h-screen max-w-60 md:sticky md:mt-0 md:top-24 md:h-screen shadow-md rounded-lg overflow-hidden overflow-y-auto`}
      role="complementary"
    >
      <section className="flex items-center justify-between mb-3">
        <h2
          className="text-lg font-bold text-primary-500 flex gap-2 items-center"
          id="filter-heading"
        >
          <FontAwesomeIcon icon={faFilter} />
          فلترة حسب
          {isFiltering && (
            <span className="text-xs text-gray-500 animate-pulse">
              (جاري التطبيق...)
            </span>
          )}
        </h2>

        <button
          aria-label="إغلاق الفلاتر"
          onClick={() => dispatch(closeFilters())}
          className="flex justify-center md:hidden cursor-pointer items-center h-8 w-8 rounded-full hover:bg-gray-100"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      </section>

      {/* Price Range Section */}
      <section className="mb-6" aria-labelledby="price-range-heading">
        <h3
          id="price-range-heading"
          className="flex gap-2 items-center font-semibold text-gray-800 mb-3"
        >
          <FontAwesomeIcon icon={faSliders} />
          نطاق السعر
        </h3>

        <div className="py-3">
          <input
            type="range"
            min={Math.floor(priceRange?.min) || 0}
            max={Math.ceil(priceRange?.max) || 1000}
            value={localFilters.maxPrice}
            onChange={(e) => handlePriceRangeChange("maxPrice", e.target.value)}
            className="w-full accent-primary-500"
            aria-valuemin={Math.floor(priceRange?.min) || 0}
            aria-valuemax={Math.ceil(priceRange?.max) || 1000}
            aria-valuenow={localFilters.maxPrice}
            aria-label="أقصى سعر"
            disabled={isFiltering}
          />

          <div className="flex mt-3 gap-3">
            <div className="relative flex-1">
              <input
                type="number"
                placeholder="0"
                min={Math.floor(priceRange?.min) || 0}
                max={Math.ceil(localFilters.maxPrice)}
                value={localFilters.minPrice}
                onChange={(e) =>
                  handlePriceRangeChange("minPrice", e.target.value)
                }
                className="w-full border border-gray-300 rounded-lg py-2 px-3 text-center disabled:opacity-50"
                aria-label="السعر الأدنى"
                disabled={isFiltering}
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                ر.س
              </span>
            </div>

            <div className="relative flex-1">
              <input
                type="number"
                placeholder="1000"
                min={Math.floor(localFilters.minPrice)}
                max={Math.ceil(priceRange?.max) || 1000}
                value={localFilters.maxPrice}
                onChange={(e) =>
                  handlePriceRangeChange("maxPrice", e.target.value)
                }
                className="w-full border border-gray-300 rounded-lg py-2 px-3 text-center disabled:opacity-50"
                aria-label="السعر الأعلى"
                disabled={isFiltering}
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                ر.س
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Sorting Section */}
      <section className="mb-6" aria-labelledby="sort-heading">
        <h3
          id="sort-heading"
          className="flex gap-2 items-center font-semibold mb-3 text-gray-800"
        >
          <FontAwesomeIcon icon={faArrowRightArrowLeft} className="rotate-90" />
          ترتيب حسب
        </h3>

        <div
          className="space-y-2"
          role="radiogroup"
          aria-labelledby="sort-heading"
        >
          {sortOptions.map((option) => (
            <label
              key={option.value}
              className={`flex items-center gap-2 cursor-pointer ${
                isFiltering ? "opacity-50 pointer-events-none" : ""
              }`}
            >
              <input
                type="radio"
                name="sort"
                value={option.value}
                checked={localFilters.sortBy === option.value}
                onChange={() => handleSortChange(option.value)}
                className="text-primary-500 focus:ring-primary-500"
                aria-checked={localFilters.sortBy === option.value}
                disabled={isFiltering}
              />
              <span className="text-sm">{option.label}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Diet Options Section */}
      <section className="mb-6" aria-labelledby="diet-options-heading">
        <h3
          id="diet-options-heading"
          className="flex gap-2 items-center font-semibold mb-3 text-gray-800"
        >
          <FontAwesomeIcon icon={faUtensils} />
          خيارات غذائية
        </h3>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-labelledby="diet-options-heading"
        >
          {tags?.map((type) => (
            <button
              key={type}
              className={`px-3 py-1 text-xs rounded-full transition-colors ${
                localFilters.mealType === type
                  ? "bg-primary-500 text-white"
                  : "bg-primary-50 text-primary-500 hover:bg-primary-100"
              } ${isFiltering ? "opacity-50 pointer-events-none" : ""}`}
              aria-pressed={localFilters.mealType === type}
              onClick={() => handleDietChange(type)}
              type="button"
              disabled={isFiltering}
            >
              {type}
            </button>
          ))}
        </div>
      </section>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button
          type="custom"
          classes={`w-full ${
            isFiltering
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-primary-500 hover:bg-primary-600"
          } text-white`}
          onClick={applyFilters}
          aria-label="تطبيق الفلاتر"
          disabled={isFiltering}
        >
          {isFiltering ? (
            <span className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              جاري التطبيق...
            </span>
          ) : (
            "تطبيق الفلاتر"
          )}
        </Button>

        <Button
          type="custom"
          classes={`w-full border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white ${
            isFiltering ? "opacity-50 cursor-not-allowed" : ""
          }`}
          onClick={resetFilters}
          aria-label="إعادة ضبط الفلاتر"
          disabled={isFiltering}
        >
          إعادة ضبط الفلاتر
        </Button>
      </div>
    </aside>
  );
}

export default CampaignFilterAndSorters;
