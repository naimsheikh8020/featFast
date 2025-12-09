import { useState } from "react";
import { initialOrders } from "./bestellungenData";
import type { StatusSlug } from "./types";

import BestellungenHeader from "./BestellungenHeader";
import BestellungenDesktopTable from "./BestellungenDesktopTable";
import BestellungenMobileCards from "./BestellungenMobileCards";

const PAGE_SIZE = 5;

const BestellungenTable = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [open, setOpen] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(orders.length / PAGE_SIZE);

  const paginatedOrders = orders.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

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

    setCurrentPage((p) => Math.min(p, totalPages));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm">
      <BestellungenHeader />

      <BestellungenDesktopTable
        orders={paginatedOrders}
        open={open}
        setOpen={setOpen}
        setModal={setModal}
      />

      <BestellungenMobileCards
        orders={paginatedOrders}
        open={open}
        setOpen={setOpen}
        setModal={setModal}
      />

      {/* PAGINATION */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-4 py-2 rounded-lg border cursor-pointer border-gray-200 text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
        >
          Zurück
        </button>

        <span className="text-sm text-gray-500">
          Seite {currentPage} von {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-4 py-2 rounded-lg cursor-pointer border border-gray-200 text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
        >
          Weiter
        </button>
      </div>

      {/* STATUS CHANGE MODAL */}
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
                className="px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50"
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
