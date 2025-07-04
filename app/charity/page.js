"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import FiltersAndSoretrs from "../_components/FiltersAndSorters";
import IncomingDonationsList from "../_components/IncomingDonationsList";
import Pagination from "../_components/Pagination";

export default function Page() {
  const surplus = useSelector((state) => state.surplus.surplus);

  const searchParams = useSearchParams();

  const searchTerm = searchParams.get("search") || "";
  const sortBy = searchParams.get("sortBy") || "date_desc";
  const category = searchParams.get("category") || "all";

  // Extract unique donor types (roles) for categories
  const categories = useMemo(() => {
    const uniqueRoles = Array.from(
      new Set(surplus.map((item) => item.userData?.role).filter(Boolean))
    );
    const roleLabels = {
      Supplier: "الموردون",
      Kitchen: "مراكز إعاشة",
      // Add more as needed
    };
    return [
      { value: "all", label: "جميع المتبرعين" },
      ...uniqueRoles.map((role) => ({
        value: role,
        label: roleLabels[role] || role,
      })),
    ];
  }, [surplus]);

  const filteredData = useMemo(() => {
    let result = [...surplus];

    // Apply search filter (title, description, user name)
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      result = result.filter(
        (donation) =>
          donation.title?.toLowerCase().includes(searchLower) ||
          donation.description.toLowerCase().includes(searchLower) ||
          donation.userData?.name.toLowerCase().includes(searchLower)
      );
    }

    // Apply category filter (donor type)
    if (category !== "all") {
      result = result.filter(
        (donation) => donation.userData?.role === category
      );
    }

    // Apply sorting
    switch (sortBy) {
      case "date_desc":
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case "date_asc":
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case "rating_desc":
        result.sort(
          (a, b) => (b.userData?.rating || 0) - (a.userData?.rating || 0)
        );
        break;
      case "rating_asc":
        result.sort(
          (a, b) => (a.userData?.rating || 0) - (b.userData?.rating || 0)
        );
        break;
      default:
        break;
    }

    return result;
  }, [searchTerm, sortBy, surplus, category]);

  const sorters = [
    { value: "date_desc", label: "الأحدث أولاً" },
    { value: "date_asc", label: "الأقدم أولاً" },
    // { value: "rating_desc", label: "الأعلى تقييماً" },
    // { value: "rating_asc", label: "الأقل تقييماً" },
  ];
  const itemsPerPage = 3;
  const currentPage = searchParams.get("page");
  const page = Number(currentPage) || 1;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );
  return (
    <div className="p-4">
      {/* Header with filters */}
      <FiltersAndSoretrs
        includeSearch={true}
        categories={categories}
        sorters={sorters}
      />

      {/* Main Content */}
      <div className="flex justify-between items-center my-4">
        <h2 className="text-lg font-bold text-secondary-800">
          قائمة التبرعات المتاحة
        </h2>
        <span className="text-sm text-gray-500">
          إجمالي: {filteredData.length}
        </span>
      </div>

      <IncomingDonationsList donations={paginatedData} />

      <Pagination
        totalPages={totalPages}
        totalItems={filteredData.length}
        itemsPerPage={itemsPerPage}
        className="mt-4"
      />
    </div>
  );
}
