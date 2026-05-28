import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function BusinessTracking({ loggedInUser, setLoggedInUser }) {
  const navigate = useNavigate();

  // If user is guest or has no business, show warning/redirection
  const business = loggedInUser?.business;

  // Form State for creating events
  const [eventForm, setEventForm] = useState({
    title: "",
    category: "Heritage Walk",
    date: "",
    time: "",
    description: "",
    capacity: "",
  });

  // Form State for adding services
  const [serviceForm, setServiceForm] = useState({
    name: "",
    category: "Administrative Support",
    price: "",
    hours: "09:00 AM - 05:00 PM",
    description: "",
  });

  // Form State for adding offers
  const [offerForm, setOfferForm] = useState({
    title: "",
    promoCode: "",
    discount: "",
    expiryDate: "",
    description: "",
  });

  // Form State for timings
  const [timingsForm, setTimingsForm] = useState({
    weekdays: business?.timings?.split(" | ")[0] || "Mon-Fri: 09:00 AM - 06:00 PM",
    weekends: business?.timings?.split(" | ")[1] || "Sat-Sun: 10:00 AM - 04:00 PM",
  });

  // Form State for contact information
  const [contactForm, setContactForm] = useState({
    email: business?.email || "",
    phone: business?.contact || business?.phone || "",
    website: business?.website || "",
    address: business?.address || "",
    pincode: business?.pincode || "",
  });

  // Dynamic activities & reviews states
  const [events, setEvents] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loadingActivity, setLoadingActivity] = useState(false);

  // Dashboard toggles and banners
  const [timeRange, setTimeRange] = useState("7days"); // "7days" | "30days"
  const [showRulesBanner, setShowRulesBanner] = useState(true);
  const [toast, setToast] = useState(null);

  // Modals state
  const [activeModal, setActiveModal] = useState(null); // 'event' | 'service' | 'offer' | 'timings' | 'contact'

  // Update contact form local state if business object changes
  useEffect(() => {
    if (business) {
      setContactForm({
        email: business.email || "",
        phone: business.contact || business.phone || "",
        website: business.website || "",
        address: business.address || "",
        pincode: business.pincode || "",
      });
      setTimingsForm({
        weekdays: business.timings?.split(" | ")[0] || "Mon-Fri: 09:00 AM - 06:00 PM",
        weekends: business.timings?.split(" | ")[1] || "Sat-Sun: 10:00 AM - 04:00 PM",
      });
    }
  }, [business]);

  // Fetch business events and reviews dynamically
  useEffect(() => {
    if (!business?.id) return;

    const fetchBusinessActivity = async () => {
      setLoadingActivity(true);
      try {
        const token = localStorage.getItem("amrasetu_token");
        const API_URL = import.meta.env.VITE_API_URL || "/api";
        
        // Fetch events for this business
        const eventsRes = await fetch(`${API_URL}/events?business_id=${business.id}`);
        const eventsJson = await eventsRes.json();
        if (eventsRes.ok) {
          setEvents(eventsJson.data || []);
        }

        // Fetch reviews for this business
        const reviewsRes = await fetch(`${API_URL}/reviews?business_id=${business.id}`);
        const reviewsJson = await reviewsRes.json();
        if (reviewsRes.ok) {
          setReviews(reviewsJson.data || []);
        }
      } catch (err) {
        console.error("Error loading business activity/reviews:", err);
      } finally {
        setLoadingActivity(false);
      }
    };

    fetchBusinessActivity();
  }, [business?.id]);

  // Show a premium toast notification
  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Helper to save business data back to parent state and localStorage
  const saveBusinessData = (updatedBusiness) => {
    const updatedUser = {
      ...loggedInUser,
      business: updatedBusiness,
    };
    setLoggedInUser(updatedUser);
    localStorage.setItem("amrasetu_user", JSON.stringify(updatedUser));
  };

  if (!loggedInUser || loggedInUser.isGuest) {
    return (
      <section className="bg-gray-50 dark:bg-neutral-950 min-h-screen py-16 flex items-center justify-center transition-colors duration-300">
        <div className="max-w-md w-full bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-8 shadow-2xl text-center">
          <div className="bg-orange-50 dark:bg-neutral-850 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-orange-600 dark:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v3m0-3h3m-3 0H9m12-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-2">Registered Accounts Only</h2>
          <p className="text-sm text-gray-500 dark:text-neutral-405 mb-6 leading-relaxed">
            The Business Tracking Dashboard is restricted to registered business representatives. Please sign up or log in.
          </p>
          <Link
            to="/register"
            className="block w-full bg-orange-600 hover:bg-orange-700 text-white font-extrabold py-3 rounded-xl transition duration-200 shadow-md cursor-pointer text-center"
          >
            Create Citizen Profile
          </Link>
        </div>
      </section>
    );
  }

  if (!business) {
    return (
      <section className="bg-gray-50 dark:bg-neutral-950 min-h-screen py-16 flex items-center justify-center transition-colors duration-300">
        <div className="max-w-lg w-full bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-8 shadow-2xl text-center">
          <div className="bg-orange-50 dark:bg-orange-500/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 text-orange-600 dark:text-orange-500">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-2">No Business Connected</h2>
          <p className="text-sm text-gray-500 dark:text-neutral-400 mb-6 leading-relaxed">
            To view detailed reach analytics, track citizen interactions, list services, and publish events, connect your organization or local business first.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/profile/connect"
              className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-extrabold rounded-xl transition duration-200 shadow-md cursor-pointer text-center"
            >
              Connect a Business
            </Link>
            <Link
              to="/profile"
              className="px-6 py-3 bg-gray-100 dark:bg-neutral-800 hover:bg-gray-200 dark:hover:bg-neutral-750 text-gray-700 dark:text-neutral-200 font-bold rounded-xl transition duration-200 cursor-pointer text-center"
            >
              Back to Profile
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // Handle Event Submit
  const handleEventSubmit = async (e) => {
    e.preventDefault();
    if (!eventForm.title.trim() || !eventForm.date) {
      showToast("Please enter an event title and select a date.", "error");
      return;
    }

    const token = localStorage.getItem("amrasetu_token");
    const API_URL = import.meta.env.VITE_API_URL || "/api";

    try {
      const response = await fetch(`${API_URL}/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          business_id: business.id,
          name: eventForm.title,
          type: eventForm.category,
          description: eventForm.description,
          date: eventForm.date,
          timings: eventForm.time || "10:00 AM",
          address: business.address || "Amravati, Maharashtra",
          contact: business.contact || business.email || "",
          approval_status: "ACTIVE",
          image_url: "/cultural_fest_banner.png"
        })
      });

      const data = await response.json();
      if (!response.ok) {
        showToast(data.message || "Failed to publish event.", "error");
        return;
      }

      setEvents((prev) => [data.data, ...prev]);
      setActiveModal(null);
      setEventForm({ title: "", category: "Heritage Walk", date: "", time: "", description: "", capacity: "" });
      showToast(`Event "${data.data.name}" published successfully!`);
    } catch (err) {
      console.error("Create event error:", err);
      showToast("Unable to connect to server.", "error");
    }
  };

  // Handle Service Submit
  const handleServiceSubmit = (e) => {
    e.preventDefault();
    if (!serviceForm.name.trim()) {
      showToast("Please enter the service name.", "error");
      return;
    }

    showToast(`Service "${serviceForm.name}" registered. It will appear on citizen listings once verified.`);
    setActiveModal(null);
    setServiceForm({ name: "", category: "Administrative Support", price: "", hours: "09:00 AM - 05:00 PM", description: "" });
  };

  // Handle Offer Submit
  const handleOfferSubmit = (e) => {
    e.preventDefault();
    if (!offerForm.title.trim() || !offerForm.promoCode.trim()) {
      showToast("Please enter a promo code and discount title.", "error");
      return;
    }

    const newActivity = {
      id: Date.now(),
      type: "Offer",
      title: `${offerForm.title} (${offerForm.discount || "Special Deal"})`,
      postedTime: "Just now",
      status: "IN REVIEW",
      details: {
        promoCode: offerForm.promoCode.toUpperCase(),
        expiry: offerForm.expiryDate,
        description: offerForm.description,
      },
    };

    const updatedActivityList = [newActivity, ...(business.recentActivity || [])];
    const updatedBusiness = {
      ...business,
      postsCount: (business.postsCount || 0) + 1,
      recentActivity: updatedActivityList,
    };

    saveBusinessData(updatedBusiness);
    setActiveModal(null);
    setOfferForm({ title: "", promoCode: "", discount: "", expiryDate: "", description: "" });
    showToast(`Promo Offer "${offerForm.title}" submitted and is in queue review.`);
  };

  // Handle Timings Update
  const handleTimingsSubmit = async (e) => {
    e.preventDefault();
    const formattedTimings = `${timingsForm.weekdays} | ${timingsForm.weekends}`;
    
    const token = localStorage.getItem("amrasetu_token");
    const API_URL = import.meta.env.VITE_API_URL || "/api";

    try {
      const response = await fetch(`${API_URL}/businesses/${business.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          timings: formattedTimings
        })
      });

      const resData = await response.json();
      if (!response.ok) {
        showToast(resData.message || "Failed to update timings.", "error");
        return;
      }

      saveBusinessData(resData.data);
      setActiveModal(null);
      showToast("Operating hours updated successfully.");
    } catch (err) {
      console.error("Update timings error:", err);
      showToast("Unable to connect to server.", "error");
    }
  };

  // Handle Contact Update
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    
    const token = localStorage.getItem("amrasetu_token");
    const API_URL = import.meta.env.VITE_API_URL || "/api";

    try {
      const response = await fetch(`${API_URL}/businesses/${business.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          email: contactForm.email,
          contact: contactForm.phone,
          website: contactForm.website,
          address: contactForm.address,
          pincode: contactForm.pincode,
        })
      });

      const resData = await response.json();
      if (!response.ok) {
        showToast(resData.message || "Failed to update contact details.", "error");
        return;
      }

      saveBusinessData(resData.data);
      setActiveModal(null);
      showToast("Contact details synchronized.");
    } catch (err) {
      console.error("Update contact error:", err);
      showToast("Unable to connect to server.", "error");
    }
  };

  // Mock engagement data
  const engagementWeekly = [
    { label: "Mon", reach: 850 },
    { label: "Tue", reach: 1120 },
    { label: "Wed", reach: 950 },
    { label: "Thu", reach: 1450 },
    { label: "Fri", reach: 1800 },
    { label: "Sat", reach: 2420, highlight: true },
    { label: "Sun", reach: 1650 },
  ];

  const engagementMonthly = [
    { label: "Wk 1", reach: 8400 },
    { label: "Wk 2", reach: 9800 },
    { label: "Wk 3", reach: 11200 },
    { label: "Wk 4", reach: 12400, highlight: true },
  ];

  const chartData = timeRange === "7days" ? engagementWeekly : engagementMonthly;
  const maxReach = Math.max(...chartData.map((d) => d.reach));

  return (
    <section className="bg-gray-50 dark:bg-neutral-950 min-h-screen py-10 transition-colors duration-300 relative selection:bg-orange-500 selection:text-white">
      {/* Toast Alert */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 animate-slideIn">
          <div className={`flex items-center space-x-3 px-5 py-4 rounded-2xl shadow-2xl border ${
            toast.type === "error"
              ? "bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-400"
              : "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-400"
          }`}>
            <span className="text-xl">
              {toast.type === "error" ? "⚠️" : "✨"}
            </span>
            <p className="text-sm font-extrabold tracking-tight">{toast.message}</p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Navigation Breadcrumbs */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs font-black tracking-widest text-gray-400 dark:text-neutral-500 uppercase">
            <Link to="/profile" className="hover:text-orange-500 transition-colors">Profile</Link>
            <span>/</span>
            <span className="text-gray-900 dark:text-neutral-100">Business Tracker</span>
          </div>
          <Link
            to="/profile"
            className="flex items-center space-x-2 text-xs font-bold text-gray-600 hover:text-gray-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Profile</span>
          </Link>
        </div>

        {/* 1. Header Card (Business Profile Highlights) */}
        <div className="bg-gradient-to-br from-white via-white to-orange-50/10 dark:from-neutral-900 dark:via-neutral-900 dark:to-orange-950/5 border border-gray-200 dark:border-neutral-800/80 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            {/* Business Logo & Basic Info */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="bg-gradient-to-br from-orange-500 to-amber-500 text-white rounded-2xl w-16 h-16 flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/10 text-2xl font-black">
                {business.name ? business.name[0] : "O"}
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-900 dark:text-white leading-tight">
                    {business.name || "Amravati Heritage Trust"}
                  </h1>
                  <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-500/20">
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a.75.75 0 00-.708.523L4.53 7.07a.75.75 0 00.328.847l1.79 1.12-1.79 1.12a.75.75 0 00-.328.848l1.03 3.09a.75.75 0 00.708.522h8.924a.75.75 0 00.708-.522l1.03-3.09a.75.75 0 00-.328-.848l-1.79-1.12 1.79-1.12a.75.75 0 00.328-.847l-1.03-3.092a.75.75 0 00-.708-.523H6.267zm.255 1.5h6.956l.75 2.25H5.772l.75-2.25zM5.53 10.3l1.83 1.144a.75.75 0 00.793 0L10 10.3l1.847 1.144a.75.75 0 00.793 0L14.47 10.3l.53 1.59H5.001l.53-1.59zm9.47 4.09H5v-.75h10v.75z" clipRule="evenodd" />
                    </svg>
                    <span>Verified Partner</span>
                  </span>
                </div>
                <p className="text-sm font-bold text-orange-650 dark:text-orange-400">
                  {business.category || "Heritage Preservation"}
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-neutral-450 pt-1">
                  <span className="flex items-center space-x-1.5">
                    <span>📍</span>
                    <span>{business.address || "Central Plaza, Amravati"}</span>
                  </span>
                  {business.gstin && (
                    <span className="flex items-center space-x-1.5">
                      <span>💼</span>
                      <span>GSTIN: {business.gstin}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Shield / Trust Score Badge */}
            <div className="flex items-center space-x-3 bg-gradient-to-r from-orange-500/10 to-amber-500/10 dark:from-orange-500/5 dark:to-amber-500/5 border border-orange-500/10 dark:border-orange-500/10 px-4 py-3 rounded-2xl shrink-0 self-start lg:self-auto">
              <div className="bg-gradient-to-br from-orange-500 to-amber-500 text-white p-2 rounded-xl">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <div className="text-[10px] font-black uppercase text-gray-400 dark:text-neutral-500 tracking-wider">Trust Score</div>
                <div className="text-xl font-black text-gray-900 dark:text-white leading-none mt-0.5">
                  {business.trustScore || 98} / 100
                </div>
              </div>
            </div>
          </div>

          <hr className="my-6 border-gray-150 dark:border-neutral-800/80" />

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                label: "Published Content",
                value: business.postsCount || 24,
                desc: "Events & announcements",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 4a2 2 0 012 2v6a2 2 0 01-2 2h-2m-4-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2v-4a2 2 0 00-2-2zm8 0V4a2 2 0 00-2-2h-2" />
                  </svg>
                ),
              },
              {
                label: "Audience Reach",
                value: business.reachCount || "12.4k",
                desc: "Organic citizen views",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ),
              },
              {
                label: "Action Clicks",
                value: business.clicksCount || 892,
                desc: "Call-to-action responses",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                  </svg>
                ),
              },
              {
                label: "Profile Score",
                value: `${business.profileCompletion || 90}%`,
                desc: "Completion index",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="bg-gray-50/50 dark:bg-neutral-900/40 border border-gray-100 dark:border-neutral-850 p-4 rounded-2xl hover:border-orange-500/20 dark:hover:border-orange-500/15 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between text-gray-400 dark:text-neutral-500 group-hover:text-orange-500 transition-colors">
                  <span className="text-[10px] font-black uppercase tracking-wider">{stat.label}</span>
                  {stat.icon}
                </div>
                <div className="text-2xl font-black text-gray-800 dark:text-neutral-100 mt-2 leading-none">
                  {stat.value}
                </div>
                <div className="text-[10px] text-gray-400 dark:text-neutral-450 mt-1">
                  {stat.desc}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Two-Column Dashboard Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT 2/3 COLUMN: Charts, Actions, Rules */}
          <div className="lg:col-span-2 space-y-8">

            {/* Engagement Overview (Bar Chart) */}
            <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800/80 rounded-3xl p-6 shadow-lg">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-lg font-black text-gray-900 dark:text-white flex items-center space-x-2">
                    <span>📊</span>
                    <span>Engagement Overview</span>
                  </h3>
                  <p className="text-xs text-gray-400 dark:text-neutral-450 mt-0.5">
                    Daily unique user interactions for published events and services
                  </p>
                </div>
                
                {/* Time Range Toggle */}
                <div className="bg-gray-100 dark:bg-neutral-850 p-1 rounded-xl flex self-start sm:self-auto">
                  <button
                    onClick={() => setTimeRange("7days")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer border-0 ${
                      timeRange === "7days"
                        ? "bg-white dark:bg-neutral-800 text-orange-650 dark:text-orange-400 shadow-sm"
                        : "text-gray-500 hover:text-gray-800 dark:hover:text-neutral-200"
                    }`}
                  >
                    Last 7 Days
                  </button>
                  <button
                    onClick={() => setTimeRange("30days")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer border-0 ${
                      timeRange === "30days"
                        ? "bg-white dark:bg-neutral-800 text-orange-650 dark:text-orange-400 shadow-sm"
                        : "text-gray-500 hover:text-gray-800 dark:hover:text-neutral-200"
                    }`}
                  >
                    Last 30 Days
                  </button>
                </div>
              </div>

              {/* Bar Chart Visualization */}
              <div className="space-y-6">
                <div className="h-60 flex items-end gap-3 sm:gap-6 border-b border-gray-150 dark:border-neutral-850 pb-2 relative">
                  
                  {/* Grid Lines */}
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none select-none text-[8px] font-bold text-gray-300 dark:text-neutral-700/60 pb-2">
                    <div className="border-t border-dashed border-gray-150 dark:border-neutral-850/60 w-full pt-1 flex justify-between">
                      <span>Max Reach ({maxReach})</span>
                      <span>100%</span>
                    </div>
                    <div className="border-t border-dashed border-gray-150 dark:border-neutral-850/60 w-full pt-1 flex justify-between">
                      <span>Avg Reach</span>
                      <span>50%</span>
                    </div>
                    <div className="w-full flex justify-between">
                      <span>Baselines</span>
                      <span>0%</span>
                    </div>
                  </div>

                  {/* Dynamic Bars */}
                  {chartData.map((d, index) => {
                    const heightPercent = maxReach > 0 ? (d.reach / maxReach) * 100 : 0;
                    return (
                      <div key={index} className="flex-1 flex flex-col items-center group relative z-10">
                        {/* Hover Tooltip */}
                        <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-30">
                          <div className="bg-neutral-900 text-white text-[10px] font-black px-2 py-1 rounded shadow-lg whitespace-nowrap">
                            {d.reach.toLocaleString()} views
                          </div>
                          <div className="w-1.5 h-1.5 bg-neutral-900 rotate-45 mx-auto -mt-1"></div>
                        </div>

                        {/* Bar */}
                        <div
                          style={{ height: `${heightPercent}%` }}
                          className={`w-full max-w-[32px] sm:max-w-[40px] rounded-t-lg transition-all duration-500 ease-out cursor-pointer relative ${
                            d.highlight
                              ? "bg-gradient-to-t from-orange-650 to-orange-500 shadow-lg shadow-orange-500/20"
                              : "bg-gradient-to-t from-gray-250 to-gray-200 hover:from-orange-500/50 hover:to-orange-400/50 dark:from-neutral-800 dark:to-neutral-750 dark:hover:from-orange-500/30 dark:hover:to-orange-400/30"
                          }`}
                        >
                          {/* Saturday Glow pulse */}
                          {d.highlight && (
                            <div className="absolute inset-0 bg-white/20 animate-pulse rounded-t-lg"></div>
                          )}
                        </div>

                        {/* Label */}
                        <span className="text-[10px] font-black text-gray-400 dark:text-neutral-500 mt-2 truncate">
                          {d.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 dark:text-neutral-450 gap-2 bg-gray-50/50 dark:bg-neutral-900/50 border border-gray-100 dark:border-neutral-850 p-4 rounded-2xl">
                  <div className="flex items-center space-x-2">
                    <span className="inline-block w-2.5 h-2.5 bg-orange-500 rounded-full"></span>
                    <span className="font-bold">Peak Traffic: {timeRange === "7days" ? "Saturday (2,420)" : "Week 4 (12,400)"}</span>
                  </div>
                  <p className="text-center sm:text-right font-medium">
                    Organic citizen reach increased by <span className="font-extrabold text-emerald-600 dark:text-emerald-400">14.2%</span> this period.
                  </p>
                </div>
              </div>

            </div>

            {/* Management Suite (Action Center) */}
            <div className="space-y-4">
              <h3 className="text-xs font-black text-gray-400 dark:text-neutral-500 uppercase tracking-widest px-1">
                Management Suite
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  {
                    title: "Create Event",
                    desc: "Publish cultural walks, exhibits or festivals.",
                    color: "border-orange-500/20 hover:border-orange-500/40 text-orange-600 dark:text-orange-400 bg-orange-500/5",
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    ),
                    action: () => setActiveModal("event"),
                  },
                  {
                    title: "Add Service",
                    desc: "List your NGO, catalog support or public office hours.",
                    color: "border-orange-500/20 hover:border-orange-500/40 text-orange-600 dark:text-orange-400 bg-orange-500/5",
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    ),
                    action: () => setActiveModal("service"),
                  },
                  {
                    title: "Add Offer",
                    desc: "Share promotional deals, bazaar guides or tickets.",
                    color: "border-orange-500/20 hover:border-orange-500/40 text-orange-600 dark:text-orange-400 bg-orange-500/5",
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm0 8h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ),
                    action: () => setActiveModal("offer"),
                  },
                  {
                    title: "Update Timings",
                    desc: "Modify operating hours, slots or weekends schedule.",
                    color: "border-gray-200 dark:border-neutral-850 hover:border-orange-500/30 text-gray-800 dark:text-neutral-350 bg-gray-50/30 dark:bg-neutral-900/30",
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ),
                    action: () => setActiveModal("timings"),
                  },
                  {
                    title: "Edit Contact",
                    desc: "Keep phone, support mail, and addresses up to date.",
                    color: "border-gray-200 dark:border-neutral-850 hover:border-orange-500/30 text-gray-800 dark:text-neutral-350 bg-gray-50/30 dark:bg-neutral-900/30",
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    ),
                    action: () => setActiveModal("contact"),
                  },
                  {
                    title: "Public Page",
                    desc: "View your verified public-facing catalog listings.",
                    color: "border-gray-200 dark:border-neutral-850 hover:border-orange-500/30 text-gray-800 dark:text-neutral-350 bg-gray-50/30 dark:bg-neutral-900/30",
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    ),
                    action: () => {
                      if (business.website) {
                        window.open(business.website, "_blank");
                      } else {
                        showToast("Official website link is not set.", "error");
                      }
                    },
                  },
                ].map((item, index) => (
                  <button
                    key={index}
                    onClick={item.action}
                    className={`flex flex-col items-start p-5 border text-left rounded-2xl hover:-translate-y-0.5 transition-all duration-200 group cursor-pointer ${item.color}`}
                  >
                    <div className="p-2 bg-white dark:bg-neutral-900 rounded-xl border border-gray-150 dark:border-neutral-800 shadow-sm group-hover:scale-105 transition-transform">
                      {item.icon}
                    </div>
                    <h4 className="text-sm font-extrabold mt-3.5 tracking-tight text-gray-900 dark:text-neutral-100 leading-tight">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-gray-400 dark:text-neutral-450 mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Rules and Verification banner */}
            {showRulesBanner && (
              <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 dark:from-amber-500/5 dark:to-orange-500/5 border border-orange-500/15 rounded-3xl p-5 relative overflow-hidden flex items-start space-x-4">
                <div className="text-xl shrink-0 mt-0.5">📢</div>
                <div className="space-y-1 relative z-10 flex-grow text-left">
                  <h4 className="text-xs font-black uppercase text-orange-650 dark:text-orange-400 tracking-wider">
                    Content Publication Policies
                  </h4>
                  <p className="text-xs text-gray-650 dark:text-neutral-400 leading-relaxed">
                    AmraSetu requires all public listings, offers, and events to align with local heritage and administrative rules. Banners and details undergo automatic eligibility and validation. Active verification is maintained via verified GSTIN certificates.
                  </p>
                </div>
                <button
                  onClick={() => setShowRulesBanner(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors cursor-pointer border-0 shrink-0 self-center"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}

          </div>

          {/* RIGHT 1/3 COLUMN: Radial Quality Gauge & Activities */}
          <div className="space-y-8">
            
            {/* Profile Quality Card */}
            <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800/80 rounded-3xl p-6 shadow-lg space-y-6">
              <div>
                <h3 className="text-base font-black text-gray-900 dark:text-white flex items-center space-x-2">
                  <span>🎯</span>
                  <span>Profile Quality</span>
                </h3>
                <p className="text-xs text-gray-400 dark:text-neutral-450 mt-0.5">
                  Complete steps to maximize visibility to citizens
                </p>
              </div>

              {/* Radial Gauge & Percentage */}
              <div className="flex flex-col items-center py-2 relative">
                {/* SVG Radial Progress */}
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    {/* Background Track */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      className="stroke-gray-100 dark:stroke-neutral-800"
                      strokeWidth="10"
                      fill="transparent"
                    />
                    {/* Progress Bar (90%) */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      className="stroke-orange-500"
                      strokeWidth="10"
                      fill="transparent"
                      strokeDasharray="251.2"
                      strokeDashoffset="25.12"
                      strokeLinecap="round"
                    />
                  </svg>
                  {/* Center Text */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-black text-gray-900 dark:text-white leading-none">
                      {business.profileCompletion || 90}%
                    </span>
                    <span className="text-[9px] uppercase font-bold text-gray-400 dark:text-neutral-500 mt-1">
                      Complete
                    </span>
                  </div>
                </div>

                <div className="text-xs text-gray-500 dark:text-neutral-450 text-center font-bold mt-4 leading-relaxed">
                  9/10 Verification Steps Done
                </div>
              </div>

              {/* Checklist */}
              <div className="space-y-3 pt-2">
                {[
                  { text: "GSTIN Certificate Verified", status: "complete" },
                  { text: "Contact Information Shared", status: "complete" },
                  { text: "Operational Coordinates Linked", status: "complete" },
                  { text: "Organization Bio / Description", status: "warning", desc: "Brief description is missing" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3 text-left">
                    <span className="text-sm mt-0.5">
                      {item.status === "complete" ? "✅" : "⚠️"}
                    </span>
                    <div className="space-y-0.5">
                      <p className={`text-xs font-bold ${
                        item.status === "complete"
                          ? "text-gray-700 dark:text-neutral-350"
                          : "text-amber-600 dark:text-amber-500"
                      }`}>
                        {item.text}
                      </p>
                      {item.desc && (
                        <p className="text-[10px] text-gray-400 dark:text-neutral-500 font-medium">
                          {item.desc}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  setActiveModal("contact");
                  setContactForm({
                    ...contactForm,
                  });
                }}
                className="w-full py-3 bg-gray-100 hover:bg-orange-600 dark:bg-neutral-800 dark:hover:bg-orange-650 hover:text-white text-gray-800 dark:text-neutral-200 font-extrabold text-xs rounded-xl transition duration-200 cursor-pointer border-0"
              >
                Complete Missing Bio Details
              </button>
            </div>

            {/* Recent Content Activity Log */}
            <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800/80 rounded-3xl p-6 shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-gray-900 dark:text-white flex items-center space-x-2">
                  <span>⏰</span>
                  <span>Recent Content Activity</span>
                </h3>
                <span className="text-[10px] font-bold text-orange-650 dark:text-orange-500 bg-orange-50 dark:bg-orange-500/10 px-2 py-0.5 rounded-md">
                  Log
                </span>
              </div>

              <div className="divide-y divide-gray-100 dark:divide-neutral-800/80">
                {(!events || events.length === 0) ? (
                  <p className="text-xs text-gray-400 dark:text-neutral-500 text-center py-6 font-medium">
                    No recent events or promotions published.
                  </p>
                ) : (
                  events.map((activity, idx) => (
                    <div key={activity.id || idx} className="py-3.5 flex items-center justify-between gap-4 text-left">
                      <div className="space-y-1 min-w-0">
                        <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/30">
                          {activity.type || "Event"}
                        </span>
                        <h4 className="text-xs font-black text-gray-800 dark:text-neutral-200 truncate mt-1">
                          {activity.name || activity.title}
                        </h4>
                        <p className="text-[9px] text-gray-400 dark:text-neutral-500 font-medium">
                          Date: {activity.date} | Timings: {activity.timings}
                        </p>
                      </div>

                      <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md shrink-0 border ${
                        activity.approval_status === "ACTIVE"
                          ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-450 border-emerald-100 dark:border-emerald-900/30"
                          : "bg-yellow-50 dark:bg-yellow-950/20 text-yellow-600 dark:text-yellow-450 border-yellow-100 dark:border-yellow-900/30"
                      }`}>
                        {activity.approval_status || "ACTIVE"}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Citizen Reviews Card */}
            <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800/80 rounded-3xl p-6 shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-gray-900 dark:text-white flex items-center space-x-2">
                  <span>⭐</span>
                  <span>Citizen Reviews</span>
                </h3>
                <span className="text-[10px] font-bold text-orange-650 dark:text-orange-500 bg-orange-50 dark:bg-orange-500/10 px-2 py-0.5 rounded-md">
                  {reviews.length} total
                </span>
              </div>

              <div className="divide-y divide-gray-100 dark:divide-neutral-800/80 max-h-80 overflow-y-auto pr-1">
                {reviews.length === 0 ? (
                  <p className="text-xs text-gray-400 dark:text-neutral-500 text-center py-6 font-medium">
                    No reviews submitted yet.
                  </p>
                ) : (
                  reviews.map((rev) => {
                    let displayComment = rev.comment;
                    try {
                      if (rev.comment && rev.comment.startsWith("{") && rev.comment.endsWith("}")) {
                        const parsed = JSON.parse(rev.comment);
                        displayComment = parsed.comment || parsed.reviewText || "";
                      }
                    } catch (e) {}

                    return (
                      <div key={rev.id} className="py-3 flex flex-col space-y-1 text-left">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-gray-800 dark:text-neutral-200">
                            {rev.is_anonymous ? "Anonymous Citizen" : (rev.users?.full_name || "Citizen")}
                          </span>
                          <div className="flex items-center text-amber-500 text-[10px]">
                            {"★".repeat(rev.rating)}
                            {"☆".repeat(5 - rev.rating)}
                          </div>
                        </div>
                        <p className="text-xs text-gray-600 dark:text-neutral-400 font-medium">
                          "{displayComment}"
                        </p>
                        <span className="text-[9px] text-gray-400 dark:text-neutral-500 block">
                          {rev.created_at ? new Date(rev.created_at).toLocaleDateString() : "Just now"}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* MODALS RENDER SECTION */}
      {/* ========================================================================= */}
      
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-black/60 dark:bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-850 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden relative my-auto animate-slideUp">
            
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-gray-150 dark:border-neutral-850 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-gray-900 dark:text-white">
                  {activeModal === "event" && "Create New Event"}
                  {activeModal === "service" && "Register Public Service"}
                  {activeModal === "offer" && "Publish Special Promo"}
                  {activeModal === "timings" && "Update Timings"}
                  {activeModal === "contact" && "Edit Contact Information"}
                </h3>
                <p className="text-[11px] text-gray-400 dark:text-neutral-450 mt-0.5">
                  {activeModal === "event" && "List an activity on the citizen directory"}
                  {activeModal === "service" && "Register support catalog details"}
                  {activeModal === "offer" && "Share discount banners and guides"}
                  {activeModal === "timings" && "Update weekly open hours"}
                  {activeModal === "contact" && "Modify verified email, phone and bio"}
                </p>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors cursor-pointer border-0 bg-transparent"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body / Forms */}
            <div className="p-6">
              
              {/* CREATE EVENT FORM */}
              {activeModal === "event" && (
                <form onSubmit={handleEventSubmit} className="space-y-4">
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-gray-650 dark:text-neutral-300">
                      Event Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Amravati Heritage Walk"
                      value={eventForm.title}
                      onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Category</label>
                      <select
                        value={eventForm.category}
                        onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                      >
                        <option value="Heritage Walk">Heritage Walk</option>
                        <option value="Craft Bazaar">Craft Bazaar</option>
                        <option value="Food Festival">Food Festival</option>
                        <option value="Civic Meetup">Civic Meetup</option>
                      </select>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Max Capacity</label>
                      <input
                        type="text"
                        placeholder="e.g. 50 (or Unlimited)"
                        value={eventForm.capacity}
                        onChange={(e) => setEventForm({ ...eventForm, capacity: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">
                        Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        required
                        value={eventForm.date}
                        onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Time</label>
                      <input
                        type="time"
                        value={eventForm.time}
                        onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Description</label>
                    <textarea
                      rows="3"
                      placeholder="Enter a brief schedule description and gathering spot details..."
                      value={eventForm.description}
                      onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500 resize-none"
                    ></textarea>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-3.5 bg-orange-655 hover:bg-orange-700 text-white font-extrabold text-sm rounded-xl cursor-pointer transition border-0 text-center"
                    >
                      Publish Event Now
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="px-5 py-3.5 bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-gray-700 dark:text-neutral-250 font-bold text-sm rounded-xl cursor-pointer transition border-0"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* REGISTER SERVICE FORM */}
              {activeModal === "service" && (
                <form onSubmit={handleServiceSubmit} className="space-y-4">
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">
                      Service Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Legal Aid Consultation Office"
                      value={serviceForm.name}
                      onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Category</label>
                      <select
                        value={serviceForm.category}
                        onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                      >
                        <option value="Administrative Support">Administrative Support</option>
                        <option value="Heritage Tour Guide">Heritage Tour Guide</option>
                        <option value="Local Produce Catalog">Local Produce Catalog</option>
                        <option value="Charity & Civic Services">Charity & Civic Services</option>
                      </select>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Service Hours</label>
                      <input
                        type="text"
                        placeholder="e.g. 09:00 AM - 05:00 PM"
                        value={serviceForm.hours}
                        onChange={(e) => setServiceForm({ ...serviceForm, hours: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Service Price / Fees (optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. Free (or ₹500 per slot)"
                      value={serviceForm.price}
                      onChange={(e) => setServiceForm({ ...serviceForm, price: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Service Description</label>
                    <textarea
                      rows="3"
                      placeholder="Describe what services are offered and how citizens can request access..."
                      value={serviceForm.description}
                      onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500 resize-none"
                    ></textarea>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-3.5 bg-orange-655 hover:bg-orange-700 text-white font-extrabold text-sm rounded-xl cursor-pointer transition border-0 text-center"
                    >
                      Register Service Listing
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="px-5 py-3.5 bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-gray-700 dark:text-neutral-250 font-bold text-sm rounded-xl cursor-pointer transition border-0"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* PUBLISH OFFER FORM */}
              {activeModal === "offer" && (
                <form onSubmit={handleOfferSubmit} className="space-y-4">
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">
                      Offer Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Free Entry for Students, Organic Mango Discount"
                      value={offerForm.title}
                      onChange={(e) => setOfferForm({ ...offerForm, title: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">
                        Promo Code <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. BAZAAR15, AMRA50"
                        value={offerForm.promoCode}
                        onChange={(e) => setOfferForm({ ...offerForm, promoCode: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Discount Details</label>
                      <input
                        type="text"
                        placeholder="e.g. 15% OFF, Buy 1 Get 1"
                        value={offerForm.discount}
                        onChange={(e) => setOfferForm({ ...offerForm, discount: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Offer Expiry Date</label>
                    <input
                      type="date"
                      value={offerForm.expiryDate}
                      onChange={(e) => setOfferForm({ ...offerForm, expiryDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Offer Guidelines</label>
                    <textarea
                      rows="3"
                      placeholder="Detail redemption steps, maximum usage limits or terms..."
                      value={offerForm.description}
                      onChange={(e) => setOfferForm({ ...offerForm, description: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500 resize-none"
                    ></textarea>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-3.5 bg-orange-655 hover:bg-orange-700 text-white font-extrabold text-sm rounded-xl cursor-pointer transition border-0 text-center"
                    >
                      Publish Promotional Offer
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="px-5 py-3.5 bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-gray-700 dark:text-neutral-250 font-bold text-sm rounded-xl cursor-pointer transition border-0"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* UPDATE TIMINGS FORM */}
              {activeModal === "timings" && (
                <form onSubmit={handleTimingsSubmit} className="space-y-4">
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Weekdays Timings</label>
                    <input
                      type="text"
                      placeholder="e.g. Mon-Fri: 09:00 AM - 06:00 PM"
                      value={timingsForm.weekdays}
                      onChange={(e) => setTimingsForm({ ...timingsForm, weekdays: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Weekends Timings</label>
                    <input
                      type="text"
                      placeholder="e.g. Sat-Sun: 10:00 AM - 04:00 PM"
                      value={timingsForm.weekends}
                      onChange={(e) => setTimingsForm({ ...timingsForm, weekends: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-3.5 bg-orange-655 hover:bg-orange-700 text-white font-extrabold text-sm rounded-xl cursor-pointer transition border-0 text-center"
                    >
                      Update Operating Hours
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="px-5 py-3.5 bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-gray-700 dark:text-neutral-250 font-bold text-sm rounded-xl cursor-pointer transition border-0"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* EDIT CONTACT DETAILS FORM */}
              {activeModal === "contact" && (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="space-y-3 bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/10 rounded-2xl p-4 text-left">
                    <h5 className="text-[11px] font-black uppercase text-amber-600 dark:text-amber-500 tracking-wider">
                      Note on Descriptions / Bio
                    </h5>
                    <p className="text-[10px] text-gray-650 dark:text-neutral-400 leading-relaxed">
                      Completing the description bio below will increase your profile completeness factor. Provide a brief summary of your organization's mission and purpose.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Official Email</label>
                      <input
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Official Contact</label>
                      <input
                        type="text"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">Website URL</label>
                    <input
                      type="text"
                      value={contactForm.website}
                      onChange={(e) => setContactForm({ ...contactForm, website: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">HQ Street Address</label>
                    <input
                      type="text"
                      value={contactForm.address}
                      onChange={(e) => setContactForm({ ...contactForm, address: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  {/* Bio Area */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-gray-655 dark:text-neutral-300">
                      Organization Bio / Description
                    </label>
                    <textarea
                      rows="3"
                      placeholder="Briefly describe your organization's mission and activities..."
                      value={loggedInUser.business?.description || ""}
                      onChange={(e) => {
                        const updatedBusiness = {
                          ...business,
                          description: e.target.value,
                          // If bio is not empty, increase completion status
                          profileCompletion: e.target.value.trim().length > 5 ? 100 : 90,
                        };
                        saveBusinessData(updatedBusiness);
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 dark:bg-neutral-850 dark:border-neutral-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-orange-500 resize-none"
                    ></textarea>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-3.5 bg-orange-655 hover:bg-orange-700 text-white font-extrabold text-sm rounded-xl cursor-pointer transition border-0 text-center"
                    >
                      Sync Official Details
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="px-5 py-3.5 bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-gray-700 dark:text-neutral-250 font-bold text-sm rounded-xl cursor-pointer transition border-0"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

            </div>

          </div>

        </div>
      )}

    </section>
  );
}

export default BusinessTracking;
