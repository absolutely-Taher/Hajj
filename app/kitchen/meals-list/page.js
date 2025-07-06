"use client";

import AddEditMealForm from "@/app/_components/AddEditMealForm";
import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import KitchenMealsList from "@/app/_components/KitchenMealsList";
import Modal from "@/app/_components/Modal";
import Pagination from "@/app/_components/Pagination";
import { MEALS_TAGS } from "@/app/_lib/utils/constants";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";
import Button from "../../_components/Button";

export default function Page() {
  const meals = useSelector((state) => state.meals.meals);
  const minPrice = Math.min(...meals.map((m) => m.appliedPrice));
  const maxPrice = Math.max(...meals.map((m) => m.appliedPrice));

  // Use predefined MEALS_TAGS directly for categories
  const categories = [{ value: "all", label: "جميع الأصناف" }, ...MEALS_TAGS];

  const searchParams = useSearchParams();

  const minPriceFilter = searchParams.get("minPrice");
  const maxPriceFilter = searchParams.get("maxPrice");
  const searchFilter = searchParams.get("search");
  const categoryFilter = searchParams.get("category");
  const sortBy = searchParams.get("sortBy");

  let filteredMeals = meals.filter(
    (meal) =>
      (minPriceFilter ? meal.appliedPrice >= Number(minPriceFilter) : true) &&
      (maxPriceFilter ? meal.appliedPrice <= Number(maxPriceFilter) : true)
  );

  // Apply category/tag filtering
  if (categoryFilter && categoryFilter !== "all") {
    filteredMeals = filteredMeals.filter((meal) =>
      (meal.tags ?? []).includes(categoryFilter)
    );
  }

  // Apply search filtering
  if (searchFilter) {
    filteredMeals = filteredMeals.filter(
      (meal) =>
        meal.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
        meal.desc.toLowerCase().includes(searchFilter.toLowerCase())
    );
  }

  let sortedMeals = filteredMeals;
  if (sortBy) {
    let [field, direction] = sortBy.split("-");

    field = field === "price" ? "appliedPrice" : field;

    sortedMeals =
      field === "rating"
        ? filteredMeals.sort((a, b) =>
            direction === "asc"
              ? a.kitchenData[field] - b.kitchenData[field]
              : b.kitchenData[field] - a.kitchenData[field]
          )
        : filteredMeals.sort((a, b) =>
            direction === "asc" ? a[field] - b[field] : b[field] - a[field]
          );
  }

  const itemsPerPage = 6;
  const currentPage = searchParams.get("page");
  const page = Number(currentPage) || 1;
  const totalPages = Math.ceil(sortedMeals.length / itemsPerPage);
  const paginatedMeals = sortedMeals.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className="rtl mb-8 p-4">
      {/* Filters Header */}
      <FiltersAndSoretrs
        includeSearch={true}
        price={{ min: minPrice, max: maxPrice }}
        categories={categories}
        sorters={[
          { value: "title-asc", label: "الإسم (أ-ي)" },
          { value: "title-desc", label: "الإسم (ي-أ)" },
          { value: "price-asc", label: "السعر (من الأصغر)" },
          { value: "price-desc", label: "السعر (من الأكبر)" },
          { value: "rating-asc", label: "التقييم (من الأصغر)" },
          { value: "rating-desc", label: "التقييم (من الأكبر)" },
        ]}
      />

      {/* Meals Grid */}
      <Optimizer>
        <KitchenMealsList meals={paginatedMeals} />
        <Pagination
          totalPages={totalPages}
          totalItems={sortedMeals.length}
          itemsPerPage={itemsPerPage}
          className="mt-4"
        />
      </Optimizer>
    </div>
  );
}

function Optimizer({ children }) {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <div className="flex justify-end items-center mb-6">
        <Button size="md" onClick={() => setOpenModal(true)}>
          <FontAwesomeIcon icon={faPlus} />
          <span>إضافة وجبة جديدة</span>
        </Button>
      </div>

      <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
        <Modal.Header>
          <h2 className="text-2xl font-bold text-primary-500 text-center">
            إضافة وجبة جديد
          </h2>
        </Modal.Header>
        <Modal.Body className="p-4">
          <AddEditMealForm onSubmit={() => setOpenModal(false)} />
        </Modal.Body>
      </Modal>

      {children}
    </>
  );
}
