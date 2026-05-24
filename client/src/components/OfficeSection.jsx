import React from "react";
import OfficeCard from "./OfficeCard";

const QUICK_DEPARTMENTS = [
  "All",
  "Health",
  "Education",
  "Agriculture",
  "Women Welfare",
  "Social Welfare",
  "Revenue",
];

const departmentMarks = {
  All: "ALL",
  Health: "HLT",
  Education: "EDU",
  Agriculture: "AGR",
  "Women Welfare": "WMN",
  "Social Welfare": "SOC",
  Revenue: "REV",
};

export default function OfficeSection({
  filteredOffices,
  departments,
  departmentFilter,
  setDepartmentFilter,
  searchQuery,
  setSearchQuery,
  showNearMe,
  handleToggleNearMe,
  nearbyRadius,
  setNearbyRadius,
  handleClearFilters,
  loading,
  error,
  onOpenDetail,
  userLocation,
  navigateToMap,
}) {
  return (
    <section
      id="offices"
      className="relative border-b border-slate-200 bg-slate-50 py-14 dark:border-neutral-800 dark:bg-slate-950 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-orange-600 dark:text-orange-300">
              Explore public offices
            </p>
            <h2 className="text-3xl font-black leading-tight tracking-normal text-slate-950 dark:text-white sm:text-4xl">
              Browse official departments, regional hubs and service centers.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Filter by department, keyword or nearby location to find the right government office and plan your visit.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white px-4 py-4 shadow-sm dark:border-neutral-800 dark:bg-slate-900">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              offices matching filters
            </p>
            <p className="mt-2 text-2xl font-black text-slate-950 dark:text-white">
              {loading ? "…" : filteredOffices.length}
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
              <label className="relative block min-w-0">
                <span className="sr-only">Search offices</span>
                <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400 dark:text-neutral-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.9 14.32a8 8 0 111.414-1.414l4.387 4.386a1 1 0 01-1.414 1.415l-4.386-4.387zM8 14a6 6 0 100-12 6 6 0 000 12z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by office, department, address or service"
                  className="w-full rounded-3xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:focus:border-orange-400"
                />
              </label>
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex items-center justify-center rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-orange-400 hover:text-orange-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
              >
                Clear filters
              </button>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
              <div className="flex flex-wrap gap-2">
                {QUICK_DEPARTMENTS.map((department) => {
                  const isActive = departmentFilter === department;
                  return (
                    <button
                      key={department}
                      type="button"
                      onClick={() => setDepartmentFilter(department)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                        isActive
                          ? "border-orange-500 bg-orange-600 text-white shadow-lg shadow-orange-500/20"
                          : "border-slate-200 bg-white text-slate-700 hover:border-orange-200 hover:text-orange-700 dark:border-neutral-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-orange-500/40"
                      }`}
                    >
                      <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-black tracking-widest text-orange-700 dark:bg-white/10 dark:text-orange-200">
                        {departmentMarks[department] || "GOV"}
                      </span>
                      {department}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={handleToggleNearMe}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    showNearMe
                      ? "border-orange-500 bg-orange-600 text-white shadow-lg shadow-orange-500/20"
                      : "border-slate-200 bg-white text-slate-700 hover:border-orange-200 hover:bg-orange-50 dark:border-neutral-800 dark:bg-slate-900 dark:text-neutral-300 dark:hover:border-orange-500/40"
                  }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {showNearMe ? "Near me" : "Find nearby"}
                </button>

                {showNearMe && (
                  <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                    <span>{nearbyRadius} km</span>
                    <input
                      type="range"
                      min="5"
                      max="50"
                      step="5"
                      value={nearbyRadius}
                      onChange={(e) => setNearbyRadius(Number(e.target.value))}
                      className="h-2 w-32 cursor-pointer appearance-none rounded-full bg-slate-200 accent-orange-500"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          <aside className="rounded-3xl border border-slate-200 bg-white px-5 py-6 shadow-sm dark:border-neutral-800 dark:bg-slate-900">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              Active filters
            </p>
            <div className="mt-4 space-y-4">
              <div className="rounded-3xl bg-slate-50 p-4 dark:bg-neutral-950/80">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  Department
                </p>
                <p className="mt-2 text-lg font-black text-slate-950 dark:text-white">
                  {departmentFilter}
                </p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4 dark:bg-neutral-950/80">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  Search term
                </p>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  {searchQuery || "All offices"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={navigateToMap}
              className="mt-6 inline-flex w-full items-center justify-center rounded-3xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-700"
            >
              View all offices on map
            </button>
          </aside>
        </div>

        {loading ? (
          <div className="mt-10 rounded-[32px] border border-dashed border-orange-300 bg-white/80 p-16 text-center text-orange-600 shadow-sm dark:bg-neutral-900/90 dark:text-orange-400">
            <div className="mb-3 text-2xl font-semibold">Loading offices...</div>
            <p className="text-sm text-slate-500 dark:text-neutral-400">Fetching the latest public service locations and contact details.</p>
          </div>
        ) : error ? (
          <div className="mt-10 rounded-[32px] border border-red-300 bg-red-50/70 p-16 text-center text-red-700 shadow-sm dark:bg-red-900/20 dark:text-red-300">
            <div className="mb-3 text-2xl font-semibold">Unable to load offices</div>
            <p className="text-sm">{error}</p>
          </div>
        ) : filteredOffices.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredOffices.map((office, index) => (
              <OfficeCard
                key={office.id || office["Office Name"] || index}
                office={office}
                userLocation={userLocation}
                onOpenDetail={() => onOpenDetail(office)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 mx-auto max-w-3xl rounded-3xl border border-dashed border-slate-300 bg-white px-8 py-14 text-center shadow-sm dark:border-neutral-800 dark:bg-slate-900">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-50 text-lg font-black text-orange-700 dark:bg-orange-500/15 dark:text-orange-200">
              0
            </div>
            <h4 className="mb-3 text-2xl font-black text-slate-950 dark:text-white">No offices match your filters</h4>
            <p className="mx-auto mb-7 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Try a broader search term, choose a different department, or disable nearby filtering to see more results.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="inline-flex items-center justify-center rounded-3xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-700"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
