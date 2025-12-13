import type { JSX } from "react";
import { AlertCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguageStore } from "../../store/useLanguageStore";

interface LowStockProduct {
  partner_product_id: number;
  product_id: number;
  product_name: string;
  brand: string;
  stock_quantity: number;
}

interface Props {
  items: LowStockProduct[];
}

const Lagerbestand = ({ items }: Props): JSX.Element => {
  const lang = useLanguageStore((state) => state.lang);

  const title =
    lang === "german"
      ? "Niedriger Lagerbestand"
      : "Scorte in Esaurimento";

  const subtitle =
    lang === "german"
      ? "Produkte, die nachbestellt werden sollten"
      : "Prodotti che devono essere riordinati";

  const unitLabel = lang === "german" ? "Stk" : "pz";

  const buttonText =
    lang === "german"
      ? "Nachbestellungen verwalten"
      : "Gestisci riordini";

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col h-auto lg:h-[520px] shadow-sm">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-orange-500" />
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-4">
        {items.length === 0 ? (
          <p className="text-sm text-gray-500">
            {lang === "german"
              ? "Keine Produkte mit niedrigem Lagerbestand"
              : "Nessun prodotto con scorte basse"}
          </p>
        ) : (
          items.map((item) => (
            <div
              key={item.partner_product_id}
              className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex justify-between"
            >
              <div>
                <p className="text-sm font-medium">{item.product_name}</p>
                <p className="text-xs text-gray-600">{item.brand}</p>
              </div>
              <span className="text-xs font-medium px-3 py-1 border border-orange-300 text-orange-600 rounded-full bg-white">
                {item.stock_quantity} {unitLabel}
              </span>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <Link to="/produkte">
        <button className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg flex items-center justify-center gap-2">
          {buttonText}
          <ArrowRight className="w-4 h-4" />
        </button>
      </Link>
    </div>
  );
};

export default Lagerbestand;
