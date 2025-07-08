"use client";

import {
  faBox,
  faDollar,
  faHandHoldingHeart,
} from "@fortawesome/free-solid-svg-icons";
import { useSelector } from "react-redux";
import StatCard from "../_components/StatCard";
import SupplierActivitiesTables from "../_components/SupplierActivitiesTables";
import SupplierSalesPurchesesChart from "../_components/SupplierSalesPurchesesChart";

export default function Page() {
  const requests = useSelector((state) => state.requests?.requests || []);
  const products = useSelector((state) => state.products?.products || []);
  const surplus = useSelector((state) => state.surplus?.surplus || []);
  const supplier = useSelector((state) => state.auth?.user || {});

  const totalSales = requests.reduce(
    (acc, cur) => acc + (cur.totalPrice || 0),
    0
  );
  const totalProducts = products.length;

  const statCards = [
    {
      label: "إجمالي المبيعات",
      value: totalSales?.toFixed(2),
      valueLabel: "ر.س",
      icon: faDollar,
      color: "var(--color-green-700)",
    },
    {
      label: "القيمة المستحقة",
      value: supplier?.currentBalance?.toFixed(2),
      valueLabel: "ر.س",
      icon: faDollar,
      color: "var(--color-green-400)",
    },
    {
      label: "إجمالي المنتجات",
      value: totalProducts,
      valueLabel: "منتج",
      icon: faBox,
      color: "var(--color-blue-500)",
    },
    {
      label: "إجمالي الفائض",
      value: surplus.length,
      valueLabel: "فائض",
      icon: faHandHoldingHeart,
      color: "var(--color-pink-800)",
    },
  ];

  return (
    <div className="p-4 space-y-8">
      {/* <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">لوحة التحكم</h1>
      </header> */}

      <section className="mt-6">
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((card, idx) => (
            <StatCard key={idx} card={card} />
          ))}
        </ul>
      </section>

      <SupplierSalesPurchesesChart />

      <SupplierActivitiesTables />
    </div>
  );
}
