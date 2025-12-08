type StatusToggleProps = {
  checked: boolean;
  onChange: () => void;
};

const StatusToggle = ({ checked, onChange }: StatusToggleProps) => (
  <label className="inline-flex items-center cursor-pointer select-none">
    <input
      type="checkbox"
      className="sr-only peer"
      checked={checked}
      onChange={onChange}
    />
    <div
      className="
        relative w-9 h-5 bg-gray-300
        rounded-full
        peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-200
        after:content-['']
        after:absolute after:top-[2px] after:left-[2px]
        after:w-4 after:h-4 after:bg-white after:rounded-full after:transition-all
        peer-checked:bg-green-600
        peer-checked:after:translate-x-4
      "
    />
    <span
      className="
        ml-2
        text-xs md:text-sm font-medium text-gray-700
        inline-block w-[60px] text-left
      "
    >
      {checked ? "Aktiv" : "Inaktiv"}
    </span>
  </label>
);

export default StatusToggle;
