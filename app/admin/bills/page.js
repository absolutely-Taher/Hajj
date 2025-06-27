"use client";

import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import OrdersList from "@/app/_components/OrdersList";
import { useSelector } from "react-redux";

// Filter and sort configuration
const filterConfig = {
  // Order type categories
  categories: [
    { value: "all", label: "جميع الطلبات" },
    { value: "meals", label: "طلبات الوجبات" },
    { value: "products", label: "طلبات المنتجات" },
    { value: "surplus", label: "طلبات الفائض" },
  ],

  // Order statuses
  statuses: [
    { value: "all", label: "جميع الحالات" },
    { value: "pending", label: "قيد الانتظار" },
    { value: "shipped", label: "تم الشحن" },
    { value: "delivered", label: "تم التوصيل" },
    { value: "cancelled", label: "ملغي" },
  ],

  // Price range (based on the data, most orders are between 100-5000 SAR)
  price: { min: 0, max: 10000 },

  // Sorting options
  sorters: [
    { value: "newest", label: "الأحدث أولاً" },
    { value: "oldest", label: "الأقدم أولاً" },
    { value: "price_high", label: "السعر: من الأعلى للأقل" },
    { value: "price_low", label: "السعر: من الأقل للأعلى" },
    { value: "status", label: "حسب الحالة" },
    { value: "type", label: "حسب النوع" },
  ],
};

export default function Page() {
  const reduxOrders = useSelector((state) => state.orders.orders);

  // Use hardcoded data as primary source, Redux as fallback
  const ordersData =
    reduxOrders && Object.keys(reduxOrders).length > 0 ? reduxOrders : orders;

  return (
    <div className="mt-3">
      <FiltersAndSoretrs
        includeSearch={true}
        categories={filterConfig.categories}
        statuses={filterConfig.statuses}
        price={filterConfig.price}
        sorters={filterConfig.sorters}
      />

      <OrdersList orders={ordersData} />
    </div>
  );
}
