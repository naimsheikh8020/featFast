import { useEffect, useState } from "react";

const MOCK_PRODUCTS = [
  "Nike Air Max 270",
  "Adidas Ultraboost 22",
  "Puma RS-X",
  "New Balance 550",
  "Nike Dunk Low",
  "Asics Gel-Kayano 30",
];

type Props = {
  onClose: () => void;
};

const ProduktFormModal = ({ onClose }: Props) => {
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [channels, setChannels] = useState<string[]>([]);

  const toggleChannel = (channel: string) => {
    setChannels((prev) =>
      prev.includes(channel)
        ? prev.filter((c) => c !== channel)
        : [...prev, channel]
    );
  };

  const filteredProducts = MOCK_PRODUCTS.filter((p) =>
    p.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelectProduct = (product: string) => {
    setSelectedProduct(product);
    setSearch("");
    setActiveIndex(0);
  };

  const removeSelectedProduct = () => {
    setSelectedProduct(null);
    setSearch("");
    setActiveIndex(0);
  };

  const isFormValid =
    !!selectedProduct &&
    price.trim() !== "" &&
    stock.trim() !== "" &&
    channels.length > 0;

  /* Keyboard navigation */
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!search || filteredProducts.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, filteredProducts.length - 1));
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      }

      if (e.key === "Enter") {
        e.preventDefault();
        handleSelectProduct(filteredProducts[activeIndex]);
      }

      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [search, filteredProducts, activeIndex, onClose]);

  const handleSubmit = () => {
    if (!isFormValid) return;

    console.log({
      selectedProduct,
      price,
      stock,
      channels,
    });

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose} // ✅ close on outside click
    >
      <div
        className="bg-white w-full max-w-lg mx-4 rounded-xl shadow-xl p-6 space-y-5"
        onClick={(e) => e.stopPropagation()} // ✅ prevent close on inner click
      >
        {/* HEADER */}
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">Neues Produkt hinzufügen</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        {/* SELECTED PRODUCT */}
        {selectedProduct && (
          <div className="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-lg px-3 py-2">
            <span className="text-sm font-medium text-blue-700">
              {selectedProduct}
            </span>
            <button
              type="button"
              onClick={removeSelectedProduct}
              className="text-blue-500 hover:text-blue-700 text-sm"
            >
              Entfernen
            </button>
          </div>
        )}

        {/* SEARCH (disabled when product selected) */}
        {!selectedProduct && (
          <div>
            <label className="text-sm font-medium">Produkt suchen</label>
            <input
              autoFocus
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setActiveIndex(0);
              }}
              placeholder="Produktname eingeben"
              className="mt-1 w-full border border-gray-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        )}

        {/* PRODUCT LIST */}
        {!selectedProduct && search.trim() !== "" && (
          <div className="max-h-40 overflow-y-auto border border-gray-100 rounded-lg divide-y divide-gray-100">
            {filteredProducts.map((product, index) => (
              <button
                key={product}
                type="button"
                onClick={() => handleSelectProduct(product)}
                className={`w-full text-left px-4 py-2 text-sm
                  ${index === activeIndex ? "bg-blue-100" : "hover:bg-gray-50"}`}
              >
                {product}
              </button>
            ))}

            {filteredProducts.length === 0 && (
              <p className="px-4 py-3 text-sm text-gray-500">
                Kein Produkt gefunden
              </p>
            )}
          </div>
        )}

        {/* FIELDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="text-sm font-medium">Preis (€)</label>
            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              type="number"
              className="mt-1 w-full border border-gray-100 rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Lager</label>
            <input
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              type="number"
              className="mt-1 w-full border border-gray-100 rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Kanäle</label>
            <div className="flex flex-col gap-1 mt-1">
              {["Online", "Lokal"].map((channel) => (
                <label key={channel} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={channels.includes(channel)}
                    onChange={() => toggleChannel(channel)}
                  />
                  {channel}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-2 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-100"
          >
            Abbrechen
          </button>

          <button
            type="button"
            disabled={!isFormValid}
            onClick={handleSubmit}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            Speichern
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProduktFormModal;



















