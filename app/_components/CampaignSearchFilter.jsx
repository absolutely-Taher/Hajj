"use client";

import {
  faSearch,
  faSliders,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Button from "../_components/Button";

import { useQueryState } from "nuqs";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  closeFilters,
  toggleFilters,
} from "../_lib/_store/slices/campaignFiltersAndSortersSlice";

function CampaignSearchFilter({ isFiltering = false }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchFitler, setSearchFitler] = useQueryState("search", {
    defaultValue: "",
  });
  // Handle search input
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);

    if (e.target.value === "") setSearchFitler(null);
  };

  const isOpen = useSelector(
    (state) => state?.campaignFiltersAndSorters?.isOpen ?? false
  );
  const dispatch = useDispatch();

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex items-center bg-white rounded-lg shadow-sm p-2 mb-6 relative"
    >
      <Button
        classes="ml-2"
        onClick={() => setSearchFitler(searchTerm)}
        disabled={isFiltering}
      >
        {isFiltering ? (
          <span className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            جاري البحث...
          </span>
        ) : (
          <>
            <FontAwesomeIcon icon={faSearch} />
            بحث
          </>
        )}
      </Button>

      {searchTerm && (
        <button
          onClick={() => {
            setSearchTerm("");
            setSearchFitler(null);
          }}
          className="w-6 h-6 flex justify-center items-center text-sm bg-white rounded-full hover:bg-gray-200 ml-2 disabled:opacity-50"
          disabled={isFiltering}
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      )}

      <div
        onClick={() => dispatch(closeFilters())}
        className={`fixed z-85 top-0 left-0 bottom-0 right-0 bg-black opacity-50 md:hidden ${
          isOpen ? "" : "hidden"
        }`}
        aria-hidden={!isOpen}
      ></div>

      <input
        type="text"
        placeholder={isFiltering ? "جاري البحث..." : "ابحث عن وجبة..."}
        className="flex-1 pl-4 py-2 outline-none disabled:opacity-50"
        value={searchTerm}
        onChange={handleSearchChange}
        aria-label="ابحث عن وجبة"
        disabled={isFiltering}
      />

      <Button
        onClick={() => dispatch(toggleFilters())}
        size="custom"
        classes="p-2 absolute md:hidden top-1/2 left-2 -translate-y-1/2 disabled:opacity-50"
        aria-label="عرض الفلاتر"
        disabled={isFiltering}
      >
        <FontAwesomeIcon icon={faSliders} />
      </Button>
    </form>
  );
}

export default CampaignSearchFilter;
