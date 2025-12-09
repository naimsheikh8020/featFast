import { useState } from "react";
import type { Product, ChannelType } from "./products.data";

type Props = {
  product: Product;
  onClose: () => void;
  onSave: (updated: Product) => void;
};

const EditProductModal = ({ product, onClose, onSave }: Props) => {
  const [price, setPrice] = useState(product.price.toString());
  const [stock, setStock] = useState(product.stock.toString());
  const [channels, setChannels] = useState<ChannelType[]>(product.shop);

  const toggleChannel = (channel: ChannelType) => {
    setChannels((prev) =>
      prev.includes(channel)
        ? prev.filter((c) => c !== channel)
        : [...prev, channel]
    );
  };

  const isFormValid =
    price.trim() !== "" &&
    stock.trim() !== "" &&
    channels.length > 0;

  const handleSubmit = () => {
    if (!isFormValid) return;

    onSave({
      ...product,
      price: Number(price),
      stock: Number(stock),
      shop: channels,
    });

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-lg mx-4 rounded-xl shadow-xl p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">Produkt bearbeiten</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            ✕
          </button>
        </div>

        {/* READ ONLY INFO */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
          <div>
            <label className="font-medium">Produkt</label>
            <p className="mt-1 text-gray-600">{product.name}</p>
          </div>
          <div>
            <label className="font-medium">Marke</label>
            <p className="mt-1 text-gray-600">{product.brand}</p>
          </div>
          <div>
            <label className="font-medium">Kategorie</label>
            <p className="mt-1 text-gray-600">{product.category}</p>
          </div>
        </div>

        {/* EDITABLE FIELDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="text-sm font-medium">Preis (€)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="
                mt-1 w-full rounded-lg px-3 py-2
                border border-gray-100
                focus:outline-none
                focus:border-green-500
                focus:ring-2 focus:ring-green-200
              "
            />
          </div>

          <div>
            <label className="text-sm font-medium">Lager</label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="
                mt-1 w-full rounded-lg px-3 py-2
                border border-gray-100
                focus:outline-none
                focus:border-green-500
                focus:ring-2 focus:ring-green-200
              "
            />
          </div>

          <div>
            <label className="text-sm font-medium">Kanäle</label>
            <div className="flex flex-col gap-1 mt-1">
              {(["online", "local"] as ChannelType[]).map((c) => (
                <label key={c} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={channels.includes(c)}
                    onChange={() => toggleChannel(c)}
                    className="accent-green-600"
                  />
                  {c === "online" ? "Online" : "Lokal"}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-2 pt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-100"
          >
            Abbrechen
          </button>
          <button
            disabled={!isFormValid}
            onClick={handleSubmit}
            className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 disabled:opacity-50"
          >
            Speichern
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProductModal;
