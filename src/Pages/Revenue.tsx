import Heading from "../Components/Heading/Heading";
import Chart from "../Components/Revenue/Chart";
import RevenueCard from "../Components/Revenue/RevenueCard";
import Transaction from "../Components/Revenue/Transaction";
import { useLanguageStore } from "../store/useLanguageStore";

const Revenue = () => {
  const lang = useLanguageStore((state) => state.lang);

  return (
    <div className="space-y-6">
    <div>
      <Heading heading="DASHBOARD FEETF1RST" text="Diese Seite zeigt Umsätze/Einnahmen aus Einlagenverkäufen und Schuhverkäufen, die über die App generiert wurden, also außerhalb Ihres Geschäfts."/>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      <RevenueCard
        labelKey="currentBalance"
        value={7010.53}
      />

      <RevenueCard
        labelKey="totalRevenue"
        value={10300.89}
        subText={
          lang === "german"
            ? "10% mehr als letzten Monat"
            : "10% in più rispetto al mese scorso"
        }
      />

      <RevenueCard
        labelKey="nextPayout"
        value={10643.65}
        subText="01/05/2025"
      />

      <RevenueCard
        labelKey="recentPayout"
        value={7010.53}
        subText="01/04/2025"
      />

      <RevenueCard
        labelKey="reserveAmount"
        value={440.92}
      />
    </div>
    <Chart/>
    <Transaction/>
    </div>
  );
};

export default Revenue;
