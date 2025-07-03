"use client";

import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import KitchenOrdersList from "@/app/_components/KitchenOrdersList";
import Pagination from "@/app/_components/Pagination";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";

export default function Page() {
  const productsOrder = useSelector(
    (state) => state.productsOrder.productsOrder
  );

  const searchParams = useSearchParams();

  const minPriceFilter = searchParams.get("minPrice");
  const maxPriceFilter = searchParams.get("maxPrice");
  const statusFilter = searchParams.get("status");
  const searchFilter = searchParams.get("search");
  const sortBy = searchParams.get("sortBy");

  // --- Filtering ---
  let filteredOrders = [...productsOrder];

  if (statusFilter && statusFilter !== "all") {
    filteredOrders = filteredOrders.filter(
      (order) => order.timeline && order.timeline[0]?.status === statusFilter
    );
  }

  if (minPriceFilter) {
    filteredOrders = filteredOrders.filter(
      (order) => order.totalPrice >= Number(minPriceFilter)
    );
  }
  if (maxPriceFilter) {
    filteredOrders = filteredOrders.filter(
      (order) => order.totalPrice <= Number(maxPriceFilter)
    );
  }

  if (searchFilter && searchFilter.trim() !== "") {
    const search = searchFilter.trim().toLowerCase();
    filteredOrders = filteredOrders.filter((order) => {
      return (
        order.orderCode.toLowerCase().includes(search) ||
        order.shippingAddressData?.first_name?.toLowerCase().includes(search) ||
        order.shippingAddressData?.last_name?.toLowerCase().includes(search)
      );
    });
  }

  // --- Sorting ---
  if (sortBy) {
    if (sortBy === "date_desc") {
      filteredOrders = filteredOrders.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    } else if (sortBy === "date_asc") {
      filteredOrders = filteredOrders.sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
      );
    } else if (sortBy === "price_desc") {
      filteredOrders = filteredOrders.sort(
        (a, b) => b.totalPrice - a.totalPrice
      );
    } else if (sortBy === "price_asc") {
      filteredOrders = filteredOrders.sort(
        (a, b) => a.totalPrice - b.totalPrice
      );
    }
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
    <div className="p-4">
      <FiltersAndSoretrs
        includeSearch={true}
        sorters={[
          { value: "date_desc", label: "الأحدث أولاً" },
          { value: "date_asc", label: "الأقدم أولاً" },
          { value: "price_desc", label: "الأعلى سعراً" },
          { value: "price_asc", label: "الأقل سعراً" },
        ]}
        price={{
          min: Math.min(...productsOrder.map((o) => o.totalPrice)),
          max: Math.max(...productsOrder.map((o) => o.totalPrice)),
        }}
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

      {paginatedOrders.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center shadow-sm">
          <p className="text-lg text-secondary-800">لا توجد طلبات حتى الآن</p>
          <p className="text-sm text-gray-500 mt-2">
            سيتم عرض الطلبات هنا عند توفرها
          </p>
        </div>
      ) : (
        <KitchenOrdersList orders={paginatedOrders} />
      )}

      <Pagination
        totalPages={totalPages}
        totalItems={filteredOrders.length}
        itemsPerPage={itemsPerPage}
        className="mt-4"
      />
    </div>
  );
}
