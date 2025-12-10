import { useState } from "react";
import StatusToggle from "./StatusToggle";
import ChannelBadge from "./ChannelBadge";
import EditProductModal from "./EditProductModal";
import { initialProducts, type Product } from "./products.data";
import { Ellipsis } from "lucide-react";

const ITEMS_PER_PAGE = 5;

const ProdukteTable = () => {
  const [products, setProducts] = useState(initialProducts);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("Alle");
  const [categoryFilter, setCategoryFilter] = useState("Alle");
  const [statusFilter, setStatusFilter] = useState("Alle");
  const [page, setPage] = useState(1);

  const toggleStatus = (id: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, isActive: !p.isActive } : p
      )
    );
  };

  const updateProduct = (updated: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updated.id ? updated : p))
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

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const paginatedProducts = filteredProducts.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-full bg-white px-6 md:px-8 py-8 md:py-10 rounded-xl shadow">

        {/* HEADER + FILTERS */}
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
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg text-sm"
            />

            <select
              value={brandFilter}
              onChange={(e) => {
                setBrandFilter(e.target.value);
                setPage(1);
              }}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm"
            >
              <option value="Alle">Alle Marken</option>
              <option value="Nike">Nike</option>
              <option value="Adidas">Adidas</option>
              <option value="New Balance">New Balance</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setPage(1);
              }}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm"
            >
              <option value="Alle">Alle Kategorien</option>
              <option value="Sport">Sport</option>
              <option value="Lauf">Lauf</option>
              <option value="Alltag">Alltag</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm"
            >
              <option value="Alle">Alle Status</option>
              <option value="Aktiv">Aktiv</option>
              <option value="Inaktiv">Inaktiv</option>
            </select>
          </div>
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden md:block border border-gray-100 rounded-xl overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 text-sm border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-left">Produkt</th>
                <th className="px-6 py-4 text-left">Marke</th>
                <th className="px-6 py-4 text-left">Kategorie</th>
                <th className="px-6 py-4 text-left">Preis</th>
                <th className="px-6 py-4 text-left">Lager</th>
                <th className="px-6 py-4 text-left">Kanäle</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-left">Aktion</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedProducts.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{p.name}</td>
                  <td className="px-6 py-4">{p.brand}</td>
                  <td className="px-6 py-4">{p.category}</td>
                  <td className="px-6 py-4">€{p.price}</td>
                  <td className="px-6 py-4">{p.stock}</td>
                  <td className="px-6 py-4 flex gap-2">
                    {p.shop.map((c) => (
                      <ChannelBadge key={c} type={c} />
                    ))}
                  </td>
                  <td className="px-6 py-4">
                    <StatusToggle
                      checked={p.isActive}
                      onChange={() => toggleStatus(p.id)}
                    />
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setEditingProduct(p)}
                      className="text-green-600 hover:bg-gray-100 p-1 rounded"
                    >
                      <Ellipsis size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARD VIEW */}
        <div className="md:hidden space-y-4">
          {paginatedProducts.map((p) => (
            <div
              key={p.id}
              className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm"
            >
              <div className="flex justify-between">
                <div>
                  <h2 className="font-semibold">{p.name}</h2>
                  <p className="text-sm text-gray-500">{p.brand}</p>
                  <p className="text-sm text-gray-500">{p.category}</p>
                </div>

                <button
                  onClick={() => setEditingProduct(p)}
                  className="text-green-600 p-1 rounded hover:bg-gray-100"
                >
                  <Ellipsis size={20} />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-2 text-xs">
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

              <div className="mt-3">
                <StatusToggle
                  checked={p.isActive}
                  onChange={() => toggleStatus(p.id)}
                />
              </div>
            </div>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="flex justify-between items-center mt-6">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-lg border border-gray-200 text-sm hover:bg-gray-100 disabled:opacity-40"
          >
            ← Previous
          </button>

          <span className="text-sm text-gray-600">
            Page {page} of {totalPages || 1}
          </span>

          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages || totalPages === 0}
            className="px-4 py-2 rounded-lg border border-gray-200 text-sm hover:bg-gray-100 disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      </div>

      {editingProduct && (
        <EditProductModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={updateProduct}
        />
      )}
    </div>
  );
};

export default ProdukteTable;
