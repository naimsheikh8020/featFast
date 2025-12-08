import type { JSX } from "react";
import { TrendingUp } from "lucide-react";
import { recommendations } from "../../assets/assets";
import type { Recommendation } from "../../assets/assets";

const typeStyles: Record<Recommendation["type"],{ container: string; dot: string }> = 
{
  success: {
    container: "bg-green-50 border border-green-200",
    dot: "bg-green-500",
  },
  warning: {
    container: "bg-orange-50 border border-orange-200",
    dot: "bg-orange-500",
  },
  neutral: {
    container: "bg-gray-100 border border-gray-200",
    dot: "bg-gray-700",
  },
};

const Handlungsempfehlungen = (): JSX.Element => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-6">
      
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-semibold">Action Recommendations</h2>
        </div>
        <p className="text-gray-500 text-sm mt-1">
          Current recommendations to optimize your business
        </p>
      </div>

      {/* List */}
      <div className="space-y-4">
        {recommendations.map((rec) => {
          const styles = typeStyles[rec.type];

          return (
            <div
              key={rec.id}
              className={`rounded-lg p-4 flex gap-3 ${styles.container}`}
            >
              {/* Colored dot */}
              <span className={`w-2.5 h-2.5 mt-2 rounded-full ${styles.dot}`} />

              {/* Content */}
              <div>
                <p className="font-medium text-sm text-gray-900">
                  {rec.title}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {rec.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Handlungsempfehlungen;
