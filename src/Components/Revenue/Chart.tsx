import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useLanguageStore } from "../../store/useLanguageStore";

/* ===================== TYPES ===================== */

type LineItem = {
  month: string;
  revenue: number;
};

type PieItem = {
  category: string;
  percentage: number;
};

type ChartProps = {
  lineData: LineItem[];
  pieData: PieItem[];
};

/* ===================== CONSTANTS ===================== */

const PIE_COLORS = [
  "#48B9D6",
  "#2F8CB8",
  "#2E3268",
  "#2C5C9B",
  "#34D399",
  "#F59E0B",
];

/* ===================== COMPONENT ===================== */

const Chart = ({ lineData, pieData }: ChartProps) => {
  const lang = useLanguageStore((state) => state.lang);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* ================= LINE CHART ================= */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-base font-semibold text-gray-900">
            {lang === "german" ? "Umsatzübersicht" : "Panoramica ricavi"}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {lang === "german"
              ? "Monatlicher Umsatz"
              : "Ricavi mensili"}
          </p>
        </div>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData}>
              <CartesianGrid
                stroke="#E5E7EB"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                tick={{ fill: "#6B7280", fontSize: 12 }}
              />
              <YAxis
                tick={{ fill: "#6B7280", fontSize: 12 }}
              />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3B82F6"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <p className="text-sm text-gray-500 text-center mt-4">
          {lang === "german"
            ? "Darstellung der monatlichen Einnahmen"
            : "Visualizzazione delle entrate mensili"}
        </p>
      </div>

     
      {/* ================= PIE CHART ================= */}
<div className="bg-white rounded-2xl border border-gray-200 p-6">
  <h3 className="text-base font-semibold text-gray-900 mb-6">
    {lang === "german"
      ? "Umsatzverteilung"
      : "Distribuzione ricavi"}
  </h3>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
    {/* Donut */}
    <div className="flex justify-center">
      <div className="relative w-[200px] h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              dataKey="percentage"
              nameKey="category"
              innerRadius={70}
              outerRadius={90}
              paddingAngle={2}
            >
              {pieData.map((_, index) => (
                <Cell
                  key={index}
                  fill={PIE_COLORS[index % PIE_COLORS.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xs text-gray-500">
            {lang === "german" ? "Top Kategorie" : "Categoria principale"}
          </span>
          <span className="text-lg font-semibold text-gray-900 truncate max-w-[120px]">
            {pieData[0]?.category}
          </span>
        </div>
      </div>
    </div>

    {/* Legend */}
    <div className="space-y-4">
      {pieData.map((item, index) => (
        <div
          key={item.category}
          className="flex items-center justify-between rounded-lg border border-gray-100 px-4 py-3"
        >
          <div className="flex items-center gap-3">
            <span
              className="w-3 h-3 rounded-full"
              style={{
                backgroundColor:
                  PIE_COLORS[index % PIE_COLORS.length],
              }}
            />
            <span className="text-sm text-gray-700">
              {item.category}
            </span>
          </div>

          <span className="text-sm font-semibold text-gray-900">
            {item.percentage.toFixed(2)}%
          </span>
        </div>
      ))}
    </div>
  </div>
</div>

    </div>
  );
};

export default Chart;
