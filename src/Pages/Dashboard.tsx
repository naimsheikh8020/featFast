import type { JSX } from "react";

import DashboardCard from "../Components/Dashboard/DashboardCard";
import Heading from "../Components/Heading/Heading";

import { dashboardStats } from "../assets/assets";

import AktuelleBestellungen from "../Components/Dashboard/AktuelleBestellungen";
import Lagerbestand from "../Components/Dashboard/Lagerbestand";
import Handlungsempfehlungen from "../Components/Dashboard/Handlungsempfehlungen";

const Dashboard = (): JSX.Element => {
  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <Heading
        heading="Dashboard"
        text="Willkommen zurück! Hier ist eine Übersicht Ihrer Geschäftsaktivitäten."
      />

      {/* Top Statistic Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardStats.map((stat) => (
          <DashboardCard
            key={stat.id}
            title={stat.title}
            value={stat.value}
            subText={stat.subText}
            icon={stat.icon}
            highlight={stat.subText?.startsWith("+") ?? false}
          />
        ))}
      </div>

      {/* Middle Section — Orders + Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <AktuelleBestellungen />
        <Lagerbestand />
      </div>

      {/* Bottom Section — Recommendations */}
      <Handlungsempfehlungen />
    </div>
  );
};

export default Dashboard;
