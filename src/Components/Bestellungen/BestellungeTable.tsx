import { useState } from "react";
import { initialOrders } from "./bestellungenData";
import type { StatusSlug } from "./types";
import BestellungenHeader from "./BestellungenHeader";
import BestellungenDesktopTable from "./BestellungenDesktopTable";
import BestellungenMobileCards from "./BestellungenMobileCards";

const BestellungenTable = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [open, setOpen] = useState<string | null>(null);

  const [modal, setModal] = useState<{
    orderId: string;
    status: StatusSlug;
  } | null>(null);

  const confirmStatusChange = () => {
    if (!modal) return;

    setOrders((prev) =>
      prev.map((o) =>
        o.id === modal.orderId ? { ...o, status: modal.status } : o
      )
    );

    setModal(null);
    setOpen(null);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
      <BestellungenHeader />

      <BestellungenDesktopTable
        orders={orders}
        open={open}
        setOpen={setOpen}
        setModal={setModal}
      />

      <BestellungenMobileCards
        orders={orders}
        open={open}
        setOpen={setOpen}
        setModal={setModal}
      />

      {modal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white w-80 p-5 rounded-xl shadow-xl">
            <h2 className="text-lg font-semibold">Status ändern?</h2>
            <p className="text-sm text-gray-600 mt-2">
              Sind Sie sicher, dass Sie den Status ändern möchten?
            </p>

            <div className="flex justify-end gap-2 mt-5">
              <button
                onClick={() => setModal(null)}
                className="px-4 py-2 rounded-lg border hover:bg-gray-100"
              >
                Abbrechen
              </button>
              <button
                onClick={confirmStatusChange}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
              >
                Ja, ändern
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BestellungenTable;
