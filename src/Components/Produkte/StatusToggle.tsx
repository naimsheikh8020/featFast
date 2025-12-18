import { useState } from "react";
import { api } from "../../lib/axios";

type StatusToggleProps = {
  productId: number;
  checked: boolean;
  onSuccess?: () => void;
};

const StatusToggle = ({ productId, checked, onSuccess }: StatusToggleProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleToggle = async () => {
    setIsLoading(true);
    try {
      const newStatus = !checked;
      await api.patch(`/api/products/partner/${productId}/update/`, {
        is_active: newStatus,
      });
      
      // Call onSuccess to trigger cache invalidation
      onSuccess?.();
    } catch (error) {
      console.error("Failed to update product status:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <label className="inline-flex items-center cursor-pointer select-none">
      <input
        type="checkbox"
        className="sr-only peer"
        checked={checked}
        onChange={handleToggle}
        disabled={isLoading}
      />
      <div
        className={`
          relative w-9 h-5 bg-gray-300
          rounded-full
          peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-200
          after:content-['']
          after:absolute after:top-[2px] after:left-[2px]
          after:w-4 after:h-4 after:bg-white after:rounded-full after:transition-all
          peer-checked:bg-green-600
          peer-checked:after:translate-x-4
          ${isLoading ? "opacity-50" : ""}
        `}
      />
      <span
        className={`
          ml-2
          text-xs md:text-sm font-medium text-gray-700
          inline-block w-[60px] text-left
          ${isLoading ? "opacity-50" : ""}
        `}
      >
        {isLoading ? "..." : checked ? "Aktiv" : "Inaktiv"}
      </span>
    </label>
  );
};

export default StatusToggle;