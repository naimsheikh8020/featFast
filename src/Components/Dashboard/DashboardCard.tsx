import type { JSX } from "react";

interface DashboardCardProps {
  title: string;
  value: string | number;
  subText?: string;
  icon: string;
  highlight?: boolean;
}

const DashboardCard = ({
  title,
  value,
  subText,
  icon,
  highlight = false,
}: DashboardCardProps): JSX.Element => {
  return (
    <div className="p-8 bg-white rounded-xl border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        <img src={icon} alt={title} className="w-8 h-8 opacity-70" />
      </div>

      {/* Value */}
      <h2 className="text-3xl font-semibold mt-2">{value}</h2>

      {/* Sub text → render ONLY if exists */}
      {subText && (
        <p
          className={`mt-5 text-sm ${
            highlight ? "text-green-600 font-medium" : "text-gray-500"
          }`}
        >
          {subText}
        </p>
      )}
    </div>
  );
};

export default DashboardCard;
