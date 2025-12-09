import { Ellipsis } from "lucide-react";
import { statusMap } from "./bestellungenData";
import type { StatusSlug, Order } from "./types";

type Props = {
  orders: Order[];
  open: string | null;
  setOpen: (id: string | null) => void;
  setModal: (data: { orderId: string; status: StatusSlug }) => void;
};

const BestellungenMobileCards = ({
  orders,
  open,
  setOpen,
  setModal,
}: Props) => {
  return (
    <div className="md:hidden divide-y">
      {orders.map((o) => (
        <div key={o.id} className="p-4 space-y-2">
          <div className="flex justify-between">
            <span className="font-medium">{o.id}</span>
            <span className="text-sm text-gray-500">{o.date}</span>
          </div>

          <p>{o.customer}</p>
          <p>{o.product}</p>

          <div className="flex justify-between items-center">
            <span className="font-medium">{o.price}</span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                statusMap[o.status].className
              }`}
            >
              {statusMap[o.status].label}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-500">{o.tracking}</span>
            <button
              onClick={() => setOpen(open === o.id ? null : o.id)}
              className="p-2 rounded-lg hover:bg-gray-100"
            >
              <Ellipsis size={16} />
            </button>
          </div>

          {open === o.id && (
            <div className="border border-gray-200 rounded-lg bg-white">
              {Object.entries(statusMap).map(([key, value]) => (
                <button
                  key={key}
                  className="block w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
                  onClick={() =>
                    setModal({ orderId: o.id, status: key as StatusSlug })
                  }
                >
                  {value.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default BestellungenMobileCards;
