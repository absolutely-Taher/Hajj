"use client";

import {
  differenceInDays,
  eachDayOfInterval,
  format,
  isSameDay,
  subDays,
} from "date-fns";
import { ar } from "date-fns/locale";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Select from "react-select";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function KitchenSalesPurchesesChart() {
  const [numDays, setNumDays] = useState({ value: 7, label: "خلال أسبوع" });
  const [data, setData] = useState([]);
  const [isClient, setIsClient] = useState(false);

  const productsOrder = useSelector(
    (state) => state.productsOrder?.productsOrder || []
  );
  const mealsOrders = useSelector(
    (state) => state.mealsOrder?.mealsOrder || []
  );

  // Ensure we're on the client side
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Calculate chart data when dependencies change
  useEffect(() => {
    if (!isClient) return;

    const allDates = eachDayOfInterval({
      start: subDays(
        new Date(),
        numDays.value === "all"
          ? differenceInDays(new Date(), new Date("2025-05-05"))
          : numDays.value - 1
      ),
      end: new Date(),
    });

    const chartData = allDates.map((date) => {
      return {
        label: format(date, "dd MMM, yyyy", { locale: ar }),
        sales: mealsOrders
          .filter((order) => isSameDay(new Date(order.createdAt), date))
          .reduce((acc, cur) => acc + (cur.totalPrice || 0), 0),
        purcheses: productsOrder
          .filter((order) => isSameDay(new Date(order.createdAt), date))
          .reduce((acc, cur) => acc + (cur.totalPrice || 0), 0),
      };
    });

    setData(chartData);
  }, [isClient, numDays, mealsOrders, productsOrder]);

  // Don't render until client-side
  if (!isClient) {
    return (
      <section className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between gap-4 mb-4 items-center">
          <h3 className="text-lg font-semibold">المبيعات والمشتريات</h3>
        </div>
        <div className="h-[300px] flex items-center justify-center">
          <div className="text-gray-500">جاري التحميل...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between gap-4 mb-4 items-center">
        <h3 className="text-lg font-semibold flex gap-2 flex-wrap items-end">
          <span>المبيعات والمشتريات</span>
          {/* <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs">
            {profitPercentage}%
          </span> */}
        </h3>

        <Select
          options={[
            { value: "all", label: "كل الوقت" },
            { value: 7, label: "خلال أسبوع" },
            { value: 30, label: "خلال شهر" },
            { value: 365, label: "خلال سنة" },
          ]}
          value={numDays}
          onChange={(option) => setNumDays(option)}
          classNamePrefix="react-select"
          styles={{
            control: (base, state) => ({
              ...base,
              borderColor: "#d1d5db",
              boxShadow: state.isFocused ? "0 0 0 2px #2563eb" : undefined,
              borderRadius: "0.5rem",
              minHeight: "48px",
              minWidth: "150px",
              fontSize: "1rem",
              direction: "rtl",
            }),
          }}
        />
      </div>

      <ResponsiveContainer width="100%" minHeight={300} className="ltr">
        <LineChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 20,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" tick={{ fontSize: 12 }} />
          <YAxis
            // style={{ direction: "rtl" }}
            unit="SAR"
            tick={{ fontSize: 12 }}
            width="auto"
            // label={{ value: 'UV', position: 'insideLeft', angle: -90 }}
          />
          <Tooltip
            formatter={(value, name) => [
              `${Number(value).toLocaleString()} ر.س`,
              name,
            ]}
            labelFormatter={(label) => `التاريخ: ${label}`}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#82ca9d"
            strokeWidth={3}
            activeDot={{ r: 8 }}
            name="المبيعات"
          />
          <Line
            type="monotone"
            dataKey="purcheses"
            stroke="#fa3419"
            strokeWidth={3}
            activeDot={{ r: 8 }}
            name="المشتريات"
          />
        </LineChart>
      </ResponsiveContainer>
    </section>
  );
}

export default KitchenSalesPurchesesChart;
