"use client";

import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import OrderListItem from "@/app/_components/OrderListItem";
import Pagination from "@/app/_components/Pagination";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { useSelector } from "react-redux";

export default function Page() {
  const orders = useSelector((state) => state.orders.orders);

  const ORDERS_PER_PAGE = 5;

  const searchParams = useSearchParams();

  const minPriceFilter = searchParams.get("minPrice");
  const maxPriceFilter = searchParams.get("maxPrice");
  const statusFilter = searchParams.get("status");
  const searchFilter = searchParams.get("search");
  const sortBy = searchParams.get("sortBy");

  const page = searchParams.get("page");
  const currentPage = Number(page) || 1;

  // Memoize filtered and sorted orders for performance
  const filteredOrders = useMemo(() => {
    let result = [...orders];

    // Status filtering
    if (statusFilter && statusFilter !== "all") {
      result = result.filter(
        (order) =>
          order.timeline &&
          order.timeline[order.timeline.length - 1]?.status === statusFilter
      );
    }

    // Price range filtering
    if (minPriceFilter) {
      result = result.filter(
        (order) => order.totalPrice >= Number(minPriceFilter)
      );
    }
    if (maxPriceFilter) {
      result = result.filter(
        (order) => order.totalPrice <= Number(maxPriceFilter)
      );
    }

    // Search filtering
    if (searchFilter && searchFilter.trim() !== "") {
      const search = searchFilter.trim().toLowerCase();
      result = result.filter((order) => {
        return (
          order.orderCode.toLowerCase().includes(search) ||
          order.shippingAddressData?.first_name
            ?.toLowerCase()
            .includes(search) ||
          order.shippingAddressData?.last_name?.toLowerCase().includes(search)
        );
      });
    }

    // Sorting
    if (sortBy) {
      if (sortBy === "date_desc") {
        result = result.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
      } else if (sortBy === "date_asc") {
        result = result.sort(
          (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
        );
      } else if (sortBy === "price_desc") {
        result = result.sort((a, b) => b.totalPrice - a.totalPrice);
      } else if (sortBy === "price_asc") {
        result = result.sort((a, b) => a.totalPrice - b.totalPrice);
      }
    }

    return result;
  }, [
    orders,
    minPriceFilter,
    maxPriceFilter,
    statusFilter,
    searchFilter,
    sortBy,
  ]);

  // Memoize price range for filters
  const priceRange = useMemo(() => {
    if (orders.length === 0) return { min: 0, max: 100 };

    const prices = orders.map((order) => order.totalPrice);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
    };
  }, [orders]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredOrders.length / ORDERS_PER_PAGE);
  const startIndex = (currentPage - 1) * ORDERS_PER_PAGE;
  const endIndex = startIndex + ORDERS_PER_PAGE;
  const currentOrders = filteredOrders.slice(startIndex, endIndex);

  // if (isLoading) {
  //   return (
  //     <div className="mb-8 mt-3">
  //       <div className="flex justify-between items-center mb-4">
  //         <h2 className="text-lg font-bold text-secondary-800">
  //           قائمة الطلبات
  //         </h2>
  //       </div>

  //       <div className="space-y-4">
  //         {[1, 2, 3].map((i) => (
  //           <div
  //             key={i}
  //             className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 animate-pulse"
  //           >
  //             <div className="flex justify-between items-start mb-3">
  //               <div className="h-6 bg-gray-200 rounded w-1/3"></div>
  //               <div className="h-6 bg-gray-200 rounded w-1/4"></div>
  //             </div>
  //             <div className="space-y-2">
  //               <div className="h-4 bg-gray-200 rounded w-1/2"></div>
  //               <div className="h-4 bg-gray-200 rounded w-2/3"></div>
  //               <div className="h-4 bg-gray-200 rounded w-1/3"></div>
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </div>
  //   );
  // }

  // if (error) {
  //   return (
  //     <div className="mb-8 mt-3">
  //       <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
  //         <div className="text-red-600 text-lg font-semibold mb-2">
  //           حدث خطأ في تحميل الطلبات
  //         </div>
  //         <p className="text-red-500 text-sm mb-4">
  //           يرجى المحاولة مرة أخرى أو التواصل مع الدعم الفني
  //         </p>
  //         <button
  //           onClick={() => window.location.reload()}
  //           className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
  //         >
  //           إعادة المحاولة
  //         </button>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div className="mb-8 mt-3">
      <FiltersAndSoretrs
        includeSearch={true}
        sorters={[
          { value: "date_desc", label: "الأحدث أولاً" },
          { value: "date_asc", label: "الأقدم أولاً" },
          { value: "price_desc", label: "الأعلى سعراً" },
          { value: "price_asc", label: "الأقل سعراً" },
        ]}
        price={priceRange}
        statuses={[
          { value: "all", label: "جميع الحالات" },
          { value: "pending", label: "قيد الانتظار" },
          { value: "shipped", label: "تم الشحن" },
          { value: "delivered", label: "تم التوصيل" },
        ]}
      />

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-secondary-800">قائمة الطلبات</h2>
        <span className="text-sm text-gray-500">
          إجمالي: {filteredOrders.length}{" "}
          {filteredOrders.length === 1 ? "طلب" : "طلبات"}
        </span>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center shadow-sm">
          <div className="text-gray-400 mb-4">
            <svg
              className="mx-auto h-12 w-12"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          </div>
          <p className="text-lg text-secondary-800 mb-2">
            {searchFilter ||
            statusFilter !== "all" ||
            minPriceFilter ||
            maxPriceFilter
              ? "لا توجد طلبات تطابق معايير البحث"
              : "لا توجد طلبات حتى الآن"}
          </p>
          <p className="text-sm text-gray-500">
            {searchFilter ||
            statusFilter !== "all" ||
            minPriceFilter ||
            maxPriceFilter
              ? "جرّب تغيير معايير البحث أو الفلاتر"
              : "سيتم عرض الطلبات هنا عند توفرها"}
          </p>
        </div>
      ) : (
        <ul className="space-y-4">
          {currentOrders.map((order) => (
            <OrderListItem key={order.id} order={order} />
          ))}

          <Pagination
            totalPages={totalPages}
            itemsPerPage={ORDERS_PER_PAGE}
            totalItems={filteredOrders.length}
            showItemsCount={false}
          />
        </ul>
      )}
    </div>
  );
}
