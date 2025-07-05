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
import dynamic from "next/dynamic";
import { useSelector } from "react-redux";
import AdminOrdersChart from "../_components/AdminOrdersChart";
import AdminRecentUsersRequestsTable from "../_components/AdminRecentUsersRequestsTable";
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
    // {
    //   label: "إجمالي المستخدمين",
    //   value: totalUsers,
    //   icon: faUsers,
    //   color: "#2563eb",
    //   growth: userGrowth,
    //   trend: "up",
    // },
    // {
    //   label: "إجمالي الحملات",
    //   value: totalCampaigns,
    //   icon: faBuilding,
    //   color: "#f59e42",
    //   growth: 5.2,
    //   trend: "up",
    // },
    // {
    //   label: "إجمالي المطابخ",
    //   value: totalKitchens,
    //   icon: faUtensils,
    //   color: "#10b981",
    //   growth: 3.8,
    //   trend: "up",
    // },
    // {
    //   label: "إجمالي الموردين",
    //   value: totalSuppliers,
    //   icon: faStore,
    //   color: "#f43f5e",
    //   growth: 7.1,
    //   trend: "up",
    // },
    // {
    //   label: "إجمالي الجمعيات",
    //   value: totalCharities,
    //   icon: faHandHoldingHeart,
    //   color: "#a21caf",
    //   growth: 2.4,
    //   trend: "up",
    // },
    // {
    //   label: "إجمالي الطلبات",
    //   value: totalOrders,
    //   icon: faShoppingCart,
    //   color: "#6366f1",
    //   growth: orderGrowth,
    //   trend: "up",
    // },
    // {
    //   label: "طلبات المنتجات",
    //   value: totalProductOrders,
    //   icon: faBox,
    //   color: "#fbbf24",
    //   growth: 4.6,
    //   trend: "up",
    // },
    // {
    //   label: "طلبات الوجبات",
    //   value: totalMealOrders,
    //   icon: faUtensils,
    //   color: "#34d399",
    //   growth: 6.9,
    //   trend: "up",
    // },
    // {
    //   label: "طلبات الفائض",
    //   value: totalSurplusOrders,
    //   icon: faCoins,
    //   color: "#f87171",
    //   growth: 1.2,
    //   trend: "down",
    // },
    {
      label: "إجمالي الوجبات",
      value: system?.allMeals || 0,
      icon: faUtensils,
      color: "#0ea5e9",
    },
    {
      label: "إجمالي المنتجات",
      value: system?.allProducts || 0,
      icon: faBox,
      color: "#f59e42",
    },
    {
      label: "الرصيد الحالي",
      value: system?.currentBalance || 0,
      icon: faDollar,
      color: "#22d3ee",
    },
    {
      label: "إجمالي الأرباح",
      value: system?.totalProfit || 0,
      icon: faChartLine,
      color: "#a3e635",
    },
    {
      label: "إجمالي المبيعات",
      value: system?.totalSales || 0,
      icon: faChartLine,
      color: "#f472b6",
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
              ? format(new Date(system.updatedAt), "MMM dd, yyyy | aa hh:mm")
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
      <AdminRecentUsersRequestsTable />
    </div>
  );
}
