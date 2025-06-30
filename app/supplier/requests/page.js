"use client";

import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import Pagination from "@/app/_components/Pagination";
import SupplierRequestsList from "@/app/_components/SupplierRequestsList";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";

export default function Page() {
  const requests = useSelector((state) => state.requests.requests);
  const searchParams = useSearchParams();

  // Get filter parameters
  const minPriceFilter = searchParams.get("minPrice");
  const maxPriceFilter = searchParams.get("maxPrice");
  const statusFilter = searchParams.get("status");
  const searchFilter = searchParams.get("search");
  const sortBy = searchParams.get("sortBy");

  // Filter and sort the requests
  let filteredRequests = [...requests];

  // Filter by status
  if (statusFilter && statusFilter !== "all") {
    filteredRequests = filteredRequests.filter(
      (request) => request.status === statusFilter
    );
  }

  // Filter by price
  if (minPriceFilter) {
    filteredRequests = filteredRequests.filter(
      (request) => request.totalPrice >= Number(minPriceFilter)
    );
  }
  if (maxPriceFilter) {
    filteredRequests = filteredRequests.filter(
      (request) => request.totalPrice <= Number(maxPriceFilter)
    );
  }

  // Filter by search
  if (searchFilter && searchFilter.trim() !== "") {
    const search = searchFilter.trim().toLowerCase();
    filteredRequests = filteredRequests.filter((request) => {
      return (
        request.orderData?.orderCode?.toLowerCase().includes(search) ||
        request.orderData?.kitchenData?.name?.toLowerCase().includes(search) ||
        request.orderItems?.some((item) =>
          item.title?.toLowerCase().includes(search)
        )
      );
    });
  }

  // Sort requests
  if (sortBy) {
    if (sortBy === "date_desc") {
      filteredRequests = filteredRequests.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    } else if (sortBy === "date_asc") {
      filteredRequests = filteredRequests.sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
      );
    } else if (sortBy === "price_desc") {
      filteredRequests = filteredRequests.sort(
        (a, b) => b.totalPrice - a.totalPrice
      );
    } else if (sortBy === "price_asc") {
      filteredRequests = filteredRequests.sort(
        (a, b) => a.totalPrice - b.totalPrice
      );
    }
  }

  // Calculate price range for filters
  const prices = requests.map((r) => r.totalPrice);
  const priceRange = {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };

  const itemsPerPage = 3;
  const currentPage = searchParams.get("page");
  const page = Number(currentPage) || 1;
  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);
  const paginatedRequests = filteredRequests.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className="rtl mb-8 mt-3">
      <h1 className="text-2xl font-bold text-primary-500 mb-6">
        طلبات التوريد
      </h1>

      {/* Filters Header */}
      <FiltersAndSoretrs
        includeSearch={true}
        statuses={[
          { value: "all", label: "جميع الحالات" },
          { value: "pending", label: "قيد الانتظار" },
          { value: "shipped", label: "خارج للتوصيل" },
          { value: "delivered", label: "تم التسليم" },
        ]}
        price={priceRange}
        sorters={[
          { value: "date_desc", label: "الأحدث أولاً" },
          { value: "date_asc", label: "الأقدم أولاً" },
          { value: "price_desc", label: "الأعلى سعراً" },
          { value: "price_asc", label: "الأقل سعراً" },
        ]}
      />

      {/* Supply Requests List */}
      <SupplierRequestsList requests={paginatedRequests} />

      <Pagination
        totalPages={totalPages}
        totalItems={filteredRequests.length}
        itemsPerPage={itemsPerPage}
        className="mt-4"
      />
    </div>
  );
}
