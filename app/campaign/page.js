"use client";

import { faSearch, faSliders } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Button from "../_components/Button";

import { useSearchParams } from "next/navigation";
import { useQueryState } from "nuqs";
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import CampaignFilterAndSorters from "../_components/CampaignFilterAndSorters";
import MealsList from "../_components/MealsList";
import Pagination from "../_components/Pagination";

export default function Page() {
  const [openFilter, setOpenFilter] = useState(false);
  const MEALS_PER_PAGE = 9;

  const meals = useSelector((state) => state.meals.meals);
  const searchParams = useSearchParams();

  // Get filter parameters from URL
  const searchTerm = searchParams.get("search") || "";
  const minPriceFilter = searchParams.get("minPrice");
  const maxPriceFilter = searchParams.get("maxPrice");
  const sortBy = searchParams.get("sortBy");
  const dietType = searchParams.get("dietType");
  const currentPage = Number(searchParams.get("page")) || 1;

  // Calculate price range for filters
  const priceRange = useMemo(() => {
    if (meals.length === 0) return { min: 0, max: 1000 };
    const prices = meals.map((meal) => meal.appliedPrice);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
    };
  }, [meals]);

  // Filter and sort meals
  const filteredMeals = useMemo(() => {
    let result = [...meals];
    // Apply search filter
    if (searchTerm?.trim() !== "") {
      const search = searchTerm.trim().toLowerCase();
      result = result.filter(
        (meal) =>
          meal.title.toLowerCase().includes(search) ||
          meal.desc.toLowerCase().includes(search) ||
          meal.kitchenData.name.toLowerCase().includes(search)
      );
    }
    // Apply price range filter
    if (minPriceFilter) {
      result = result.filter(
        (meal) => meal.appliedPrice >= Number(minPriceFilter)
      );
    }
    if (maxPriceFilter) {
      result = result.filter(
        (meal) => meal.appliedPrice <= Number(maxPriceFilter)
      );
    }
    // Apply diet type filter (placeholder - would need meal tags/diet info)
    if (dietType && dietType !== "all") {
      // This would filter based on meal tags or diet information
      // For now, we'll skip this filter as the meal data doesn't include diet info
      // result = result.filter(meal => meal.tags?.includes(dietType));
    }
    // Apply sorting
    if (sortBy) {
      switch (sortBy) {
        case "price-asc":
          result.sort((a, b) => a.appliedPrice - b.appliedPrice);
          break;
        case "price-desc":
          result.sort((a, b) => b.appliedPrice - a.appliedPrice);
          break;
        case "rating-desc":
          result.sort(
            (a, b) => (b.kitchenData.rating || 0) - (a.kitchenData.rating || 0)
          );
          break;
        case "rating-asc":
          result.sort(
            (a, b) => (a.kitchenData.rating || 0) - (b.kitchenData.rating || 0)
          );
          break;
        case "name-asc":
          result.sort((a, b) => a.title.localeCompare(b.title));
          break;
        case "name-desc":
          result.sort((a, b) => b.title.localeCompare(a.title));
          break;
        case "date-desc":
          result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          break;
        case "date-asc":
          result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
          break;
        default:
          break;
      }
    }
    return result;
  }, [meals, searchTerm, minPriceFilter, maxPriceFilter, sortBy, dietType]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredMeals.length / MEALS_PER_PAGE);
  const startIndex = (currentPage - 1) * MEALS_PER_PAGE;
  const endIndex = startIndex + MEALS_PER_PAGE;
  const currentMeals = filteredMeals.slice(startIndex, endIndex);

  // Reset to first page when filters change (except page param)
  // useEffect(() => {
  //   // Don't reset page if only page param changes
  //   // Only reset if filters/search change
  //   // This is now handled by the URL, so no need to reset local state
  // }, [searchTerm, minPriceFilter, maxPriceFilter, sortBy, dietType]);

  return (
    <div className="flex flex-col gap-6 md:flex-row">
      {/* Filters */}
      <CampaignFilterAndSorters
        openFilter={openFilter}
        setOpenFilter={setOpenFilter}
        priceRange={priceRange}
      />

      <main className="flex-1">
        {/* Search Section */}
        <SearchFilter openFilter={openFilter} setOpenFilter={setOpenFilter} />

        {/* Results Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-secondary-800">
            قائمة الوجبات
          </h2>
          <span className="text-sm text-gray-500">
            إجمالي: {filteredMeals.length}{" "}
            {filteredMeals.length === 1 ? "وجبة" : "وجبات"}
          </span>
        </div>

        {/* Meals Grid */}
        {filteredMeals.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-16">
            <span className="text-lg text-secondary-800 font-semibold mb-2">
              لا توجد وجبات مطابقة للبحث أو الفلاتر
            </span>
            <span className="text-gray-400">
              جرّب تغيير معايير البحث أو الفلاتر
            </span>
          </div>
        ) : (
          <MealsList meals={currentMeals} />
        )}

        {/* Pagination */}
        <Pagination
          totalPages={totalPages}
          itemsPerPage={MEALS_PER_PAGE}
          totalItems={filteredMeals.length}
          showItemsCount={false}
          className="mt-10"
        />
      </main>
    </div>
  );
}

function SearchFilter({ openFilter, setOpenFilter }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchFitler, setSearchFitler] = useQueryState("search", {
    defaultValue: "",
  });
  // Handle search input
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);

    if (e.target.value === "") setSearchFitler(null);
  };

  return (
    <section className="flex items-center bg-white rounded-lg shadow-sm p-2 mb-6 relative">
      <Button onClick={() => setSearchFitler(searchTerm)}>
        <FontAwesomeIcon icon={faSearch} />
        بحث
      </Button>

      <div
        onClick={() => setOpenFilter(false)}
        className={`fixed z-85 top-0 left-0 bottom-0 right-0 bg-black opacity-50 md:hidden ${
          openFilter ? "" : "hidden"
        }`}
        aria-hidden={!openFilter}
      ></div>

      <input
        type="text"
        placeholder="ابحث عن وجبة..."
        className="flex-1 px-4 py-2 outline-none"
        value={searchTerm}
        onChange={handleSearchChange}
        aria-label="ابحث عن وجبة"
      />

      <Button
        onClick={() => setOpenFilter((pre) => !pre)}
        size="custom"
        classes="p-2 absolute md:hidden top-1/2 left-2 -translate-y-1/2"
        aria-label="عرض الفلاتر"
      >
        <FontAwesomeIcon icon={faSliders} />
      </Button>
    </section>
  );
}
