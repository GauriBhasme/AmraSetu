import React from "react";

function ChatbotSection({
  chatMessages,
  chatInput,
  setChatInput,
  isTyping,
  handleChatSubmit,
  handleQuickChatQuery,
}) {
  return (
    <section id="ai-assistant" className="py-20 bg-white scroll-mt-20 border-t border-gray-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-orange-50 border border-orange-100 text-orange-700 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
              <span>🤖 Intelligent Helper</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
              Confused? Chat with <span className="text-orange-600">AmraSathi AI</span>
            </h2>
            <p className="text-gray-650 leading-relaxed">
              Discover schemes based on your life situations instantly. Simply ask questions like <strong>"Are there grants for female students?"</strong> or <strong>"How can I get financial help to buy farming tools?"</strong>.
            </p>

            {/* Suggestions Grid */}
            <div className="space-y-3">
              <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest">
                Tap to ask instantly:
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleQuickChatQuery("Are there schemes for college students?")}
                  className="bg-gray-100 hover:bg-orange-50 hover:text-orange-700 border border-transparent hover:border-orange-100 text-gray-600 text-xs font-semibold px-3 py-2 rounded-xl transition-all cursor-pointer"
                >
                  🎓 Schemes for college students
                </button>
                <button
                  onClick={() => handleQuickChatQuery("How do I apply for farmer financial support?")}
                  className="bg-gray-100 hover:bg-orange-50 hover:text-orange-700 border border-transparent hover:border-orange-100 text-gray-600 text-xs font-semibold px-3 py-2 rounded-xl transition-all cursor-pointer"
                >
                  🌾 Help for landholding farmers
                </button>
                <button
                  onClick={() => handleQuickChatQuery("What is Stand-Up India business limit?")}
                  className="bg-gray-100 hover:bg-orange-50 hover:text-orange-700 border border-transparent hover:border-orange-100 text-gray-600 text-xs font-semibold px-3 py-2 rounded-xl transition-all cursor-pointer"
                >
                  💼 Stand-Up credit info
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Chat Window Right */}
          <div className="lg:col-span-7">
            <div className="bg-gray-50 border border-gray-200 rounded-2xl shadow-xl overflow-hidden flex flex-col h-[500px]">
              <div className="bg-orange-600 text-white px-6 py-4 flex items-center space-x-3 shadow-md">
                <div className="bg-white/20 p-2 rounded-full relative">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                  <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-orange-600"></span>
                </div>
                <div>
                  <h3 className="font-extrabold tracking-tight">AmraSathi Scheme Assistant</h3>
                  <span className="text-[10px] font-semibold text-orange-100 uppercase tracking-widest">Active & Online</span>
                </div>
              </div>

              {/* Chat Message Logs */}
              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm text-sm ${
                        msg.sender === "user"
                          ? "bg-orange-600 text-white rounded-tr-none font-medium"
                          : "bg-white text-gray-850 border border-gray-200 rounded-tl-none leading-relaxed"
                      }`}
                    >
                      <p>{msg.text}</p>
                      <span
                        className={`block text-[10px] mt-1.5 ${
                          msg.sender === "user" ? "text-orange-200 text-right" : "text-gray-400"
                        }`}
                      >
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white text-gray-500 border border-gray-200 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm text-xs flex items-center space-x-1.5 animate-pulse">
                      <span className="font-bold">AmraSathi is matching schemes</span>
                      <span className="flex space-x-1">
                        <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                        <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                        <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <form onSubmit={handleChatSubmit} className="bg-white border-t border-gray-200 p-4 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Type your question (e.g., 'scholarship')..."
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                />
                <button
                  type="submit"
                  className="bg-orange-600 hover:bg-orange-700 text-white rounded-xl px-5 py-3 shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center cursor-pointer"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ChatbotSection;
