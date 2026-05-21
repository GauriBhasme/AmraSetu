import React from "react";
import SchemeSection from "../components/SchemeSection";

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
    <div className="bg-gray-50 dark:bg-neutral-950 min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2">
          Government Welfare Schemes
        </h1>
        <p className="text-gray-500 dark:text-neutral-400 mb-8 max-w-2xl text-sm">
          Browse and filter official schemes across category domains. Save programs to your citizen portal to begin verification.
        </p>
        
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
    </div>
  );
};

export default SchemesPage;