import { useState } from "react";
import { useLanguageStore } from "../../store/useLanguageStore";

const transactions = [
  {
    date: "28.11.2025",
    number: "FE200500OP25",
    income: 150.0,
    fee: 15.0,
    other: 7.5,
    final: 132.5,
    status: "completed",
  },
  {
    date: "28.11.2025",
    number: "FE200500OP25",
    income: 150.0,
    fee: 10.0,
    other: 7.5,
    final: 140.0,
    status: "completed",
  },
  {
    date: "28.11.2025",
    number: "FE200500OP25",
    income: 150.0,
    fee: 10.0,
    other: 7.5,
    final: 265.0,
    status: "completed",
  },
  {
    date: "28.11.2025",
    number: "FE200500OP25",
    income: 300.0,
    fee: 10.0,
    other: 7.5,
    final: 134.0,
    status: "completed",
  },
  {
    date: "29.11.2025",
    number: "FE200500OP26",
    income: 200.0,
    fee: 12.0,
    other: 5.0,
    final: 183.0,
    status: "completed",
  },
];

const ITEMS_PER_PAGE = 4;

const Transaction = () => {
  const lang = useLanguageStore((state) => state.lang);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(transactions.length / ITEMS_PER_PAGE);

  const paginatedData = transactions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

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
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      {/* Header */}
      <div className="flex items-center py-6 pl-4 border-b border-gray-200">
        <h3 className="text-base font-semibold text-gray-900">
          {t.title}
        </h3>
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
            {paginatedData.map((tx, i) => (
              <tr key={i}>
                <td className="px-4 py-3">{tx.date}</td>
                <td className="px-4 py-3 font-medium">{tx.number}</td>
                <td className="px-4 py-3">{tx.income.toFixed(2)}</td>
                <td className="px-4 py-3">{tx.fee.toFixed(2)}</td>
                <td className="px-4 py-3">{tx.other.toFixed(2)}</td>
                <td className="px-4 py-3 font-medium">{tx.final.toFixed(2)}</td>
                <td className="px-4 py-3">
                  <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-700">
                    {t.completed}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CARDS — sm + md */}
      <div className="lg:hidden p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {paginatedData.map((tx, i) => (
          <div
            key={i}
            className="border border-gray-200 rounded-lg p-4 space-y-2"
          >
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">{t.date}</span>
              <span className="font-medium">{tx.date}</span>
            </div>

            <div className="flex justify-between text-xs">
              <span className="text-gray-500">{t.number}</span>
              <span className="font-medium">{tx.number}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-xs text-gray-500">{t.incomeAmount}</span>
              <span className="font-semibold">{tx.income.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-xs text-gray-500">{t.final}</span>
              <span className="font-semibold">{tx.final.toFixed(2)}</span>
            </div>

            <div className="pt-2">
              <span className="inline-block px-3 py-1 rounded-full text-xs bg-green-100 text-green-700">
                {t.completed}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="flex items-center justify-center gap-2 p-4 border-t border-gray-200">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className={`px-3 py-1 text-sm rounded border ${
            currentPage === 1
              ? "text-gray-400 border-gray-200"
              : "text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
        >
          {t.prev}
        </button>

        {Array.from({ length: totalPages }).map((_, i) => {
          const page = i + 1;
          return (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1 text-sm rounded border ${
                currentPage === page
                  ? "bg-green-600 text-white border-green-600"
                  : "border-gray-300 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {page}
            </button>
          );
        })}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className={`px-3 py-1 text-sm rounded border ${
            currentPage === totalPages
              ? "text-gray-400 border-gray-200"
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
