"use client";

import {
  faDollar,
  faHandHoldingHeart,
  faSackDollar,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";
import { useSelector } from "react-redux";
import KitchenActivityTables from "../_components/KitchenActivityTables";
import KitchenSalesPurchesesChart from "../_components/KitchenSalesPurchesesChart";
import StatCard from "../_components/StatCard";

export default function Page() {
  const productsOrder = useSelector(
    (state) => state.productsOrder?.productsOrder || []
  );
  const mealsOrders = useSelector(
    (state) => state.mealsOrder?.mealsOrder || []
  );
  const meals = useSelector((state) => state.meals?.meals || []);
  const surplus = useSelector((state) => state.surplus?.surplus || []);
  const kitchen = useSelector((state) => state.auth?.user || {});

  const totalSales = mealsOrders.reduce(
    (acc, cur) => acc + (cur.totalPrice || 0),
    0
  );
  const totalPurchases = productsOrder.reduce(
    (acc, cur) => acc + (cur.totalPrice || 0),
    0
  );

  const statCards = [
    {
      label: "إجمالي المبيعات",
      value: totalSales?.toFixed(2),
      valueLabel: "ر.س",
      icon: faDollar,
      color: "var(--color-green-800)",
    },
    {
      label: "القيمة المستحقة",
      value: kitchen?.currentBalance?.toFixed(2),
      valueLabel: "ر.س",
      icon: faDollar,
      color: "var(--color-green-400)",
    },
    {
      label: "إجمالي المشتريات",
      value: totalPurchases?.toFixed(2),
      valueLabel: "ر.س",
      icon: faSackDollar,
      color: "#fa3419",
    },
    {
      label: "إجمالي الوجبات",
      value: meals.length,
      valueLabel: "وجبة",
      icon: faUtensils,
      color: "#fa34a9",
    },
    {
      label: "إجمالي الفائض",
      value: surplus.length,
      valueLabel: "وجبة",
      icon: faHandHoldingHeart,
      color: "#0ea5e9",
    },
  ];

  return (
    <div className="p-4 space-y-8">
      {/* <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">لوحة التحكم</h1>
      </header> */}

      <section className="mt-6">
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {statCards.map((card, idx) => (
            <StatCard key={idx} card={card} />
          ))}
        </ul>
      </section>

      <KitchenSalesPurchesesChart />

      <KitchenActivityTables />
    </div>
  );
}
