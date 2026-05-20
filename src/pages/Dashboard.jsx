import React from "react";
import SearchBar from "../components/SearchBar";
import SchemeCard from "../components/SchemeCard";

function Dashboard({
  loggedInUser,
  savedSchemeIds,
  recommendedSchemes,
  savedSchemesList,
  filteredSchemes,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  categories,
  onToggleSave,
  onCheckDetail,
}) {
  return (
    <section className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Dashboard Welcome Header Card */}
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
            <svg className="w-80 h-80 text-white translate-x-20 translate-y-20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
            </svg>
          </div>

          <div className="space-y-2 relative z-10">
            <span className="bg-white/20 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-white/25">
              Unified Citizen Dashboard
            </span>
            <h2 className="text-3xl sm:text-4xl font-black">Namaste, {loggedInUser.name}! 👋</h2>
            <p className="text-orange-50/90 text-sm max-w-xl font-medium">
              Your profile is completely verified. We've matched central and state schemes tailored specifically for your
              category: <strong>{loggedInUser.category}</strong>.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center flex flex-col items-center justify-center w-full md:w-auto relative z-10 shrink-0">
            <span className="text-[10px] uppercase font-bold text-orange-200 tracking-wider">
              Saved Schemes Bookmarks
            </span>
            <span className="text-3xl font-black mt-1">{savedSchemeIds.length}</span>
            <a href="#saved-schemes" className="text-xs text-amber-100 font-bold hover:underline mt-2">
              View Saved List →
            </a>
          </div>
        </div>

        {/* ==================== 1. ROLE-BASED PERSONALIZED RECOMMENDATIONS ==================== */}
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-600 text-white p-2 rounded-xl">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-black text-gray-900">Personalized Schemes For You</h3>
              <p className="text-sm text-gray-500">
                Highly matched programs curated from your profile category: <strong>{loggedInUser.category}</strong>
              </p>
            </div>
          </div>

          {recommendedSchemes.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recommendedSchemes.map((scheme) => (
                <SchemeCard
                  key={scheme.id}
                  scheme={scheme}
                  isSaved={savedSchemeIds.includes(scheme.id)}
                  onToggleSave={onToggleSave}
                  onCheckDetail={onCheckDetail}
                  variant="recommendation"
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 border border-gray-200 text-center text-sm text-gray-500">
              No exact matching schemes for your category. Check back soon as new portals connect daily!
            </div>
          )}
        </div>

        {/* ==================== 2. SAVED SCHEMES / BOOKMARKS SECTION ==================== */}
        <div id="saved-schemes" className="space-y-6 pt-6 border-t border-gray-200 scroll-mt-24">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-600 text-white p-2 rounded-xl">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-black text-gray-900">Your Saved Welfare Schemes</h3>
              <p className="text-sm text-gray-500">
                Bookmark schemes in the catalog to prepare applications or track status here.
              </p>
            </div>
          </div>

          {savedSchemesList.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 animate-fadeIn">
              {savedSchemesList.map((scheme) => (
                <SchemeCard
                  key={scheme.id}
                  scheme={scheme}
                  isSaved={true}
                  onToggleSave={onToggleSave}
                  onCheckDetail={onCheckDetail}
                  variant="saved"
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-10 border border-dashed border-gray-300 text-center max-w-xl mx-auto shadow-sm">
              <svg className="w-12 h-12 text-gray-450 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              <h4 className="text-base font-bold text-gray-900 mb-1">No bookmarked schemes</h4>
              <p className="text-xs text-gray-500 mb-4">
                Browse schemes and click the bookmark ribbon icon to save your high-interest opportunities here.
              </p>
              <a
                href="#all-catalog"
                className="bg-orange-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-orange-700 transition inline-block cursor-pointer"
              >
                Browse All Schemes
              </a>
            </div>
          )}
        </div>

        {/* ==================== 3. SEARCH AND FILTER WHOLE CATALOG ==================== */}
        <div id="all-catalog" className="space-y-6 pt-6 border-t border-gray-200 scroll-mt-24">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center space-x-3">
              <div className="bg-orange-600 text-white p-2 rounded-xl">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-black text-gray-900">Explore Unified Scheme Catalog</h3>
                <p className="text-sm text-gray-500">Live search central, state, and regional directories instantly.</p>
              </div>
            </div>
          </div>

          {/* Integrated search bar component */}
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            categories={categories}
          />

          {/* Global Catalog Grid */}
          {filteredSchemes.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
            <div className="bg-white rounded-2xl p-10 border border-gray-250 text-center max-w-md mx-auto">
              No schemes match your query. Try resetting filters.
            </div>
          )}
        </div>

        {/* ==================== 4. AI ASSISTANT SHORTCUT CARD ==================== */}
        <div className="bg-orange-50 border border-orange-100 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold bg-orange-200/60 border border-orange-200 text-orange-850 px-3 py-1 rounded-full">
              🤖 Dynamic Virtual Guide
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 leading-tight">
              Instant Eligibility Search with AmraSathi AI
            </h3>
            <p className="text-sm text-gray-650 max-w-xl">
              Ask natural questions like "Am I eligible for scholarship as a 20 year old student?" or "Can a startup
              founder get low interest credit lines?". Get instant matched results.
            </p>
          </div>
          <a
            href="#ai-assistant"
            className="bg-orange-600 hover:bg-orange-700 text-white font-black px-6 py-3 rounded-xl text-sm transition shadow-md hover:shadow-lg inline-block text-center shrink-0 cursor-pointer"
          >
            Start Chatting Now
          </a>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
