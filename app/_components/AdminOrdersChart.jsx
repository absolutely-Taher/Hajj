"use client";

import { faBox } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useSelector } from "react-redux";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = [
  "var(--color-blue-600)",
  "var(--color-yellow-500)",
  "var(--color-green-500)",
];
const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
  index,
}) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

function AdminOrdersChart() {
  const system = useSelector((state) => state.system?.system || {});

  const data = [
    { name: "طلبات المنتجات", number: system.allProductOrders || 0 },
    { name: "طلبات الوجبات", number: system.allMealOrders || 0 },
    { name: "طلبات الفائض", number: system.allSurplusOrders || 0 },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">
          <FontAwesomeIcon icon={faBox} className="text-green-600 ml-2" />{" "}
          إجمالي الطلبات
        </h3>
        <span className="">{system.allOrders || 0} طلبات</span>
      </div>

      <ResponsiveContainer width="100%" maxHeight={300}>
        <PieChart width={400} height={400}>
          <Tooltip />
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderCustomizedLabel}
            outerRadius={150}
            fill="#8884d8"
            dataKey="number"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AdminOrdersChart;
