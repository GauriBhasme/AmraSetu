import React from "react";
import SchemeCard from "./SchemeCard";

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

function SchemeSection({
  filteredSchemes,
  selectedCategory,
  setSelectedCategory,
  categories,
  searchQuery,
  setSearchQuery,
  savedSchemeIds,
  onToggleSave,
  onCheckDetail,
}) {
  return (
    <section
      id="schemes"
      className="relative border-b border-slate-200 bg-slate-50 py-14 dark:border-neutral-800 dark:bg-slate-950 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-orange-600 dark:text-orange-300">
              Explore by target audience
            </p>
            <h2 className="text-3xl font-black leading-tight tracking-normal text-slate-950 dark:text-white sm:text-4xl">
              Filter official welfare programs with precision and confidence.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Select a category or search keywords to reveal curated central
              and state government schemes optimized for your needs.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-neutral-800 dark:bg-slate-900">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              Showing
            </p>
            <p className="mt-1 text-2xl font-black text-slate-950 dark:text-white">
              {filteredSchemes.length}
            </p>
          </div>
        </div>

        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((category) => {
            const mark = categoryMarks[category] || "GOV";
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "border-orange-500 bg-orange-600 text-white shadow-lg shadow-orange-500/20"
                    : "border-slate-200 bg-white text-slate-700 hover:border-orange-200 hover:text-orange-700 dark:border-neutral-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-orange-500/40"
                }`}
              >
                <span className="rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-black tracking-normal dark:bg-white/10">
                  {mark}
                </span>
                {category}
              </button>
            );
          })}
        </div>

        {filteredSchemes.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredSchemes.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                isSaved={savedSchemeIds.includes(scheme.id)}
                onToggleSave={onToggleSave}
                onCheckDetail={onCheckDetail}
                variant="catalog"
              />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-3xl rounded-lg border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-sm dark:border-neutral-800 dark:bg-slate-900">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-lg bg-orange-50 text-lg font-black text-orange-700 dark:bg-orange-500/15 dark:text-orange-200">
              0
            </div>
            <h4 className="mb-3 text-2xl font-black text-slate-950 dark:text-white">
              No schemes match your criteria
            </h4>
            <p className="mx-auto mb-7 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              We could not find anything for "{searchQuery}" in "
              {selectedCategory}". Reset search and category to explore the
              full scheme catalog.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="inline-flex items-center justify-center rounded-lg bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-700"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default SchemeSection;
