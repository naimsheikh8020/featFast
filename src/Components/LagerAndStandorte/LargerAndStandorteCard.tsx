import { MapPin, Package } from "lucide-react";
import { useLanguageStore } from "../../store/useLanguageStore";

interface LagerAndStandorteCardProps {
  title: string;
  address: string;
  totalStock: number;
  lowStock: number;
  isActive?: boolean;
}

const LagerAndStandorteCard = ({
  title,
  address,
  totalStock,
  lowStock,
  isActive = true
}: LagerAndStandorteCardProps) => {
  const lang = useLanguageStore((state) => state.lang);

  return (
    <div className="w-full max-w-xs bg-white shadow-md rounded-xl p-5 border border-gray-200">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <span className="text-gray-700">
            <MapPin size={18} />
          </span>
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        </div>

        {isActive && (
          <span className="px-3 py-0.5 text-sm bg-gray-900 text-white rounded-full">
            {lang === "german" ? "Aktiv" : "Attivo"}
          </span>
        )}
      </div>

      {/* Address */}
      <p className="text-sm text-gray-500 mt-1">{address}</p>

      {/* Total Stock Box */}
      <div className="mt-4 bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-600">
          <Package size={18} />
          <span className="text-sm">
            {lang === "german" ? "Gesamtbestand" : "Stock totale"}
          </span>
        </div>

        <span className="font-semibold text-gray-900">
          {totalStock} {lang === "german" ? "Stk" : "pz"}
        </span>
      </div>

      {/* Low Stock Notice */}
      <div className="mt-3 bg-orange-50 border border-orange-200 rounded-lg px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-orange-600">
          <span className="text-sm font-medium">
            {lang === "german" ? "Niedriger Bestand" : "Scorta bassa"}
          </span>
        </div>

        <span className="px-3 py-0.5 rounded-full bg-white text-orange-600 border border-orange-300 text-sm">
          {lowStock} {lang === "german" ? "Artikel" : "articoli"}
        </span>
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-between mt-4">
        <button className="w-1/2 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100">
          {lang === "german" ? "Details" : "Dettagli"}
        </button>

        <button className="w-1/2 py-2 ml-3 rounded-lg bg-gray-900 text-white hover:bg-gray-800">
          {lang === "german" ? "Verwalten" : "Gestire"}
        </button>
      </div>
    </div>
  );
};

export default LagerAndStandorteCard;
