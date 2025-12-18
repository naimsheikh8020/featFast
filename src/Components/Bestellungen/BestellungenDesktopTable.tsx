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
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white rounded-xl w-full max-w-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Order {data.order_id}</h2>
          <button
            onClick={onClose}
            className="text-2xl text-gray-400 hover:text-gray-600 font-light"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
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
          <div className="col-span-2">
            <b>Created:</b> {new Date(data.created_at).toLocaleString()}
          </div>

          {a && (
            <div className="col-span-2 mt-2">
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

const BestellungenDesktopTable = ({
  orders,
  open,
  setOpen,
  updateStatus,
  isUpdating,
  updateError,
}: Props) => {
  const [viewData, setViewData] = useState<any | null>(null);

  return (
    <div className="hidden md:block overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="border-b bg-gray-50 border-gray-200 text-gray-600">
          <tr>
            <th className="px-6 py-3 text-left">Bestellnr.</th>
            <th className="px-6 py-3 text-left">Datum</th>
            <th className="px-6 py-3 text-left">Kunde</th>
            <th className="px-6 py-3 text-left">Produkt</th>
            <th className="px-6 py-3 text-left">Betrag</th>
            <th className="px-6 py-3 text-left">Status</th>
            <th className="px-6 py-3 text-left">Tracking</th>
            <th className="px-6 py-3 text-left">Aktionen</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {orders.map((o) => (
            <tr key={o.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 font-medium">{o.id}</td>
              <td className="px-6 py-4">{o.date}</td>
              <td className="px-6 py-4">{o.customer}</td>
              <td className="px-6 py-4">{o.product}</td>
              <td className="px-6 py-4 font-medium">{o.price}</td>

              <td className="px-6 py-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    statusMap[o.status].className
                  }`}
                >
                  {statusMap[o.status].label}
                </span>
              </td>

              <td className="px-6 py-4 text-gray-500">{o.tracking}</td>

              <td className="px-6 py-4 flex gap-2 relative">
                <button
                  onClick={() => setViewData(o.raw)}
                  className="p-2 rounded-lg hover:bg-gray-100"
                >
                  <Eye size={16} />
                </button>

                <button
                  onClick={() => setOpen(open === o.id ? null : o.id)}
                  className="p-2 rounded-lg hover:bg-gray-100"
                >
                  <Ellipsis size={16} />
                </button>

                {open === o.id && (
                  <div className="absolute right-6 top-12 z-20 w-48 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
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
                          idx < filtered.length - 1 ? "border-b border-gray-100" : ""
                        }`}
                      >
                        {isUpdating ? "Updating..." : value.label}
                      </button>
                    ))}
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {viewData && (
        <OrderViewModal data={viewData} onClose={() => setViewData(null)} />
      )}
    </div>
  );
};

export default BestellungenDesktopTable;