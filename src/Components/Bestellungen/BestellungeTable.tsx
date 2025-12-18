import { useState } from "react";
import { useOrderDetails } from "../../hooks/useOrderDetails";
import BestellungenHeader from "./BestellungenHeader";
import BestellungenDesktopTable from "./BestellungenDesktopTable";
import BestellungenMobileCards from "./BestellungenMobileCards";

const BestellungenTable = () => {
  const [open, setOpen] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const {
    orders,
    isLoading,
    isError,
    updateStatus,
    isUpdating,
    updateError,
    hasNextPage,
    hasPrevPage,
  } = useOrderDetails(currentPage);

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6">
        Loading...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 text-red-600">
        Failed to load orders
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm">
      <BestellungenHeader />

      <BestellungenDesktopTable
        orders={orders}
        open={open}
        setOpen={setOpen}
        updateStatus={updateStatus}
        isUpdating={isUpdating}
        updateError={updateError}
      />

      <BestellungenMobileCards
        orders={orders}
        open={open}
        setOpen={setOpen}
        updateStatus={updateStatus}
        isUpdating={isUpdating}
        updateError={updateError}
      />

      <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
        <button
          disabled={!hasPrevPage}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-4 py-2 rounded-lg border border-gray-200 text-sm
                     disabled:opacity-40 disabled:cursor-not-allowed
                     hover:bg-gray-50"
        >
          Zurück
        </button>

        <span className="text-sm text-gray-600">Seite {currentPage}</span>

        <button
          disabled={!hasNextPage}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-4 py-2 rounded-lg border border-gray-200 text-sm
                     disabled:opacity-40 disabled:cursor-not-allowed
                     hover:bg-gray-50"
        >
          Weiter
        </button>
      </div>
    </div>
  );
};

export default BestellungenTable;
