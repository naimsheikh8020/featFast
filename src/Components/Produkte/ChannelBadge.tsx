
type ChannelBadgeProps = {
  type: "online" | "local";
};

const ChannelBadge = ({ type }: ChannelBadgeProps) => {
  const styles = {
    online: "bg-green-500 text-white",
    local: "bg-gray-900 text-white",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${styles[type]}`}
    >
      {type === "online" ? "Online" : "Lokal"}
    </span>
  );
};

export default ChannelBadge;
