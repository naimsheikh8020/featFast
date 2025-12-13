import type { JSX } from "react";
import { assets } from "../../assets/assets";
import { useLanguageStore } from "../../store/useLanguageStore";

interface RecentOrder {
  id: number;
  order_id: string;
  customer_name: string;
  product_name: string;
  status: string;
}

interface Props {
  orders: RecentOrder[];
}

const statusStyles: Record<string, string> = {
  shipped: "bg-gray-900 text-white",
  paid: "bg-gray-200 text-gray-900",
  processing: "bg-gray-200 text-gray-700",
};

const AktuelleBestellungen = ({ orders }: Props): JSX.Element => {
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
        <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
      </div>

      {/* Orders */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-4">
        {orders.length === 0 ? (
          <p className="text-sm text-gray-500">
            {lang === "german"
              ? "Keine aktuellen Bestellungen"
              : "Nessun ordine recente"}
          </p>
        ) : (
          orders.map((order) => (
            <div
              key={order.id}
              className="flex justify-between p-4 bg-gray-50 rounded-lg"
            >
              <div className="space-y-1">
                <div className="flex gap-2 items-center">
                  <span className="text-sm font-medium">
                    {order.order_id}
                  </span>
                  <span
                    className={`px-2 py-0.5 text-xs rounded-full ${
                      statusStyles[order.status] ??
                      "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
                <p className="text-sm">{order.customer_name}</p>
                <p className="text-sm text-gray-500">
                  {order.product_name}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AktuelleBestellungen;
