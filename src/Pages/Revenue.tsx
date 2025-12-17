import RevenueCard from "../Components/Revenue/RevenueCard";
import { useLanguageStore } from "../store/useLanguageStore";

const Revenue = () => {
  const lang = useLanguageStore((state) => state.lang);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      <RevenueCard
        labelKey="currentBalance"
        value="+€7,010.53"
      />

      <RevenueCard
        labelKey="totalRevenue"
        value="€10,300.89"
        subText={
          lang === "german"
            ? "10% mehr als letzten Monat"
            : "10% in più rispetto al mese scorso"
        }
      />

      <RevenueCard
        labelKey="nextPayout"
        value="€10,643.65"
        subText="01/05/2025"
      />

      <RevenueCard
        labelKey="recentPayout"
        value="€7,010.53"
        subText="01/04/2025"
      />

      <RevenueCard
        labelKey="reserveAmount"
        value="€440.92"
      />
    </div>
  );
};

export default Revenue;
