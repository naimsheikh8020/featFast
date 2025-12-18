import type { JSX } from "react";

import Heading from "../Components/Heading/Heading";
import DashboardCard from "../Components/Dashboard/DashboardCard";
import AktuelleBestellungen from "../Components/Dashboard/AktuelleBestellungen";
import Lagerbestand from "../Components/Dashboard/Lagerbestand";
import Handlungsempfehlungen from "../Components/Dashboard/Handlungsempfehlungen";

import { useLanguageStore } from "../store/useLanguageStore";
import { useDashboard } from "../hooks/useDashboard";
import { AlertTriangle } from "lucide-react";

import { assets } from "../assets/assets";
import { useAuthStore } from "../store/auth";
import Loader from "../Components/Loader";

const Dashboard = (): JSX.Element => {
  const lang = useLanguageStore((state) => state.lang);
  const hydrated = useAuthStore((state) => state.hydrated);

  const { data, isLoading, isError } = useDashboard();

  /* -------------------- Guards -------------------- */

  if (!hydrated) {
    return <div className="p-6">Initializing...</div>;
  }

 if (isLoading) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Loader />
    </div>
  );
}


 if (isError || !data) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="flex flex-col items-center text-center max-w-sm">
        <AlertTriangle className="w-8 h-8 text-gray-400" />
        <p className="mt-3 text-lg font-medium text-orange-400">
          Unable to load data
        </p>
        <p className="mt-1 text-sm text-gray-500">
          Please refresh the page or try again later.
        </p>
      </div>
    </div>
  );
}


  /* -------------------- Language -------------------- */

  const cardTitles = {
    revenue: lang === "german" ? "Umsatz (Monat)" : "Ricavi (Mensili)",
    orders: lang === "german" ? "Bestellungen" : "Ordini",
    products: lang === "german" ? "Produkte" : "Prodotti",
  };

  /* -------------------- Dashboard Cards -------------------- */

  const stats = [
    {
      id: "revenue",
      title: cardTitles.revenue,
      value: `€${data.monthly_sales.current_month_sales}`,
      subText: `${data.monthly_sales.percentage_change}% ${
        lang === "german" ? "vs. letzter Monat" : "vs. mese scorso"
      }`,
      icon: assets.Euro,
      highlight: data.monthly_sales.percentage_change > 0,
    },
    {
      id: "orders",
      title: cardTitles.orders,
      value: data.weekly_orders.current_week_orders,
      subText: `${data.weekly_orders.percentage_change}% ${
        lang === "german" ? "diese Woche" : "questa settimana"
      }`,
      icon: assets.AddToCart,
      highlight: data.weekly_orders.percentage_change > 0,
    },
    {
      id: "products",
      title: cardTitles.products,
      value: data.partner_products.total_products,
      subText: `${
        lang === "german" ? "davon" : "di cui"
      } ${data.partner_products.active_products} ${
        lang === "german" ? "aktiv" : "attivi"
      }`,
      icon: assets.Product,
      highlight: false,
    },
  ];

  /* -------------------- Alerts Mapping -------------------- */

  const recommendations = [
    ...(data as any)?.best_selling_low_stock?.map((item: any) => ({
      id: `best-${item.partner_product_id}`,
      type: "success" as const,
      title: item.product_name,
      description: item.message,
    })) ?? [],

    ...(data as any)?.inactive_product?.map((item: any, index: number) => ({
      id: `inactive-${index}`,
      type: "warning" as const,
      title:
        lang === "german"
          ? "Inaktives Produkt"
          : "Prodotto inattivo",
      description: item.message ?? "",
    })) ?? [],

    ...(data as any)?.seasonal_marketing?.map((item: any, index: number) => ({
      id: `seasonal-${index}`,
      type: "neutral" as const,
      title:
        lang === "german"
          ? "Saisonale Empfehlung"
          : "Raccomandazione stagionale",
      description: item.message ?? "",
    })),
  ];

 

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <Heading
        heading={lang === "german" ? "Dashboard" : "Cruscotto"}
        text={
          lang === "german"
            ? "Willkommen zurück! Hier ist eine Übersicht Ihrer Geschäftsaktivitäten."
            : "Bentornato! Ecco una panoramica delle tue attività."
        }
      />

      {/* Statistic Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <DashboardCard
            key={stat.id}
            title={stat.title}
            value={stat.value}
            subText={stat.subText}
            icon={stat.icon}
            highlight={stat.highlight}
          />
        ))}
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <AktuelleBestellungen orders={data.recent_orders} />
        <Lagerbestand items={data.low_stock_products} />
      </div>

      {/* Bottom Section */}
      <Handlungsempfehlungen items={recommendations} />
    </div>
  );
};

export default Dashboard;
