import type { StatusSlug } from "./types";

export const statusMap: Record<
  StatusSlug,
  { label: string; className: string }
> = {
  pending: { label: "Pending", className: "bg-gray-100 text-gray-700" },
  confirmed: { label: "Confirmed", className: "bg-blue-100 text-blue-700" },
  packaging: { label: "Packaging", className: "bg-yellow-100 text-yellow-800" },
  shipped: { label: "Shipped", className: "bg-green-100 text-green-700" },
  delivered: {
    label: "Delivered",
    className: "bg-emerald-100 text-emerald-700",
  },
};

