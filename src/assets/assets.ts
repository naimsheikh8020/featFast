import Credits from "./Credits.svg";
import Euro from "./Euro.svg";
import Product from "./Product.svg";
import AddToCart from "./Add_to_cart.svg";
import Car from "./Car.svg"
import Check from "./Check.svg"
import Product1 from "./Product1.svg"
import type { DashboardStat } from "../types/dashboard";

export const assets = {
  Credits,
  Euro,
  Product,
  AddToCart,
  Car,
  Check,
  Product1
} as const;

export const dashboardStats: DashboardStat[] = [
  {
    id: "revenue",
    title: "Umsatz (Monat)",
    value: "€24,589",
    subText: "+12.5% vs. letzter Monat",
    icon: assets.Euro,
  },
  {
    id: "orders",
    title: "Bestellungen",
    value: 156,
    subText: "+8.2% diese Woche",
    icon: assets.AddToCart,
  },
  {
    id: "products",
    title: "Produkte",
    value: 342,
    subText: "davon 289 aktiv",
    icon: assets.Product,
  },
  {
    id: "credits",
    title: "Credits",
    value: 1247,
    subText: "verfügbar",
    icon: assets.Credits,
  },
];

export type RecommendationType = "success" | "warning" | "neutral";

export interface Recommendation {
  id: string;
  type: RecommendationType;
  title: string;
  description: string;
}

export const recommendations: Recommendation[] = [
  {
    id: "reorder-nike",
    type: "success",
    title: "Reorder Nike Air Max 270",
    description:
      "This model has high demand and low stock levels. Recommended reorder quantity: 15–20 pairs.",
  },
  {
    id: "activate-running-shoes",
    type: "warning",
    title: "Activate running shoes in the Shoe Finder",
    description:
      "You have 12 running shoe models in stock that are not yet activated in the Shoe Finder.",
  },
  {
    id: "summer-trend",
    type: "neutral",
    title: "Leverage the summer trend",
    description:
      "Sneakers and lightweight athletic shoes are seeing increased interest. Consider additional marketing campaigns.",
  },
];
