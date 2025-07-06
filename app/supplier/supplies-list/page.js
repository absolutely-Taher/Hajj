"use client";

import AddEditSupplyForm from "@/app/_components/AddEditSupplyForm";
import Modal from "@/app/_components/Modal";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import dynamic from "next/dynamic";
// import SuppliesList from "@/app/_components/SupplierProductsList";
import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import Pagination from "@/app/_components/Pagination";
import SupplierProductsList from "@/app/_components/SupplierProductsList";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";
import Button from "../../_components/Button";
// const SuppliesList = dynamic(() => import("@/app/_components/SuppliesList"), {
//   ssr: false,
// });

export default function Page() {
  const [openModal, setOpenModal] = useState(false);
  const products = useSelector((state) => state.products.products);

  const minPrice = Math.min(...products.map((m) => m.appliedPrice));
  const maxPrice = Math.max(...products.map((m) => m.appliedPrice));

  const categories = new Set();
  products.forEach((meal) => {
    if ((meal.tags ?? []).length) categories.add(...meal.tags);
  });

  const searchParams = useSearchParams();

  const minPriceFilter = searchParams.get("minPrice"); // 1 or 100
  const maxPriceFilter = searchParams.get("maxPrice"); // 200 or 1000
  const searchFilter = searchParams.get("search"); // title or description
  const sortBy = searchParams.get("sortBy"); // title-asc, title-desc, price-asc, price-desc, rating-asc, rating-desc

  let filteredProducts = products.filter(
    (product) =>
      (minPriceFilter ? product.appliedPrice >= minPriceFilter : true) &&
      (maxPriceFilter ? product.appliedPrice <= maxPriceFilter : true)
  );

  if (searchFilter) {
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
        product.desc.toLowerCase().includes(searchFilter.toLowerCase())
    );
  }

  let sortedProducts = filteredProducts;
  if (sortBy) {
    let [field, direction] = sortBy.split("-");

    field = field === "price" ? "appliedPrice" : field;

    sortedProducts = filteredProducts.sort((a, b) =>
      direction === "asc" ? a[field] - b[field] : b[field] - a[field]
    );
  }

  const itemsPerPage = 3;
  const currentPage = searchParams.get("page");
  const page = Number(currentPage) || 1;
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const paginatedProducts = sortedProducts.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className="p-4">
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
        ]}
      />

      {/* This prevents the children compnents from rerendering when changing a state not used in it */}
      <Optimizer>
        <div className="flex justify-end items-center mb-6">
          <Button type="regular" size="md" onClick={() => setOpenModal(true)}>
            <FontAwesomeIcon icon={faPlus} />
            <span>إضافة توريد جديد</span>
          </Button>
        </div>

        <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
          <Modal.Header>
            <h2 className="text-2xl font-bold text-primary-500 text-center">
              إضافة منتج جديد
            </h2>
          </Modal.Header>
          <Modal.Body className="p-4">
            <AddEditSupplyForm onSubmit={() => setOpenModal(false)} />
          </Modal.Body>
        </Modal>

        <SupplierProductsList products={paginatedProducts} />
        <Pagination
          totalPages={totalPages}
          totalItems={sortedProducts.length}
          itemsPerPage={itemsPerPage}
          className="mt-4"
        />
      </Optimizer>
    </div>
  );
}

function Optimizer({ children }) {
  return <>{children}</>;
}
