import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

function ChatbotSection({
  chatMessages,
  chatInput,
  setChatInput,
  isTyping,
  handleChatSubmit,
  handleQuickChatQuery,
  selectedLanguage,
  setSelectedLanguage,
}) {
  const navigate = useNavigate();
  const { theme } = useApp();
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isTyping]);

  // Voice recognition logic
  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser. Please try using Google Chrome, Microsoft Edge, or Safari.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      
      // Select appropriate language locale
      let locale = "en-US";
      if (selectedLanguage === "Hindi") locale = "hi-IN";
      else if (selectedLanguage === "Marathi") locale = "mr-IN";
      
      recognition.lang = locale;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      setIsListening(true);
      recognition.start();

      recognition.onresult = (event) => {
        const speechToText = event.results[0][0].transcript;
        setChatInput(speechToText);
        setIsListening(false);
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };
    } catch (e) {
      console.error(e);
      setIsListening(false);
    }
  };

  return (
    <section className="h-[calc(100vh-5rem)] flex flex-col bg-gray-50 dark:bg-neutral-950 text-gray-900 dark:text-white overflow-hidden select-none">
      
      {/* 1. Header Toolbar */}
      <header className="border-b border-gray-200 dark:border-neutral-900 bg-white dark:bg-neutral-950 px-4 py-3 flex items-center justify-between z-15">
        <div className="flex items-center space-x-3">
          
          {/* Back Navigation Button */}
          <button
            onClick={() => navigate(-1)}
            className="text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-neutral-900 p-2 rounded-full cursor-pointer transition-colors focus:outline-none border-0"
            title="Go Back"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>

          {/* Spark avatar badge */}
          <div className="bg-gradient-to-tr from-orange-600 to-amber-500 p-2.5 rounded-full relative shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L18 9l-6.857 2.286L9 18l-2.286-6.857L0 9l6.857-2.286L9 0z" />
            </svg>
            <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-neutral-950"></span>
          </div>

          <div>
            <h3 className="font-extrabold text-sm tracking-tight text-gray-900 dark:text-neutral-100">AI Assistant</h3>
            <span className="text-[10px] font-bold text-gray-400 dark:text-neutral-450 uppercase tracking-widest block mt-0.5">Always here to help</span>
          </div>
        </div>

        {/* Language selection tool */}
        <div className="flex items-center gap-1 bg-gray-100 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-850 rounded-xl p-1 shrink-0">
          {["English", "Hindi", "Marathi"].map((lang) => (
            <button
              key={lang}
              onClick={() => setSelectedLanguage(lang)}
              className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all duration-200 cursor-pointer border-0 ${
                selectedLanguage === lang
                  ? "bg-orange-600 text-white shadow-md"
                  : "text-gray-600 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-neutral-200 hover:bg-gray-250 dark:hover:bg-neutral-800"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </header>

      {/* 2. Messages & Suggestions Logs */}
      <div className="flex-grow overflow-y-auto px-4 py-6 bg-gray-50 dark:bg-neutral-950 flex flex-col">
        <div className="max-w-4xl mx-auto w-full flex-grow flex flex-col justify-between">
          
          {/* Conversation Thread */}
          <div className="space-y-6 flex-grow">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className="max-w-[85%] space-y-1">
                  <div
                    className={`rounded-3xl px-5 py-4 text-sm shadow-sm ${
                      msg.sender === "user"
                        ? "bg-orange-600 text-white rounded-tr-none font-medium"
                        : "bg-white dark:bg-[#1c1c1e] text-gray-800 dark:text-[#f2f2f7] rounded-tl-none leading-relaxed border border-gray-200 dark:border-neutral-900 shadow-sm"
                    }`}
                  >
                    <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                  </div>
                  
                  {/* Timestamp below message bubble */}
                  <span
                    className={`block text-[10px] text-gray-400 dark:text-neutral-505 font-medium px-2 ${
                      msg.sender === "user" ? "text-right" : "text-left"
                    }`}
                  >
                    {msg.timestamp || "Just now"}
                  </span>
                </div>
              </div>
            ))}

            {/* Simulated Typing State */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="space-y-1">
                  <div className="bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-neutral-900 text-gray-800 dark:text-[#f2f2f7] rounded-3xl rounded-tl-none px-5 py-4 text-xs flex items-center space-x-2 shadow-sm">
                    <span className="font-bold text-gray-500 dark:text-neutral-400">AmraSathi matching schemes</span>
                    <span className="flex space-x-1 items-center pt-0.5">
                      <span className="h-1.5 w-1.5 bg-gray-400 dark:bg-neutral-450 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                      <span className="h-1.5 w-1.5 bg-gray-400 dark:bg-neutral-450 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                      <span className="h-1.5 w-1.5 bg-gray-400 dark:bg-neutral-450 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                    </span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* centered recommendations prompt if no user chat messages yet */}
          {chatMessages.length === 1 && !isTyping && (
            <div className="py-10 text-center space-y-4 my-auto shrink-0 animate-fadeIn">
              <span className="text-gray-400 dark:text-neutral-500 text-xs font-bold uppercase tracking-wider block">
                Try asking:
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-2xl mx-auto px-4">
                <button
                  onClick={() => handleQuickChatQuery("I am a college student")}
                  className="bg-white dark:bg-[#1c1c1e] hover:bg-gray-100 dark:hover:bg-[#2c2c2e] hover:text-orange-600 dark:hover:text-orange-400 border border-gray-200 dark:border-neutral-900 hover:border-gray-300 dark:hover:border-neutral-800 text-gray-700 dark:text-neutral-300 text-xs font-extrabold px-4.5 py-3 rounded-2xl transition-all duration-200 cursor-pointer shadow-sm"
                >
                  Best student scholarship
                </button>
                <button
                  onClick={() => handleQuickChatQuery("I am a landholding farmer")}
                  className="bg-white dark:bg-[#1c1c1e] hover:bg-gray-100 dark:hover:bg-[#2c2c2e] hover:text-orange-600 dark:hover:text-orange-400 border border-gray-200 dark:border-neutral-900 hover:border-gray-300 dark:hover:border-neutral-800 text-gray-700 dark:text-neutral-300 text-xs font-extrabold px-4.5 py-3 rounded-2xl transition-all duration-200 cursor-pointer shadow-sm"
                >
                  Farming credit support
                </button>
                <button
                  onClick={() => handleQuickChatQuery("I am a female entrepreneur")}
                  className="bg-white dark:bg-[#1c1c1e] hover:bg-gray-100 dark:hover:bg-[#2c2c2e] hover:text-orange-600 dark:hover:text-orange-400 border border-gray-200 dark:border-neutral-900 hover:border-gray-300 dark:hover:border-neutral-800 text-gray-700 dark:text-neutral-300 text-xs font-extrabold px-4.5 py-3 rounded-2xl transition-all duration-200 cursor-pointer shadow-sm"
                >
                  Stand-Up India limit
                </button>
                <button
                  onClick={() => handleQuickChatQuery("I am looking for health benefits")}
                  className="bg-white dark:bg-[#1c1c1e] hover:bg-gray-100 dark:hover:bg-[#2c2c2e] hover:text-orange-600 dark:hover:text-orange-400 border border-gray-200 dark:border-neutral-900 hover:border-gray-300 dark:hover:border-neutral-800 text-gray-700 dark:text-neutral-300 text-xs font-extrabold px-4.5 py-3 rounded-2xl transition-all duration-200 cursor-pointer shadow-sm"
                >
                  Ayushman health cover
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* 3. Bottom Input Box */}
      <footer className="bg-gray-50 dark:bg-neutral-950 px-4 pb-6 pt-2 z-10">
        <form
          onSubmit={handleChatSubmit}
          className="max-w-4xl mx-auto w-full flex items-center gap-3"
        >
          {/* Voice Input Microphone Trigger */}
          <button
            type="button"
            onClick={startListening}
            className={`rounded-full p-4 flex items-center justify-center transition-all duration-250 cursor-pointer border-0 shrink-0 shadow-sm ${
              isListening
                ? "bg-red-50 dark:bg-red-950 border border-red-500 text-red-500 animate-pulse scale-105"
                : "bg-white hover:bg-gray-100 dark:bg-neutral-900 dark:hover:bg-neutral-850 text-orange-600 dark:text-orange-500 dark:hover:text-orange-400 border border-gray-200 dark:border-neutral-900"
            }`}
            title="Voice Search"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.2}
                d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
              />
            </svg>
          </button>

          {/* Main search text input */}
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Ask anything..."
            className="flex-grow bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-neutral-900 rounded-2xl px-5 py-4 text-sm text-gray-800 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500 transition-all font-medium shadow-sm"
          />

          {/* Submit/Send button */}
          <button
            type="submit"
            className="rounded-full p-4 bg-orange-600 hover:bg-orange-700 text-white transition-all duration-200 flex items-center justify-center cursor-pointer border-0 shadow-md hover:shadow-orange-900/35"
            title="Send Message"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </form>
      </footer>

    </section>
  );
}

export default ChatbotSection;
