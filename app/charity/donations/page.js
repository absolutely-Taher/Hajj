"use client";

import DonationsOrderList from "@/app/_components/DonationsOrderList";
import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import Pagination from "@/app/_components/Pagination";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";

export default function Page() {
  const surplusOrders = useSelector((state) => state.orders.orders);

  const searchParams = useSearchParams();

  // Get filter parameters
  const searchFilter = searchParams.get("search");
  const statusFilter = searchParams.get("status");
  const sortBy = searchParams.get("sortBy");

  // Filter and sort the orders
  let filteredOrders = [...surplusOrders];

  // Filter by search
  if (searchFilter && searchFilter.trim() !== "") {
    const search = searchFilter.trim().toLowerCase();
    filteredOrders = filteredOrders.filter((order) => {
      return (
        order.orderCode?.toLowerCase().includes(search) ||
        order.description?.toLowerCase().includes(search) ||
        order.userData?.name?.toLowerCase().includes(search)
      );
    });
  }

  // Filter by status
  if (statusFilter && statusFilter !== "all") {
    filteredOrders = filteredOrders.filter(
      (order) => order.status === statusFilter
    );
  }

  // Sort orders
  if (sortBy) {
    if (sortBy === "date-desc") {
      filteredOrders = filteredOrders.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    } else if (sortBy === "date-asc") {
      filteredOrders = filteredOrders.sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
      );
    } else if (sortBy === "rating-desc") {
      filteredOrders = filteredOrders.sort(
        (a, b) => (b.userData?.rating || 0) - (a.userData?.rating || 0)
      );
    } else if (sortBy === "rating-asc") {
      filteredOrders = filteredOrders.sort(
        (a, b) => (a.userData?.rating || 0) - (b.userData?.rating || 0)
      );
    }
  }

  // Status badge colors and text

  const sorters = [
    { value: "date-desc", label: "الأحدث أولاً" },
    { value: "date-asc", label: "الأقدم أولاً" },
    { value: "rating-desc", label: "الأعلى تقييماً" },
    { value: "rating-asc", label: "الأقل تقييماً" },
  ];

  const itemsPerPage = 3;
  const currentPage = searchParams.get("page");
  const page = Number(currentPage) || 1;
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = filteredOrders.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className="rtl mb-8 mt-3">
      <h1 className="text-2xl font-bold text-primary-500 mb-6">
        طلبات التبرعات
      </h1>

      {/* Filters Header */}
      <FiltersAndSoretrs
        includeSearch={true}
        statuses={[
          { value: "pending", label: "قيد الانتظار" },
          { value: "approved", label: "تمت الموافقة" },
          { value: "rejected", label: "تم الرفض" },
        ]}
        sorters={sorters}
      />

      {/* Orders List */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-secondary-800">
            قائمة طلبات التبرعات
          </h2>
          <span className="text-sm text-gray-500">
            إجمالي: {filteredOrders.length}{" "}
            {filteredOrders.length === 1 ? "طلب" : "طلبات"}
          </span>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center shadow-sm">
            <p className="text-lg text-secondary-800">
              لا توجد طلبات تطابق معايير البحث
            </p>
            <p className="text-sm text-gray-500 mt-2">
              يرجى تغيير معايير البحث أو الفلترة وإعادة المحاولة
            </p>
          </div>
        ) : (
          <>
            <DonationsOrderList orders={paginatedOrders} />
            <Pagination
              totalPages={totalPages}
              totalItems={filteredOrders.length}
              itemsPerPage={itemsPerPage}
              className="mt-4"
            />
          </>
        )}
      </div>
    </div>
  );
}
