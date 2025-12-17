import { useLanguageStore } from "../../store/useLanguageStore";

const BestellungenHeader = () => {
  const lang = useLanguageStore((state) => state.lang);

  return (
    <div className="px-6 py-4 border-b border-gray-200">
      <h2 className="text-xl font-bold mb-2 text-gray-900">
        {lang === "german" ? "Bestellübersicht" : "Panoramica ordini"}
      </h2>

      <p className="text-sm text-gray-500">
        {lang === "german"
          ? "Aktuelle Bestellungen und deren Status"
          : "Ordini attuali e il loro stato"}
      </p>
    </div>
  );
};

export default BestellungenHeader;
