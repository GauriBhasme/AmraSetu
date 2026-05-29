import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const quickPrompts = [
  ["Nearest hospital", "Find hospitals near me"],
  ["Room or PG", "Find PG or room rent near Sai Nagar"],
  ["Cafe", "Best cafe nearby"],
  ["Temple", "Temple near me"],
];

const displayText = (value) => {
  if (typeof value === "string") return value;
  if (value === null || value === undefined) return "";
  if (typeof value === "object") {
    return value.reply || value.message || JSON.stringify(value, null, 2);
  }
  return String(value);
};

const renderMarkdown = (text = "", isUser = false) => {
  if (typeof text !== "string") return text;
  
  const lines = text.split("\n");
  let inList = false;
  const elements = [];
  
  const parseInline = (str) => {
    const parts = [];
    const boldRegex = /\*\*(.*?)\*\*/g;
    let lastIndex = 0;
    let match;
    
    while ((match = boldRegex.exec(str)) !== null) {
      if (match.index > lastIndex) {
        parts.push(str.substring(lastIndex, match.index));
      }
      parts.push(
        <strong key={match.index} className={isUser ? "font-extrabold" : "font-extrabold text-orange-600 dark:text-orange-400"}>
          {match[1]}
        </strong>
      );
      lastIndex = boldRegex.lastIndex;
    }
    
    if (lastIndex < str.length) {
      parts.push(str.substring(lastIndex));
    }
    
    return parts.length > 0 ? parts : str;
  };
  
  lines.forEach((line, index) => {
    const trimmed = line.trim();
    const isBullet = /^[*\-●]\s+(.*)/.test(trimmed);
    const bulletMatch = trimmed.match(/^[*\-●]\s+(.*)/);
    
    if (isBullet) {
      if (!inList) {
        inList = true;
      }
      elements.push(
        <li key={`li-${index}`} className="ml-4 list-disc pl-1 my-1 leading-relaxed">
          {parseInline(bulletMatch[1])}
        </li>
      );
    } else {
      if (inList) {
        inList = false;
      }
      
      if (trimmed === "") {
        elements.push(<div key={`br-${index}`} className="h-2" />);
      } else {
        elements.push(
          <p key={`p-${index}`} className="my-1 leading-relaxed">
            {parseInline(line)}
          </p>
        );
      }
    }
  });
  
  return <div className="space-y-0.5">{elements}</div>;
};

const formatCategory = (value) =>
  displayText(value || "Service")
    .replace(/[._-]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

function ChatbotSection({
  chatMessages,
  chatInput,
  setChatInput,
  places = [],
  isTyping,
  handleChatSubmit,
  handleQuickChatQuery,
  selectedLanguage,
  setSelectedLanguage,
}) {
  const navigate = useNavigate();
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isTyping, places]);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Speech recognition is not supported in this browser. Please try Chrome, Edge, or Safari."
      );
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang =
        selectedLanguage === "Hindi"
          ? "hi-IN"
          : selectedLanguage === "Marathi"
            ? "mr-IN"
            : "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      setIsListening(true);
      recognition.start();

      recognition.onresult = (event) => {
        setChatInput(event.results[0][0].transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
    } catch (error) {
      console.error("Speech recognition failed:", error);
      setIsListening(false);
    }
  };

  return (
    <section className="flex h-[calc(100vh-5rem)] flex-col overflow-hidden bg-gray-50 text-gray-900 dark:bg-neutral-950 dark:text-white">
      <header className="z-10 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 dark:border-neutral-900 dark:bg-neutral-950">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-full p-2 text-gray-700 transition hover:bg-gray-100 dark:text-white dark:hover:bg-neutral-900"
            title="Go back"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>

          <div className="relative rounded-full bg-gradient-to-tr from-orange-600 to-amber-500 p-2.5 text-white">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-neutral-950" />
          </div>

          <div>
            <h3 className="text-sm font-extrabold tracking-tight">
              AI Assistant
            </h3>
            <p className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Always here to help
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1 rounded-xl border border-gray-200 bg-gray-100 p-1 dark:border-neutral-800 dark:bg-neutral-900">
          {["English", "Hindi", "Marathi"].map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setSelectedLanguage(lang)}
              className={`rounded-lg px-3 py-1.5 text-xs font-black transition ${
                selectedLanguage === lang
                  ? "bg-orange-600 text-white shadow"
                  : "text-gray-600 hover:bg-white hover:text-gray-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </header>

      <div className="flex-grow overflow-y-auto px-4 py-6">
        <div className="mx-auto flex min-h-full w-full max-w-4xl flex-col gap-6">
          <div className="flex-grow space-y-6">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className="max-w-[85%] space-y-1">
                  <div
                    className={`rounded-3xl px-5 py-4 text-sm shadow-sm ${
                      msg.sender === "user"
                        ? "rounded-tr-none bg-orange-600 font-medium text-white"
                        : "rounded-tl-none border border-gray-200 bg-white leading-relaxed text-gray-800 dark:border-neutral-900 dark:bg-[#1c1c1e] dark:text-[#f2f2f7]"
                    }`}
                  >
                      {renderMarkdown(displayText(msg.text), msg.sender === "user")}
                  </div>

                  {msg.type === "transport_search" && msg.transport && (
                    <div className="mt-3 bg-gray-50/70 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-2xl p-4 space-y-3 shadow-inner">
                      <div className="flex items-center justify-between border-b border-gray-200 dark:border-neutral-800 pb-2">
                        <span className="text-[10px] font-black uppercase tracking-wider text-orange-500">
                          Travel Options Found
                        </span>
                        <span className="text-[10px] font-bold text-gray-400 dark:text-neutral-500">
                          Distance: {msg.transport.distanceKm} km
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        {msg.transport.options.slice(0, 3).map((opt) => (
                          <div key={opt.type} className="flex items-center justify-between text-xs bg-white dark:bg-neutral-950 p-2.5 rounded-xl border border-gray-150/30 dark:border-neutral-850/30">
                            <div className="flex items-center space-x-2">
                              <span className="text-md">{opt.icon}</span>
                              <div>
                                <span className="font-extrabold text-gray-800 dark:text-neutral-200">{opt.type}</span>
                                {opt.tag && (
                                  <span className="ml-1.5 px-1 py-0.5 bg-orange-500/10 text-orange-500 rounded text-[7px] font-black uppercase">
                                    {opt.tag.split(" ")[0]}
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="font-black text-gray-900 dark:text-white block">
                                {opt.type === "Walking" ? "Free" : `₹${opt.estimatedCostMin}`}
                              </span>
                              <span className="text-[9px] font-semibold text-gray-400 dark:text-neutral-500">
                                ⏱ {opt.estimatedTime}m
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={() => {
                          const fromParam = msg.transport.from ? `from=${encodeURIComponent(msg.transport.from)}` : "";
                          const toParam = `to=${encodeURIComponent(msg.transport.to)}`;
                          const fromCoordsParam = msg.transport.fromCoords 
                            ? `fromLat=${msg.transport.fromCoords.lat}&fromLng=${msg.transport.fromCoords.lng}` 
                            : "";
                          
                          const params = [fromParam, toParam, fromCoordsParam].filter(Boolean).join("&");
                          navigate(`/transportation?${params}`);
                        }}
                        className="w-full py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-black rounded-xl hover:from-orange-600 hover:to-amber-600 transition shadow cursor-pointer text-center border-0"
                      >
                        Compare All Options & Open Map
                      </button>
                    </div>
                  )}

                  <span
                    className={`block px-2 text-[10px] font-medium text-gray-400 ${
                      msg.sender === "user" ? "text-right" : "text-left"
                    }`}
                  >
                    {msg.timestamp || "Just now"}
                  </span>
                </div>
              </div>
            ))}

            {places.length > 0 && (
              <div className="grid gap-4 md:grid-cols-2">
                {places.map((place) => (
                  <article
                    key={place.id}
                    className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-[#1c1c1e]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-500">
                          {formatCategory(place.category)}
                        </p>
                        <h3 className="mt-2 text-lg font-black text-gray-950 dark:text-white">
                          {displayText(place.name)}
                        </h3>
                      </div>
                      <span className="shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                        {place.trustScore || "4.0"} trust
                      </span>
                    </div>

                    <div className="mt-4 space-y-2 text-sm text-gray-600 dark:text-neutral-300">
                      <p>
                        <span className="font-bold text-gray-950 dark:text-white">Address:</span>{" "}
                        {displayText(place.address)}
                      </p>
                      <p>
                        <span className="font-bold text-gray-950 dark:text-white">Contact:</span>{" "}
                        {place.contact || "Not available"}
                      </p>
                      <p>
                        <span className="font-bold text-gray-950 dark:text-white">Distance:</span>{" "}
                        {place.distanceKm !== null && place.distanceKm !== undefined
                          ? `${place.distanceKm} km`
                          : "Nearby"}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">
                      {place.mapUrl && (
                        <a
                          href={place.mapUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700"
                        >
                          View map
                        </a>
                      )}
                      {place.contact && (
                        <a
                          href={`tel:${place.contact}`}
                          className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-700"
                        >
                          Call
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}

            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-3xl rounded-tl-none border border-gray-200 bg-white px-5 py-4 text-xs shadow-sm dark:border-neutral-900 dark:bg-[#1c1c1e]">
                  <span className="font-bold text-gray-500 dark:text-neutral-400">
                    AmraSathi is thinking
                  </span>
                  <span className="flex gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:300ms]" />
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {chatMessages.length === 1 && !isTyping && (
            <div className="my-auto space-y-4 py-10 text-center">
              <span className="block text-xs font-bold uppercase tracking-wider text-gray-400">
                Try asking
              </span>
              <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-2.5 px-4">
                {quickPrompts.map(([label, prompt]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => handleQuickChatQuery(prompt)}
                    className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-xs font-extrabold text-gray-700 shadow-sm transition hover:border-orange-300 hover:text-orange-600 dark:border-neutral-900 dark:bg-[#1c1c1e] dark:text-neutral-300 dark:hover:text-orange-400"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <footer className="bg-gray-50 px-4 pb-6 pt-2 dark:bg-neutral-950">
        <form
          onSubmit={handleChatSubmit}
          className="mx-auto flex w-full max-w-4xl items-center gap-3"
        >
          <button
            type="button"
            onClick={startListening}
            className={`flex shrink-0 items-center justify-center rounded-full border p-4 shadow-sm transition ${
              isListening
                ? "scale-105 animate-pulse border-red-500 bg-red-50 text-red-500 dark:bg-red-950"
                : "border-gray-200 bg-white text-orange-600 hover:bg-gray-100 dark:border-neutral-800 dark:bg-neutral-900"
            }`}
            title="Voice search"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 11a7 7 0 01-14 0m7 7v4m-4 0h8m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </button>

          <input
            type="text"
            value={chatInput}
            onChange={(event) => setChatInput(event.target.value)}
            placeholder="Ask for hospitals, PGs, cafes, temples, offices..."
            className="flex-grow rounded-2xl border border-gray-200 bg-white px-5 py-4 text-sm font-medium text-gray-800 shadow-sm outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500 dark:border-neutral-900 dark:bg-[#1c1c1e] dark:text-neutral-200"
          />

          <button
            type="submit"
            disabled={isTyping}
            className="flex shrink-0 items-center justify-center rounded-full bg-orange-600 p-4 text-white shadow-md transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
            title="Send message"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
      </footer>
    </section>
  );
}

export default ChatbotSection;
