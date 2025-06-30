"use client";

import AddEditMealForm from "@/app/_components/AddEditMealForm";
import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import KitchenMealsList from "@/app/_components/KitchenMealsList";
import Modal from "@/app/_components/Modal";
import Pagination from "@/app/_components/Pagination";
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

  const categories = new Set();
  meals.forEach((meal) => {
    if ((meal.tags ?? []).length) categories.add(...meal.tags);
  });

  const searchParams = useSearchParams();

  const minPriceFilter = searchParams.get("minPrice"); // 1 or 100
  const maxPriceFilter = searchParams.get("maxPrice"); // 200 or 1000
  const searchFilter = searchParams.get("search"); // title or description
  const sortBy = searchParams.get("sortBy"); // title-asc, title-desc, price-asc, price-desc, rating-asc, rating-desc

  let filteredMeals = meals.filter(
    (meal) =>
      (minPriceFilter ? meal.appliedPrice >= minPriceFilter : true) &&
      (maxPriceFilter ? meal.appliedPrice <= maxPriceFilter : true)
  );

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

  const itemsPerPage = 3;
  const currentPage = searchParams.get("page");
  const page = Number(currentPage) || 1;
  const totalPages = Math.ceil(sortedMeals.length / itemsPerPage);
  const paginatedMeals = sortedMeals.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className="rtl mb-8 mt-3">
      {/* Filters Header */}
      <FiltersAndSoretrs
        includeSearch={true}
        price={{ min: minPrice, max: maxPrice }}
        categories={Array.from(categories)} // ["cat1", "cat2", "cat3","cat4"]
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
        <Modal.Body>
          <AddEditMealForm onSubmit={() => setOpenModal(false)} />
        </Modal.Body>
      </Modal>

      {children}
    </>
  );
}
