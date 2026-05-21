import React from "react";
import SchemeSection from "../components/SchemeSection";

const heroStats = [
  { label: "Government schemes", value: "180+" },
  { label: "AI assistance", value: "24/7" },
  { label: "Filter speed", value: "Instant" },
  { label: "Saved schemes", valueKey: "saved" },
];

const features = [
  "Eligibility previews",
  "Verified portal guidance",
  "Adaptive recommendations",
];

const SchemesPage = ({
  filteredSchemes,
  selectedCategory,
  setSelectedCategory,
  categories,
  searchQuery,
  setSearchQuery,
  savedSchemeIds,
  onToggleSave,
  onCheckDetail,
}) => {
  return (
    <div className="min-h-screen overflow-hidden bg-slate-50 text-slate-950 transition-colors duration-500 dark:bg-slate-950 dark:text-white">
      <section className="relative border-b border-slate-200 bg-gradient-to-br from-white via-orange-50 to-sky-50 dark:border-neutral-800 dark:from-slate-950 dark:via-slate-900 dark:to-neutral-950">
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-orange-300 to-transparent dark:via-orange-500/40" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-20">
          <div className="grid items-start gap-8 xl:grid-cols-[1.7fr_1fr]">
            <div className="space-y-7">
              <div className="inline-flex items-center gap-3 rounded-lg border border-orange-200 bg-white/85 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-orange-500/20 dark:bg-white/5 dark:text-slate-200">
                <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                Premium portal for verified government welfare schemes
              </div>

              <div className="space-y-5">
                <h1 className="max-w-5xl text-4xl font-black leading-tight tracking-normal text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
                  Modern welfare scheme discovery with{" "}
                  <span className="text-orange-600 dark:text-amber-300">
                    trusted guidance
                  </span>
                </h1>
                <p className="max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                  Browse curated government programs with eligibility previews,
                  fast actions, and a focused catalog built for confident
                  decision-making.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-slate-200 bg-white/90 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-800 dark:bg-slate-900/80"
                  >
                    <p className="text-2xl font-black text-slate-950 dark:text-white">
                      {stat.valueKey === "saved"
                        ? savedSchemeIds.length
                        : stat.value}
                    </p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {features.map((feature) => (
                  <span
                    key={feature}
                    className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white dark:bg-white/10 dark:text-slate-100"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            <aside className="rounded-lg border border-slate-200 bg-white/90 p-6 shadow-lg shadow-slate-200/50 dark:border-neutral-800 dark:bg-slate-900/80 dark:shadow-black/20">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-600 dark:text-orange-300">
                Scheme Explorer
              </p>
              <h2 className="mt-4 text-3xl font-black leading-tight text-slate-950 dark:text-white">
                {filteredSchemes.length} schemes ready to explore
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Refine by audience category and keywords to surface relevant
                central and state welfare programs.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-neutral-800 dark:bg-slate-950/70">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                    Active filter
                  </p>
                  <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                    {selectedCategory}
                  </p>
                </div>
                <div className="rounded-lg border border-orange-100 bg-orange-50 p-4 text-orange-800 dark:border-orange-500/20 dark:bg-orange-500/10 dark:text-orange-100">
                  <p className="text-xs uppercase tracking-[0.2em] text-orange-600 dark:text-orange-300">
                    Search term
                  </p>
                  <p className="mt-2 truncate text-lg font-bold">
                    {searchQuery || "All keywords"}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <SchemeSection
        filteredSchemes={filteredSchemes}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={categories}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        savedSchemeIds={savedSchemeIds}
        onToggleSave={onToggleSave}
        onCheckDetail={onCheckDetail}
      />
    </div>
  );
};

export default SchemesPage;
