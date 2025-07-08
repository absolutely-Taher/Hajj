"use client";

import { faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useSelector } from "react-redux";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = [
  "var(--color-amber-600)",
  "var(--color-blue-500)",
  "var(--color-yellow-400)",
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

function AdminUsersChart() {
  const system = useSelector((state) => state.system?.system || {});

  const data = [
    { name: "حملة", number: system.allCampaigns || 0 },
    { name: "مورد", number: system.allSuppliers || 0 },
    { name: "مركز إعاشة", number: system.allKitchens || 0 },
    { name: "جمعية خيرية", number: system.allCharities || 0 },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">
          <FontAwesomeIcon icon={faUsers} className="text-green-600 ml-2" />{" "}
          إجمالي عدد المستخدمين
        </h3>
        <span className="">{system.allUsers || 0} مستخدمين</span>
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

export default AdminUsersChart;
