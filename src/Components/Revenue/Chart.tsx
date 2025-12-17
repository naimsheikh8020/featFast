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


const lineData = [
  { month: "Jan", shoes: 5400, insoles: 2100 },
  { month: "Feb", shoes: 6200, insoles: 2300 },
  { month: "Mar", shoes: 6600, insoles: 2400 },
  { month: "Apr", shoes: 6300, insoles: 2300 },
  { month: "May", shoes: 5900, insoles: 2200 },
  { month: "Jun", shoes: 6100, insoles: 2300 },
  { month: "Jul", shoes: 6800, insoles: 2500 },
  { month: "Aug", shoes: 7300, insoles: 2600 },
  { month: "Sep", shoes: 7600, insoles: 2650 },
  { month: "Oct", shoes: 7900, insoles: 2700 },
  { month: "Nov", shoes: 8100, insoles: 2750 },
  { month: "Dec", shoes: 8300, insoles: 2800 },
];

const pieData = [
  { nameDe: "Laufschuhe", nameIt: "Scarpe da corsa", value: 10, color: "#48B9D6" },
  { nameDe: "Bergschuhe", nameIt: "Scarpe da montagna", value: 15, color: "#2F8CB8" },
  { nameDe: "Frühjahr–Sommer Schuhe", nameIt: "Scarpe primavera–estate", value: 35, color: "#2E3268" },
  { nameDe: "Herbst–Winter Schuhe", nameIt: "Scarpe autunno–inverno", value: 40, color: "#2C5C9B" },
];

const Chart = () => {
  const lang = useLanguageStore((state) => state.lang);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* LEFT: SALES LINE CHART */}
      <div className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl border border-gray-200 p-4 sm:p-5 md:p-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-0 mb-4 md:mb-6">
          <div>
            <h3 className="text-sm sm:text-base font-semibold text-gray-900">
              {lang === "german" ? "Verkaufsübersicht" : "Panoramica vendite"}
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              {lang === "german"
                ? "Zusätzliche Dienstleistungen (2024)"
                : "Servizi aggiuntivi (2024)"}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-gray-500">
                {lang === "german" ? "Schuhverkäufe" : "Vendite scarpe"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-gray-500">
                {lang === "german" ? "Einlagenverkäufe" : "Vendite solette"}
              </span>
            </div>
          </div>
        </div>

        <div className="h-[250px] sm:h-[300px] md:h-[350px] lg:h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData}>
              <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: "#6B7280", fontSize: 12 }} />
              <YAxis tick={{ fill: "#6B7280", fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="shoes" stroke="#3B82F6" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="insoles" stroke="#34D399" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <p className="text-xs sm:text-sm text-gray-500 text-center mt-4">
          {lang === "german"
            ? "Monatliche Umsätze aus Verkäufen werden hier übersichtlich dargestellt"
            : "Qui viene mostrato il fatturato mensile delle vendite"}
        </p>
      </div>

      {/* RIGHT: PIE / DONUT CHART */}
      <div className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl border border-gray-200 p-4 sm:p-5 md:p-6">
        <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-4 md:mb-6">
          {lang === "german" ? "Kreisdiagramm Übersicht" : "Panoramica grafico a torta"}
        </h3>

        <div className="flex flex-col lg:flex-row lg:items-center gap-4 md:gap-5 lg:gap-6">
          <div className="w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] md:w-[300px] md:h-[280px] lg:w-[220px] lg:h-[220px] flex-shrink-0 mx-auto">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={100}
                  startAngle={90}
                  endAngle={-270}
                  paddingAngle={1}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} stroke="#ffffff" strokeWidth={3} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm w-full lg:flex-1">
            {pieData.map((item) => (
              <div key={item.nameDe} className="flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-600 truncate">
                    {lang === "german" ? item.nameDe : item.nameIt}
                  </span>
                </div>
                <span className="font-medium text-gray-900 ml-2 flex-shrink-0">
                  {item.value}%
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
