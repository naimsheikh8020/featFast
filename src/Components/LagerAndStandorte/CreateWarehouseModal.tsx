import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguageStore } from "../../store/useLanguageStore";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; address: string }) => void;
  isLoading: boolean;
}

const CreateWarehouseModal = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
}: Props) => {
  const lang = useLanguageStore((state) => state.lang);
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      const timer = setTimeout(() => setMounted(false), 250);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!mounted) return null;

  const handleSubmit = () => {
    if (!name.trim() || !address.trim()) return;
    onSubmit({ name, address });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`
          absolute inset-0
          bg-slate-900/40 backdrop-blur-md
          transition-opacity duration-250 ease-out
          ${isOpen ? "opacity-100" : "opacity-0"}
        `}
      />

      {/* Modal */}
      <div
        className={`
          relative z-10 w-full max-w-md
          bg-white rounded-xl p-6
          transform transition-all duration-250 ease-out
          ${isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95"}
        `}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
        >
          <X size={18} />
        </button>

        <h2 className="text-xl font-semibold mb-4">
          {lang === "german" ? "Neues Lager" : "Nuovo magazzino"}
        </h2>

        <div className="space-y-4">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={lang === "german" ? "Name" : "Nome"}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
          />

          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder={lang === "german" ? "Adresse" : "Indirizzo"}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm resize-none h-24 focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50"
          >
            {lang === "german" ? "Abbrechen" : "Annulla"}
          </button>

          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="px-4 py-2 text-sm bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading
              ? lang === "german"
                ? "Erstellen..."
                : "Creazione..."
              : lang === "german"
              ? "Erstellen"
              : "Crea"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateWarehouseModal;
