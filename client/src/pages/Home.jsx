import React, { useState } from "react";
import HeroSection from "../components/HeroSection";
import StartChat from "../components/StartChat";

// Local resources mock data
import {
  amravatiHospitals,
  amravatiFood,
  amravatiEvents,
  amravatiOffices,
  amravatiRecommendations,
} from "../services/resourceService";

// Schemes list static fallback
import { initialSchemes } from "../services/schemeService";

function Home({
  loggedInUser,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  categories,
  filteredSchemes,
  savedSchemeIds,
  onToggleSave,
  onCheckDetail,
}) {
  // Portal Local State
  const [activeExploreCategory, setActiveExploreCategory] = useState(null); // null | "hospitals" | "food" | "events" | "govt"
  const [govtSubSection, setGovtSubSection] = useState("schemes"); // "schemes" | "offices"
  const [portalSearchQuery, setPortalSearchQuery] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);

  // Speech Recognition logic for Explore Search Bar
  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser. Please try using Google Chrome, Microsoft Edge, or Safari.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      setIsListening(true);
      recognition.start();

      recognition.onresult = (event) => {
        const speechToText = event.results[0][0].transcript;
        setPortalSearchQuery(speechToText);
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

  // Portal Search & Filter Computations
  const filteredHospitals = amravatiHospitals.filter((item) =>
    item.name.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
    item.type.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
    item.address.toLowerCase().includes(portalSearchQuery.toLowerCase())
  );

  const filteredFood = amravatiFood.filter((item) =>
    item.name.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
    item.type.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
    item.address.toLowerCase().includes(portalSearchQuery.toLowerCase())
  );

  const filteredEvents = amravatiEvents.filter((item) =>
    item.name.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
    item.type.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
    item.address.toLowerCase().includes(portalSearchQuery.toLowerCase())
  );

  const filteredOffices = amravatiOffices.filter((item) =>
    item.name.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
    item.department.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
    item.address.toLowerCase().includes(portalSearchQuery.toLowerCase())
  );

  // Filter schemes locally from initialSchemes
  const filteredSchemesLocal = initialSchemes.filter((scheme) =>
    scheme.title.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
    scheme.description.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
    scheme.category.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
    scheme.benefit.toLowerCase().includes(portalSearchQuery.toLowerCase())
  );

  const getExploreItems = () => {
    switch (activeExploreCategory) {
      case "hospitals":
        return filteredHospitals;
      case "food":
        return filteredFood;
      case "events":
        return filteredEvents;
      default:
        return [];
    }
  };

  const filteredExploreItems = getExploreItems();

  // Branch Logic: If Not Logged In, Render standard Hero landing page
  if (!loggedInUser) {
    return (
      <>
        {/* Hero Section */}
        <HeroSection
          loggedInUser={loggedInUser}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          setSelectedCategory={setSelectedCategory}
        />

        {/* Impact Stats Section */}
        <section id="stats" className="bg-orange-600 dark:bg-neutral-900 text-white py-12 relative overflow-hidden dark:border-y dark:border-neutral-850">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center animate-fadeIn">
              <div>
                <span className="block text-4xl sm:text-5xl font-black tracking-tight">1.2 Cr+</span>
                <span className="block text-sm font-medium text-orange-100 uppercase tracking-widest mt-1">
                  Connected Citizens
                </span>
              </div>
              <div>
                <span className="block text-4xl sm:text-5xl font-black tracking-tight">180+</span>
                <span className="block text-sm font-medium text-orange-100 uppercase tracking-widest mt-1">
                  Welfare Schemes
                </span>
              </div>
              <div>
                <span className="block text-4xl sm:text-5xl font-black tracking-tight">₹480 Cr+</span>
                <span className="block text-sm font-medium text-orange-100 uppercase tracking-widest mt-1">
                  Cash Benefits
                </span>
              </div>
              <div>
                <span className="block text-4xl sm:text-5xl font-black tracking-tight">98.4%</span>
                <span className="block text-sm font-medium text-orange-100 uppercase tracking-widest mt-1">
                  Success Rate
                </span>
              </div>
            </div>
          </div>
        </section>

        <StartChat loggedInUser={loggedInUser} />
      </>
    );
  }

  // Render Premium Logged-In Amravati Portal Dashboard
  return (
    <section className="bg-gray-50 dark:bg-neutral-950 min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Explore Amravati Section */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
            Explore Amravati
          </h2>

          {/* Search bar with Microphone */}
          <div className="relative flex items-center">
            <div className="absolute left-4 text-gray-400 dark:text-neutral-500">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={portalSearchQuery}
              onChange={(e) => setPortalSearchQuery(e.target.value)}
              placeholder="Ask anything about Amravati..."
              className="w-full pl-12 pr-12 py-4 bg-white dark:bg-neutral-900/60 border border-gray-200 dark:border-neutral-800 rounded-2xl text-sm font-bold text-gray-800 dark:text-neutral-100 placeholder-gray-400 dark:placeholder-neutral-500 focus:outline-none focus:border-orange-500 dark:focus:border-orange-500 transition-colors shadow-sm"
            />
            <button
              onClick={startListening}
              className={`absolute right-4 p-1.5 rounded-full transition-colors cursor-pointer ${
                isListening
                  ? "bg-rose-500 text-white animate-pulse"
                  : "text-gray-400 hover:text-gray-650 dark:hover:text-neutral-350"
              }`}
              title="Voice Input"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </button>
          </div>

          {/* Categories Grid (Hospitals, Food, Events, Govt) */}
          <div className="grid grid-cols-4 gap-3 sm:gap-4">
            {[
              {
                id: "hospitals",
                label: "Hospitals",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 10.5V20a2 2 0 01-2 2H7a2 2 0 01-2-2v-9.5m14 0V9a2 2 0 00-2-2h-3m-9 3.5V9a2 2 0 012-2h3m0-4h4a2 2 0 012 2v2H6V5a2 2 0 012-2zm3 9h2m-1-1v2" />
                  </svg>
                )
              },
              {
                id: "food",
                label: "Food",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                )
              },
              {
                id: "events",
                label: "Events",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                )
              },
              {
                id: "govt",
                label: "Govt",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                )
              }
            ].map((cat) => {
              const isActive = activeExploreCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    if (isActive) {
                      setActiveExploreCategory(null);
                    } else {
                      setActiveExploreCategory(cat.id);
                      if (cat.id === "govt") {
                        setGovtSubSection("schemes");
                      }
                    }
                  }}
                  className={`flex flex-col items-center p-3 sm:p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-orange-500/10 border-orange-500 text-orange-500 shadow-md shadow-orange-500/15"
                      : "bg-white dark:bg-neutral-900 border-gray-200 dark:border-neutral-800/80 text-gray-500 dark:text-neutral-400 hover:border-orange-500/50 hover:text-orange-500 hover:scale-102"
                  }`}
                >
                  <div className={`p-2 sm:p-2.5 rounded-xl ${isActive ? "bg-orange-500 text-white" : "bg-gray-50 dark:bg-neutral-800 text-gray-600 dark:text-neutral-300"}`}>
                    {cat.icon}
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold mt-3 tracking-wide">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Directory Results Panel */}
        {activeExploreCategory && (
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-5 sm:p-6 shadow-xl animate-fadeIn space-y-6">
            
            {/* Header info */}
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-neutral-800/60 pb-4">
              <div className="flex items-center space-x-3">
                <span className="text-lg sm:text-xl font-black text-gray-905 dark:text-white capitalize">
                  {activeExploreCategory === "govt" ? "Government Resources" : `${activeExploreCategory} Directory`}
                </span>
                <span className="text-xs bg-gray-150/70 dark:bg-neutral-800 text-gray-600 dark:text-neutral-300 px-2.5 py-0.5 rounded-full font-bold">
                  {activeExploreCategory === "govt"
                    ? govtSubSection === "schemes"
                      ? `${filteredSchemesLocal.length} Available`
                      : `${filteredOffices.length} Offices`
                    : `${filteredExploreItems.length} Places`}
                </span>
              </div>
              <button
                onClick={() => setActiveExploreCategory(null)}
                className="text-xs font-black text-orange-650 dark:text-orange-400 hover:underline cursor-pointer flex items-center space-x-1"
              >
                <span>Clear</span>
                <span>✕</span>
              </button>
            </div>

            {/* Sub-sections tabs inside Gov Section */}
            {activeExploreCategory === "govt" && (
              <div className="flex space-x-2 bg-gray-100 dark:bg-neutral-950 p-1 rounded-2xl border border-gray-250/30 dark:border-neutral-850 self-start w-fit">
                <button
                  onClick={() => setGovtSubSection("schemes")}
                  className={`px-4 py-2 text-xs font-extrabold rounded-xl transition-all duration-200 cursor-pointer ${
                    govtSubSection === "schemes"
                      ? "bg-orange-600 text-white shadow-sm"
                      : "text-gray-500 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-neutral-100"
                  }`}
                >
                  Gov. Schemes (Main)
                </button>
                <button
                  onClick={() => setGovtSubSection("offices")}
                  className={`px-4 py-2 text-xs font-extrabold rounded-xl transition-all duration-200 cursor-pointer ${
                    govtSubSection === "offices"
                      ? "bg-orange-600 text-white shadow-sm"
                      : "text-gray-500 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-neutral-100"
                  }`}
                >
                  Gov. Offices
                </button>
              </div>
            )}

            {/* Grid display */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeExploreCategory === "govt" ? (
                govtSubSection === "schemes" ? (
                  // Gov. Schemes List
                  filteredSchemesLocal.length > 0 ? (
                    filteredSchemesLocal.map((scheme) => {
                      const isSaved = savedSchemeIds.includes(scheme.id);
                      return (
                        <div
                          key={scheme.id}
                          className="p-5 bg-gray-50/50 dark:bg-neutral-950/40 border border-gray-150/45 dark:border-neutral-850/50 rounded-2xl flex flex-col justify-between space-y-4 hover:border-orange-500/35 transition-colors relative"
                        >
                          <button
                            onClick={() => onToggleSave(scheme.id)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 cursor-pointer p-1"
                            title={isSaved ? "Remove Bookmark" : "Save Scheme"}
                          >
                            <svg
                              className={`w-5 h-5 ${isSaved ? "fill-orange-500 text-orange-500" : "text-gray-400"}`}
                              fill={isSaved ? "currentColor" : "none"}
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                            </svg>
                          </button>

                          <div className="space-y-2">
                            <span className="text-[10px] uppercase font-bold bg-orange-100 dark:bg-orange-500/10 text-orange-650 dark:text-orange-400 px-2.5 py-0.5 rounded-full">
                              {scheme.category}
                            </span>
                            <h4 className="font-extrabold text-gray-805 dark:text-neutral-200 text-sm sm:text-base leading-snug pr-6">
                              {scheme.title}
                            </h4>
                            <p className="text-[11px] text-gray-450 dark:text-neutral-450 leading-tight font-semibold">
                              {scheme.ministry}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-neutral-400 line-clamp-2">
                              {scheme.description}
                            </p>
                            <div className="bg-white dark:bg-neutral-900/60 p-2.5 rounded-xl border border-gray-100 dark:border-neutral-800/40">
                              <span className="font-bold text-[9px] text-emerald-500 uppercase block">Benefits</span>
                              <p className="text-xs text-gray-650 dark:text-neutral-300 font-extrabold truncate">{scheme.benefit}</p>
                            </div>
                          </div>

                          <button
                            onClick={() => onCheckDetail(scheme)}
                            className="w-full px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-xl transition duration-200 shadow-md cursor-pointer text-center"
                          >
                            Apply Online / Details
                          </button>
                        </div>
                      );
                    })
                  ) : (
                    <div className="col-span-full py-10 text-center text-gray-400 dark:text-neutral-500">
                      No matching government schemes found.
                    </div>
                  )
                ) : (
                  // Gov. Offices List
                  filteredOffices.length > 0 ? (
                    filteredOffices.map((office) => (
                      <div
                        key={office.id}
                        className="p-5 bg-gray-50/50 dark:bg-neutral-950/40 border border-gray-150/45 dark:border-neutral-850/50 rounded-2xl flex flex-col justify-between space-y-4 hover:border-orange-500/35 transition-colors"
                      >
                        <div className="space-y-2">
                          <span className="text-[10px] uppercase font-bold bg-neutral-100 dark:bg-neutral-800 text-gray-600 dark:text-neutral-300 px-2.5 py-0.5 rounded-full">
                            {office.department}
                          </span>
                          <h4 className="font-extrabold text-gray-855 dark:text-neutral-200 text-base leading-snug">
                            {office.name}
                          </h4>
                          <p className="text-xs text-gray-505 dark:text-neutral-400 line-clamp-2">
                            {office.description}
                          </p>
                          <p className="text-[11px] text-gray-400 dark:text-neutral-500 truncate" title={office.address}>
                            📍 {office.address}
                          </p>
                        </div>
                        <button
                          onClick={() => setSelectedResource(office)}
                          className="w-full px-4 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-gray-700 dark:text-neutral-200 text-xs font-bold rounded-xl transition duration-200 cursor-pointer"
                        >
                          View Office Contact Details
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-full py-10 text-center text-gray-400 dark:text-neutral-500">
                      No matching government offices found.
                    </div>
                  )
                )
              ) : (
                // Directory List for Hospitals, Food, Events
                filteredExploreItems.length > 0 ? (
                  filteredExploreItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-5 bg-gray-50/50 dark:bg-neutral-950/40 border border-gray-150/45 dark:border-neutral-850/50 rounded-2xl flex flex-col justify-between space-y-4 hover:border-orange-500/35 transition-colors overflow-hidden"
                    >
                      <div className="space-y-2">
                        {item.image && (
                          <div className="h-32 w-full rounded-xl overflow-hidden mb-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <span className="text-[10px] uppercase font-bold bg-neutral-100 dark:bg-neutral-800 text-gray-600 dark:text-neutral-300 px-2.5 py-0.5 rounded-full">
                          {item.type}
                        </span>
                        <h4 className="font-extrabold text-gray-855 dark:text-neutral-200 text-base leading-snug">
                          {item.name}
                        </h4>
                        {item.rating && (
                          <p className="text-xs font-bold text-amber-500 flex items-center space-x-1">
                            <span>★</span>
                            <span>{item.rating}</span>
                          </p>
                        )}
                        <p className="text-xs text-gray-505 dark:text-neutral-450 line-clamp-2">
                          {item.description}
                        </p>
                        {item.date && (
                          <p className="text-xs font-semibold text-orange-650 dark:text-orange-400">
                            📅 {item.date}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => setSelectedResource(item)}
                        className="w-full px-4 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-gray-700 dark:text-neutral-200 text-xs font-bold rounded-xl transition duration-200 cursor-pointer"
                      >
                        More Info & Contact
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full py-10 text-center text-gray-400 dark:text-neutral-500">
                    No items found matching your search.
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {/* Trending Now Banner Section */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">
              Trending Now
            </h3>
            <button
              onClick={() => {
                setActiveExploreCategory("events");
                setPortalSearchQuery("");
              }}
              className="text-xs font-extrabold text-orange-650 dark:text-orange-400 hover:underline cursor-pointer"
            >
              View All
            </button>
          </div>

          {/* Featured Large Cultural Fest Card */}
          <div
            onClick={() => {
              const event = amravatiEvents.find((e) => e.id === "event-1");
              if (event) setSelectedResource(event);
            }}
            className="group relative h-64 rounded-3xl overflow-hidden border border-gray-200 dark:border-neutral-800 shadow-xl cursor-pointer transition-transform duration-300 hover:scale-101"
          >
            <img
              src="/cultural_fest_banner.png"
              alt="Amravati Cultural Fest"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
            />
            {/* Dark bottom gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent"></div>

            {/* Banner details */}
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
              <div className="flex space-x-2">
                <span className="text-[10px] font-black bg-orange-600 text-white px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Festival
                </span>
                <span className="text-[10px] font-black bg-neutral-900/80 text-white px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-white/10">
                  Today
                </span>
              </div>
              <h4 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
                Amravati Cultural Fest 2024
              </h4>
              <p className="text-xs sm:text-sm text-gray-250 leading-relaxed font-semibold max-w-xl line-clamp-2">
                Join the grand celebration at the city center with local art, classical dances, handicraft stalls, and authentic cuisine.
              </p>
            </div>
          </div>
        </div>

        {/* Recommended for You List */}
        <div className="space-y-4 pb-10">
          <h3 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">
            Recommended for You
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {amravatiRecommendations.map((rec) => (
              <div
                key={rec.id}
                onClick={() => setSelectedResource(rec)}
                className="group bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-4 shadow-md cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:border-orange-500/30"
              >
                <div className="h-36 rounded-2xl overflow-hidden mb-3 bg-neutral-100 dark:bg-neutral-950 relative">
                  <img
                    src={rec.image}
                    alt={rec.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h4 className="font-extrabold text-gray-800 dark:text-neutral-200 text-sm leading-snug">
                  {rec.name}
                </h4>
                <div className="flex items-center mt-1 text-xs">
                  {rec.id === "rec-3" ? (
                    <p className="text-gray-400 dark:text-neutral-450 font-bold flex items-center space-x-1">
                      <span>🌲</span>
                      <span>{rec.category}</span>
                    </p>
                  ) : rec.id === "rec-2" ? (
                    <p className="text-gray-400 dark:text-neutral-450 font-bold flex items-center space-x-1">
                      <span>🍽️</span>
                      <span>{rec.category}</span>
                    </p>
                  ) : (
                    <p className="text-amber-500 font-bold flex items-center space-x-1">
                      <span>★</span>
                      <span>{rec.rating.split(" ")[0]}</span>
                      <span className="text-gray-400 dark:text-neutral-500 font-normal">({rec.rating.split(" ")[1].replace("(", "")}</span>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ==================== DIRECTORY DETAIL MODAL ==================== */}
      {selectedResource && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-fadeIn">
            
            {/* Image banner or generic top bar */}
            {selectedResource.image ? (
              <div className="h-48 w-full overflow-hidden relative">
                <img
                  src={selectedResource.image}
                  alt={selectedResource.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent"></div>
                <button
                  onClick={() => setSelectedResource(null)}
                  className="absolute top-4 right-4 text-white hover:text-gray-250 p-2 bg-neutral-950/60 rounded-full cursor-pointer transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ) : (
              <div className="p-6 border-b border-gray-100 dark:border-neutral-800 flex items-center justify-between">
                <span className="text-[10px] sm:text-xs font-black bg-orange-100 dark:bg-orange-500/10 text-orange-650 dark:text-orange-400 px-3 py-1 rounded-full uppercase tracking-wider">
                  {selectedResource.type || selectedResource.department || "Details"}
                </span>
                <button
                  onClick={() => setSelectedResource(null)}
                  className="text-gray-400 hover:text-gray-650 dark:hover:text-neutral-250 p-1.5 bg-gray-50 dark:bg-neutral-800 rounded-full cursor-pointer"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}

            {/* Card contents */}
            <div className="p-6 space-y-4">
              <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white leading-tight">
                {selectedResource.name}
              </h3>
              {selectedResource.rating && (
                <p className="text-xs font-extrabold text-amber-500 flex items-center space-x-1">
                  <span>★</span>
                  <span>{selectedResource.rating}</span>
                </p>
              )}
              <p className="text-xs sm:text-sm text-gray-600 dark:text-neutral-300 leading-relaxed">
                {selectedResource.description}
              </p>

              {/* Data list grid */}
              <div className="space-y-3 pt-3 border-t border-gray-100 dark:border-neutral-800/80 text-xs sm:text-sm">
                {selectedResource.date && (
                  <div className="flex items-start space-x-2">
                    <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">Date:</span>
                    <span className="text-gray-750 dark:text-neutral-200 font-bold">{selectedResource.date}</span>
                  </div>
                )}
                {selectedResource.workingHours && (
                  <div className="flex items-start space-x-2">
                    <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">Working Timings:</span>
                    <span className="text-gray-750 dark:text-neutral-200 font-bold">{selectedResource.workingHours}</span>
                  </div>
                )}
                {selectedResource.contact && (
                  <div className="flex items-start space-x-2">
                    <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">Contact Info:</span>
                    <a
                      href={`tel:${selectedResource.contact.split(" ")[0].replace(/[^0-9]/g, "")}`}
                      className="text-orange-650 dark:text-orange-400 hover:underline font-bold"
                    >
                      {selectedResource.contact}
                    </a>
                  </div>
                )}
                {selectedResource.address && (
                  <div className="flex items-start space-x-2">
                    <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">Address Location:</span>
                    <div className="flex flex-col">
                      <span className="text-gray-750 dark:text-neutral-200 font-bold">{selectedResource.address}</span>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedResource.name + ", " + selectedResource.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-orange-650 dark:text-orange-400 hover:underline font-bold mt-1 inline-flex items-center space-x-1.5"
                      >
                        <span>Open in Google Maps</span>
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                )}
                {selectedResource.website && (
                  <div className="flex items-start space-x-2">
                    <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">Web Portal:</span>
                    <a
                      href={selectedResource.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-orange-650 dark:text-orange-400 hover:underline font-bold truncate max-w-[200px] sm:max-w-xs"
                    >
                      Visit Official Portal
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Modal footer close */}
            <div className="p-5 border-t border-gray-100 dark:border-neutral-800 bg-gray-50/30 dark:bg-neutral-950/20 flex justify-end">
              <button
                onClick={() => setSelectedResource(null)}
                className="px-5 py-2.5 bg-orange-650 hover:bg-orange-700 text-white font-extrabold rounded-xl shadow-md cursor-pointer text-sm"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Home;
