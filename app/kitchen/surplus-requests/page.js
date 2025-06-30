"use client";

import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import Pagination from "@/app/_components/Pagination";
import KitchenSurplusRequestsList from "@/app/_components/SurplusRequestsList";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";

export default function Page() {
  const surplusRequests = useSelector(
    (state) => state.surplusRequests.surplusRequests
  );

  const searchParams = useSearchParams();

  // Get filter parameters from URL
  const searchFilter = searchParams.get("search");
  const sortBy = searchParams.get("sortBy");
  const statusFilter = searchParams.get("status");

  // Filter and sort the orders
  let filteredOrders = surplusRequests.filter((order) => {
    // Apply search filter
    if (searchFilter) {
      const searchLower = searchFilter.toLowerCase();
      return (
        order.orderCode.toLowerCase().includes(searchLower) ||
        (order.title && order.title.toLowerCase().includes(searchLower)) ||
        (order.description &&
          order.description.toLowerCase().includes(searchLower)) ||
        (order.userData?.name &&
          order.userData.name.toLowerCase().includes(searchLower)) ||
        (order.charityData?.name &&
          order.charityData.name.toLowerCase().includes(searchLower))
      );
    }
    return true;
  });

  // Apply status filter
  if (statusFilter && statusFilter !== "all") {
    filteredOrders = filteredOrders.filter((order) => {
      const latestStatus = order.timeline[order.timeline.length - 1].status;
      return latestStatus === statusFilter;
    });
  }

  // Apply sorting
  if (sortBy) {
    let [field, direction] = sortBy.split("-");
    filteredOrders.sort((a, b) => {
      let valueA, valueB;

      switch (field) {
        case "date":
          valueA = new Date(a.createdAt);
          valueB = new Date(b.createdAt);
          break;
        case "code":
          valueA = a.orderCode;
          valueB = b.orderCode;
          break;
        case "rating":
          valueA = a.userData?.rating || 0;
          valueB = b.userData?.rating || 0;
          break;
        default:
          return 0;
      }

      return direction === "asc"
        ? valueA > valueB
          ? 1
          : -1
        : valueA < valueB
        ? 1
        : -1;
    });
  }

  const itemsPerPage = 10;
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
        sorters={[
          { value: "date-desc", label: "التاريخ (الأحدث)" },
          { value: "date-asc", label: "التاريخ (الأقدم)" },
          { value: "code-asc", label: "رقم الطلب (تصاعدي)" },
          { value: "code-desc", label: "رقم الطلب (تنازلي)" },
          { value: "rating-desc", label: "التقييم (الأعلى)" },
          { value: "rating-asc", label: "التقييم (الأقل)" },
        ]}
        statuses={[
          { value: "all", label: "جميع الحالات" },
          { value: "pending", label: "قيد الانتظار" },
          { value: "approved", label: "تمت الموافقة" },
          { value: "rejected", label: "تم الرفض" },
        ]}
      />

      <Pagination
        totalPages={totalPages}
        totalItems={filteredOrders.length}
        itemsPerPage={itemsPerPage}
        className="mb-4"
      />

      {/* Surplus Requests List */}
      <KitchenSurplusRequestsList requests={paginatedOrders} />

      <Pagination
        totalPages={totalPages}
        totalItems={filteredOrders.length}
        itemsPerPage={itemsPerPage}
        className="mt-4"
      />
    </div>
  );
}
