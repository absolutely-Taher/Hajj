"use client";

import { faSearch, faSliders } from "@fortawesome/free-solid-svg-icons";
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

export default CampaignSearchFilter;
