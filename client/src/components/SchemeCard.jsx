import React from "react";

function SchemeCard({
  scheme,
  isSaved,
  onToggleSave,
  onCheckDetail,
  variant = "landing",
}) {

  // =========================
  // WRAPPER STYLE
  // =========================

  let wrapperClass =
    "bg-white dark:bg-neutral-900 p-6 flex flex-col justify-between transition ";

  if (variant === "landing") {

    wrapperClass +=
      "rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 hover:border-orange-100 transition-all duration-300 transform hover:-translate-y-1.5";

  } else if (
    variant === "recommendation"
  ) {

    wrapperClass +=
      "border-2 border-orange-200 rounded-2xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1 relative";

  } else if (variant === "saved") {

    wrapperClass +=
      "rounded-2xl shadow-sm border border-orange-100 hover:shadow-md";

  } else if (variant === "catalog") {

    wrapperClass +=
      "rounded-2xl border border-gray-200 hover:shadow-md";
  }

  // =========================
  // BADGE STYLE
  // =========================

  const getBadgeStyle = () => {

    if (variant === "saved") {

      return "bg-gray-50 text-gray-600 border-gray-200";

    }

    return "bg-orange-50 text-orange-700 border-orange-100";
  };

  return (
    <div className={wrapperClass}>

      {/* RECOMMENDATION BADGE */}
      {variant === "recommendation" && (

        <div className="absolute -top-3 left-4 bg-gradient-to-r from-orange-600 to-amber-500 text-white font-extrabold text-[9px] uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">

          High Match

        </div>

      )}

      <div className={variant === "recommendation" ? "mt-2" : ""}>

        {/* TOP */}
        <div className="flex justify-between items-start mb-4">

          <span
            className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${getBadgeStyle()}`}
          >

            {
              scheme[
                "Assigned Category"
              ]
            }

          </span>

          {variant !== "saved" ? (

            <div className="bg-orange-50 p-2.5 rounded-xl border border-orange-100 flex items-center justify-center shrink-0 text-orange-600">

              📄

            </div>

          ) : (

            <button
              onClick={() =>
                onToggleSave(
                  scheme.id
                )
              }
              className="text-orange-600 hover:text-orange-700"
            >

              🔖

            </button>

          )}

        </div>

        {/* SCHEME TYPE */}
        <span className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">

          {
            scheme[
              "Scheme Type"
            ]
          }

        </span>

        {/* TITLE */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 leading-snug">

          {
            scheme[
              "Scheme Name"
            ]
          }

        </h3>

        {/* DESCRIPTION */}
        <p className="text-sm text-gray-500 line-clamp-3 leading-relaxed mb-4">

          {
            scheme[
              "Benefits of Scheme"
            ]
          }

        </p>

      </div>

      {/* BENEFITS */}
      <div>

        <div className="bg-orange-50 rounded-xl px-4 py-3 border border-dashed border-orange-200 mb-5">

          <span className="block text-[10px] uppercase font-bold text-orange-800 tracking-wider">

            {variant === "saved"
              ? "Saved Benefit"
              : "Primary Benefit"}

          </span>

          <span className="text-sm font-extrabold text-orange-950 leading-tight">

            {
              scheme[
                "Benefits of Scheme"
              ]
            }

          </span>

        </div>

        {/* BUTTONS */}
        <div className="flex items-center gap-2">

          {/* SAVE BUTTON */}
          {variant !== "saved" && (

            <button
              onClick={() =>
                onToggleSave(
                  scheme.id
                )
              }
              className={`p-3 rounded-xl border transition-all ${
                isSaved
                  ? "bg-orange-50 border-orange-200 text-orange-600"
                  : "border-gray-200 text-gray-400 hover:bg-gray-50"
              }`}
            >

              🔖

            </button>

          )}

          {/* LANDING */}
          {variant === "landing" && (

            <button
              onClick={() =>
                onCheckDetail(
                  scheme
                )
              }
              className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl transition-all duration-200 shadow-sm"
            >

              Check & Apply

            </button>

          )}

          {/* RECOMMENDATION */}
          {variant === "recommendation" && (

            <button
              onClick={() =>
                onCheckDetail(
                  scheme
                )
              }
              className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 rounded-xl text-sm transition"
            >

              Apply Now

            </button>

          )}

          {/* SAVED */}
          {variant === "saved" && (

            <button
              onClick={() =>
                onCheckDetail(
                  scheme
                )
              }
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 rounded-xl text-sm transition"
            >

              Open Checklist & Apply

            </button>

          )}

          {/* CATALOG */}
          {variant === "catalog" && (

            <button
              onClick={() =>
                onCheckDetail(
                  scheme
                )
              }
              className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 rounded-xl text-sm transition"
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