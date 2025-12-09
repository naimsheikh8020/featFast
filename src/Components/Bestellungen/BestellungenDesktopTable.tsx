import { Ellipsis } from "lucide-react";
import { statusMap } from "./bestellungenData";
import type { StatusSlug, Order } from "./types";

type Props = {
  orders: Order[];
  open: string | null;
  setOpen: (id: string | null) => void;
  setModal: (data: { orderId: string; status: StatusSlug }) => void;
};

const BestellungenDesktopTable = ({
  orders,
  open,
  setOpen,
  setModal,
}: Props) => {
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
            <tr
              key={o.id}
              className="hover:bg-gray-50 transition-colors"
            >
              <td className="px-6 py-4 font-medium text-gray-900">{o.id}</td>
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

              <td className="px-6 py-4 relative">
                <button
                  onClick={() => setOpen(open === o.id ? null : o.id)}
                  className="p-2 rounded-lg hover:bg-gray-100"
                >
                  <Ellipsis size={16} />
                </button>

                {open === o.id && (
                  <div className="absolute right-6 top-12 z-10 w-44 bg-white border border-gray-200 rounded-lg shadow-lg">
                    {Object.entries(statusMap).map(([key, value]) => (
                      <button
                        key={key}
                        className="block w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
                        onClick={() =>
                          setModal({
                            orderId: o.id,
                            status: key as StatusSlug,
                          })
                        }
                      >
                        {value.label}
                      </button>
                    ))}
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BestellungenDesktopTable;
