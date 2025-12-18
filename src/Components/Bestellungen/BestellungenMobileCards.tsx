import { useState } from "react";
import { Ellipsis, Eye } from "lucide-react";
import { statusMap } from "./bestellungenData";
import type { StatusSlug, Order } from "./types";

interface Props {
  orders: Order[];
  open: string | null;
  setOpen: (id: string | null) => void;
  updateStatus: (params: { id: number; status: StatusSlug }) => void;
  isUpdating: boolean;
  updateError: string | null;
}

const OrderViewModal = ({ data, onClose }: any) => {
  const d = data.details;
  const a = d?.address;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Order {data.order_id}</h2>
          <button
            onClick={onClose}
            className="text-2xl text-gray-400 hover:text-gray-600 font-light"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3 text-sm">
          <div><b>Order ID:</b> {data.order_id}</div>
          <div><b>Customer:</b> {data.customer}</div>
          <div><b>Status:</b> {data.status}</div>
          <div><b>Product:</b> {data.product}</div>
          <div><b>Price:</b> ${data.price}</div>
          <div><b>Net Amount:</b> ${data.net_amount}</div>
          <div><b>Quantity:</b> {d?.quantity}</div>
          <div><b>Color:</b> {d?.color}</div>
          <div><b>Size:</b> {d?.size}</div>
          <div><b>Tracking:</b> {data.tracking}</div>
          <div><b>Created:</b> {new Date(data.created_at).toLocaleString()}</div>

          {a && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <b>Shipping Address</b><br />
              {a.first_name} {a.last_name}<br />
              {a.street_address} {a.address_line2}<br />
              {a.city} {a.postal_code}<br />
              {a.country}<br />
              {a.phone_number}
              {a.comments && (
                <>
                  <br />
                  <b>Comments:</b> {a.comments}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const BestellungenMobileCards = ({
  orders,
  open,
  setOpen,
  updateStatus,
  isUpdating,
  updateError,
}: Props) => {
  const [viewData, setViewData] = useState<any | null>(null);

  return (
    <div className="md:hidden">
      <div className="divide-y divide-gray-200">
        {orders.map((o) => (
          <div key={o.id} className="p-4 hover:bg-gray-50">
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="font-medium text-sm">{o.id}</div>
                <div className="text-xs text-gray-500 mt-1">{o.date}</div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  statusMap[o.status].className
                }`}
              >
                {statusMap[o.status].label}
              </span>
            </div>

            <div className="space-y-2 text-sm mb-3">
              <div><span className="text-gray-500">Kunde:</span> {o.customer}</div>
              <div><span className="text-gray-500">Produkt:</span> {o.product}</div>
              <div>
                <span className="text-gray-500">Betrag:</span>{" "}
                <span className="font-medium">{o.price}</span>
              </div>
              <div><span className="text-gray-500">Tracking:</span> {o.tracking}</div>
            </div>

            <div className="flex gap-2 relative">
              <button
                onClick={() => setViewData(o.raw)}
                className="flex-1 px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-100 flex items-center justify-center gap-2"
              >
                <Eye size={16} />
                <span className="text-sm">Ansehen</span>
              </button>

              <button
                onClick={() => setOpen(open === o.id ? null : o.id)}
                className="px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-100"
              >
                <Ellipsis size={16} />
              </button>

              {open === o.id && (
                <div className="absolute right-0 top-12 z-20 w-48 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                  {updateError && (
                    <div className="px-4 py-3 text-xs text-red-600 bg-red-50 border-b border-red-200">
                      {updateError}
                    </div>
                  )}

                  {Object.entries(statusMap)
                    .filter(([key]) => !["pending", "confirmed"].includes(key))
                    .map(([key, value], idx, filtered) => (
                    <button
                      key={key}
                      disabled={isUpdating}
                      onClick={() => {
                        updateStatus({
                          id: o.raw.id,
                          status: key as StatusSlug,
                        });
                        setOpen(null);
                      }}
                      className={`block w-full px-4 py-2 text-left text-sm hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${
                        idx < filtered.length - 1
                          ? "border-b border-gray-100"
                          : ""
                      }`}
                    >
                      {isUpdating ? "Updating..." : value.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {viewData && (
        <OrderViewModal data={viewData} onClose={() => setViewData(null)} />
      )}
    </div>
  );
};

export default BestellungenMobileCards;