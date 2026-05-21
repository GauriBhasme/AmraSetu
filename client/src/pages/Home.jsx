import React from "react";
import HeroSection from "../components/HeroSection";
import SchemeSection from "../components/SchemeSection";

function Home({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  categories,
  filteredSchemes,
  savedSchemeIds,
  onToggleSave,
  onCheckDetail,
}) {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Impact Stats Section */}
      <section id="stats" className="bg-orange-600 text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center animate-fadeIn">
            <div>
              <span className="block text-4xl sm:text-5xl font-black tracking-tight">1.2 Cr+</span>
              <span className="block text-sm font-medium text-orange-100 uppercase tracking-widest mt-1">
                Connected Citizens
              </span>
            </div>
            <div>
              <span className="block text-4xl sm:text-5xl font-black tracking-tight">180+</span>
              <span className="block text-sm font-medium text-orange-100 uppercase tracking-widest mt-1">
                Welfare Schemes
              </span>
            </div>
            <div>
              <span className="block text-4xl sm:text-5xl font-black tracking-tight">₹480 Cr+</span>
              <span className="block text-sm font-medium text-orange-100 uppercase tracking-widest mt-1">
                Cash Benefits
              </span>
            </div>
            <div>
              <span className="block text-4xl sm:text-5xl font-black tracking-tight">98.4%</span>
              <span className="block text-sm font-medium text-orange-100 uppercase tracking-widest mt-1">
                Success Rate
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Schemes Grid Section */}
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
    </>
  );
}

export default Home;
