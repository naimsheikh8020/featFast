import { useEffect, useState } from "react";
import { api } from "../../lib/axios";

/* -------------------- Types -------------------- */

type ApiProduct = {
  id: number;
  name: string;
  colors: { id: number; hex_code: string }[];
  sizes: { id: number; size: string }[];
};

type Warehouse = {
  id: number;
  name: string;
  address: string;
};

type SizeRow = {
  id: string;
  size: string;
  stock: string;
};

type Props = {
  onClose: () => void;
};

/* -------------------- Styles -------------------- */

const inputBase =
  "mt-1 w-full rounded-lg px-3 py-2 text-sm border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100";

const labelClass = "text-sm font-medium text-gray-700";
const requiredStar = <span className="text-red-500 ml-0.5">*</span>;

/* -------------------- Component -------------------- */

const ProduktFormModal = ({ onClose }: Props) => {
  /* UI */
  const [visible, setVisible] = useState(true);

  /* Product search */
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] =
    useState<ApiProduct | null>(null);

  /* Form state */
  const [selectedColors, setSelectedColors] = useState<number[]>([]);
  const [sizes, setSizes] = useState<SizeRow[]>([
    { id: crypto.randomUUID(), size: "", stock: "" },
  ]);
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [channels, setChannels] = useState<string[]>([]); // UI only

  /* Warehouses */
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);

  const isProductSelected = !!selectedProduct;

  /* -------------------- Helpers -------------------- */

  const closeWithAnimation = () => {
    setVisible(false);
    setTimeout(onClose, 250);
  };

  const blockInvalidNumberInput = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (["-", "e", "E"].includes(e.key)) e.preventDefault();
  };

  const toggleChannel = (channel: string) => {
    setChannels((prev) =>
      prev.includes(channel)
        ? prev.filter((c) => c !== channel)
        : [...prev, channel]
    );
  };

  const toggleColor = (colorId: number) => {
    setSelectedColors((prev) =>
      prev.includes(colorId)
        ? prev.filter((c) => c !== colorId)
        : [...prev, colorId]
    );
  };

  const updateSizeRow = (
    id: string,
    field: keyof SizeRow,
    value: string
  ) => {
    setSizes((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const addSizeRow = () => {
    setSizes((prev) => [
      ...prev,
      { id: crypto.randomUUID(), size: "", stock: "" },
    ]);
  };

  /* -------------------- Used sizes (KEY LOGIC) -------------------- */

  const usedSizes = sizes.map((s) => s.size).filter(Boolean);

  /* -------------------- API: product search -------------------- */

  useEffect(() => {
    if (!search.trim()) {
      setProducts([]);
      return;
    }

    const fetchProducts = async () => {
      try {
        const res = await api.get("/api/products/all/", {
          params: { search },
        });
        setProducts(res.data.results);
      } catch {
        setProducts([]);
      }
    };

    fetchProducts();
  }, [search]);

  /* -------------------- API: warehouses -------------------- */

  useEffect(() => {
    const fetchWarehouses = async () => {
      try {
        const res = await api.get("/api/warehouse/");
        setWarehouses(res.data);
      } catch {}
    };

    fetchWarehouses();
  }, []);

  /* -------------------- Keyboard navigation -------------------- */

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!search || products.length === 0) return;

      if (e.key === "ArrowDown") {
        setActiveIndex((i) => Math.min(i + 1, products.length - 1));
      }

      if (e.key === "ArrowUp") {
        setActiveIndex((i) => Math.max(i - 1, 0));
      }

      if (e.key === "Enter") {
        handleSelectProduct(products[activeIndex]);
      }

      if (e.key === "Escape") {
        closeWithAnimation();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [search, products, activeIndex]);

  /* -------------------- Handlers -------------------- */

  const handleSelectProduct = (product: ApiProduct) => {
    setSelectedProduct(product);
    setSearch("");
    setProducts([]);
    setSelectedColors([]);
    setSizes([{ id: crypto.randomUUID(), size: "", stock: "" }]);
  };

  const removeSelectedProduct = () => {
    setSelectedProduct(null);
    setSearch("");
    setSelectedColors([]);
    setSizes([{ id: crypto.randomUUID(), size: "", stock: "" }]);
    setPrice("");
    setLocation("");
    setChannels([]);
  };

  const isFormValid =
    isProductSelected &&
    selectedColors.length > 0 &&
    sizes.some((s) => s.size && s.stock) &&
    price !== "" &&
    Number(price) >= 0 &&
    location !== "";

  /* -------------------- SUBMIT -------------------- */

  const handleSubmit = async () => {
    if (!isFormValid || !selectedProduct) return;

    const payload = {
      price: Number(price),
      colors: selectedColors,
      sizes: sizes
        .filter((s) => s.size && s.stock)
        .map((s) => {
          const sizeObj = selectedProduct.sizes.find(
            (ps) => ps.size === s.size
          );

          return {
            size_id: sizeObj?.id,
            quantity: Number(s.stock),
          };
        }),
      warehouse_id: Number(location),
    };

    if (payload.sizes.some((s) => !s.size_id)) return;

    try {
      await api.patch(
        `/api/products/partner/${selectedProduct.id}/add/`,
        payload
      );
      closeWithAnimation();
    } catch (err) {
      console.error("Product add failed", err);
    }
  };

  /* -------------------- Render -------------------- */

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm transition ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      onClick={closeWithAnimation}
    >
      <div
        className={`bg-white w-full max-w-lg rounded-2xl p-6 space-y-5 shadow-xl transition ${
          visible ? "scale-100" : "scale-95"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">Neues Produkt hinzufügen</h2>
          <button onClick={closeWithAnimation}>✕</button>
        </div>

        {/* Selected product */}
        {selectedProduct && (
          <div className="flex justify-between bg-blue-50 border rounded-lg px-3 py-2">
            <span>{selectedProduct.name}</span>
            <button onClick={removeSelectedProduct}>Entfernen</button>
          </div>
        )}

        {/* Search */}
        {!selectedProduct && (
          <div className="relative">
            <label className={labelClass}>
              Produkt suchen {requiredStar}
            </label>
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setActiveIndex(0);
              }}
              className={inputBase}
            />

            {products.length > 0 && (
              <div className="absolute w-full bg-white border rounded-lg mt-1">
                {products.map((p, i) => (
                  <button
                    key={p.id}
                    onClick={() => handleSelectProduct(p)}
                    className={`block w-full px-3 py-2 text-left text-sm ${
                      i === activeIndex
                        ? "bg-blue-100"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Colors */}
        {selectedProduct && (
          <div>
            <label className={labelClass}>
              Farben {requiredStar}
            </label>
            <div className="flex gap-2 flex-wrap mt-2">
              {selectedProduct.colors.map((c) => (
                <button
                  key={c.id}
                  onClick={() => toggleColor(c.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${
                    selectedColors.includes(c.id)
                      ? "border-blue-600 ring-2 ring-blue-500"
                      : "border-gray-200"
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border"
                    style={{ backgroundColor: c.hex_code }}
                  />
                  <span className="text-xs font-mono">
                    {c.hex_code}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sizes */}
        {sizes.map((row, index) => (
          <div key={row.id} className="grid grid-cols-3 gap-2">
            <select
              value={row.size}
              onChange={(e) =>
                updateSizeRow(row.id, "size", e.target.value)
              }
              className={inputBase}
            >
              <option value="">Größe *</option>
              {selectedProduct?.sizes
                .filter(
                  (s) =>
                    !usedSizes.includes(s.size) ||
                    s.size === row.size
                )
                .map((s) => (
                  <option key={s.id} value={s.size}>
                    {s.size}
                  </option>
                ))}
            </select>

            <input
              type="number"
              min={0}
              value={row.stock}
              onKeyDown={blockInvalidNumberInput}
              onChange={(e) =>
                updateSizeRow(row.id, "stock", e.target.value)
              }
              className={inputBase}
              placeholder="Menge *"
            />

            {index === sizes.length - 1 && (
              <button onClick={addSizeRow} className="border rounded-lg">
                +
              </button>
            )}
          </div>
        ))}

        {/* Price */}
        <div>
          <label className={labelClass}>
            Preis (€) {requiredStar}
          </label>
          <input
            type="number"
            min={0}
            value={price}
            onKeyDown={blockInvalidNumberInput}
            onChange={(e) => setPrice(e.target.value)}
            className={inputBase}
          />
        </div>

        {/* Warehouse */}
        <div>
          <label className={labelClass}>
            Warehouse {requiredStar}
          </label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={inputBase}
          >
            <option value="">Standort wählen</option>
            {warehouses.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name} — {w.address}
              </option>
            ))}
          </select>
        </div>

        {/* Channels */}
        <div>
          <label className={labelClass}>Kanäle</label>
          {["Online", "Lokal"].map((c) => (
            <label key={c} className="flex gap-2 text-sm">
              <input
                type="checkbox"
                checked={channels.includes(c)}
                onChange={() => toggleChannel(c)}
              />
              {c}
            </label>
          ))}
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2">
          <button onClick={closeWithAnimation}>Abbrechen</button>
          <button
            disabled={!isFormValid}
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            Speichern
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProduktFormModal;