import { Link } from "react-router-dom";

function Navbar({
  currentView,
  setCurrentView,
  loggedInUser,
  handleLogout,
  savedSchemeIds,
  mobileMenuOpen,
  setMobileMenuOpen,
  setSelectedCategory,
  setSearchQuery,
}) {
  const resetFilters = () => {
    if (setSelectedCategory) setSelectedCategory("All");
    if (setSearchQuery) setSearchQuery("");
  };

  const handleBrandClick = () => {
    resetFilters();
    setCurrentView(loggedInUser ? "dashboard" : "guest");
  };

  return (
    <header className="sticky top-0 bg-white/95 backdrop-blur-md z-40 border-b border-orange-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo/Brand */}
          <div
            onClick={handleBrandClick}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="bg-orange-600 text-white p-2 rounded-xl shadow-md group-hover:scale-105 transition-transform duration-200">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight text-gray-900 leading-none">
                Amra<span className="text-orange-600">Setu</span>
              </span>
              <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest mt-1">
                National Welfare Bridge
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {currentView === "guest" ? (
              <>
                <a href="#hero" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">Home</a>
                <a href="#schemes" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">Browse Schemes</a>
                <Link to="/offices" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">Offices</Link>
                <a href="#ai-assistant" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">AmraSathi AI</a>
                <a href="#stats" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">Our Impact</a>
              </>
            ) : currentView === "dashboard" ? (
              <>
                <button
                  onClick={() => {
                    resetFilters();
                    setCurrentView("dashboard");
                  }}
                  className="text-gray-600 hover:text-orange-600 font-semibold transition-colors cursor-pointer"
                >
                  Welfare Dashboard
                </button>
                <a href="#saved-schemes" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">
                  Saved Schemes ({savedSchemeIds.length})
                </a>
                <a href="#all-catalog" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">Explore All</a>
                <Link to="/offices" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">Offices</Link>
                <a href="#ai-assistant" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">AI Sathi</a>
              </>
            ) : (
              <button
                onClick={() => setCurrentView("guest")}
                className="text-gray-600 hover:text-orange-600 font-semibold transition-colors cursor-pointer"
              >
                ← Back to Portal Landing
              </button>
            )}
          </nav>

          {/* Action Buttons based on logged in state */}
          <div className="hidden md:flex items-center space-x-4">
            {loggedInUser ? (
              <div className="flex items-center space-x-4">
                <div className={`${loggedInUser.is_anonymous ? 'bg-blue-50 border-blue-100' : 'bg-orange-50 border-orange-100'} border rounded-xl px-4 py-2 flex items-center space-x-2`}>
                  <span className={`h-2 w-2 rounded-full ${loggedInUser.is_anonymous ? 'bg-blue-500' : 'bg-emerald-500'}`}></span>
                  <span className="text-sm font-bold text-gray-700">{loggedInUser.name}</span>
                  <span className={`text-[10px] ${loggedInUser.is_anonymous ? 'bg-blue-600' : 'bg-orange-600'} text-white font-extrabold px-2 py-0.5 rounded-full`}>
                    {loggedInUser.is_anonymous ? "Guest" : loggedInUser.category}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-gray-150 hover:bg-orange-50 text-gray-700 hover:text-orange-700 font-bold px-4 py-2.5 rounded-xl border border-gray-200 hover:border-orange-200 transition-all flex items-center space-x-2 cursor-pointer"
                >
                  <span>Logout</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            ) : (
              <>
                {currentView !== "login" && (
                  <button
                    onClick={() => setCurrentView("login")}
                    className="text-orange-600 hover:bg-orange-50 font-bold px-5 py-2.5 rounded-xl border border-orange-200 transition-all cursor-pointer"
                  >
                    Login
                  </button>
                )}
                {currentView !== "register" && (
                  <button
                    onClick={() => setCurrentView("register")}
                    className="bg-orange-600 hover:bg-orange-700 text-white font-extrabold px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                  >
                    Register Profile
                  </button>
                )}
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-orange-600 focus:outline-none p-2 rounded-lg"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 space-y-4 shadow-inner">
          <nav className="flex flex-col space-y-3">
            {currentView === "guest" ? (
              <>
                <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 font-semibold py-2">Home</a>
                <a href="#schemes" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 font-semibold py-2">Browse Schemes</a>
                <Link to="/offices" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 font-semibold py-2">Offices</Link>
                <a href="#ai-assistant" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 font-semibold py-2">AmraSathi AI</a>
              </>
            ) : loggedInUser ? (
              <>
                <div className="bg-orange-50 border border-orange-100 rounded-xl p-3 mb-2 flex flex-col space-y-1">
                  <span className="text-xs text-gray-500 font-bold">Logged In Profile</span>
                  <span className="text-sm font-black text-gray-800">{loggedInUser.name}</span>
                  <span className="text-xs text-orange-700 font-semibold uppercase">{loggedInUser.category}</span>
                </div>
                <a href="#saved-schemes" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 font-semibold py-2">Saved Schemes ({savedSchemeIds.length})</a>
                <a href="#all-catalog" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 font-semibold py-2">Explore All Catalog</a>
                <Link to="/offices" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 font-semibold py-2">Offices</Link>
                <a href="#ai-assistant" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 font-semibold py-2">AI Sathi Help</a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="text-red-600 hover:text-red-700 font-bold py-2 text-left cursor-pointer"
                >
                  Logout Session
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCurrentView("guest");
                }}
                className="text-gray-700 hover:text-orange-600 font-semibold py-2 text-left cursor-pointer"
              >
                Back to Home
              </button>
            )}
          </nav>
          {!loggedInUser && (
            <div className="pt-4 border-t border-gray-100 flex flex-col space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCurrentView("login");
                }}
                className="w-full text-orange-600 font-bold py-2.5 rounded-xl border border-orange-200 text-center cursor-pointer"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCurrentView("register");
                }}
                className="w-full bg-orange-600 text-white font-bold py-2.5 rounded-xl text-center shadow-md cursor-pointer"
              >
                Register Profile
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

export default Navbar;
