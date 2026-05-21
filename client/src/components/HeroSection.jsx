import React from "react";
import { useNavigate } from "react-router-dom";

function HeroSection({ loggedInUser, searchQuery, setSearchQuery, setSelectedCategory }) {
  const navigate = useNavigate();

  const handleSearchClick = (e) => {
    e.preventDefault();
    if (!loggedInUser) {
      navigate("/login");
    } else {
      navigate("/schemes");
    }
  };

  const handleQuickSearch = (query, category) => {
    if (!loggedInUser) {
      navigate("/login");
      return;
    }
    setSearchQuery(query);
    setSelectedCategory(category);
    navigate("/schemes");
  };

  return (
    <section
      id="hero"
      className="relative bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 dark:from-neutral-950 dark:via-neutral-900 dark:to-orange-950/40 pt-16 pb-24 overflow-hidden shadow-inner dark:border-b dark:border-neutral-850"
    >
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-amber-400/20 rounded-full mix-blend-overlay filter blur-3xl opacity-30 animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full px-4 py-1.5 mb-8 text-sm font-semibold tracking-wide">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <span>Centralized Welfare Initiative (2026 Portal Live)</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight sm:leading-none mb-6 drop-shadow-md">
            Bridging Citizens To <br className="hidden sm:inline" />
            <span className="text-amber-100 dark:text-orange-300">Government Opportunities</span>
          </h1>

          <p className="text-lg sm:text-xl text-orange-50/90 font-medium leading-relaxed max-w-2xl mx-auto mb-12 drop-shadow-sm">
            Discover customized central and state government schemes designed to fund your education, startup, agricultural lands, or healthy welfare.
          </p>

          {/* Embedded Premium Search & Filtering Card */}
          <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-7 shadow-2xl border border-white/10 dark:border-neutral-850 max-w-3xl mx-auto mb-6 transform transition-all duration-300 hover:shadow-orange-950/20 dark:hover:shadow-neutral-950/40 hover:-translate-y-1">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 dark:text-neutral-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by keywords (e.g. 'Scholarship', 'Farmer', 'PM-KISAN')..."
                  className="w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-neutral-950 border border-gray-200 dark:border-neutral-800 rounded-2xl focus:bg-white dark:focus:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all font-medium text-gray-850 dark:text-neutral-100 placeholder-gray-400 dark:placeholder-neutral-500"
                />
              </div>
              <button
                onClick={handleSearchClick}
                className="bg-orange-600 hover:bg-orange-700 text-white font-black px-8 py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center text-center cursor-pointer"
              >
                Search Schemes
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-4 text-xs font-semibold text-gray-500 dark:text-neutral-450">
              <span>Popular:</span>
              <button
                onClick={() => handleQuickSearch("Scholarship", "Students")}
                className="bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 border border-orange-100 dark:border-orange-900/50 hover:bg-orange-100 dark:hover:bg-orange-900/50 transition px-2.5 py-1 rounded-md cursor-pointer"
              >
                🎓 Scholarship
              </button>
              <button
                onClick={() => handleQuickSearch("Farmer", "Farmers")}
                className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-900/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition px-2.5 py-1 rounded-md cursor-pointer"
              >
                🌾 Farmer Benefit
              </button>
              <button
                onClick={() => handleQuickSearch("Loan", "Startups")}
                className="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-350 border border-indigo-100 dark:border-indigo-900/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition px-2.5 py-1 rounded-md cursor-pointer"
              >
                💼 Startup Loan
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
