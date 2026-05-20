const colors = {
  pending: "bg-amber-100 text-amber-800",
  resolved: "bg-emerald-100 text-emerald-800",
  rejected: "bg-red-100 text-red-800",
  in_progress: "bg-blue-100 text-blue-800",
  default: "bg-gray-100 text-gray-700",
};

function StatusBadge({ status = "default" }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-black uppercase tracking-wide ${colors[status] || colors.default}`}>
      {String(status).replaceAll("_", " ")}
    </span>
  );
}

export default StatusBadge;
