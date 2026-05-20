function Toast({ message, type = "success", visible = false }) {
  if (!visible) return null;

  const bgColor = {
    success: "bg-emerald-600",
    error: "bg-red-600",
    info: "bg-blue-600",
    warning: "bg-amber-600",
  }[type];

  const icon = {
    success: "✓",
    error: "✕",
    info: "ℹ",
    warning: "⚠",
  }[type];

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fadeIn">
      <div className={`${bgColor} text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 max-w-md border border-white/20 backdrop-blur-sm`}>
        <span className="text-xl font-bold">{icon}</span>
        <span className="font-medium text-sm">{message}</span>
      </div>
    </div>
  );
}

export default Toast;
