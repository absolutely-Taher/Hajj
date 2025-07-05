"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { useSelector } from "react-redux";
import CampaignFilterAndSorters from "../_components/CampaignFilterAndSorters";
import CampaignSearchFilter from "../_components/CampaignSearchFilter";
import MealsList from "../_components/MealsList";
import Pagination from "../_components/Pagination";
import Spinner from "../_components/Spinner";

export default function Page() {
  const MEALS_PER_PAGE = 9;

  const meals = useSelector((state) => state.meals?.meals || []);
  const searchParams = useSearchParams();

  const mealTypesSet = new Set();

  meals.forEach((meal) => {
    meal.tags.forEach((tag) => mealTypesSet.add(tag));
  });

  // Get filter parameters from URL
  const searchTerm = searchParams.get("search") || "";
  const minPriceFilter = searchParams.get("minPrice");
  const maxPriceFilter = searchParams.get("maxPrice");
  const sortBy = searchParams.get("sortBy");
  const mealType = searchParams.get("mealType");

  const page = searchParams.get("page");
  const currentPage = Number(page) || 1;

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
    if (mealType && mealType !== "all") {
      result = result.filter((meal) => meal.tags?.includes(mealType));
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
  }, [meals, searchTerm, minPriceFilter, maxPriceFilter, sortBy, mealType]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredMeals.length / MEALS_PER_PAGE);
  const startIndex = (currentPage - 1) * MEALS_PER_PAGE;
  const endIndex = startIndex + MEALS_PER_PAGE;
  const currentMeals = filteredMeals.slice(startIndex, endIndex);

  return (
    <div className="flex flex-col gap-6 md:flex-row">
      {/* Filters */}
      <CampaignFilterAndSorters
        priceRange={priceRange}
        mealTypes={mealTypesSet}
      />

      {/* Search Section */}
      <main className="flex-1">
        <CampaignSearchFilter />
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
        <Suspense fallback={<Spinner />}>
          <MealsList meals={currentMeals} />
        </Suspense>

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
