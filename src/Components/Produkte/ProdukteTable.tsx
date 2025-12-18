import { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../../lib/axios";
import StatusToggle from "./StatusToggle";
import ChannelBadge from "./ChannelBadge";
import EditProductModal from "./EditProductModal";
import { Ellipsis } from "lucide-react";

/* ---------------- TYPES ---------------- */

type ApiProduct = {
  id: number;
  name: string;
  brand: string;
  sub_category: string;
  price: string;
  stock_quantity: number;
  is_active: boolean;
  online: boolean;
  local: boolean;
};

export type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  stock: number;
  shop: ("online" | "local")[];
  isActive: boolean;
};

const ITEMS_PER_PAGE = 5;

/* ---------------- DEBOUNCE HOOK ---------------- */

function useDebounce<T>(value: T, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

/* ---------------- MAPPER ---------------- */

const mapApiProductToProduct = (p: ApiProduct): Product => ({
  id: p.id,
  name: p.name,
  brand: p.brand,
  category: p.sub_category,
  price: Number(p.price),
  stock: p.stock_quantity,
  shop: [
    ...(p.online ? ["online"] : []),
    ...(p.local ? ["local"] : []),
  ],
  isActive: p.is_active,
});

/* ---------------- COMPONENT ---------------- */

const ProdukteTable = () => {
  const queryClient = useQueryClient();

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  /* -------- SEARCH STATE -------- */

  const normalizedSearch = search.trim().toLowerCase();
  const debouncedSearch = useDebounce(normalizedSearch, 400);
  const isSearchActive = debouncedSearch.length >= 2;

  /* -------- RESET PAGE ON SEARCH CHANGE -------- */
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  /* -------- QUERY KEY -------- */
  const queryKey = useMemo(
    () =>
      isSearchActive
        ? ["products", "search", debouncedSearch, page]
        : ["products", "list", page],
    [isSearchActive, debouncedSearch, page]
  );

  /* -------- FETCH (NO LOADING UI) -------- */
  const { data } = useQuery({
    queryKey,
    queryFn: async () => {
      const res = await api.get("/api/products/partner/", {
        params: {
          page,
          ...(isSearchActive && { search: debouncedSearch }),
        },
      });
      return res.data;
    },
    keepPreviousData: true,
    staleTime: 30_000, // optional: reduces refetch noise
  });

  const products: Product[] =
    data?.results?.map(mapApiProductToProduct) ?? [];

  const totalPages = Math.ceil((data?.count ?? 0) / ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-full bg-white px-6 md:px-8 py-8 md:py-10 rounded-xl shadow">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Produktübersicht
            </h1>
            <p className="text-sm text-gray-500">
              {data?.count ?? 0} Produkte insgesamt
            </p>
          </div>

          <input
            type="text"
            placeholder="Produkte suchen…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg text-sm"
          />
        </div>

        {/* ---------------- MOBILE ---------------- */}
        <div className="md:hidden space-y-4">
          {products.length === 0 ? (
            <div className="text-center text-sm text-gray-500 py-10">
              No data found
            </div>
          ) : (
            products.map((p) => (
              <div
                key={p.id}
                className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{p.name}</h3>
                    <p className="text-sm text-gray-500">{p.brand}</p>
                    <p className="text-sm text-gray-500">{p.category}</p>
                  </div>

                  <button
                    onClick={() => setEditingProduct(p)}
                    className="text-green-600 hover:bg-gray-100 p-1 rounded"
                  >
                    <Ellipsis size={18} />
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-gray-400">Preis</p>
                    <p className="font-medium">€{p.price}</p>
                  </div>

                  <div>
                    <p className="text-gray-400">Lager</p>
                    <p className="font-medium">{p.stock}</p>
                  </div>

                  <div>
                    <p className="text-gray-400">Kanäle</p>
                    <div className="flex gap-2 mt-1">
                      {p.shop.map((c) => (
                        <ChannelBadge key={c} type={c} />
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-gray-400">Status</p>
                    <StatusToggle
                      productId={p.id}
                      checked={p.isActive}
                      onSuccess={() =>
                        queryClient.invalidateQueries({
                          queryKey: ["products"],
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* ---------------- DESKTOP ---------------- */}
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
              {products.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-10 text-center text-sm text-gray-500"
                  >
                    No data found
                  </td>
                </tr>
              ) : (
                products.map((p) => (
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
                        productId={p.id}
                        checked={p.isActive}
                        onSuccess={() =>
                          queryClient.invalidateQueries({
                            queryKey: ["products"],
                          })
                        }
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
                ))
              )}
            </tbody>
          </table>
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
          onSave={() => setEditingProduct(null)}
        />
      )}
    </div>
  );
};

export default ProdukteTable;
