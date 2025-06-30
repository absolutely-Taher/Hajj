"use client";

import {
  faBox,
  faDollar,
  faHandHoldingHeart,
} from "@fortawesome/free-solid-svg-icons";
import { useSelector } from "react-redux";
import StatCard from "../_components/StatCard";
import SupplierRecentProductsSurplusRequestsTables from "../_components/SupplierRecentProductsSurplusRequestsTables";
import SupplierSalesPurchesesChart from "../_components/SupplierSalesPurchesesChart";

export default function Page() {
  const requests = useSelector((state) => state.requests.requests);
  const products = useSelector((state) => state.products.products);
  const surplus = useSelector((state) => state.surplus.surplus);

  const totalSales = requests.reduce((acc, cur) => acc + cur.totalPrice, 0);
  const totalProducts = products.length;

  const statCards = [
    {
      label: "إجمالي المبيعات",
      value: totalSales,
      valueLabel: "ر.س",
      icon: faDollar,
      color: "#7afa59",
    },
    {
      label: "إجمالي المنتجات",
      value: totalProducts,
      valueLabel: "منتج",
      icon: faBox,
      color: "#ea3e69",
    },
    {
      label: "إجمالي الفائض",
      value: surplus.length,
      valueLabel: "منتج",
      icon: faHandHoldingHeart,
      color: "#0ea5e9",
    },
  ];

  return (
    <div className="p-4 space-y-8">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">لوحة التحكم</h1>
      </header>

      <section className="mt-6">
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
          {statCards.map((card, idx) => (
            <StatCard key={idx} card={card} />
          ))}
        </ul>
      </section>

      <SupplierSalesPurchesesChart />

      <SupplierRecentProductsSurplusRequestsTables />
    </div>
  );
}
