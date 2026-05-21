import React from "react";

const categoryMarks = {
  All: "ALL",
  Students: "EDU",
  Farmers: "AGR",
  Women: "WMN",
  "Senior Citizens": "SNR",
  Unemployed: "JOB",
  Startups: "NEW",
  Disability: "ACC",
};

const getSchemeValue = (scheme, keys, fallback = "") => {
  const value = keys
    .map((key) => scheme?.[key])
    .find((item) => item !== undefined && item !== null && `${item}`.trim());

  return value || fallback;
};

function SchemeCard({
  scheme,
  isSaved,
  onToggleSave,
  onCheckDetail,
  variant = "landing",
}) {
  const category = getSchemeValue(scheme, ["Assigned Category", "category"], "General");
  const type = getSchemeValue(scheme, ["Scheme Type", "type", "category"], "Scheme");
  const title = getSchemeValue(scheme, ["Scheme Name", "title", "name"], "Untitled Scheme");
  const benefits = getSchemeValue(
    scheme,
    ["Benefits of Scheme", "benefits", "description"],
    "Benefit information not available."
  );
  const eligibility = getSchemeValue(
    scheme,
    ["Eligibility Criteria", "eligibility_criteria"],
    "Open for eligible citizens with verified documents."
  );
  const mark = categoryMarks[category] || "GOV";

  let wrapperClass =
    "group flex h-full flex-col rounded-lg border bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl dark:bg-slate-900/85 ";

  if (variant === "recommendation") {
    wrapperClass += "border-orange-200 dark:border-orange-500/30";
  } else if (variant === "saved") {
    wrapperClass += "border-amber-200 dark:border-amber-500/30";
  } else {
    wrapperClass += "border-slate-200 dark:border-neutral-800";
  }

  const saveButtonClass = isSaved
    ? "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/15 dark:text-orange-200"
    : "border-slate-200 bg-white text-slate-500 hover:border-orange-200 hover:text-orange-600 dark:border-neutral-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-orange-500/40";

  return (
    <article className={wrapperClass}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-orange-100 to-sky-100 text-sm font-black text-orange-700 ring-1 ring-orange-100 dark:from-orange-500/15 dark:to-sky-500/10 dark:text-orange-200 dark:ring-orange-500/20">
            {mark}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-md bg-orange-50 px-2.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-orange-700 ring-1 ring-orange-100 dark:bg-orange-500/10 dark:text-orange-200 dark:ring-orange-500/20">
                {category}
              </span>
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {type}
              </span>
            </div>
            <h3 className="mt-3 text-xl font-black leading-tight text-slate-950 dark:text-white">
              {title}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(scheme.id)}
          className={`shrink-0 rounded-lg border px-3 py-2 text-sm font-bold transition hover:-translate-y-0.5 ${saveButtonClass}`}
          aria-label={isSaved ? "Remove saved scheme" : "Save scheme"}
          title={isSaved ? "Saved" : "Save"}
        >
          {isSaved ? "Saved" : "Save"}
        </button>
      </div>

      <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {benefits}
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-neutral-800 dark:bg-slate-950/70">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
            Eligibility
          </p>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {eligibility}
          </p>
        </div>
        <div className="rounded-lg border border-orange-100 bg-orange-50 p-4 dark:border-orange-500/20 dark:bg-orange-500/10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700 dark:text-orange-300">
            Benefit
          </p>
          <p className="mt-2 line-clamp-3 text-sm font-semibold leading-relaxed text-orange-900 dark:text-orange-100">
            {benefits}
          </p>
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-3 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <span className="inline-flex items-center rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-600 dark:border-neutral-800 dark:bg-slate-950 dark:text-slate-300">
          Verified
        </span>
        <button
          type="button"
          onClick={() => onCheckDetail(scheme)}
          className="inline-flex items-center justify-center rounded-lg bg-orange-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-700"
        >
          View details
        </button>
      </div>
    </article>
  );
}

export default SchemeCard;
