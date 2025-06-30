"use client";

import {
  faDollar,
  faHandHoldingHeart,
  faSackDollar,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";
import { useSelector } from "react-redux";
import KitchenRecentMealsSurplusRequestsTables from "../_components/KitchenRecentMealsSurplusRequestsTables";
import KitchenSalesPurchesesChart from "../_components/KitchenSalesPurchesesChart";
import StatCard from "../_components/StatCard";

export default function Page() {
  const orders = useSelector((state) => state.orders.orders);
  const mealsOrders = useSelector((state) => state.mealsOrder.mealsOrder);
  const meals = useSelector((state) => state.meals.meals);
  const surplus = useSelector((state) => state.surplus.surplus);

  const totalSales = mealsOrders.reduce((acc, cur) => acc + cur.totalPrice, 0);
  const totalPurchases = orders.reduce((acc, cur) => acc + cur.totalPrice, 0);

  const statCards = [
    {
      label: "إجمالي المبيعات",
      value: totalSales,
      valueLabel: "ر.س",
      icon: faDollar,
      color: "#7afa59",
    },
    {
      label: "إجمالي المشتريات",
      value: totalPurchases,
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
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">لوحة التحكم</h1>
      </header>

      <section className="mt-6">
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {statCards.map((card, idx) => (
            <StatCard key={idx} card={card} />
          ))}
        </ul>
      </section>

      <KitchenSalesPurchesesChart />

      <KitchenRecentMealsSurplusRequestsTables />
    </div>
  );
}
