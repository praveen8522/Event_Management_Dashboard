import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { month: "Jan", duration: 75 },
  { month: "Feb", duration: 82 },
  { month: "Mar", duration: 63 },
  { month: "Apr", duration: 90 },
  { month: "May", duration: 77 },
  { month: "Jun", duration: 80 },
];

export default function AvgEventDurationChart() {
  return (
    <div className="bg-[#F3F4F6] dark:bg-[#1F2937] p-4 rounded-lg border border-gray-200 dark:border-gray-700">
      <h3 className="text-gray-800 dark:text-gray-100 mb-4 font-semibold">
        Average Event Duration (minutes)
      </h3>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d1d5db" />
            <XAxis dataKey="month" stroke="#374151" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} stroke="#374151" tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="duration"
              stroke="#6366f1"
              strokeWidth={3}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
