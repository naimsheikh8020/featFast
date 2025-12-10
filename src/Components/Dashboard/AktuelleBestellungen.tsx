import type { JSX } from "react";
import { assets } from "../../assets/assets";
import { useLanguageStore } from "../../store/useLanguageStore";

interface Order {
  id: string;
  status: "Versandt" | "Bezahlt" | "Kommissioniert";
  customer: string;
  product: string;
  price: string;
}

export const orders: Order[] = [
  { id: "ORD-001", status: "Versandt", customer: "Max Mustermann", product: "Nike Air Max", price: "€139.99" },
  { id: "ORD-002", status: "Bezahlt", customer: "Anna Schmidt", product: "Adidas Ultraboost", price: "€179.99" },
  { id: "ORD-003", status: "Kommissioniert", customer: "Thomas Weber", product: "Asics Gel-Kayano", price: "€159.99" },
  { id: "ORD-004", status: "Versandt", customer: "Lisa Müller", product: "New Balance 990", price: "€199.99" },
];

const statusStyles = {
  Versandt: "bg-gray-900 text-white",
  Bezahlt: "bg-gray-200 text-gray-900",
  Kommissioniert: "bg-gray-200 text-gray-700",
};

const AktuelleBestellungen = (): JSX.Element => {
  const lang = useLanguageStore((state) => state.lang);

  const title =
    lang === "german" ? "Aktuelle Bestellungen" : "Ordini Attuali";

  const subtitle =
    lang === "german"
      ? "Die neuesten Bestellungen im Überblick"
      : "Le ultime ordinazioni in sintesi";

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col h-auto lg:h-[520px] shadow-sm">
      
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <img src={assets.AddToCart} className="w-5 h-5" />
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        <p className="text-gray-500 text-sm mt-1">
          {subtitle}
        </p>
      </div>

      {/* Orders */}
      <div className="flex-1 overflow-y-auto scroll-hide pr-2 space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="flex justify-between p-4 bg-gray-50 rounded-lg"
          >
            <div className="space-y-1">
              <div className="flex gap-2 items-center">
                <span className="text-sm font-medium">{order.id}</span>
                <span
                  className={`px-2 py-0.5 text-xs rounded-full ${statusStyles[order.status]}`}
                >
                  {order.status}
                </span>
              </div>
              <p className="text-sm">{order.customer}</p>
              <p className="text-sm text-gray-500">{order.product}</p>
            </div>
            <span className="text-sm font-semibold">{order.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AktuelleBestellungen;
