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

function CampaignSearchFilter({ openFilter, setOpenFilter }) {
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
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex items-center bg-white rounded-lg shadow-sm p-2 mb-6 relative"
    >
      <Button classes="ml-2" onClick={() => setSearchFitler(searchTerm)}>
        <FontAwesomeIcon icon={faSearch} />
        بحث
      </Button>

      {searchTerm && (
        <button
          onClick={() => {
            setSearchTerm("");
            setSearchFitler(null);
          }}
          className="w-6 h-6 flex justify-center items-center text-sm bg-white rounded-full hover:bg-gray-200 ml-2"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      )}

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
        className="flex-1 pl-4 py-2 outline-none"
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
    </form>
  );
}

export default CampaignSearchFilter;
