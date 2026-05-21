import React from "react";
import { useNavigate } from "react-router-dom";

function StartChat({ loggedInUser }) {
  const navigate = useNavigate();

  const handleSuggestionClick = (query) => {
    if (!loggedInUser) {
      navigate("/login");
    } else {
      // Navigate to chatbot page and pass the query text in state
      navigate("/chatbot", { state: { initialQuery: query } });
    }
  };

  const handleChatConsoleClick = () => {
    if (!loggedInUser) {
      navigate("/login");
    } else {
      navigate("/chatbot");
    }
  };

  return (
    <section className="py-20 bg-white dark:bg-neutral-950 border-t border-gray-150 dark:border-neutral-850 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          
          {/* Left Column: Rich Scenario-driven Guide */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-orange-55 dark:bg-orange-950/40 border border-orange-100 dark:border-orange-900/50 text-orange-700 dark:text-orange-300 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
                <span>🤖 Smart AI Companion</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight">
                Confused about eligibility? <br/>
                Chat with <span className="text-orange-600 dark:text-orange-400">AmraSathi AI</span>
              </h2>
              <p className="text-gray-650 dark:text-neutral-400 leading-relaxed text-base max-w-xl">
                No complex government terms. Speak in your own words, and let our virtual assistant map your life situation to optimal central & state opportunities instantly.
              </p>
            </div>

            {/* Structured Use-Case Scenario Cards */}
            <div className="space-y-4">
              <span className="block text-xs font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-widest">
                Select your citizen domain to check:
              </span>
              
              <div className="grid gap-4 sm:grid-cols-1">
                {/* Scenario 1: Student */}
                <button
                  onClick={() => handleSuggestionClick("Are there schemes for college students?")}
                  className="group flex items-start gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 hover:border-orange-200 dark:hover:border-orange-950/40 hover:bg-orange-50/20 dark:hover:bg-orange-950/10 transition-all duration-300 text-left cursor-pointer w-full"
                >
                  <div className="bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 p-3 rounded-xl shrink-0 group-hover:scale-105 transition-transform duration-200">
                    <span className="text-xl">🎓</span>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-gray-900 dark:text-white text-sm group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                      Education & Scholarships
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-neutral-400 mt-1">
                      Check tuition subsidies, boarding grants, and national coaching schemes.
                    </p>
                  </div>
                </button>

                {/* Scenario 2: Farmer */}
                <button
                  onClick={() => handleSuggestionClick("How do I apply for farmer financial support?")}
                  className="group flex items-start gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 hover:border-orange-200 dark:hover:border-orange-950/40 hover:bg-orange-50/20 dark:hover:bg-orange-950/10 transition-all duration-300 text-left cursor-pointer w-full"
                >
                  <div className="bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl shrink-0 group-hover:scale-105 transition-transform duration-200">
                    <span className="text-xl">🌾</span>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-gray-900 dark:text-white text-sm group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                      Agriculture & Rural Welfare
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-neutral-400 mt-1">
                      Check equipment purchase subsidies, direct cash inputs, and weather safety covers.
                    </p>
                  </div>
                </button>

                {/* Scenario 3: Business/Entrepreneur */}
                <button
                  onClick={() => handleSuggestionClick("What is Stand-Up India business limit?")}
                  className="group flex items-start gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 hover:border-orange-200 dark:hover:border-orange-950/40 hover:bg-orange-50/20 dark:hover:bg-orange-950/10 transition-all duration-300 text-left cursor-pointer w-full"
                >
                  <div className="bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 p-3 rounded-xl shrink-0 group-hover:scale-105 transition-transform duration-200">
                    <span className="text-xl">💼</span>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-gray-900 dark:text-white text-sm group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                      Startups & MSME Credit
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-neutral-400 mt-1">
                      Find low-interest credit lines, Mudra loans, and startup incubator benefits.
                    </p>
                  </div>
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleChatConsoleClick}
                className="bg-orange-600 hover:bg-orange-700 text-white font-extrabold px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex items-center space-x-2 border-0"
              >
                <span>Open Advanced Chat Console</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Column: High-fidelity Mock Chat Preview */}
          <div className="lg:col-span-6 relative group">
            {/* Glowing backdrop elements */}
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-600 to-amber-500 rounded-3xl blur-2xl opacity-10 group-hover:opacity-15 transition duration-500"></div>

            <div className="relative bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl shadow-xl overflow-hidden flex flex-col h-[380px]">
              {/* Mock Header */}
              <div className="bg-gradient-to-r from-orange-600 to-amber-500 text-white px-6 py-4 flex items-center space-x-3 shadow-sm">
                <div className="bg-white/20 p-2 rounded-full relative">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                  <span className="absolute bottom-0 right-0 block h-2 w-2 rounded-full bg-emerald-450 ring-2 ring-orange-600"></span>
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-tight text-white">AmraSathi AI Assistant</h4>
                  <span className="text-[9px] font-semibold text-orange-100 uppercase tracking-widest block">Online</span>
                </div>
              </div>

              {/* Chat Log Preview */}
              <div className="flex-1 p-6 space-y-4 overflow-y-auto bg-white/50 dark:bg-neutral-950/20">
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-neutral-950 text-gray-800 dark:text-neutral-250 border border-gray-200 dark:border-neutral-850 rounded-2xl rounded-tl-none px-4 py-3 text-xs leading-relaxed max-w-[85%] shadow-sm">
                    <p>Namaste! I am your smart helper. Ask me any question like "Are there scholarship programs for engineering?" to find matched schemes instantly!</p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="bg-orange-600 text-white rounded-2xl rounded-tr-none px-4 py-3 text-xs font-medium max-w-[85%] shadow-sm">
                    <p>Help me check business loan interest subsidies.</p>
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="bg-white dark:bg-neutral-955 text-gray-855 dark:text-neutral-200 border border-gray-200 dark:border-neutral-850 rounded-2xl rounded-tl-none px-4 py-3 text-xs leading-relaxed max-w-[85%] shadow-sm flex items-center space-x-1.5 animate-pulse">
                    <span className="h-1.5 w-1.5 bg-gray-450 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="h-1.5 w-1.5 bg-gray-450 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="h-1.5 w-1.5 bg-gray-450 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              </div>

              {/* Action Blur Overlay */}
              <div className="absolute inset-0 bg-neutral-950/5 dark:bg-neutral-950/20 backdrop-blur-[2px] flex items-center justify-center">
                <button
                  onClick={handleChatConsoleClick}
                  className="bg-orange-600 hover:bg-orange-700 text-white font-extrabold px-6 py-3.5 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex items-center space-x-2 text-sm border-0 animate-pulse hover:animate-none"
                >
                  <span>Open Interactive Chat</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default StartChat;