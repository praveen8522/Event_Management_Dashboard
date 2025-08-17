export default function StatsCard({ title, value, change, positive }) {
  return (
    <div className="rounded-lg border bg-gray-100 border-gray-200 p-4 dark:bg-gray-800 dark:border-gray-700">
      <p className="text-sm text-gray-600 dark:text-gray-300">{title}</p>
      <p className="text-2xl font-semibold mt-1">{value}</p>
      <p className={`mt-3 text-sm flex items-center gap-1 ${positive ? "text-green-400" : "text-red-400"}`}>
        ▲ {change}
      </p>
    </div>
  );
}
