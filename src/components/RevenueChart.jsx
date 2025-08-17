import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", thisYear: 4000, prevYear: 3000 },
  { name: "Feb", thisYear: 5200, prevYear: 3500 },
  { name: "Mar", thisYear: 6100, prevYear: 4200 },
  { name: "Apr", thisYear: 7000, prevYear: 4500 },
  { name: "May", thisYear: 8200, prevYear: 5100 },
  { name: "Jun", thisYear: 9100, prevYear: 5600 },
];

export default function RevenueChart() {
  return (
    <div className="bg-[#F3F4F6] dark:bg-[#1F2937] p-4 rounded-lg border border-gray-200 dark:border-gray-700">
      <h3 className="text-gray-800 dark:text-gray-100 mb-4 font-semibold">
        Revenue Comparison
      </h3>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 16, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d1d5db" />
            <XAxis dataKey="name" stroke="#374151" tick={{ fontSize: 12 }} />
            <YAxis stroke="#374151" tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                borderRadius: "0.5rem",
                border: "1px solid #e5e7eb",
              }}
              labelStyle={{ color: "#374151" }}
              itemStyle={{ color: "#111827" }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="thisYear"
              stroke="#6366f1"
              strokeWidth={3}
              dot={{ r: 5 }}
              activeDot={{ r: 8 }}
            />
            <Line
              type="monotone"
              dataKey="prevYear"
              stroke="#06b6d4"
              strokeWidth={3}
              dot={{ r: 5 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
