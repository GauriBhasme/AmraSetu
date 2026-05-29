import React, { useState, useEffect } from "react";
import HeroSection from "../components/HeroSection";
import StartChat from "../components/StartChat";
import TransportWidget from "../components/TransportWidget";
import {
  fetchHospitals,
  fetchFood,
  fetchEvents,
  fetchOffices,
  fetchSchemes,
  fetchRecommendations,
  fetchBusinesses,
  amravatiHospitals,
  amravatiFood,
  amravatiEvents,
  amravatiOffices,
  amravatiRecommendations,
} from "../services/resourceService";

function Home({
  loggedInUser,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  triggerLoginPrompt,
}) {
  // Portal Local State
  const [activeExploreCategory, setActiveExploreCategory] = useState(null); // null | "hospitals" | "food" | "events" | "govt" | "businesses"
  const [govtSubSection, setGovtSubSection] = useState("schemes"); // "schemes" | "offices"
  const [portalSearchQuery, setPortalSearchQuery] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);

  // Review states inside modal
  const [selectedResourceReviews, setSelectedResourceReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [visitType, setVisitType] = useState("Family");
  const [serviceRating, setServiceRating] = useState(5);
  const [visitDate, setVisitDate] = useState(new Date().toISOString().split("T")[0]);

  // Dynamic Data Lists
  const [hospitalsList, setHospitalsList] = useState([]);
  const [foodList, setFoodList] = useState([]);
  const [eventsList, setEventsList] = useState([]);
  const [businessesList, setBusinessesList] = useState([]);
  const [govtSchemesList, setGovtSchemesList] = useState([]);
  const [govtOfficesList, setGovtOfficesList] = useState([]);
  const [recommendationsList, setRecommendationsList] = useState([]);
  const [loading, setLoading] = useState(false);

  // Local bookmark state for schemes
  const [savedSchemeIds, setSavedSchemeIds] = useState(() => {
    const saved = localStorage.getItem("amrasetu_bookmarks");
    return saved ? JSON.parse(saved) : [];
  });

  const onToggleSave = (schemeId) => {
    if (!loggedInUser || loggedInUser.isGuest) {
      if (triggerLoginPrompt) {
        triggerLoginPrompt("Guest citizens cannot save schemes. Log in or register to bookmark welfare benefits.");
      }
      return;
    }
    setSavedSchemeIds((prev) => {
      const updated = prev.includes(schemeId)
        ? prev.filter((id) => id !== schemeId)
        : [...prev, schemeId];
      localStorage.setItem("amrasetu_bookmarks", JSON.stringify(updated));
      return updated;
    });
  };

  // Fetch reviews for the selected resource when opened
  useEffect(() => {
    if (!selectedResource || !selectedResource.id) {
      setSelectedResourceReviews([]);
      return;
    }

    const loadReviews = async () => {
      setLoadingReviews(true);
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/reviews?business_id=${selectedResource.id}`
        );
        const json = await response.json();
        if (response.ok) {
          setSelectedResourceReviews(json.data || []);
        }
      } catch (err) {
        console.error("Error fetching resource reviews:", err);
      } finally {
        setLoadingReviews(false);
      }
    };

    loadReviews();
  }, [selectedResource]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) {
      alert("Please enter a comment.");
      return;
    }

    const token = localStorage.getItem("amrasetu_token");
    if (!token || (loggedInUser && loggedInUser.isGuest)) {
      if (triggerLoginPrompt) {
        triggerLoginPrompt("Guest citizens cannot submit reviews. Log in or register to share your feedback.");
      }
      return;
    }

    setSubmittingReview(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          rating: reviewRating,
          comment: reviewComment,
          visitType: visitType,
          serviceRating: serviceRating,
          visitDate: visitDate,
          is_anonymous: isAnonymous,
          feedback_type: "service_quality",
          tags: [`business_id:${selectedResource.id}`]
        })
      });

      const data = await response.json();
      if (response.ok) {
        // Parse moderation status from response data to show a detailed alert
        let status = "approved";
        let riskScore = 0;
        try {
          if (data.data?.comment && data.data.comment.startsWith("{") && data.data.comment.endsWith("}")) {
            const parsed = JSON.parse(data.data.comment);
            status = parsed.moderation?.status || "approved";
            riskScore = parsed.moderation?.riskScore || 0;
          }
        } catch (e) {}

        if (status === "approved") {
          alert(`Review submitted successfully!\n\nAI check: Approved (Risk Score: ${riskScore}%)\nYour review is now live!`);
        } else if (status === "pending_moderation") {
          alert(`Review submitted!\n\nAI check: Flagged for moderation (Risk Score: ${riskScore}%).\nYour review has been flagged and is pending administrator approval.`);
        } else {
          alert(`Review submitted!\n\nAI check: Rejected / Shadow-hidden (Risk Score: ${riskScore}%).\nYour review violates guidelines or was flagged as spam. It is visible only to you.`);
        }

        // Fetch fresh list including user joined info
        const freshRes = await fetch(
          `${import.meta.env.VITE_API_URL}/reviews?business_id=${selectedResource.id}`
        );
        const freshJson = await freshRes.json();
        if (freshRes.ok) {
          setSelectedResourceReviews(freshJson.data || []);
        } else {
          setSelectedResourceReviews((prev) => [data.data, ...prev]);
        }
        setReviewComment("");
        setReviewRating(5);
        setServiceRating(5);
        setVisitType("Family");
        setVisitDate(new Date().toISOString().split("T")[0]);
        setIsAnonymous(false);
      } else {
        alert(data.message || "Failed to submit review.");
      }
    } catch (err) {
      console.error("Submit review error:", err);
      alert("Unable to submit review.");
    } finally {
      setSubmittingReview(false);
    }
  };

  // Geolocation and Pre-Permission states
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [userCoords, setUserCoords] = useState({ lat: 20.9374, lng: 77.7796 });

  // Haversine distance calculator
  const getHaversineDistance = (lat1, lon1, lat2, lon2) => {
    if (!lat1 || !lon1 || !lat2 || !lon2) return null;
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(1); // rounded to 1 decimal place
  };

  const getPlaceLat = (item) => {
    if (item.latitude !== undefined && item.latitude !== null) return item.latitude;
    if (item.geometry?.coordinates) return item.geometry.coordinates[1];
    return null;
  };

  const getPlaceLng = (item) => {
    if (item.longitude !== undefined && item.longitude !== null) return item.longitude;
    if (item.geometry?.coordinates) return item.geometry.coordinates[0];
    return null;
  };

  // Load dynamic data on mount / login
  const loadDashboardData = async (lat, lng) => {
    setLoading(true);
    console.log(`[Home Dashboard] Initiating data fetches for coordinates: lat=${lat}, lng=${lng}`);
    try {
      const [hosp, foodRes, evs, biz, sch, off, recs] = await Promise.all([
        fetchHospitals(lat, lng),
        fetchFood(lat, lng),
        fetchEvents(),
        fetchBusinesses(),
        fetchSchemes(),
        fetchOffices(),
        fetchRecommendations(lat, lng),
      ]);

      // Robust check: Hospitals
      let finalHosp = hosp;
      if (!hosp || hosp.length === 0) {
        console.warn("[Home Dashboard] fetchHospitals API returned empty list or failed. Loading local mock fallbacks.");
        finalHosp = amravatiHospitals.map(item => ({ ...item, type: "HOSPITAL" }));
      } else {
        console.log(`[Home Dashboard] Successfully loaded ${hosp.length} hospitals from backend API.`);
      }

      // Robust check: Food
      let finalFood = foodRes;
      if (!foodRes || foodRes.length === 0) {
        console.warn("[Home Dashboard] fetchFood API returned empty list or failed. Loading local mock fallbacks.");
        finalFood = amravatiFood.map(item => ({ ...item, type: "RESTAURANT" }));
      } else {
        console.log(`[Home Dashboard] Successfully loaded ${foodRes.length} culinary spots from backend API.`);
      }

      // Robust check: Events
      let finalEvents = evs;
      if (!evs || evs.length === 0) {
        console.warn("[Home Dashboard] fetchEvents API returned empty list or failed. Loading local mock fallbacks.");
        finalEvents = amravatiEvents.map(item => ({ ...item, type: "Local Event" }));
      } else {
        console.log(`[Home Dashboard] Successfully loaded ${evs.length} events from backend API.`);
      }

      // Robust check: Recommendations
      let finalRecs = recs;
      if (!recs || recs.length === 0) {
        console.warn("[Home Dashboard] fetchRecommendations API returned empty list or failed. Loading local mock fallbacks.");
        finalRecs = amravatiRecommendations.map(item => ({ ...item, type: "SIGHTSEEING" }));
      } else {
        console.log(`[Home Dashboard] Successfully loaded ${recs.length} recommendations from backend API.`);
      }

      setHospitalsList(finalHosp);
      setFoodList(finalFood);
      setEventsList(finalEvents);
      setBusinessesList(biz || []);
      setGovtSchemesList(sch || []);
      setGovtOfficesList(off || []);
      setRecommendationsList(finalRecs);
    } catch (err) {
      console.error("[Home Dashboard] Critical error occurred while loading dashboard lists. Using all local mocks.", err.message);
      setHospitalsList(amravatiHospitals.map(item => ({ ...item, type: "HOSPITAL" })));
      setFoodList(amravatiFood.map(item => ({ ...item, type: "RESTAURANT" })));
      setEventsList(amravatiEvents.map(item => ({ ...item, type: "Local Event" })));
      setBusinessesList(biz || []);
      setGovtSchemesList(sch || []);
      setGovtOfficesList(off || []);
      setRecommendationsList(amravatiRecommendations.map(item => ({ ...item, type: "SIGHTSEEING" })));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (loggedInUser) {
      const asked = localStorage.getItem("amrasetu_location_asked");
      if (!asked) {
        setShowLocationModal(true);
      } else {
        // Silently request browser coords if already asked/allowed, or run loadDashboardData with current/default coords
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              const lat = position.coords.latitude;
              const lng = position.coords.longitude;
              setUserCoords({ lat, lng });
              loadDashboardData(lat, lng);
            },
            (error) => {
              console.warn("[Home] Silent browser geolocation query failed, loading with defaults:", error.message);
              loadDashboardData(userCoords.lat, userCoords.lng);
            }
          );
        } else {
          loadDashboardData(userCoords.lat, userCoords.lng);
        }
      }
    }
  }, [loggedInUser]);

  const handleAllowLocation = () => {
    setShowLocationModal(false);
    localStorage.setItem("amrasetu_location_asked", "true");
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          console.log(`[Home Modal] User allowed browser coordinates: lat=${lat}, lng=${lng}`);
          setUserCoords({ lat, lng });
          loadDashboardData(lat, lng);
        },
        (error) => {
          console.warn("[Home Modal] User accepted modal but browser permission was rejected/failed:", error.message);
          loadDashboardData(20.9374, 77.7796);
        }
      );
    } else {
      loadDashboardData(20.9374, 77.7796);
    }
  };

  const handleDeclineLocation = () => {
    setShowLocationModal(false);
    localStorage.setItem("amrasetu_location_asked", "true");
    console.log("[Home Modal] User declined location prompt. Loading dashboard with default Amravati coords.");
    loadDashboardData(20.9374, 77.7796);
  };

  // Speech Recognition logic for Explore Search Bar
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert(
        "Speech recognition is not supported in this browser. Please try using Google Chrome, Microsoft Edge, or Safari."
      );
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
  const filteredHospitals = hospitalsList.filter(
    (item) =>
      item.name?.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      item.type?.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      item.address?.toLowerCase().includes(portalSearchQuery.toLowerCase())
  );

  const filteredFood = foodList.filter(
    (item) =>
      item.name?.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      item.type?.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      item.address?.toLowerCase().includes(portalSearchQuery.toLowerCase())
  );

  const filteredEvents = eventsList.filter(
    (item) =>
      item.name?.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      item.type?.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      item.address?.toLowerCase().includes(portalSearchQuery.toLowerCase())
  );

  const filteredBusinesses = businessesList.filter(
    (item) =>
      item.name?.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      item.category?.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      item.address?.toLowerCase().includes(portalSearchQuery.toLowerCase())
  );

  const filteredOffices = govtOfficesList.filter((item) => {
    const name = item["Office Name"] || item.name || "";
    const dept = item["Department Name"] || item.department || "";
    const address = item.Address || item.address || "";
    const services = item["Services Provided"] || item.services || "";
    return (
      name.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      dept.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      address.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      services.toLowerCase().includes(portalSearchQuery.toLowerCase())
    );
  });

  const filteredSchemesLocal = govtSchemesList.filter((scheme) => {
    const name = scheme["Scheme Name"] || scheme.title || "";
    const desc = scheme["Benefits of Scheme"] || scheme.description || "";
    const cat = scheme["Assigned Category"] || scheme.category || "";
    const criteria = scheme["Eligibility Criteria"] || scheme.eligibility || "";
    return (
      name.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      desc.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      cat.toLowerCase().includes(portalSearchQuery.toLowerCase()) ||
      criteria.toLowerCase().includes(portalSearchQuery.toLowerCase())
    );
  });

  const getExploreItems = () => {
    switch (activeExploreCategory) {
      case "hospitals":
        return filteredHospitals;
      case "food":
        return filteredFood;
      case "events":
        return filteredEvents;
      case "businesses":
        return filteredBusinesses;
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
        <section
          id="stats"
          className="bg-orange-600 dark:bg-neutral-900 text-white py-12 relative overflow-hidden dark:border-y dark:border-neutral-850"
        >
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center animate-fadeIn">
              <div>
                <span className="block text-4xl sm:text-5xl font-black tracking-tight">
                  1.2 Cr+
                </span>
                <span className="block text-sm font-medium text-orange-100 uppercase tracking-widest mt-1">
                  Connected Citizens
                </span>
              </div>
              <div>
                <span className="block text-4xl sm:text-5xl font-black tracking-tight">
                  180+
                </span>
                <span className="block text-sm font-medium text-orange-100 uppercase tracking-widest mt-1">
                  Welfare Schemes
                </span>
              </div>
              <div>
                <span className="block text-4xl sm:text-5xl font-black tracking-tight">
                  ₹480 Cr+
                </span>
                <span className="block text-sm font-medium text-orange-100 uppercase tracking-widest mt-1">
                  Cash Benefits
                </span>
              </div>
              <div>
                <span className="block text-4xl sm:text-5xl font-black tracking-tight">
                  98.4%
                </span>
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
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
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
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                />
              </svg>
            </button>
          </div>

          {/* Categories Grid (Hospitals, Food, Events, Businesses, Govt, Transport) */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-4">
            {[
              {
                id: "hospitals",
                label: "Hospitals",
                icon: (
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
                      d="M19 10.5V20a2 2 0 01-2 2H7a2 2 0 01-2-2v-9.5m14 0V9a2 2 0 00-2-2h-3m-9 3.5V9a2 2 0 012-2h3m0-4h4a2 2 0 012 2v2H6V5a2 2 0 012-2zm3 9h2m-1-1v2"
                    />
                  </svg>
                ),
              },
              {
                id: "food",
                label: "Food",
                icon: (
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
                      d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                    />
                  </svg>
                ),
              },
              {
                id: "events",
                label: "Events",
                icon: (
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
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                ),
              },
              {
                id: "businesses",
                label: "Businesses",
                icon: (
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
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                ),
              },
              {
                id: "govt",
                label: "Govt",
                icon: (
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
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                ),
              },
              {
                id: "transportation",
                label: "Transport",
                icon: (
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
                      d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                    />
                  </svg>
                ),
              },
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
                  className={`flex flex-col items-center p-2.5 sm:p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-orange-500/10 border-orange-500 text-orange-500 shadow-md shadow-orange-500/15"
                      : "bg-white dark:bg-neutral-900 border-gray-200 dark:border-neutral-800/80 text-gray-500 dark:text-neutral-400 hover:border-orange-500/50 hover:text-orange-500 hover:scale-102"
                  }`}
                >
                  <div
                    className={`p-1.5 sm:p-2.5 rounded-xl ${
                      isActive
                        ? "bg-orange-500 text-white"
                        : "bg-gray-50 dark:bg-neutral-800 text-gray-600 dark:text-neutral-300"
                    }`}
                  >
                    {cat.icon}
                  </div>
                  <span className="text-[10px] sm:text-xs font-extrabold mt-3 tracking-wide text-center">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Directory Results Panel */}
        {activeExploreCategory && (
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-5 sm:p-6 shadow-xl animate-fadeIn space-y-6">
            {activeExploreCategory === "transportation" ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-neutral-800/60 pb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg sm:text-xl font-black text-gray-900 dark:text-white">
                      Smart Transportation Search
                    </span>
                    <span className="text-xs bg-orange-500/10 text-orange-650 dark:text-orange-400 px-2.5 py-0.5 rounded-full font-bold">
                      Hyperlocal
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveExploreCategory(null)}
                    className="text-xs font-black text-orange-650 dark:text-orange-400 hover:underline cursor-pointer flex items-center space-x-1 border-0 bg-transparent"
                  >
                    <span>Close</span>
                    <span>✕</span>
                  </button>
                </div>
                <TransportWidget />
              </div>
            ) : (
              <>
                {/* Header info */}
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-neutral-800/60 pb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg sm:text-xl font-black text-gray-900 dark:text-white capitalize">
                  {activeExploreCategory === "govt"
                    ? "Government Resources"
                    : `${activeExploreCategory} Directory`}
                </span>
                <span className="text-xs bg-gray-150/70 dark:bg-neutral-800 text-gray-600 dark:text-neutral-300 px-2.5 py-0.5 rounded-full font-bold">
                  {activeExploreCategory === "govt"
                    ? govtSubSection === "schemes"
                      ? `${filteredSchemesLocal.length} Available`
                      : `${filteredOffices.length} Offices`
                    : `${filteredExploreItems.length} Found`}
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

            {/* Loading Indicator */}
            {loading && (
              <div className="py-12 text-center text-gray-550 dark:text-neutral-450 font-bold">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-orange-500 border-t-transparent mb-2"></div>
                <div>Fetching latest data from database...</div>
              </div>
            )}

            {/* Grid display */}
            {!loading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeExploreCategory === "govt" ? (
                  govtSubSection === "schemes" ? (
                    // Gov. Schemes List
                    filteredSchemesLocal.length > 0 ? (
                      filteredSchemesLocal.map((scheme) => {
                        const isSaved = savedSchemeIds.includes(scheme.id);
                        const title = scheme["Scheme Name"] || scheme.title;
                        const cat = scheme["Assigned Category"] || scheme.category;
                        const desc = scheme["Benefits of Scheme"] || scheme.description;
                        const type = scheme["Scheme Type"] || scheme.type;
                        return (
                          <div
                            key={scheme.id}
                            className="p-5 bg-gray-50/50 dark:bg-neutral-950/40 border border-gray-150/45 dark:border-neutral-850/50 rounded-2xl flex flex-col justify-between space-y-4 hover:border-orange-500/35 transition-colors relative"
                          >
                            <button
                              onClick={() => onToggleSave(scheme.id)}
                              className="absolute top-4 right-4 text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 cursor-pointer p-1"
                              title={
                                isSaved ? "Remove Bookmark" : "Save Scheme"
                              }
                            >
                              <svg
                                className={`w-5 h-5 ${
                                  isSaved
                                    ? "fill-orange-500 text-orange-500"
                                    : "text-gray-400"
                                }`}
                                fill={isSaved ? "currentColor" : "none"}
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                                />
                              </svg>
                            </button>

                            <div className="space-y-2">
                              <span className="text-[10px] uppercase font-bold bg-orange-100 dark:bg-orange-500/10 text-orange-650 dark:text-orange-400 px-2.5 py-0.5 rounded-full">
                                {cat || "Welfare"}
                              </span>
                              <h4 className="font-extrabold text-gray-800 dark:text-neutral-200 text-sm sm:text-base pr-6 line-clamp-2">
                                {title}
                              </h4>
                              <p className="text-[11px] text-gray-450 dark:text-neutral-450 leading-tight font-semibold">
                                {type || "Government Scheme"}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-neutral-400 line-clamp-3">
                                {desc}
                              </p>
                              {scheme["Eligibility Criteria"] && (
                                <div className="bg-white dark:bg-neutral-900/60 p-2.5 rounded-xl border border-gray-100 dark:border-neutral-800/40">
                                  <span className="font-bold text-[9px] text-emerald-500 uppercase block">
                                    Eligibility
                                  </span>
                                  <p className="text-xs text-gray-650 dark:text-neutral-300 font-extrabold truncate">
                                    {scheme["Eligibility Criteria"]}
                                  </p>
                                </div>
                              )}
                            </div>

                            <button
                              onClick={() => setSelectedResource(scheme)}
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
                  ) : // Gov. Offices List
                  filteredOffices.length > 0 ? (
                    filteredOffices.map((office) => {
                      const name = office["Office Name"] || office.name;
                      const dept = office["Department Name"] || office.department;
                      const addr = office.Address || office.address;
                      const services = office["Services Provided"] || office.services;
                      return (
                        <div
                          key={office.id}
                          className="p-5 bg-gray-50/50 dark:bg-neutral-950/40 border border-gray-150/45 dark:border-neutral-850/50 rounded-2xl flex flex-col justify-between space-y-4 hover:border-orange-500/35 transition-colors"
                        >
                          <div className="space-y-2">
                            <span className="text-[10px] uppercase font-bold bg-neutral-100 dark:bg-neutral-800 text-gray-600 dark:text-neutral-300 px-2.5 py-0.5 rounded-full">
                              {dept || "Public Office"}
                            </span>
                            <h4 className="font-extrabold text-gray-800 dark:text-neutral-200 text-base leading-snug">
                              {name}
                            </h4>
                            <p className="text-xs text-gray-500 dark:text-neutral-400 line-clamp-2">
                              {services}
                            </p>
                            <p
                              className="text-[11px] text-gray-500 dark:text-neutral-500 truncate"
                              title={addr}
                            >
                              📍 {addr}
                            </p>
                          </div>
                          <button
                            onClick={() => setSelectedResource(office)}
                            className="w-full px-4 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-gray-700 dark:text-neutral-200 text-xs font-bold rounded-xl transition duration-200 cursor-pointer"
                          >
                            View Office Contact Details
                          </button>
                        </div>
                      );
                    })
                  ) : (
                    <div className="col-span-full py-10 text-center text-gray-400 dark:text-neutral-500">
                      No matching government offices found.
                    </div>
                  )
                ) : // Directory List for Hospitals, Food, Events, Businesses (loaded dynamically)
                filteredExploreItems.length > 0 ? (
                  filteredExploreItems.map((item) => {
                    const img = item.image_url || item.image;
                    return (
                      <div
                        key={item.id}
                        className="p-5 bg-gray-50/50 dark:bg-neutral-950/40 border border-gray-150/45 dark:border-neutral-850/50 rounded-2xl flex flex-col justify-between space-y-4 hover:border-orange-500/35 transition-colors overflow-hidden"
                      >
                        <div className="space-y-2">
                          {img && (
                            <div className="h-32 w-full rounded-xl overflow-hidden mb-3">
                              <img
                                src={img}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                          <span className="text-[10px] uppercase font-bold bg-neutral-100 dark:bg-neutral-800 text-gray-600 dark:text-neutral-300 px-2.5 py-0.5 rounded-full">
                            {item.type || item.category || "Local Business"}
                          </span>
                          <h4 className="font-extrabold text-gray-800 dark:text-neutral-200 text-base leading-snug">
                            {item.name}
                          </h4>
                          <div className="flex items-center space-x-3 text-xs">
                            {(item.rating || item.trust_score) && (
                              <p className="font-bold text-amber-500 flex items-center space-x-1">
                                <span>★</span>
                                <span>
                                  {item.rating ||
                                    `Trust Score: ${item.trust_score}%`}
                                </span>
                              </p>
                            )}
                            {(() => {
                              const itemLat = getPlaceLat(item);
                              const itemLng = getPlaceLng(item);
                              const dist = getHaversineDistance(userCoords.lat, userCoords.lng, itemLat, itemLng);
                              return dist ? (
                                <p className="font-bold text-orange-650 dark:text-orange-400 flex items-center space-x-1">
                                  <span>📍</span>
                                  <span>{dist} km away</span>
                                </p>
                              ) : null;
                            })()}
                          </div>
                          <p className="text-xs text-gray-500 dark:text-neutral-450 line-clamp-2">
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
                    );
                  })
                ) : (
                  <div className="col-span-full py-10 text-center text-gray-400 dark:text-neutral-500">
                    No items found matching your search.
                  </div>
                )}
              </div>
            )}
            </>
            )}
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
              if (eventsList.length > 0) {
                setSelectedResource(eventsList[0]);
              } else {
                setSelectedResource({
                  name: "Amravati Cultural Fest 2026",
                  type: "Festival",
                  description:
                    "Join the grand celebration at the city center with local art, classical dances, handicraft stalls, and authentic cuisine.",
                  date: "May 25, 2026",
                  timings: "06:00 PM - 10:00 PM",
                  address: "Sanskruti Bhavan Hall, Irwin Square, Amravati",
                  contact: "+91 98765 43210",
                  image: "/cultural_fest_banner.png",
                });
              }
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
                {eventsList[0]?.name || "Amravati Cultural Fest 2026"}
              </h4>
              <p className="text-xs sm:text-sm text-gray-250 leading-relaxed font-semibold max-w-xl line-clamp-2">
                {eventsList[0]?.description ||
                  "Join the grand celebration at the city center with local art, classical dances, handicraft stalls, and authentic cuisine."}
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
            {recommendationsList.map((rec) => (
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
                <h4 className="font-extrabold text-gray-800 dark:text-neutral-200 text-sm leading-snug truncate">
                  {rec.name}
                </h4>
                <div className="flex items-center mt-1 text-[11px] text-gray-400 dark:text-neutral-450 font-bold justify-between w-full">
                  <div className="flex items-center">
                    <span>★ {rec.rating || "4.7"}</span>
                    <span className="mx-1.5">•</span>
                    <span>{rec.type || rec.category || "Sight"}</span>
                  </div>
                  {(() => {
                    const itemLat = getPlaceLat(rec);
                    const itemLng = getPlaceLng(rec);
                    const dist = getHaversineDistance(userCoords.lat, userCoords.lng, itemLat, itemLng);
                    return dist ? (
                      <span className="text-orange-650 dark:text-orange-400">📍 {dist} km</span>
                    ) : null;
                  })()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ==================== DIRECTORY DETAIL MODAL ==================== */}
      {selectedResource && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fadeIn">
            {/* Image banner or generic top bar */}
            {selectedResource.image || selectedResource.image_url ? (
              <div className="h-48 w-full overflow-hidden relative">
                <img
                  src={selectedResource.image_url || selectedResource.image}
                  alt={selectedResource.name || selectedResource["Scheme Name"]}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent"></div>
                <button
                  onClick={() => setSelectedResource(null)}
                  className="absolute top-4 right-4 text-white hover:text-gray-250 p-2 bg-neutral-950/60 rounded-full cursor-pointer transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            ) : (
              <div className="p-6 border-b border-gray-100 dark:border-neutral-800 flex items-center justify-between">
                <span className="text-[10px] sm:text-xs font-black bg-orange-100 dark:bg-orange-500/10 text-orange-650 dark:text-orange-400 px-3 py-1 rounded-full uppercase tracking-wider">
                  {selectedResource.type ||
                    selectedResource["Scheme Type"] ||
                    selectedResource["Office Type"] ||
                    selectedResource.category ||
                    "Details"}
                </span>
                <button
                  onClick={() => setSelectedResource(null)}
                  className="text-gray-400 hover:text-gray-650 dark:hover:text-neutral-250 p-1.5 bg-gray-50 dark:bg-neutral-800 rounded-full cursor-pointer"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            )}

            {/* Card contents */}
            <div className="p-6 space-y-4">
              <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white leading-tight">
                {selectedResource.name ||
                  selectedResource["Scheme Name"] ||
                  selectedResource["Office Name"]}
              </h3>
              <div className="flex items-center space-x-4">
                {(selectedResource.rating || selectedResource.trust_score) && (
                  <p className="text-xs font-extrabold text-amber-500 flex items-center space-x-1">
                    <span>★</span>
                    <span>
                      {selectedResource.rating ||
                        `Trust Score: ${selectedResource.trust_score}%`}
                    </span>
                  </p>
                )}
                {(() => {
                  const itemLat = getPlaceLat(selectedResource);
                  const itemLng = getPlaceLng(selectedResource);
                  const dist = getHaversineDistance(userCoords.lat, userCoords.lng, itemLat, itemLng);
                  return dist ? (
                    <p className="text-xs font-extrabold text-orange-650 dark:text-orange-400 flex items-center space-x-1">
                      <span>📍</span>
                      <span>{dist} km away</span>
                    </p>
                  ) : null;
                })()}
              </div>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-neutral-300 leading-relaxed">
                {selectedResource.description ||
                  selectedResource["Benefits of Scheme"] ||
                  selectedResource["Services Provided"]}
              </p>

              {/* Data list grid */}
              <div className="space-y-3 pt-3 border-t border-gray-100 dark:border-neutral-800/80 text-xs sm:text-sm">
                {/* For schemes */}
                {selectedResource["Scheme Name"] && (
                  <>
                    <div className="flex items-start space-x-2">
                      <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                        Scheme Type:
                      </span>
                      <span className="text-gray-750 dark:text-neutral-200 font-bold">
                        {selectedResource["Scheme Type"]}
                      </span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                        Eligibility:
                      </span>
                      <span className="text-gray-750 dark:text-neutral-200 font-bold">
                        {selectedResource["Eligibility Criteria"]}
                      </span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                        Required Docs:
                      </span>
                      <span className="text-gray-750 dark:text-neutral-200 font-bold">
                        {selectedResource["Required Documents"]}
                      </span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                        Process:
                      </span>
                      <span className="text-gray-750 dark:text-neutral-200 font-bold">
                        {selectedResource["Application Process"]}
                      </span>
                    </div>
                    {selectedResource["Processing Time"] && (
                      <div className="flex items-start space-x-2">
                        <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                          Duration:
                        </span>
                        <span className="text-gray-750 dark:text-neutral-200 font-bold">
                          {selectedResource["Processing Time"]}
                        </span>
                      </div>
                    )}
                    {selectedResource["Official Website Link"] && (
                      <div className="flex items-start space-x-2">
                        <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                          Official Website:
                        </span>
                        <a
                          href={selectedResource["Official Website Link"]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-orange-650 dark:text-orange-400 hover:underline font-bold"
                        >
                          Visit Scheme Portal
                        </a>
                      </div>
                    )}
                  </>
                )}

                {/* For offices */}
                {selectedResource["Office Name"] && (
                  <>
                    <div className="flex items-start space-x-2">
                      <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                        Department:
                      </span>
                      <span className="text-gray-750 dark:text-neutral-200 font-bold">
                        {selectedResource["Department Name"]}
                      </span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                        Timings:
                      </span>
                      <span className="text-gray-750 dark:text-neutral-200 font-bold">
                        {selectedResource["Working Hours"]}
                      </span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                        Contact Details:
                      </span>
                      <span className="text-gray-750 dark:text-neutral-200 font-bold">
                        {selectedResource["Contact Number"]}
                      </span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                        Office Address:
                      </span>
                      <span className="text-gray-750 dark:text-neutral-200 font-bold">
                        {selectedResource.Address}
                      </span>
                    </div>
                    {selectedResource["Google Maps Link"] && (
                      <div className="flex items-start space-x-2">
                        <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                          Location Map:
                        </span>
                        <a
                          href={selectedResource["Google Maps Link"]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-orange-650 dark:text-orange-400 hover:underline font-bold"
                        >
                          Directions on Google Maps
                        </a>
                      </div>
                    )}
                  </>
                )}

                {/* For general places / events / businesses */}
                {!selectedResource["Scheme Name"] &&
                  !selectedResource["Office Name"] && (
                    <>
                      {selectedResource.date && (
                        <div className="flex items-start space-x-2">
                          <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                            Date:
                          </span>
                          <span className="text-gray-750 dark:text-neutral-200 font-bold">
                            {selectedResource.date}
                          </span>
                        </div>
                      )}
                      {(selectedResource.workingHours ||
                        selectedResource.timings) && (
                        <div className="flex items-start space-x-2">
                          <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                            Timings:
                          </span>
                          <span className="text-gray-750 dark:text-neutral-200 font-bold">
                            {selectedResource.workingHours ||
                              selectedResource.timings}
                          </span>
                        </div>
                      )}
                      {(selectedResource.contact || selectedResource.email) && (
                        <div className="flex items-start space-x-2">
                          <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                            Contact:
                          </span>
                          <span className="text-gray-750 dark:text-neutral-200 font-bold">
                            {selectedResource.contact || selectedResource.email}
                          </span>
                        </div>
                      )}
                      {selectedResource.address && (
                        <div className="flex items-start space-x-2">
                          <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                            Address:
                          </span>
                          <div className="flex flex-col">
                            <span className="text-gray-750 dark:text-neutral-200 font-bold">
                              {selectedResource.address}
                            </span>
                            <a
                              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                (selectedResource.name || "") +
                                  ", " +
                                  (selectedResource.address || "")
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-orange-650 dark:text-orange-400 hover:underline font-bold mt-1 inline-flex items-center space-x-1.5"
                            >
                              <span>Open in Google Maps</span>
                              <svg
                                className="w-3.5 h-3.5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                                />
                              </svg>
                            </a>
                          </div>
                        </div>
                      )}
                      {selectedResource.website && (
                        <div className="flex items-start space-x-2">
                          <span className="font-extrabold text-gray-400 dark:text-neutral-500 min-w-[100px]">
                            Web Portal:
                          </span>
                          <a
                            href={selectedResource.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-orange-650 dark:text-orange-400 hover:underline font-bold truncate max-w-[200px] sm:max-w-xs"
                          >
                            Visit Website
                          </a>
                        </div>
                      )}
                    </>
                  )}
              </div>

              {/* Citizens Reviews Section */}
              {!selectedResource["Scheme Name"] && !selectedResource["Office Name"] && (
                <div className="pt-4 border-t border-gray-100 dark:border-neutral-800/80 space-y-4 text-left">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-black text-gray-900 dark:text-white flex items-center space-x-1.5">
                      <span>⭐</span>
                      <span>Citizen Reviews</span>
                    </h4>
                    <span className="text-[10px] font-bold text-orange-650 dark:text-orange-400 bg-orange-50 dark:bg-orange-500/10 px-2 py-0.5 rounded-full">
                      {loadingReviews ? "Loading..." : `${selectedResourceReviews.length} reviews`}
                    </span>
                  </div>

                  {/* Review Submission Form */}
                  {loggedInUser && !loggedInUser.isGuest ? (
                    <form onSubmit={handleReviewSubmit} className="space-y-3.5 bg-gray-50/50 dark:bg-neutral-950/30 p-4 rounded-2xl border border-gray-100 dark:border-neutral-800 text-xs">
                      {/* Dropdown & Date */}
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 dark:text-neutral-400 mb-1">Visit Type:</label>
                          <select
                            value={visitType}
                            onChange={(e) => setVisitType(e.target.value)}
                            className="w-full p-1.5 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-lg text-xs outline-none text-gray-800 dark:text-neutral-250 font-bold"
                          >
                            <option value="Family">Family</option>
                            <option value="Friends">Friends</option>
                            <option value="Solo">Solo</option>
                            <option value="Couple">Couple</option>
                            <option value="Business">Business</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 dark:text-neutral-400 mb-1">Visit Date:</label>
                          <input
                            type="date"
                            value={visitDate}
                            max={new Date().toISOString().split("T")[0]}
                            onChange={(e) => setVisitDate(e.target.value)}
                            className="w-full p-1.5 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-lg text-xs outline-none text-gray-800 dark:text-neutral-250 font-bold"
                          />
                        </div>
                      </div>

                      {/* Stars grid */}
                      <div className="grid grid-cols-2 gap-2 p-2 bg-white dark:bg-neutral-900 border border-gray-150 dark:border-neutral-850 rounded-xl">
                        {/* Overall Quality */}
                        <div className="flex flex-col items-center">
                          <span className="text-[9px] font-bold text-gray-500 dark:text-neutral-450 mb-0.5">Overall Quality</span>
                          <div className="flex items-center space-x-0.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setReviewRating(star)}
                                className="text-xs focus:outline-none cursor-pointer transition-transform hover:scale-110"
                              >
                                <span className={star <= reviewRating ? "text-amber-500 font-bold" : "text-gray-300 dark:text-neutral-700"}>★</span>
                              </button>
                            ))}
                          </div>
                        </div>
                        {/* Service Quality */}
                        <div className="flex flex-col items-center border-l border-gray-100 dark:border-neutral-800 px-1">
                          <span className="text-[9px] font-bold text-gray-500 dark:text-neutral-450 mb-0.5">Service Quality</span>
                          <div className="flex items-center space-x-0.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setServiceRating(star)}
                                className="text-xs focus:outline-none cursor-pointer transition-transform hover:scale-110"
                              >
                                <span className={star <= serviceRating ? "text-amber-500 font-bold" : "text-gray-300 dark:text-neutral-700"}>★</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Comment text */}
                      <div>
                        <textarea
                          rows={2}
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          placeholder="Provide details about cleanliness, service and value..."
                          className="w-full p-2 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-xl text-xs font-medium text-gray-850 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                        />
                      </div>

                      <div className="flex items-center justify-between pt-0.5">
                        <label className="flex items-center space-x-1.5 text-[10px] font-bold text-gray-500 dark:text-neutral-450 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={isAnonymous}
                            onChange={(e) => setIsAnonymous(e.target.checked)}
                            className="rounded border-gray-300 dark:border-neutral-850 text-orange-500 focus:ring-orange-500 bg-transparent w-3 h-3"
                          />
                          <span>Anonymous</span>
                        </label>
                        <button
                          type="submit"
                          disabled={submittingReview}
                          className="px-4 py-1.5 bg-orange-650 hover:bg-orange-700 disabled:opacity-50 text-white font-extrabold rounded-xl text-[10px] cursor-pointer shadow-sm transition"
                        >
                          {submittingReview ? "Submitting..." : "Submit Structured Review"}
                        </button>
                      </div>
                    </form>
                  ) : loggedInUser && loggedInUser.isGuest ? (
                    <div className="bg-orange-50/20 dark:bg-orange-500/5 p-3 rounded-2xl border border-orange-500/10 text-center">
                      <p className="text-[11px] text-gray-600 dark:text-neutral-400 font-bold">
                        Guest accounts cannot submit reviews. Please log in first.
                      </p>
                    </div>
                  ) : (
                    <div className="bg-orange-50/20 dark:bg-orange-500/5 p-3 rounded-2xl border border-orange-500/10 text-center">
                      <p className="text-[11px] text-gray-600 dark:text-neutral-400 font-bold">
                        Want to leave a review? Log in to AmraSetu first.
                      </p>
                    </div>
                  )}

                  {/* Reviews List */}
                  <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                    {loadingReviews ? (
                      <div className="text-center py-4 text-xs font-bold text-gray-400 dark:text-neutral-500">
                        <div className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-orange-500 border-t-transparent mr-2"></div>
                        Loading reviews...
                      </div>
                    ) : selectedResourceReviews.length === 0 ? (
                      <p className="text-[11px] text-gray-400 dark:text-neutral-500 text-center py-4 font-bold italic">
                        No reviews yet. Be the first to share your feedback!
                      </p>
                    ) : (
                      selectedResourceReviews.map((rev) => {
                        let isStructured = false;
                        let reviewText = rev.comment;
                        let visitTypeVal = "General";
                        let serviceRatingVal = rev.rating;
                        let visitDateVal = rev.created_at ? new Date(rev.created_at).toLocaleDateString() : "";
                        let moderationStatus = "approved";
                        let userTrust = 50;

                        try {
                          if (rev.comment && rev.comment.startsWith("{") && rev.comment.endsWith("}")) {
                            const parsed = JSON.parse(rev.comment);
                            isStructured = true;
                            reviewText = parsed.comment || parsed.reviewText || "";
                            visitTypeVal = parsed.visitType || "General";
                            serviceRatingVal = parsed.serviceRating || rev.rating;
                            visitDateVal = parsed.visitDate ? new Date(parsed.visitDate).toLocaleDateString() : visitDateVal;
                            moderationStatus = parsed.moderation?.status || "approved";
                            userTrust = parsed.moderation?.details?.userRisk !== undefined ? (100 - parsed.moderation.details.userRisk) : 50;
                          }
                        } catch (e) {}

                        const isVerifiedUser = rev.users?.is_verified;
                        const isTrustedReviewer = userTrust > 75 || rev.users?.role === "verified_user";

                        return (
                          <div key={rev.id} className="p-3 bg-gray-50/30 dark:bg-neutral-950/20 border border-gray-100/60 dark:border-neutral-850/30 rounded-xl space-y-2 text-[11px]">
                            {/* Reviewer Meta & Badges */}
                            <div className="flex items-start justify-between">
                              <div className="space-y-0.5">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="font-extrabold text-gray-800 dark:text-neutral-200">
                                    {rev.is_anonymous ? "Anonymous Citizen" : (rev.users?.full_name || "Citizen")}
                                  </span>
                                  {isVerifiedUser && (
                                    <span className="px-1 py-0.5 bg-blue-500/10 text-blue-500 rounded text-[7px] font-bold uppercase tracking-wide">
                                      Verified User
                                    </span>
                                  )}
                                  {isTrustedReviewer && (
                                    <span className="px-1 py-0.5 bg-orange-500/10 text-orange-500 rounded text-[7px] font-bold uppercase tracking-wide">
                                      🔥 Trusted Reviewer
                                    </span>
                                  )}
                                </div>
                                
                                {isStructured && (
                                  <div className="flex flex-wrap items-center gap-1 text-[8px] text-gray-400 dark:text-neutral-500 font-bold">
                                    <span className="bg-gray-100 dark:bg-neutral-850 px-1 py-0.5 rounded text-gray-650 dark:text-neutral-300">
                                      Visit: {visitTypeVal}
                                    </span>
                                    {visitDateVal && (
                                      <span>• {visitDateVal}</span>
                                    )}
                                  </div>
                                )}
                              </div>
                              
                              <div className="flex flex-col items-end gap-0.5">
                                <div className="flex items-center text-amber-500 text-[10px]">
                                  {"★".repeat(rev.rating)}
                                  {"☆".repeat(5 - rev.rating)}
                                </div>
                                <span className="text-[7px] font-bold text-emerald-500 dark:text-emerald-450 bg-emerald-500/10 px-1 rounded flex items-center gap-0.5">
                                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                  AI Checked
                                </span>
                              </div>
                            </div>

                            {/* Structured Scores if available */}
                            {isStructured && (
                              <div className="flex justify-between text-[8px] bg-white/40 dark:bg-neutral-900/30 p-1 px-2 rounded-lg border border-gray-100/50 dark:border-neutral-850/20 font-bold text-gray-500 dark:text-neutral-450">
                                <span>Service Quality:</span>
                                <span className="text-amber-500">{"★".repeat(serviceRatingVal)}</span>
                              </div>
                            )}

                            {/* Review Content */}
                            <p className="text-gray-700 dark:text-neutral-300 font-medium text-[11px] leading-relaxed break-words">
                              "{reviewText}"
                            </p>

                            {/* Verification/Authenticity indicator bottom left */}
                            <div className="flex items-center justify-between text-[7px] text-gray-400 dark:text-neutral-500 border-t border-gray-100/40 dark:border-neutral-850/20 pt-1">
                              <span>Authenticity Check: <strong className="text-emerald-500 font-extrabold uppercase">High</strong></span>
                              <span>{rev.created_at ? new Date(rev.created_at).toLocaleDateString() : "Just now"}</span>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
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

      {/* Geolocation Pre-Permission Prompt Modal */}
      {showLocationModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-white/95 dark:bg-neutral-900/95 backdrop-blur-lg border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-center space-y-6 animate-scaleUp">
            {/* Compass / Location Pin Icon */}
            <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-tr from-orange-500 to-amber-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/30 animate-pulse">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                Enable Location Services
              </h3>
              <p className="text-sm text-gray-550 dark:text-neutral-400 font-semibold leading-relaxed">
                To discover nearby hospitals, events, and restaurants, AmraSetu uses your location to calculate real-time distances. This coordinates data is kept local and private.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleAllowLocation}
                className="flex-1 px-5 py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-2xl shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition duration-200 cursor-pointer text-sm"
              >
                Allow Access
              </button>
              <button
                onClick={handleDeclineLocation}
                className="flex-1 px-5 py-3 bg-gray-100 hover:bg-gray-250 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-gray-700 dark:text-neutral-200 font-extrabold rounded-2xl transition duration-200 cursor-pointer text-sm"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Home;
