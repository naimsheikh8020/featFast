import Heading from "../Components/Heading/Heading";
import Chart from "../Components/Revenue/Chart";
import RevenueCard from "../Components/Revenue/RevenueCard";
import Transaction from "../Components/Revenue/Transaction";
import { useLanguageStore } from "../store/useLanguageStore";
import { usePartnerFinance } from "../hooks/usePartnerFinance";

const Revenue = () => {
  const lang = useLanguageStore((state) => state.lang);
  const { data, isLoading, isError } = usePartnerFinance();

  if (isLoading) {
    return <div className="p-6">Loading...</div>;
  }

  if (isError || !data) {
    return (
      <div className="p-6 text-red-600">
        Failed to load finance data
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Heading
        heading="DASHBOARD FEETF1RST"
        text="Diese Seite zeigt Umsätze/Einnahmen aus Einlagenverkäufen und Schuhverkäufen, die über die App generiert wurden, also außerhalb Ihres Geschäfts."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <RevenueCard
          labelKey="currentBalance"
          value={data.current_balance}
        />

        <RevenueCard
          labelKey="totalRevenue"
          value={data.this_month_revenue.balance}
          subText={
            lang === "german"
              ? `${data.this_month_revenue.change}% mehr als letzten Monat`
              : `${data.this_month_revenue.change}% in più rispetto al mese scorso`
          }
        />

        <RevenueCard
          labelKey="nextPayout"
          value={data.next_payout}
        />

        <RevenueCard
          labelKey="recentPayout"
          value={data.last_payout}
        />

        <RevenueCard
          labelKey="reserveAmount"
          value={data.reserved_amount}
        />
      </div>

      {/* Pass API data instead of hardcoding */}
      <Chart lineData={data.line_chart} pieData={data.pie_chart} />

      <Transaction />
    </div>
  );
};

export default Revenue;
