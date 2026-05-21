import React from "react";
import SchemeCard from "./SchemeCard";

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
    <section id="schemes" className="py-20 bg-gray-50 dark:bg-neutral-950 border-b border-gray-200 dark:border-neutral-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Explore Schemes by Target Audience
          </h2>
          <p className="text-gray-600 dark:text-neutral-400">
            Filter opportunities based on your category to view targeted cash benefits, grants, pension funds, and business assistance loans.
          </p>
        </div>

        {/* Categories filtering bar */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-200 border cursor-pointer ${
                selectedCategory === category
                  ? "bg-orange-600 border-orange-600 text-white shadow-md shadow-orange-500/20 scale-105"
                  : "bg-white dark:bg-neutral-900 border-gray-200 dark:border-neutral-800 text-gray-600 dark:text-neutral-400 hover:text-orange-600 dark:hover:text-orange-400 hover:border-orange-200 dark:hover:border-orange-900/40"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Schemes Responsive Grid */}
        {filteredSchemes.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSchemes.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                isSaved={savedSchemeIds.includes(scheme.id)}
                onToggleSave={onToggleSave}
                onCheckDetail={onCheckDetail}
                variant="landing"
              />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-neutral-900 rounded-2xl p-12 text-center border border-gray-200 dark:border-neutral-800 max-w-xl mx-auto shadow-sm">
            <div className="bg-orange-50 dark:bg-neutral-850 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-orange-600 dark:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No matching schemes found</h4>
            <p className="text-sm text-gray-500 dark:text-neutral-400 mb-6">
              We couldn't find anything matching "{searchQuery}" under "{selectedCategory}". Try clearing your filters or testing other search terms.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="bg-orange-600 text-white font-bold px-6 py-2.5 rounded-xl hover:bg-orange-700 transition cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default SchemeSection;
