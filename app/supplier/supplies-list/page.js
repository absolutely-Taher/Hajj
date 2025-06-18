"use client";

import AddEditSupplyForm from "@/app/_components/AddEditSupplyForm";
import Modal from "@/app/_components/Modal";
import {
  faArrowRightArrowLeft,
  faChevronDown,
  faCoins,
  faPlus,
  faSearch,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import dynamic from "next/dynamic";
// import SuppliesList from "@/app/_components/SupplierProductsList";
import SupplierProductsList from "@/app/_components/SupplierProductsList";
import { useState } from "react";
import { useSelector } from "react-redux";
import Button from "../../_components/Button";
// const SuppliesList = dynamic(() => import("@/app/_components/SuppliesList"), {
//   ssr: false,
// });

export default function Page() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openFilterMenu, setOpenFilterMenu] = useState("");
  const [sortBy, setSortBy] = useState("price-low");
  const [priceRangeFilter, setPriceRangeFilter] = useState({
    min: 0,
    max: 500,
  });

  const products = useSelector((state) => state.products.products);

  // Filter and sort the supplies
  // const filteredSupplies = useMemo(() => {
  //   return products
  //     .filter((supply) => {
  //       if (searchTerm) {
  //         const searchLower = searchTerm.toLowerCase();
  //         return (
  //           supply.title.toLowerCase().includes(searchLower) ||
  //           supply.desc.toLowerCase().includes(searchLower)
  //         );
  //       }
  //       return true;
  //     })
  //     .filter((supply) => {
  //       const price = supply.appliedPrice;
  //       return price >= priceRangeFilter.min && price <= priceRangeFilter.max;
  //     })
  //     .sort((a, b) => {
  //       switch (sortBy) {
  //         case "price-low":
  //           return a.appliedPrice - b.appliedPrice;
  //         case "price-high":
  //           return b.appliedPrice - a.appliedPrice;
  //         case "quantity-high":
  //           return b.minimumOrderQuantity - a.minimumOrderQuantity;
  //         case "quantity-low":
  //           return a.minimumOrderQuantity - b.minimumOrderQuantity;
  //         default:
  //           return 0;
  //       }
  //     });
  // }, [products, searchTerm, priceRangeFilter, sortBy]);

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

  const handlePriceRangeChange = (range) => {
    setPriceRangeFilter(range);
    setOpenFilterMenu("");
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    setOpenFilterMenu("");
  };

  const resetFilters = () => {
    setSortBy("price-low");
    setSearchTerm("");
    setPriceRangeFilter({ min: 0, max: 500 });
  };

  return (
    <div className="rtl mb-8 mt-3">
      {/* Filters Header */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        {/* Search Bar */}
        <div className="flex items-center bg-gray-100 rounded-lg p-2 mb-4">
          <FontAwesomeIcon icon={faSearch} className="text-gray-400 mr-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="ابحث عن اسم التوريد، الوصف، الفئة..."
            className="flex-1 px-4 py-2 bg-transparent outline-none text-secondary-800"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-2">
          {/* Price Range Filter */}
          <div className="relative">
            <button
              onClick={() => toggleFilterMenu("price")}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors px-3 py-2 rounded-md text-sm"
            >
              <FontAwesomeIcon icon={faCoins} />
              <span>نطاق السعر</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform ${
                  openFilterMenu === "price" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFilterMenu === "price" && (
              <div className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-56 border border-gray-200">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-1">
                      الحد الأدنى: {priceRangeFilter.min} ر.س
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="500"
                      value={priceRangeFilter.min}
                      onChange={(e) =>
                        setPriceRangeFilter({
                          ...priceRangeFilter,
                          min: Number(e.target.value),
                        })
                      }
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">
                      الحد الأقصى: {priceRangeFilter.max} ر.س
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="500"
                      value={priceRangeFilter.max}
                      onChange={(e) =>
                        setPriceRangeFilter({
                          ...priceRangeFilter,
                          max: Number(e.target.value),
                        })
                      }
                      className="w-full"
                    />
                  </div>
                  <button
                    onClick={() => handlePriceRangeChange(priceRangeFilter)}
                    className="bg-primary-500 text-white py-1 px-3 rounded-md text-sm w-full"
                  >
                    تطبيق
                  </button>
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
              <div className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-56 border border-gray-200">
                <div className="space-y-2">
                  {[
                    { id: "price-low", label: "السعر: من الأقل" },
                    { id: "price-high", label: "السعر: من الأعلى" },
                    { id: "quantity-high", label: "الكمية المتاحة: من الأعلى" },
                    { id: "quantity-low", label: "الكمية المتاحة: من الأقل" },
                  ].map((sort) => (
                    <button
                      key={sort.id}
                      onClick={() => handleSortChange(sort.id)}
                      className={`flex gap-2 items-center cursor-pointer text-sm py-1 px-2 rounded-md w-full ${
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
                          <span className="absolute inset-0.5 rounded-full bg-primary-500"></span>
                        )}
                      </span>
                      {sort.label}
                    </button>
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
        {(priceRangeFilter.min > 0 || priceRangeFilter.max < 500) && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200">
            <div className="text-sm text-gray-500">الفلاتر النشطة:</div>

            {/* {categoryFilter !== "all" && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>{categoryFilter}</span>
                <button
                  onClick={() => handleCategoryFilterChange("all")}
                  className="hover:text-primary-600"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
            )} */}

            {(priceRangeFilter.min > 0 || priceRangeFilter.max < 500) && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>
                  السعر: {priceRangeFilter.min} - {priceRangeFilter.max} ر.س
                </span>
                <button
                  onClick={() => setPriceRangeFilter({ min: 0, max: 500 })}
                  className="hover:text-primary-600"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* This prevents the children compnents from rerendering when changing a state not used in it */}
      <Optimizer>
        <SupplierProductsList products={products} />
      </Optimizer>
    </div>
  );
}

function Optimizer({ children }) {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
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
        <Modal.Body>
          <AddEditSupplyForm onSubmit={() => setOpenModal(false)} />
        </Modal.Body>
      </Modal>

      {children}
    </>
  );
}
