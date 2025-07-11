"use client";

import {
  faBox,
  faChartLine,
  faClock,
  faDollar,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import dynamic from "next/dynamic";
import { useSelector } from "react-redux";
import AdminOrdersChart from "../_components/AdminOrdersChart";
import AdminRecentRequestsTable from "../_components/AdminRecentRequestsTable";
import AdminUsersChart from "../_components/AdminUsersChart";
import StatCard from "../_components/StatCard";
// import AdminSalesChart from "../_components/AdminSalesChart";
const AdminSalesChart = dynamic(
  () => import("../_components/AdminSalesChart"),
  {
    loading: () => (
      <section className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between gap-4 mb-4 items-center">
          <h3 className="text-lg font-semibold">مبيعات الطلبات والأرباح</h3>
        </div>
        <div className="h-[300px] flex items-center justify-center">
          <div className="text-gray-500">جاري التحميل...</div>
        </div>
      </section>
    ),
    ssr: false, // Disable SSR for this component to prevent hydration issues
  }
);

export default function Page() {
  const system = useSelector((state) => state.system.system);

  const statCards = [
    {
      label: "إجمالي الوجبات",
      value: system?.allMeals || 0,
      valueLabel: "وجبة",
      icon: faUtensils,
      color: "var(--color-yellow-500)",
    },
    {
      label: "إجمالي المنتجات",
      value: system?.allProducts || 0,
      valueLabel: "منتج",
      icon: faBox,
      color: "var(--color-blue-600)",
    },
    {
      label: "الرصيد الحالي",
      value: system?.currentBalance?.toFixed(2) || 0,
      valueLabel: "ر.س",
      icon: faDollar,
      color: "var(--color-green-700)",
    },
    {
      label: "إجمالي الأرباح",
      value: system?.totalProfit?.toFixed(2) || 0,
      valueLabel: "ر.س",
      icon: faChartLine,
      color: "var(--color-green-400)",
    },
    {
      label: "إجمالي المبيعات",
      value: system?.totalSales?.toFixed(2) || 0,
      valueLabel: "ر.س",
      icon: faChartLine,
      color: "var(--color-red-600)",
    },
  ];

  return (
    <div className="p-4 space-y-8">
      <header className="flex justify-end items-center">
        {/* <h1 className="text-2xl font-bold">لوحة التحكم</h1> */}

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <FontAwesomeIcon icon={faClock} className="text-gray-400" />
          <span>
            آخر تحديث:{" "}
            {system?.updatedAt
              ? format(
                  new Date(system.updatedAt) || new Date(),
                  "dd MMM, yyyy | aa hh:mm",
                  {
                    locale: ar,
                  }
                )
              : "غير متوفر"}
          </span>
        </div>
      </header>

      {/* Stat Cards */}
      <section className="mt-6">
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {statCards.map((card, idx) => (
            <StatCard key={idx} card={card} />
          ))}
        </ul>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Charts Section */}
        <AdminUsersChart />

        {/* Charts Section */}
        <AdminOrdersChart />
      </section>

      {/* Order Trends Area Chart */}
      <AdminSalesChart />

      {/* Recent User Requests Table */}
      <AdminRecentRequestsTable />
    </div>
  );
}
