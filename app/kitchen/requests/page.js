"use client";

import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import KitchenRequestsList from "@/app/_components/KitchenRequestsList";
import Pagination from "@/app/_components/Pagination";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";

export default function Page() {
  const mealOrders = useSelector((state) => state.mealsOrder.mealsOrder);

  const searchParams = useSearchParams();

  // Get filter parameters from URL
  const searchFilter = searchParams.get("search");
  const sortBy = searchParams.get("sortBy");
  const statusFilter = searchParams.get("status");

  // Filter and sort the orders
  let filteredOrders = mealOrders.filter((order) => {
    // Apply search filter
    if (searchFilter) {
      const searchLower = searchFilter.toLowerCase();
      return (
        order.orderCode.toLowerCase().includes(searchLower) ||
        order.orderItems.some((item) =>
          item.title.toLowerCase().includes(searchLower)
        ) ||
        order.campaignData.name.toLowerCase().includes(searchLower)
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
        case "price":
          valueA = a.totalPrice;
          valueB = b.totalPrice;
          break;
        case "code":
          valueA = a.orderCode;
          valueB = b.orderCode;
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
        طلبات الوجبات
      </h1>

      {/* Filters Header */}
      <FiltersAndSoretrs
        includeSearch={true}
        sorters={[
          { value: "date-desc", label: "التاريخ (الأحدث)" },
          { value: "date-asc", label: "التاريخ (الأقدم)" },
          { value: "price-desc", label: "السعر (من الأعلى)" },
          { value: "price-asc", label: "السعر (من الأقل)" },
          { value: "code-asc", label: "رقم الطلب (تصاعدي)" },
          { value: "code-desc", label: "رقم الطلب (تنازلي)" },
        ]}
        statuses={[
          { value: "all", label: "جميع الحالات" },
          { value: "pending", label: "قيد الانتظار" },
          { value: "shipped", label: "تم الشحن" },
          { value: "delivered", label: "تم التوصيل" },
        ]}
      />

      {/* Meal Requests List */}
      <KitchenRequestsList requests={paginatedOrders} />

      <Pagination
        totalPages={totalPages}
        totalItems={filteredOrders.length}
        itemsPerPage={itemsPerPage}
        className="mt-4"
      />
    </div>
  );
}
