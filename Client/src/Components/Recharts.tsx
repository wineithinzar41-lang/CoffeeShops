import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
const Recharts = () => {

    const data = [
  { day: "Mon", thisWeek: 350, lastWeek: 220 },
  { day: "Tue", thisWeek: 470, lastWeek: 300 },
  { day: "Wed", thisWeek: 390, lastWeek: 250 },
  { day: "Thu", thisWeek: 520, lastWeek: 380 },
  { day: "Fri", thisWeek: 410, lastWeek: 240 },
  { day: "Sat", thisWeek: 450, lastWeek: 320 },
  { day: "Sun", thisWeek: 610, lastWeek: 520 },
];
  return (
    <div>
        <div className="bg-white rounded-2xl border border-orange-100 shadow-sm p-6">
  {/* Header */}
  <div className="flex items-center justify-between mb-6">
    <div>
      <h2 className="text-2xl font-bold text-gray-800">
        Sales Overview
      </h2>
      <p className="text-sm text-gray-500">
        Weekly sales statistics
      </p>
    </div>

    <select
      className="border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none
      focus:ring-2 focus:ring-orange-400"
    >
      <option>This Week</option>
      <option>Last Week</option>
      <option>This Month</option>
    </select>
  </div>

  {/* Legend */}
  <div className="flex items-center gap-8 mb-5">
    <div className="flex items-center gap-2">
      <span className="w-8 h-0.75 bg-orange-500 rounded-full"></span>
      <span className="text-sm text-gray-600">This Week</span>
    </div>

    <div className="flex items-center gap-2">
      <span className="w-8 h-0.75 border-t-2 border-dashed border-gray-400"></span>
      <span className="text-sm text-gray-500">Last Week</span>
    </div>
  </div>

  {/* Chart Area */}
  <div className="h-80 w-full rounded-xl bg-linear-to-b from-orange-50/40 to-white flex items-center justify-center border border-dashed border-orange-200">
    <span className="text-gray-400">
      📈 Recharts / Chart.js Here
    </span>
  </div>
</div>
    <ResponsiveContainer width="100%" height={320}>
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="day" />
      <YAxis />
      <Tooltip />

      <Line
        type="monotone"
        dataKey="thisWeek"
        stroke="#b45309"
        strokeWidth={3}
        dot={{ r: 4 }}
      />

      <Line
        type="monotone"
        dataKey="lastWeek"
        stroke="#cfcfcf"
        strokeDasharray="5 5"
        strokeWidth={2}
        dot={false}
      />
    </LineChart>
  </ResponsiveContainer>
    </div>
  )
}

export default Recharts