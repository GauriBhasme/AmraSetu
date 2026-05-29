import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TransportWidget() {
  const navigate = useNavigate();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListeningFrom, setIsListeningFrom] = useState(false);
  const [isListeningTo, setIsListeningTo] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const popularLocations = [
    "Rajapeth",
    "Rajkamal",
    "Amravati Railway Station",
    "Badnera Railway Station",
    "Panchavati Square",
    "Irwin Chowk",
    "Camp Road",
    "Gadge Nagar",
  ];

  const handleSwap = (e) => {
    e.preventDefault();
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const handleUseMyLocation = (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    if (!navigator.geolocation) {
      setErrorMsg("Geolocation is not supported by your browser.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setFrom(`Current Location (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`);
        // We will store coordinates in attributes or state if needed, or simply pass as string
        setLoading(false);
      },
      (error) => {
        console.error("GPS error:", error);
        setErrorMsg("Unable to retrieve location. Please check browser permissions.");
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleVoiceInput = (field) => {
    setErrorMsg("");
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser. Try Chrome, Edge, or Safari.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN"; // Optimized for Indian accent
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    if (field === "from") setIsListeningFrom(true);
    else setIsListeningTo(true);

    try {
      recognition.start();

      recognition.onresult = (event) => {
        const text = event.results[0][0].transcript;
        // Clean up formatting
        const cleanText = text.replace(/[.?]$/g, "");
        if (field === "from") {
          setFrom(cleanText);
        } else {
          setTo(cleanText);
        }
      };

      recognition.onerror = (e) => {
        console.error("Speech Recognition Error:", e.error);
        if (e.error !== "no-speech") {
          setErrorMsg(`Voice input failed: ${e.error}`);
        }
      };
    } catch (err) {
      console.error(err);
    } finally {
      recognition.onend = () => {
        setIsListeningFrom(false);
        setIsListeningTo(false);
      };
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!to.trim()) {
      setErrorMsg("Please select where you are going (Destination).");
      return;
    }

    // CASE 2: From is empty -> Fetch current location, then redirect
    if (!from.trim()) {
      setLoading(true);
      if (!navigator.geolocation) {
        // Fallback: search without from, backend defaults to Amravati Center
        navigate(`/transportation?to=${encodeURIComponent(to.trim())}`);
        setLoading(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          navigate(
            `/transportation?fromLat=${latitude}&fromLng=${longitude}&to=${encodeURIComponent(
              to.trim()
            )}`
          );
          setLoading(false);
        },
        (error) => {
          console.warn("Geolocation failed on search request:", error.message);
          // Fallback to searching without start coords
          navigate(`/transportation?to=${encodeURIComponent(to.trim())}`);
          setLoading(false);
        },
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      // Check if from starts with "Current Location" and has coordinates
      const gpsMatch = from.match(/Current Location \((-?\d+\.\d+),\s*(-?\d+\.\d+)\)/);
      if (gpsMatch) {
        const lat = gpsMatch[1];
        const lng = gpsMatch[2];
        navigate(
          `/transportation?fromLat=${lat}&fromLng=${lng}&to=${encodeURIComponent(to.trim())}`
        );
      } else {
        navigate(
          `/transportation?from=${encodeURIComponent(from.trim())}&to=${encodeURIComponent(
            to.trim()
          )}`
        );
      }
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 shadow-xl space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-2.5 rounded-xl bg-orange-500 text-white shadow-md shadow-orange-500/20">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-black text-gray-900 dark:text-white leading-tight">
            Smart Transportation
          </h3>
          <p className="text-xs font-bold uppercase tracking-widest text-orange-500 mt-0.5">
            Where are you going today?
          </p>
        </div>
      </div>

      <form onSubmit={handleSearch} className="space-y-4">
        {/* FROM LOCATION */}
        <div className="relative">
          <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 dark:text-neutral-500 mb-1.5 pl-1">
            Starting Location (From)
          </label>
          <div className="relative flex items-center">
            <span className="absolute left-4 text-emerald-500 font-black">●</span>
            <input
              type="text"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="Enter starting spot (or leave empty for GPS)..."
              className="w-full pl-9 pr-20 py-3.5 bg-gray-50 dark:bg-neutral-950/60 border border-gray-200 dark:border-neutral-800 rounded-2xl text-sm font-bold text-gray-800 dark:text-neutral-100 placeholder-gray-400 dark:placeholder-neutral-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition shadow-inner"
            />
            {/* Action Buttons inside Input */}
            <div className="absolute right-3 flex items-center space-x-1.5">
              <button
                type="button"
                onClick={() => handleVoiceInput("from")}
                className={`p-1.5 rounded-full cursor-pointer transition ${
                  isListeningFrom
                    ? "bg-rose-500 text-white animate-pulse"
                    : "text-gray-400 hover:text-orange-500 dark:hover:text-orange-400"
                }`}
                title="Voice Input"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={handleUseMyLocation}
                className="p-1.5 text-gray-400 hover:text-emerald-500 dark:hover:text-emerald-450 rounded-full cursor-pointer"
                title="Use Current Location"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* SWAP BUTTON OVERLAY */}
        <div className="flex justify-center -my-2.5 relative z-10">
          <button
            onClick={handleSwap}
            className="p-2 rounded-xl bg-white dark:bg-neutral-850 border border-gray-200 dark:border-neutral-850 hover:border-orange-500 hover:text-orange-500 dark:hover:border-orange-500/50 shadow-md text-gray-500 dark:text-neutral-400 transition cursor-pointer hover:rotate-180 duration-300"
            title="Swap Locations"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          </button>
        </div>

        {/* TO LOCATION */}
        <div className="relative">
          <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 dark:text-neutral-500 mb-1.5 pl-1">
            Destination (To)
          </label>
          <div className="relative flex items-center">
            <span className="absolute left-4 text-orange-500 font-black">●</span>
            <input
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="Where are you heading today?..."
              className="w-full pl-9 pr-12 py-3.5 bg-gray-50 dark:bg-neutral-950/60 border border-gray-200 dark:border-neutral-800 rounded-2xl text-sm font-bold text-gray-800 dark:text-neutral-100 placeholder-gray-400 dark:placeholder-neutral-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition shadow-inner"
            />
            <button
              type="button"
              onClick={() => handleVoiceInput("to")}
              className={`absolute right-3 p-1.5 rounded-full cursor-pointer transition ${
                isListeningTo
                  ? "bg-rose-500 text-white animate-pulse"
                  : "text-gray-400 hover:text-orange-500 dark:hover:text-orange-400"
              }`}
              title="Voice Input"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </button>
          </div>
        </div>

        {errorMsg && (
          <p className="text-[11px] font-bold text-rose-500 bg-rose-500/10 px-3 py-2 rounded-xl text-center">
            ⚠️ {errorMsg}
          </p>
        )}

        {/* SEARCH CTA */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-sm shadow-lg shadow-orange-500/15 hover:shadow-orange-500/25 transition transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 cursor-pointer flex items-center justify-center space-x-2 border-0"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
              <span>Locating & Calculating...</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>Search Travel Options</span>
            </>
          )}
        </button>
      </form>

      {/* QUICK SUGGESTIONS AREA */}
      <div className="pt-2">
        <span className="block text-[9px] font-black uppercase tracking-wider text-gray-400 dark:text-neutral-500 mb-2">
          Popular Destinations
        </span>
        <div className="flex flex-wrap gap-1.5">
          {popularLocations.slice(0, 5).map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => setTo(loc)}
              className="text-[10px] font-black bg-gray-100 hover:bg-orange-50 dark:bg-neutral-800 dark:hover:bg-neutral-800 text-gray-650 hover:text-orange-550 dark:text-neutral-350 dark:hover:text-orange-400 px-3 py-1.5 rounded-xl border border-gray-250/20 dark:border-neutral-850/30 transition cursor-pointer"
            >
              {loc}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
