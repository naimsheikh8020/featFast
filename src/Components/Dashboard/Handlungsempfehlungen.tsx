import type { JSX } from "react";
import { TrendingUp } from "lucide-react";
import { useLanguageStore } from "../../store/useLanguageStore";

type RecommendationType = "success" | "warning" | "neutral";

interface RecommendationItem {
  id: string;
  type: RecommendationType;
  title: string;
  description: string;
}

interface Props {
  items: RecommendationItem[];
}

const typeStyles: Record<
  RecommendationType,
  { container: string; dot: string }
> = {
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

const Handlungsempfehlungen = ({ items }: Props): JSX.Element => {
  const lang = useLanguageStore((state) => state.lang);

  const title =
    lang === "german"
      ? "Handlungsempfehlungen"
      : "Raccomandazioni Operative";

  const subtitle =
    lang === "german"
      ? "Aktuelle Empfehlungen zur Optimierung Ihres Geschäfts"
      : "Raccomandazioni attuali per ottimizzare la tua attività";

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
      </div>

      {/* List */}
      <div className="space-y-4">
        {items.length === 0 ? (
          <p className="text-sm text-gray-500">
            {lang === "german"
              ? "Keine aktuellen Empfehlungen"
              : "Nessuna raccomandazione attuale"}
          </p>
        ) : (
          items.map((rec) => {
            const styles = typeStyles[rec.type];

            return (
              <div
                key={rec.id}
                className={`rounded-lg p-4 flex gap-3 ${styles.container}`}
              >
                <span
                  className={`w-2.5 h-2.5 mt-2 rounded-full ${styles.dot}`}
                />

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
          })
        )}
      </div>
    </div>
  );
};

export default Handlungsempfehlungen;
