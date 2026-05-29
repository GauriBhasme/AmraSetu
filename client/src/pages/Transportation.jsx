import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function Transportation() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [routeData, setRouteData] = useState(null);

  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const fromLat = searchParams.get("fromLat");
  const fromLng = searchParams.get("fromLng");
  const toLat = searchParams.get("toLat");
  const toLng = searchParams.get("toLng");

  useEffect(() => {
    const fetchRouteData = async () => {
      setLoading(true);
      setErrorMsg("");

      try {
        const queryParams = new URLSearchParams();
        if (from) queryParams.append("from", from);
        if (to) queryParams.append("to", to);
        if (fromLat) queryParams.append("fromLat", fromLat);
        if (fromLng) queryParams.append("fromLng", fromLng);
        if (toLat) queryParams.append("toLat", toLat);
        if (toLng) queryParams.append("toLng", toLng);

        const API_URL = import.meta.env.VITE_API_URL || "/api";
        const response = await fetch(`${API_URL}/transport/search?${queryParams.toString()}`);
        
        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message || "Failed to calculate routes.");
        }

        const data = await response.json();
        if (data.success) {
          setRouteData(data);
        } else {
          throw new Error(data.message || "Routing error.");
        }
      } catch (err) {
        console.error("Error fetching transport search:", err);
        setErrorMsg(err.message || "Unable to reach the routing server. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (to || (toLat && toLng)) {
      fetchRouteData();
    } else {
      setErrorMsg("No destination selected. Please search from the home page.");
      setLoading(false);
    }
  }, [from, to, fromLat, fromLng, toLat, toLng]);

  const handleOpenGoogleMaps = (opt = null) => {
    if (!routeData) return;
    const originStr = routeData.fromCoords 
      ? `${routeData.fromCoords.lat},${routeData.fromCoords.lng}` 
      : encodeURIComponent(routeData.from);
    const destStr = routeData.toCoords 
      ? `${routeData.toCoords.lat},${routeData.toCoords.lng}` 
      : encodeURIComponent(routeData.to);

    // Maps supports mode select: drive, walk, transit, bicycling
    let mode = "transit";
    if (opt) {
      if (opt.type === "Walking") mode = "walking";
      else if (opt.type === "Cab" || opt.type === "Auto") mode = "driving";
    }

    const url = `https://www.google.com/maps/dir/?api=1&origin=${originStr}&destination=${destStr}&travelmode=${mode}`;
    window.open(url, "_blank");
  };

  const getTagColor = (tag) => {
    if (!tag) return "";
    const lower = tag.toLowerCase();
    if (lower.includes("cheapest & fastest")) {
      return "bg-amber-500 text-white dark:bg-amber-600";
    }
    if (lower.includes("cheapest")) {
      return "bg-emerald-500 text-white dark:bg-emerald-600";
    }
    if (lower.includes("fastest")) {
      return "bg-blue-500 text-white dark:bg-blue-600";
    }
    if (lower.includes("recommended")) {
      return "bg-orange-500 text-white dark:bg-orange-600";
    }
    return "bg-gray-500 text-white";
  };

  return (
    <section className="bg-gray-50 dark:bg-neutral-950 min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* BACK NAVIGATION */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-orange-600 hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-500 transition cursor-pointer border-0 bg-transparent"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back to Citizen Home</span>
        </button>

        {/* LOADING SHIMMER */}
        {loading && (
          <div className="space-y-6 animate-pulse">
            <div className="h-32 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 flex flex-col justify-between">
              <div className="h-5 bg-gray-200 dark:bg-neutral-800 rounded w-2/3"></div>
              <div className="h-4 bg-gray-200 dark:bg-neutral-800 rounded w-1/3 mt-2"></div>
            </div>
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-28 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-5"></div>
              ))}
            </div>
          </div>
        )}

        {/* ERROR STATE */}
        {!loading && errorMsg && (
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-8 text-center space-y-4 shadow-lg">
            <div className="mx-auto w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-950 flex items-center justify-center text-rose-500">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-lg font-black text-gray-900 dark:text-white">Route Calculation Failed</h3>
            <p className="text-sm text-gray-550 dark:text-neutral-400 font-semibold">{errorMsg}</p>
            <button
              onClick={() => navigate("/")}
              className="px-6 py-2.5 bg-orange-650 hover:bg-orange-700 text-white font-extrabold rounded-xl shadow-md cursor-pointer border-0"
            >
              Search Again
            </button>
          </div>
        )}

        {/* RESULTS CONTENT */}
        {!loading && routeData && (
          <div className="space-y-6">
            
            {/* TRIP HEADER CARD */}
            <div className="bg-gradient-to-tr from-orange-500 to-amber-500 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
              <div className="relative space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">
                    Route Found
                  </span>
                  <span className="text-xs font-black bg-emerald-500/90 text-white px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse"></span>
                    AmraSetu Verified
                  </span>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/10 pt-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-sm text-orange-50">
                      <span className="text-emerald-300 font-black text-[15px]">●</span>
                      <span className="font-extrabold">From:</span>
                      <span className="font-medium">{routeData.from}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-orange-50">
                      <span className="text-white font-black text-[15px]">●</span>
                      <span className="font-extrabold">To:</span>
                      <span className="font-medium">{routeData.to}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 bg-white/10 p-3 rounded-2xl border border-white/10">
                    <div className="text-center">
                      <span className="block text-2xl font-black">{routeData.distanceKm} km</span>
                      <span className="text-[10px] uppercase tracking-wider font-extrabold text-orange-100">Distance</span>
                    </div>
                    <div className="h-8 w-px bg-white/20"></div>
                    <div className="text-center">
                      <span className="block text-2xl font-black">~{routeData.durationMin}m</span>
                      <span className="text-[10px] uppercase tracking-wider font-extrabold text-orange-100">Base Time</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* COMPARE OPTIONS HEADER */}
            <div className="flex items-center justify-between border-b border-gray-200 dark:border-neutral-800 pb-2">
              <h4 className="text-md font-black text-gray-900 dark:text-white uppercase tracking-wider">
                Compare Travel Modes
              </h4>
              <span className="text-[10px] font-extrabold text-gray-400 dark:text-neutral-500 uppercase">
                Hyperlocal estimates
              </span>
            </div>

            {/* OPTIONS LIST */}
            <div className="space-y-4">
              {routeData.options.map((opt) => (
                <article
                  key={opt.type}
                  className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 hover:border-orange-500/40 dark:hover:border-orange-500/30 rounded-3xl p-5 shadow-sm hover:shadow-md transition duration-300 relative overflow-hidden flex flex-col sm:flex-row justify-between sm:items-center gap-4"
                >
                  <div className="flex items-start space-x-4">
                    {/* ICON WIDGET */}
                    <div className="p-3.5 rounded-2xl bg-orange-50 dark:bg-neutral-950 border border-orange-100 dark:border-neutral-850 shrink-0 text-3xl text-center flex items-center justify-center h-14 w-14">
                      {opt.icon}
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h5 className="text-md font-black text-gray-950 dark:text-white">
                          {opt.name}
                        </h5>
                        {opt.tag && (
                          <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider ${getTagColor(opt.tag)}`}>
                            {opt.tag}
                          </span>
                        )}
                        {opt.isFromDb && (
                          <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-500 dark:text-emerald-450 border border-emerald-500/20 rounded text-[9px] font-black uppercase">
                            Verified Rate
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-neutral-450 font-semibold leading-relaxed max-w-md">
                        {opt.description}
                      </p>
                      
                      {/* SUB INFO */}
                      <div className="flex items-center space-x-3 text-[11px] text-gray-400 dark:text-neutral-500 font-bold flex-wrap">
                        <span>Frequency: {opt.availability}</span>
                        <span>•</span>
                        <span>Popularity: {opt.popularityScore}/5.0</span>
                      </div>
                    </div>
                  </div>

                  {/* PRICE & TIME CTA PANEL */}
                  <div className="flex sm:flex-col justify-between sm:items-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100 dark:border-neutral-850 shrink-0">
                    <div className="sm:text-right space-y-0.5">
                      <span className="block text-lg font-black text-gray-900 dark:text-white">
                        {opt.type === "Walking" ? "Free" : `₹${opt.estimatedCostMin} - ₹${opt.estimatedCostMax}`}
                      </span>
                      <span className="block text-xs font-bold text-gray-550 dark:text-neutral-400">
                        ⏱ {opt.estimatedTime} mins
                      </span>
                    </div>

                    <button
                      onClick={() => handleOpenGoogleMaps(opt)}
                      className="px-4 py-2 bg-gray-100 hover:bg-orange-500 hover:text-white dark:bg-neutral-850 dark:hover:bg-orange-650 text-gray-700 dark:text-neutral-200 text-xs font-black rounded-xl border border-gray-250/20 dark:border-neutral-800 transition cursor-pointer"
                    >
                      Open in Maps
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* PRACTICAL RECOMMENDATIONS CARD */}
            <div className="bg-orange-50/40 dark:bg-orange-500/5 border border-orange-500/10 dark:border-orange-500/15 rounded-3xl p-5 space-y-3">
              <div className="flex items-center space-x-2 text-orange-600 dark:text-orange-400 font-black">
                <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <h5 className="text-sm uppercase tracking-wider">Local Practical Suggestion</h5>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-650 dark:text-neutral-350 font-bold leading-relaxed">
                {routeData.contextualTips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>

            {/* NEARBY TRANSIT HUBS */}
            <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-5 space-y-4">
              <div className="border-b border-gray-100 dark:border-neutral-850 pb-2">
                <h5 className="text-xs font-black uppercase tracking-wider text-gray-400 dark:text-neutral-500">
                  Transit Hubs Near Start Location
                </h5>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {routeData.nearbyTransit.map((hub) => (
                  <div
                    key={hub.name}
                    className="p-3 bg-gray-50/50 dark:bg-neutral-950/40 border border-gray-150/45 dark:border-neutral-850/50 rounded-2xl text-center space-y-1"
                  >
                    <span className="block text-[10px] font-black uppercase tracking-wide text-gray-400">
                      {hub.type}
                    </span>
                    <span className="block text-xs font-black text-gray-900 dark:text-white truncate">
                      {hub.name.replace(" Station", "").replace(" Junction", "")}
                    </span>
                    <span className="block text-[10px] font-bold text-orange-500 mt-1">
                      📍 {hub.distanceKm} km away
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
