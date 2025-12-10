import { type JSX } from "react";

import DashboardCard from "../Components/Dashboard/DashboardCard";
import Heading from "../Components/Heading/Heading";

import { dashboardStats } from "../assets/assets";

import AktuelleBestellungen from "../Components/Dashboard/AktuelleBestellungen";
import Lagerbestand from "../Components/Dashboard/Lagerbestand";
import Handlungsempfehlungen from "../Components/Dashboard/Handlungsempfehlungen";

import { useLanguageStore } from "../store/useLanguageStore";

const Dashboard = (): JSX.Element => {
  const lang = useLanguageStore((state) => state.lang);

  return (
    <div className="space-y-8">
      <Heading
        heading={lang === "german" ? "Dashboard" : "Cruscotto"}
        text={
          lang === "german"
            ? "Willkommen zurück! Hier ist eine Übersicht Ihrer Geschäftsaktivitäten."
            : "Bentornato! Ecco una panoramica delle tue attività."
        }
      />

      {/* Statistic Cards */}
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

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <AktuelleBestellungen />
        <Lagerbestand />
      </div>

      {/* Bottom Section */}
      <Handlungsempfehlungen />
    </div>
  );
};

export default Dashboard;
