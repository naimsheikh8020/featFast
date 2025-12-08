import { useState } from "react";
import StatusToggle from "./StatusToggle";
import ChannelBadge from "./ChannelBadge";
import { initialProducts } from "./products.data";

const ProdukteTable = () => {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("Alle");
  const [categoryFilter, setCategoryFilter] = useState("Alle");
  const [statusFilter, setStatusFilter] = useState("Alle");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const toggleStatus = (id: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, isActive: !p.isActive } : p
      )
    );
  };

  const filteredProducts = products.filter((p) => {
    if (!p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (brandFilter !== "Alle" && p.brand !== brandFilter) return false;
    if (categoryFilter !== "Alle" && p.category !== categoryFilter) return false;
    if (statusFilter !== "Alle") {
      if (statusFilter === "Aktiv" && !p.isActive) return false;
      if (statusFilter === "Inaktiv" && p.isActive) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-full bg-white px-8 py-10 rounded-xl shadow">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Produktübersicht
            </h1>
            <p className="text-sm text-gray-500">
              {filteredProducts.length} Produkte insgesamt
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-3">
            <input
              type="text"
              placeholder="Produkte suchen…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg text-sm"
            />

            <div className="hidden md:flex gap-3">
              <select
                value={brandFilter}
                onChange={(e) => setBrandFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm"
              >
                <option value="Alle">Alle Marken</option>
                <option value="Nike">Nike</option>
                <option value="Adidas">Adidas</option>
                <option value="New Balance">New Balance</option>
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm"
              >
                <option value="Alle">Alle Kategorien</option>
                <option value="Sport">Sport</option>
                <option value="Lauf">Lauf</option>
                <option value="Alltag">Alltag</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm"
              >
                <option value="Alle">Alle Status</option>
                <option value="Aktiv">Aktiv</option>
                <option value="Inaktiv">Inaktiv</option>
              </select>
            </div>

            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="md:hidden border border-gray-300 rounded-lg px-4 py-2 text-sm"
            >
              Filter
            </button>
          </div>
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden md:block border border-gray-200 rounded-xl overflow-hidden overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200 text-sm">
              <tr>
                <th className="px-6 py-4 text-left">Produkt</th>
                <th className="px-6 py-4 text-left">Marke</th>
                <th className="px-6 py-4 text-left">Kategorie</th>
                <th className="px-6 py-4 text-left">Preis</th>
                <th className="px-6 py-4 text-left">Lager</th>
                <th className="px-6 py-4 text-left">Kanäle</th>
                <th className="px-6 py-4 text-left">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{p.name}</td>
                  <td className="px-6 py-4">{p.brand}</td>
                  <td className="px-6 py-4">{p.category}</td>
                  <td className="px-6 py-4 font-medium">€{p.price}</td>
                  <td className="px-6 py-4">{p.stock} Stk</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      {p.shop.map((c) => (
                        <ChannelBadge key={c} type={c} />
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusToggle
                      checked={p.isActive}
                      onChange={() => toggleStatus(p.id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARDS */}
        <div className="md:hidden space-y-3">
          {filteredProducts.map((p) => (
            <div key={p.id} className="border border-gray-200 rounded-xl p-4">
              <div className="flex justify-between">
                <div>
                  <h2 className="font-semibold">{p.name}</h2>
                  <p className="text-sm text-gray-500">{p.brand}</p>
                </div>
                <StatusToggle
                  checked={p.isActive}
                  onChange={() => toggleStatus(p.id)}
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="px-2 py-1 bg-gray-100 rounded-full">
                  {p.category}
                </span>
                <span className="px-2 py-1 bg-gray-100 rounded-full">
                  €{p.price}
                </span>
                <span className="px-2 py-1 bg-gray-100 rounded-full">
                  {p.stock} Stk
                </span>
              </div>

              <div className="mt-3 flex gap-2">
                {p.shop.map((c) => (
                  <ChannelBadge key={c} type={c} />
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ProdukteTable;
