import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

function Navbar({
  loggedInUser,
  handleLogout,
  savedSchemeIds,
  mobileMenuOpen,
  setMobileMenuOpen,
  setSelectedCategory,
  setSearchQuery,
}) {
  const navigate = useNavigate();
  const { theme, setTheme } = useApp();

  const resetFilters = () => {
    if (setSelectedCategory) setSelectedCategory("All");
    if (setSearchQuery) setSearchQuery("");
  };

  const handleBrandClick = () => {
    resetFilters();
    navigate(loggedInUser ? "/dashboard" : "/");
  };

  return (
    <header className="sticky top-0 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md z-40 border-b border-orange-100 dark:border-neutral-850 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div
            onClick={handleBrandClick}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="bg-orange-600 text-white p-2 rounded-xl shadow-md group-hover:scale-105 transition-transform duration-200">
              <svg
                className="w-8 h-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>

            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight text-gray-900 dark:text-white leading-none">
                Amra<span className="text-orange-600">Setu</span>
              </span>

              <span className="text-[10px] font-semibold text-gray-500 dark:text-neutral-450 uppercase tracking-widest mt-1">
                National Welfare Bridge
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-600 dark:text-neutral-300 hover:text-orange-600 dark:hover:text-orange-400 font-semibold transition-colors"
            >
              Home
            </Link>

            <Link
              to="/schemes"
              className="text-gray-600 dark:text-neutral-300 hover:text-orange-600 dark:hover:text-orange-400 font-semibold transition-colors"
            >
              Browse Schemes
            </Link>

            <Link
              to="/offices"
              className="text-gray-600 dark:text-neutral-300 hover:text-orange-600 dark:hover:text-orange-400 font-semibold transition-colors"
            >
              Government Offices
            </Link>

            <Link
              to="/chatbot"
              className="text-gray-600 dark:text-neutral-300 hover:text-orange-600 dark:hover:text-orange-400 font-semibold transition-colors"
            >
              AmraSathi AI
            </Link>

            {loggedInUser && !loggedInUser.isGuest && (
              <>
                <Link
                  to="/dashboard"
                  className="text-gray-600 dark:text-neutral-300 hover:text-orange-600 dark:hover:text-orange-400 font-semibold transition-colors"
                >
                  Dashboard
                </Link>

                <Link
                  to="/saved"
                  className="text-gray-600 dark:text-neutral-300 hover:text-orange-600 dark:hover:text-orange-400 font-semibold transition-colors"
                >
                  Saved ({savedSchemeIds.length})
                </Link>
              </>
            )}
          </nav>

          {/* Desktop Right Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2.5 rounded-xl border border-gray-200 dark:border-neutral-800 text-gray-500 dark:text-neutral-450 hover:bg-gray-50 dark:hover:bg-neutral-800/80 transition-all cursor-pointer"
              aria-label="Toggle Dark Mode"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? (
                <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.46 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-indigo-650" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>

            {loggedInUser ? (
              <div className="flex items-center space-x-4">
                {loggedInUser.isGuest ? (
                  <div className="bg-gray-100 dark:bg-neutral-800/80 border border-gray-200 dark:border-neutral-800 rounded-xl px-4 py-2 flex items-center space-x-2">
                    <span className="h-2 w-2 rounded-full bg-amber-500"></span>
                    <span className="text-sm font-bold text-gray-600 dark:text-neutral-350">
                      {loggedInUser.name}
                    </span>
                    <span className="text-[10px] bg-gray-500 text-white font-extrabold px-2 py-0.5 rounded-full">
                      {loggedInUser.category}
                    </span>
                  </div>
                ) : (
                  <Link
                    to="/profile"
                    className="bg-orange-50 dark:bg-neutral-800/85 border border-orange-100 dark:border-neutral-750 hover:border-orange-500 dark:hover:border-orange-500 rounded-xl px-4 py-2 flex items-center space-x-2 hover:scale-102 transition-all cursor-pointer shadow-sm hover:shadow"
                    title="View My Profile"
                  >
                    <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                    <span className="text-sm font-bold text-gray-700 dark:text-neutral-200">
                      {loggedInUser.name}
                    </span>
                    <span className="text-[10px] bg-orange-600 text-white font-extrabold px-2 py-0.5 rounded-full">
                      {loggedInUser.category}
                    </span>
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="bg-gray-100 dark:bg-neutral-800 hover:bg-orange-50 dark:hover:bg-neutral-700 text-gray-700 dark:text-neutral-300 hover:text-orange-700 dark:hover:text-orange-400 font-bold px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 hover:border-orange-200 transition-all flex items-center space-x-2 cursor-pointer"
                >
                  <span>Logout</span>

                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => navigate("/login")}
                  className="text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-neutral-800/50 font-bold px-5 py-2.5 rounded-xl border border-orange-200 dark:border-orange-900/50 transition-all cursor-pointer"
                >
                  Login
                </button>

                <button
                  onClick={() => navigate("/register")}
                  className="bg-orange-600 hover:bg-orange-700 text-white font-extrabold px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  Register Profile
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button & Mobile Toggle */}
          <div className="md:hidden flex items-center space-x-3">
            {/* Mobile Theme Toggle */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-lg border border-gray-200 dark:border-neutral-800 text-gray-500 dark:text-neutral-400 hover:bg-gray-50 dark:hover:bg-neutral-850/80 transition-all cursor-pointer"
              aria-label="Toggle Dark Mode"
            >
              {theme === "dark" ? (
                <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.46 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 dark:text-neutral-300 hover:text-orange-600 focus:outline-none p-2 rounded-lg"
            >
              {mobileMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-neutral-900 border-b border-gray-100 dark:border-neutral-850 px-4 pt-2 pb-6 space-y-4 shadow-inner">
          
          <nav className="flex flex-col space-y-3">

            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-700 dark:text-neutral-200 hover:text-orange-600 dark:hover:text-orange-400 font-semibold py-2"
            >
              Home
            </Link>

            <Link
              to="/schemes"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-700 dark:text-neutral-200 hover:text-orange-600 dark:hover:text-orange-400 font-semibold py-2"
            >
              Browse Schemes
            </Link>

            <Link
              to="/offices"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-700 dark:text-neutral-200 hover:text-orange-600 dark:hover:text-orange-400 font-semibold py-2"
            >
              Government Offices
            </Link>

            <Link
              to="/chatbot"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-700 dark:text-neutral-200 hover:text-orange-600 dark:hover:text-orange-400 font-semibold py-2"
            >
              AI Assistant
            </Link>

            {loggedInUser && (
              <>
                {!loggedInUser.isGuest && (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-gray-700 dark:text-neutral-200 hover:text-orange-600 dark:hover:text-orange-400 font-semibold py-2"
                    >
                      Dashboard
                    </Link>

                    <Link
                      to="/saved"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-gray-700 dark:text-neutral-200 hover:text-orange-600 dark:hover:text-orange-400 font-semibold py-2"
                    >
                      Saved Schemes ({savedSchemeIds.length})
                    </Link>

                    <Link
                      to="/profile"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-gray-700 dark:text-neutral-200 hover:text-orange-600 dark:hover:text-orange-400 font-semibold py-2"
                    >
                      My Profile
                    </Link>
                  </>
                )}

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="text-red-650 dark:text-rose-400 hover:text-red-700 font-bold py-2 text-left cursor-pointer"
                >
                  Logout
                </button>
              </>
            )}
          </nav>

          {!loggedInUser && (
            <div className="pt-4 border-t border-gray-150 dark:border-neutral-800 flex flex-col space-y-3">
              
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate("/login");
                }}
                className="w-full text-orange-600 dark:text-orange-400 font-bold py-2.5 rounded-xl border border-orange-200 dark:border-orange-900/50 text-center cursor-pointer"
              >
                Login
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate("/register");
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