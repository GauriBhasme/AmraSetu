import React from "react";
import SearchBar from "../components/SearchBar";
import SchemeCard from "../components/SchemeCard";
import { Link } from "react-router-dom";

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
  if (loggedInUser && loggedInUser.isGuest) {
    return (
      <section className="bg-gray-50 dark:bg-neutral-950 min-h-screen py-16 flex items-center justify-center transition-colors duration-300">
        <div className="max-w-md w-full bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-8 shadow-2xl text-center">
          <div className="bg-orange-50 dark:bg-neutral-850 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-orange-600 dark:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v3m0-3h3m-3 0H9m12-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-2">Registered Citizens Only</h2>
          <p className="text-sm text-gray-500 dark:text-neutral-450 mb-6">
            The personalized eligibility dashboard is reserved for verified citizen profiles. Please register to match schemes automatically.
          </p>
          <div className="space-y-3">
            <Link
              to="/register"
              className="block w-full bg-orange-600 hover:bg-orange-700 text-white font-extrabold py-3 rounded-xl transition duration-200 shadow-md cursor-pointer text-center"
            >
              Register Profile Now
            </Link>
            <Link
              to="/schemes"
              className="block w-full bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-gray-700 dark:text-neutral-250 font-bold py-3 rounded-xl transition duration-200 cursor-pointer text-center"
            >
              Browse Schemes (View-Only)
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gray-50 dark:bg-neutral-950 min-h-screen py-10 transition-colors duration-300">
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
            <Link to="/saved" className="text-xs text-amber-100 font-bold hover:underline mt-2">
              View Saved List →
            </Link>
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
              <h3 className="text-2xl font-black text-gray-900 dark:text-white">Personalized Schemes For You</h3>
              <p className="text-sm text-gray-500 dark:text-neutral-400">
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
            <div className="bg-white dark:bg-neutral-900 rounded-2xl p-8 border border-gray-200 dark:border-neutral-800 text-center text-sm text-gray-500 dark:text-neutral-400 shadow-sm">
              No exact matching schemes for your category. Check back soon as new portals connect daily!
            </div>
          )}
        </div>

        {/* ==================== 2. SAVED SCHEMES / BOOKMARKS SECTION ==================== */}
        <div id="saved-schemes" className="space-y-6 pt-6 border-t border-gray-200 dark:border-neutral-850 scroll-mt-24">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-600 text-white p-2 rounded-xl">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-black text-gray-900 dark:text-white">Your Saved Welfare Schemes</h3>
              <p className="text-sm text-gray-500 dark:text-neutral-400">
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
            <div className="bg-white dark:bg-neutral-900 rounded-2xl p-10 border border-dashed border-gray-300 dark:border-neutral-800 text-center max-w-xl mx-auto shadow-sm">
              <div className="bg-orange-50 dark:bg-neutral-800 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-orange-650 dark:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </div>
              <h4 className="text-base font-bold text-gray-900 dark:text-white mb-1">No bookmarked schemes</h4>
              <p className="text-xs text-gray-500 dark:text-neutral-400 mb-4">
                Browse schemes and click the bookmark ribbon icon to save your high-interest opportunities here.
              </p>
              <Link
                to="/schemes"
                className="bg-orange-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-orange-700 transition inline-block cursor-pointer shadow-sm"
              >
                Browse All Schemes
              </Link>
            </div>
          )}
        </div>

        {/* ==================== 3. SEARCH AND FILTER WHOLE CATALOG ==================== */}
        <div id="all-catalog" className="space-y-6 pt-6 border-t border-gray-200 dark:border-neutral-850 scroll-mt-24">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center space-x-3">
              <div className="bg-orange-600 text-white p-2 rounded-xl">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white">Explore Unified Scheme Catalog</h3>
                <p className="text-sm text-gray-500 dark:text-neutral-400">Live search central, state, and regional directories instantly.</p>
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
            <div className="bg-white dark:bg-neutral-900 rounded-2xl p-10 border border-gray-200 dark:border-neutral-850 text-center max-w-md mx-auto text-gray-550 dark:text-neutral-400 shadow-sm">
              No schemes match your query. Try resetting filters.
            </div>
          )}
        </div>

        {/* ==================== 4. AI ASSISTANT SHORTCUT CARD ==================== */}
        <div className="bg-orange-50 dark:bg-neutral-900 border border-orange-100 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold bg-orange-200/60 dark:bg-neutral-850 border border-orange-200 dark:border-neutral-800 text-orange-850 dark:text-orange-350 px-3 py-1 rounded-full">
              🤖 Dynamic Virtual Guide
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white leading-tight">
              Instant Eligibility Search with AmraSathi AI
            </h3>
            <p className="text-sm text-gray-600 dark:text-neutral-400 max-w-xl">
              Ask natural questions like "Am I eligible for scholarship as a 20 year old student?" or "Can a startup
              founder get low interest credit lines?". Get instant matched results.
            </p>
          </div>
          <Link
            to="/chatbot"
            className="bg-orange-600 hover:bg-orange-700 text-white font-black px-6 py-3 rounded-xl text-sm transition shadow-md hover:shadow-lg inline-block text-center shrink-0 cursor-pointer"
          >
            Start Chatting Now
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
