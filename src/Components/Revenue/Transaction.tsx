import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLanguageStore } from "../../store/useLanguageStore";
import { getPartnerIncome } from "../../api/getPartnerIncome";

const Transaction = () => {
  const lang = useLanguageStore((state) => state.lang);
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["partnerIncome", currentPage],
    queryFn: () => getPartnerIncome(currentPage),
  });

  const transactions = (data as any)?.results ?? [];

  const t = {
    title: lang === "german" ? "Transaktionsübersicht" : "Panoramica transazioni",
    date: lang === "german" ? "Datum" : "Data",
    number: lang === "german" ? "Transaktionsnummer" : "Numero transazione",
    incomeAmount: lang === "german" ? "Einnahmen" : "Importo",
    fee: lang === "german" ? "FeetFirst Gebühren" : "Commissioni FeetFirst",
    other: lang === "german" ? "Sonstiges" : "Altro",
    final: lang === "german" ? "Endbetrag" : "Ricavo finale",
    completed: lang === "german" ? "Abgeschlossen" : "Completato",
    prev: lang === "german" ? "Zurück" : "Indietro",
    next: lang === "german" ? "Weiter" : "Avanti",
    loading: lang === "german" ? "Lädt..." : "Caricamento...",
    error: lang === "german" ? "Fehler beim Laden" : "Errore nel caricamento",
  };

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString(
      lang === "german" ? "de-DE" : "it-IT"
    );

  /* ---------------- LOADING ---------------- */

  if (isLoading && !data) {
    return (
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="flex items-center py-6 pl-4 border-b border-gray-200">
          <h3 className="text-base font-semibold text-gray-900">{t.title}</h3>
        </div>
        <div className="p-8 text-center text-gray-500">{t.loading}</div>
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */

  if (isError || !data) {
    return (
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="flex items-center py-6 pl-4 border-b border-gray-200">
          <h3 className="text-base font-semibold text-gray-900">{t.title}</h3>
        </div>
        <div className="p-8 text-center text-red-500">{t.error}</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      {/* Header */}
      <div className="flex items-center py-6 pl-4 border-b border-gray-200">
        <h3 className="text-base font-semibold text-gray-900">{t.title}</h3>
      </div>

      {/* TABLE — lg only */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="min-w-[900px] w-full text-sm">
          <thead className="bg-green-50 border-b border-gray-200">
            <tr className="text-left text-gray-700">
              <th className="px-4 py-3">{t.date}</th>
              <th className="px-4 py-3">{t.number}</th>
              <th className="px-4 py-3">{t.incomeAmount}</th>
              <th className="px-4 py-3">{t.fee}</th>
              <th className="px-4 py-3">{t.other}</th>
              <th className="px-4 py-3">{t.final}</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {transactions.map((tx: any, index: number) => (
              <tr key={`${tx.tnx_id}-${index}`}>
                <td className="px-4 py-3">{formatDate(tx.date)}</td>
                <td className="px-4 py-3 font-medium">{tx.tnx_id}</td>
                <td className="px-4 py-3">
                  {Number(tx.amount || 0).toFixed(2)}
                </td>
                <td className="px-4 py-3">
                  {Number(tx.fees || 0).toFixed(2)}
                </td>
                <td className="px-4 py-3">
                  {Number(tx.other || 0).toFixed(2)}
                </td>
                <td className="px-4 py-3 font-medium">
                  {Number(tx.revenue || 0).toFixed(2)}
                </td>
                <td className="px-4 py-3">
                  <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-700">
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CARDS — sm + md */}
      <div className="lg:hidden p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {transactions.map((tx: any, index: number) => (
          <div
            key={`${tx.tnx_id}-${index}`}
            className="border border-gray-200 rounded-lg p-4 space-y-2"
          >
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">{t.date}</span>
              <span className="font-medium">{formatDate(tx.date)}</span>
            </div>

            <div className="flex justify-between text-xs">
              <span className="text-gray-500">{t.number}</span>
              <span className="font-medium">{tx.tnx_id}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-xs text-gray-500">{t.incomeAmount}</span>
              <span className="font-semibold">
                {Number(tx.amount || 0).toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-xs text-gray-500">{t.final}</span>
              <span className="font-semibold">
                {Number(tx.revenue || 0).toFixed(2)}
              </span>
            </div>

            <div className="pt-2">
              <span className="inline-block px-3 py-1 rounded-full text-xs bg-green-100 text-green-700">
                {tx.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION — API DRIVEN */}
      <div className="flex items-center justify-between p-4 border-t border-gray-200">
        <button
          disabled={!(data as any)?.previous}
          onClick={() => setCurrentPage((p) => p - 1)}
          className={`px-4 py-2 text-sm rounded border ${
            !(data as any)?.previous
              ? "text-gray-400 border-gray-200 cursor-not-allowed"
              : "text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
        >
          {t.prev}
        </button>

        <button
          disabled={!(data as any)?.next}
          onClick={() => setCurrentPage((p) => p + 1)}
          className={`px-4 py-2 text-sm rounded border ${
            !(data as any)?.next
              ? "text-gray-400 border-gray-200 cursor-not-allowed"
              : "text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
        >
          {t.next}
        </button>
      </div>
    </div>
  );
};

export default Transaction;
