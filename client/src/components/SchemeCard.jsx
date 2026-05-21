import React from "react";

function SchemeCard({
  scheme,
  isSaved,
  onToggleSave,
  onCheckDetail,
  variant = "landing", // "landing" | "recommendation" | "saved" | "catalog"
}) {
  // Determine wrapper classes based on variant
  let wrapperClass = "bg-white p-6 flex flex-col justify-between transition ";
  if (variant === "landing") {
    wrapperClass += "rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 hover:border-orange-100 transition-all duration-300 transform hover:-translate-y-1.5";
  } else if (variant === "recommendation") {
    wrapperClass += "border-2 border-orange-200/80 rounded-2xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1 relative";
  } else if (variant === "saved") {
    wrapperClass += "rounded-2xl shadow-sm border border-orange-100 hover:shadow-md";
  } else if (variant === "catalog") {
    wrapperClass += "rounded-2xl border border-gray-200 hover:shadow-md";
  }

  return (
    <div className={wrapperClass}>
      {/* High-priority Recommendation Ribbon for recommendations */}
      {variant === "recommendation" && (
        <div className="absolute -top-3 left-4 bg-gradient-to-r from-orange-600 to-amber-500 text-white font-extrabold text-[9px] uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
          High Match (100% Eligible)
        </div>
      )}

      <div className={variant === "recommendation" ? "mt-2" : ""}>
        <div className="flex justify-between items-start mb-4">
          <span
            className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
              variant === "saved"
                ? "bg-gray-50 text-gray-600 border-gray-200"
                : scheme.badgeColor || "bg-orange-50 text-orange-700 border-orange-100"
            }`}
          >
            {scheme.category}
          </span>
          {variant !== "saved" ? (
            <div className="bg-orange-50 p-2.5 rounded-xl border border-orange-100 flex items-center justify-center shrink-0">
              {scheme.icon}
            </div>
          ) : (
            <button
              onClick={() => onToggleSave(scheme.id)}
              className="text-orange-600 hover:text-orange-700 cursor-pointer"
              title="Remove Bookmark"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>
          )}
        </div>

        <span className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
          {scheme.ministry}
        </span>

        <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 mb-2 leading-snug">
          {scheme.title}
        </h3>

        <p className="text-sm text-gray-500 line-clamp-3 leading-relaxed mb-4">
          {scheme.description}
        </p>
      </div>

      <div>
        <div className="bg-orange-50/50 rounded-xl px-4 py-3 border border-dashed border-orange-200 mb-5">
          <span className="block text-[10px] uppercase font-bold text-orange-800 tracking-wider">
            {variant === "saved" ? "Saved Benefit" : "Primary Benefit"}
          </span>
          <span className="text-sm font-extrabold text-orange-950 leading-tight">
            {scheme.benefit}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {variant !== "saved" && (
            <button
              onClick={() => onToggleSave(scheme.id)}
              className={`p-3 rounded-xl border transition-all cursor-pointer ${
                isSaved
                  ? "bg-orange-50 border-orange-200 text-orange-600"
                  : "border-gray-200 text-gray-450 hover:bg-gray-50"
              }`}
              title={isSaved ? "Saved Scheme" : "Save Scheme"}
            >
              <svg
                className="w-5 h-5"
                fill={isSaved ? "currentColor" : "none"}
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>
          )}

          {variant === "landing" && (
            <button
              onClick={() => onCheckDetail(scheme)}
              className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl transition-all duration-200 shadow-sm flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Check & Apply</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          {variant === "recommendation" && (
            <button
              onClick={() => onCheckDetail(scheme)}
              className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 rounded-xl text-sm transition flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <span>Apply Now</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          {variant === "saved" && (
            <button
              onClick={() => onCheckDetail(scheme)}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 rounded-xl text-sm transition flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <span>Open Checklist & Apply</span>
            </button>
          )}

          {variant === "catalog" && (
            <button
              onClick={() => onCheckDetail(scheme)}
              className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 rounded-xl text-sm transition cursor-pointer"
            >
              Details
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default SchemeCard;
