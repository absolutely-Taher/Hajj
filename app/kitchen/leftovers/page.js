"use client";

import AddEditSurplusForm from "@/app/_components/AddEditSurplusForm";
import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import Modal from "@/app/_components/Modal";
import Pagination from "@/app/_components/Pagination";
import SurplusList from "@/app/_components/SurplusList";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";
import Button from "../../_components/Button";

export default function Page() {
  const surplus = useSelector((state) => state.surplus.surplus);
  const [openModal, setOpenModal] = useState(false);

  const searchParams = useSearchParams();

  const searchFilter = searchParams.get("search"); // title or description
  const sortBy = searchParams.get("sortBy"); // title-asc, title-desc, price-asc, price-desc, rating-asc, rating-desc

  let filteredSurplus = [...surplus];

  if (searchFilter) {
    filteredSurplus = filteredSurplus.filter(
      (leftover) =>
        leftover.title?.toLowerCase().includes(searchFilter.toLowerCase()) ||
        leftover.description.toLowerCase().includes(searchFilter.toLowerCase())
    );
  }

  let sortedSurplus = [...filteredSurplus];
  if (sortBy) {
    let [field, direction] = sortBy.split("-");

    sortedSurplus =
      field === "rating"
        ? filteredSurplus.sort((a, b) => {
            return direction === "asc"
              ? a.userData[field] - b.userData[field]
              : b.userData[field] - a.userData[field];
          })
        : filteredSurplus.sort((a, b) =>
            direction === "asc" ? a[field] - b[field] : b[field] - a[field]
          );
  }

  const itemsPerPage = 3;
  const currentPage = searchParams.get("page");
  const page = Number(currentPage) || 1;
  const totalPages = Math.ceil(sortedSurplus.length / itemsPerPage);
  const paginatedSurplus = sortedSurplus.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className="rtl mb-8 p-4">
      {/* Filters Header */}
      <FiltersAndSoretrs
        includeSearch={true}
        sorters={[
          { value: "description-asc", label: "الوصف (أ-ي)" },
          { value: "description-desc", label: "الوصف (ي-أ)" },
          { value: "rating-asc", label: "التقييم (من الأصغر)" },
          { value: "rating-desc", label: "التقييم (من الأكبر)" },
        ]}
      />

      <Optimizer>
        <div className="flex justify-end items-center mb-6">
          <Button size="md" onClick={() => setOpenModal(true)}>
            <FontAwesomeIcon icon={faPlus} />
            <span>إضافة فائض جديد</span>
          </Button>
        </div>

        <SurplusList leftovers={paginatedSurplus} />
        <Pagination
          totalPages={totalPages}
          totalItems={sortedSurplus.length}
          itemsPerPage={itemsPerPage}
          className="mt-4"
        />

        <Modal size="sm" isOpen={openModal} onClose={() => setOpenModal(false)}>
          <Modal.Header>
            <h2 className="text-2xl font-bold text-primary-500 text-center">
              إضافة فائض جديد
            </h2>
          </Modal.Header>
          <Modal.Body className="p-4">
            <AddEditSurplusForm onSubmit={() => setOpenModal(false)} />
          </Modal.Body>
        </Modal>
      </Optimizer>
    </div>
  );
}

function Optimizer({ children }) {
  const [openModal, setOpenModal] = useState(false);

  return <>{children}</>;
}
