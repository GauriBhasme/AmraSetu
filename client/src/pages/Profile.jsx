import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";

function Profile({
  loggedInUser,
  setLoggedInUser,
  handleLogout,
  savedSchemeIds,
  selectedLanguage,
  setSelectedLanguage,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme } = useApp();

  const [showSuccessBanner, setShowSuccessBanner] = useState(
    location.state?.businessConnectedSuccess || false
  );

  // Profile dynamic fetching & inline edit states
  const [isEditing, setIsEditing] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [editForm, setEditForm] = useState({
    name: loggedInUser?.name || "",
    mobile: loggedInUser?.mobile || "",
    category: loggedInUser?.category || "Student",
    state: loggedInUser?.state || "Maharashtra",
    age: loggedInUser?.age || "",
  });

  // Clear success state after displaying it once
  useEffect(() => {
    if (location.state?.businessConnectedSuccess) {
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  // Dynamic Profile Fetching on Mount
  useEffect(() => {
    if (!loggedInUser || loggedInUser.isGuest) return;

    const fetchProfile = async () => {
      setProfileLoading(true);
      const token = localStorage.getItem("amrasetu_token");
      const API_URL = import.meta.env.VITE_API_URL || "/api";
      try {
        const response = await fetch(`${API_URL}/auth/me`, {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const data = await response.json();
        if (response.ok && data.user) {
          const profile = data.user;
          profile.name = profile.full_name || profile.name || "";
          profile.mobile = profile.phone_number || profile.mobile || "";
          profile.category = profile.bio || profile.category || "Student";
          profile.isGuest = profile.role === 'guest' || profile.is_anonymous || profile.isGuest || false;
          
          setLoggedInUser(profile);
          localStorage.setItem("amrasetu_user", JSON.stringify(profile));
        }
      } catch (err) {
        console.error("Error fetching dynamic profile:", err);
      } finally {
        setProfileLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Form actions
  const startEditing = () => {
    setEditForm({
      name: loggedInUser?.name || "",
      mobile: loggedInUser?.mobile || "",
      category: loggedInUser?.category || "Student",
      state: loggedInUser?.state || "Maharashtra",
      age: loggedInUser?.age || "",
    });
    setSaveError(null);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setIsEditing(false);
    setSaveError(null);
  };

  const handleSaveProfile = async () => {
    setSaveLoading(true);
    setSaveError(null);
    const token = localStorage.getItem("amrasetu_token");
    const API_URL = import.meta.env.VITE_API_URL || "/api";
    try {
      const response = await fetch(`${API_URL}/auth/profile`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          name: editForm.name,
          mobile: editForm.mobile,
          category: editForm.category,
          state: editForm.state,
          age: editForm.age,
        })
      });
      const data = await response.json();
      if (response.ok && data.user) {
        const updatedUser = data.user;
        updatedUser.name = updatedUser.full_name || updatedUser.name || "";
        updatedUser.mobile = updatedUser.phone_number || updatedUser.mobile || "";
        updatedUser.category = updatedUser.bio || updatedUser.category || "Student";
        updatedUser.isGuest = updatedUser.role === 'guest' || updatedUser.is_anonymous || updatedUser.isGuest || false;
        
        // Preserve age local-only state
        updatedUser.age = editForm.age || updatedUser.age || "";

        setLoggedInUser(updatedUser);
        localStorage.setItem("amrasetu_user", JSON.stringify(updatedUser));
        setIsEditing(false);
      } else {
        setSaveError(data.message || "Failed to update profile details");
      }
    } catch (err) {
      console.error("Error saving profile details:", err);
      setSaveError("Connection error while saving profile");
    } finally {
      setSaveLoading(false);
    }
  };

  // Mock Saved Places (12 places in Amravati)
  const savedPlaces = [
    { id: 1, name: "Ambadevi Temple", category: "Heritage & Spiritual", address: "Gandhi Chowk, Amravati", rating: "4.8/5" },
    { id: 2, name: "Chhatri Talao", category: "Nature & Leisure", address: "Malkhed Road, Amravati", rating: "4.5/5" },
    { id: 3, name: "Melghat Tiger Reserve", category: "Adventure & Wildlife", address: "Chikhaldara, Amravati District", rating: "4.9/5" },
    { id: 4, name: "Wadali Garden & Lake", category: "Nature & Parks", address: "Chandur Railway Road, Amravati", rating: "4.3/5" },
    { id: 5, name: "Kondeshwar Temple", category: "Spiritual & Nature", address: "Kondeshwar, Amravati", rating: "4.6/5" },
    { id: 6, name: "Bamboo Garden", category: "Nature & Research", address: "Wadali, Amravati", rating: "4.4/5" },
    { id: 7, name: "HVPM Sports Complex", category: "Sports & Wellness", address: "HVPM Campus, Amravati", rating: "4.7/5" },
    { id: 8, name: "Chikhaldara Hill Station", category: "Tourism & Scenic", address: "Chikhaldara, Amravati District", rating: "4.8/5" },
    { id: 9, name: "Kaundinyapur Temple", category: "Historical & Spiritual", address: "Kaundinyapur, Amravati", rating: "4.5/5" },
    { id: 10, name: "Upper Wardha Dam", category: "Scenic & Picnic Spot", address: "Simhora, Amravati District", rating: "4.2/5" },
    { id: 11, name: "Gawilghur Fort", category: "Heritage & History", address: "Chikhaldara, Amravati", rating: "4.6/5" },
    { id: 12, name: "Amravati Central Museum", category: "Culture & Education", address: "Camp Area, Amravati", rating: "4.1/5" },
  ];

  // State for user reviews loaded from backend
  const [myReviews, setMyReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(false);

  useEffect(() => {
    if (!loggedInUser || loggedInUser.isGuest) return;

    const fetchMyReviews = async () => {
      setLoadingReviews(true);
      const token = localStorage.getItem("amrasetu_token");
      const API_URL = import.meta.env.VITE_API_URL || "/api";
      try {
        const response = await fetch(`${API_URL}/reviews?my_owned=true`, {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const json = await response.json();
        if (response.ok) {
          setMyReviews(json.data || []);
        }
      } catch (err) {
        console.error("Error fetching my reviews:", err);
      } finally {
        setLoadingReviews(false);
      }
    };

    fetchMyReviews();
  }, [loggedInUser]);

  // Modal active states
  const [activeModal, setActiveModal] = useState(null); // "applied" | "history" | "settings" | "support" | "savedPlaces" | "myReviews"

  // Settings State Toggles
  const [settings, setSettings] = useState({
    smsAlerts: true,
    emailAlerts: true,
    aadhaarSync: true,
    biometrics: false,
  });

  const toggleSetting = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Safe Guard: If not logged in or is guest, redirect (this is also handled in App.jsx)
  if (!loggedInUser || loggedInUser.isGuest) {
    return (
      <section className="bg-gray-50 dark:bg-neutral-950 min-h-screen py-16 flex items-center justify-center transition-colors duration-300">
        <div className="max-w-md w-full bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-8 shadow-2xl text-center">
          <div className="bg-orange-50 dark:bg-neutral-850 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-orange-650 dark:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v3m0-3h3m-3 0H9m12-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-2">Access Denied</h2>
          <p className="text-sm text-gray-500 dark:text-neutral-450 mb-6">
            Guest accounts do not have citizen profile access. Please login or register a full account to manage your profile settings.
          </p>
          <div className="space-y-3">
            <Link
              to="/login"
              className="block w-full bg-orange-600 hover:bg-orange-700 text-white font-extrabold py-3 rounded-xl transition duration-200 shadow-md cursor-pointer text-center"
            >
              Sign In
            </Link>
            <Link
              to="/"
              className="block w-full bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-gray-700 dark:text-neutral-250 font-bold py-3 rounded-xl transition duration-200 cursor-pointer text-center"
            >
              Go to Homepage
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // Sample data for Applied Schemes
  const appliedSchemes = [
    {
      id: "app-101",
      name: "Post-Matric Scholarship Scheme",
      appliedDate: "May 12, 2026",
      status: "Under Review",
      statusColor: "text-amber-500 bg-amber-500/10 border-amber-500/20",
      description: "Document verification in progress at state department.",
    },
    {
      id: "app-102",
      name: "PM-KISAN Samman Nidhi",
      appliedDate: "April 05, 2026",
      status: "Approved",
      statusColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
      description: "1st installment of ₹2,000 disbursed on April 28, 2026.",
    },
  ];

  // Sample data for Chat History queries
  const chatHistory = [
    {
      id: "chat-1",
      query: "Are there grants for female students in Maharashtra?",
      date: "May 20, 2026",
      responseSnippet: "Yes, the Savitribai Phule scholarship scheme provides...",
    },
    {
      id: "chat-2",
      query: "How can I get financial help to buy farming tools?",
      date: "May 15, 2026",
      responseSnippet: "Under the Sub-Mission on Agricultural Mechanization (SMAM)...",
    },
    {
      id: "chat-3",
      query: "What is the eligibility for PM Swavalamban Skill Certification?",
      date: "May 08, 2026",
      responseSnippet: "Any Indian citizen aged between 18 and 45 who is currently...",
    },
  ];

  return (
    <section className="bg-gray-50 dark:bg-neutral-950 min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">

        {showSuccessBanner && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-450 p-4 rounded-2xl flex items-center justify-between shadow-sm animate-fadeIn">
            <div className="flex items-center space-x-3">
              <span className="text-xl">🎉</span>
              <div className="text-left">
                <p className="text-sm font-extrabold text-gray-900 dark:text-white">Business Connected Successfully!</p>
                <p className="text-xs text-gray-500 dark:text-neutral-400 mt-0.5">
                  Your organization is now linked. You can manage administrative tools and track business insights.
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowSuccessBanner(false)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-neutral-250 p-1 bg-gray-100 dark:bg-neutral-800 rounded-full cursor-pointer transition-colors border-0"
            >
              <svg className="w-4 h-4 text-gray-405" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
        
        {/* Profile Card Header */}
        <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col items-center text-center">
          {/* Subtle glow background */}
          <div className="absolute -top-12 -left-12 w-40 h-40 bg-orange-600/10 dark:bg-orange-500/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-emerald-600/10 dark:bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

          {/* Edit Profile Button (Visible only when NOT editing) */}
          {!isEditing && (
            <button
              onClick={startEditing}
              className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-orange-50 dark:bg-neutral-850 dark:hover:bg-orange-950/20 text-gray-500 hover:text-orange-655 dark:text-neutral-400 dark:hover:text-orange-400 rounded-xl transition duration-200 cursor-pointer border-0 flex items-center justify-center"
              title="Edit Profile"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
          )}

          {/* User Avatar with Verification Badge */}
          <div className="relative group">
            <div className="w-28 h-28 rounded-full flex items-center justify-center bg-gradient-to-tr from-orange-500 to-amber-400 text-white shadow-lg transition-transform duration-300 group-hover:scale-105 border-3 border-orange-500/80 dark:border-orange-500">
              <svg className="w-14 h-14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            {/* Verification Badge badge */}
            <div className="absolute bottom-1.5 right-1.5 bg-emerald-500 dark:bg-emerald-600 text-white p-1.5 rounded-full shadow-md border border-white dark:border-neutral-900" title="Aadhaar Verified Citizen">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>

          {/* Dynamic Editing Form or Info Display */}
          {isEditing ? (
            <div className="w-full max-w-md mt-6 space-y-4 text-left relative z-10">
              {saveError && (
                <div className="bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-455 p-3 rounded-xl text-xs font-bold mb-2">
                  ⚠️ {saveError}
                </div>
              )}
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400 dark:text-neutral-500 tracking-wider block">Full Name</label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-neutral-950 border border-gray-200 dark:border-neutral-800 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-orange-500 text-sm font-semibold transition"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400 dark:text-neutral-500 tracking-wider block">State of Residence</label>
                  <input
                    type="text"
                    value={editForm.state}
                    onChange={(e) => setEditForm({ ...editForm, state: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-neutral-950 border border-gray-200 dark:border-neutral-800 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-orange-500 text-sm font-semibold transition"
                    placeholder="Enter state"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400 dark:text-neutral-500 tracking-wider block">Category</label>
                  <select
                    value={editForm.category}
                    onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-neutral-950 border border-gray-200 dark:border-neutral-800 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-orange-500 text-sm font-semibold transition"
                  >
                    <option value="Student">Student</option>
                    <option value="Farmer">Farmer</option>
                    <option value="Business Owner">Business Owner</option>
                    <option value="Senior Citizen">Senior Citizen</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400 dark:text-neutral-500 tracking-wider block">Mobile Number</label>
                  <input
                    type="text"
                    value={editForm.mobile}
                    onChange={(e) => setEditForm({ ...editForm, mobile: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-neutral-950 border border-gray-200 dark:border-neutral-800 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-orange-500 text-sm font-semibold transition"
                    placeholder="Mobile number"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400 dark:text-neutral-500 tracking-wider block">Age (Years)</label>
                  <input
                    type="number"
                    value={editForm.age}
                    onChange={(e) => setEditForm({ ...editForm, age: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-neutral-950 border border-gray-200 dark:border-neutral-800 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-orange-500 text-sm font-semibold transition"
                    placeholder="Age"
                  />
                </div>
              </div>

              <div className="flex justify-center space-x-3 pt-4 border-t border-gray-100 dark:border-neutral-800/60">
                <button
                  onClick={handleSaveProfile}
                  disabled={saveLoading}
                  className="px-6 py-2.5 bg-orange-650 hover:bg-orange-700 disabled:bg-orange-400 text-white font-extrabold text-sm rounded-xl shadow-md transition cursor-pointer flex items-center space-x-2 border-0"
                >
                  {saveLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>Save Changes</span>
                  )}
                </button>
                <button
                  onClick={cancelEditing}
                  disabled={saveLoading}
                  className="px-6 py-2.5 bg-gray-150 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-gray-700 dark:text-neutral-350 font-bold text-sm rounded-xl transition cursor-pointer border-0"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-black text-gray-900 dark:text-white mt-4 tracking-tight">
                {loggedInUser.name}
              </h2>
              <p className="text-sm font-semibold text-gray-500 dark:text-neutral-400 mt-1 uppercase tracking-wider flex items-center space-x-1.5">
                <span>Verified Citizen</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>State of {loggedInUser.state}</span>
              </p>

              {/* Trust Score Badge */}
              <div className="bg-orange-50 dark:bg-neutral-800/80 border border-orange-100 dark:border-neutral-800 rounded-full px-5 py-2.5 flex items-center space-x-2 mt-4 shadow-sm">
                <svg className="w-5 h-5 text-orange-600 dark:text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.9L10 1.154l7.834 3.746a1 1 0 01.532.89v4.298c0 4.195-2.065 8.11-5.5 10.426l-.866.584a1 1 0 01-1.134 0l-.866-.584C4.232 18.04 2.166 14.126 2.166 9.932V5.79a1 1 0 01.532-.89zM10 3.2L3.834 6.148v3.784c0 3.396 1.637 6.559 4.364 8.487l1.802 1.218 1.802-1.218c2.727-1.928 4.364-5.091 4.364-8.487V6.148L10 3.2z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-bold text-gray-800 dark:text-neutral-200">
                  Trust Score: <span className="text-orange-600 dark:text-orange-400">95/100</span>
                </span>
              </div>

              {/* Mini Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full mt-8 pt-6 border-t border-gray-100 dark:border-neutral-800/60">
                <div className="p-3 bg-gray-50/50 dark:bg-neutral-950/40 rounded-2xl border border-gray-150/45 dark:border-neutral-850/50 text-center">
                  <span className="text-[10px] uppercase font-bold text-gray-400 dark:text-neutral-500 tracking-wider block">Category</span>
                  <p className="text-sm font-extrabold text-gray-800 dark:text-neutral-200 mt-0.5">{loggedInUser.category}</p>
                </div>
                <div className="p-3 bg-gray-50/50 dark:bg-neutral-950/40 rounded-2xl border border-gray-150/45 dark:border-neutral-850/50 text-center">
                  <span className="text-[10px] uppercase font-bold text-gray-400 dark:text-neutral-500 tracking-wider block">Mobile</span>
                  <p className="text-sm font-extrabold text-gray-800 dark:text-neutral-200 mt-0.5">{loggedInUser.mobile || "N/A"}</p>
                </div>
                <div className="p-3 bg-gray-50/50 dark:bg-neutral-950/40 rounded-2xl border border-gray-150/45 dark:border-neutral-850/50 text-center">
                  <span className="text-[10px] uppercase font-bold text-gray-400 dark:text-neutral-500 tracking-wider block">Age</span>
                  <p className="text-sm font-extrabold text-gray-800 dark:text-neutral-200 mt-0.5">{loggedInUser.age ? `${loggedInUser.age} Years` : "N/A"}</p>
                </div>
                <div className="p-3 bg-gray-50/50 dark:bg-neutral-950/40 rounded-2xl border border-gray-150/45 dark:border-neutral-850/50 text-center">
                  <span className="text-[10px] uppercase font-bold text-gray-400 dark:text-neutral-500 tracking-wider block font-medium">Email</span>
                  <p className="text-sm font-extrabold text-gray-800 dark:text-neutral-200 mt-0.5 truncate" title={loggedInUser.email}>{loggedInUser.email?.split("@")[0] || ""}</p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* My Activities Section (2x2 Grid) */}
        <div className="space-y-3">
          <span className="text-xs font-black text-gray-400 dark:text-neutral-500 uppercase tracking-widest px-1">
            My Activities
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Saved Places */}
            <button
              onClick={() => setActiveModal("savedPlaces")}
              className="flex items-start justify-between p-5 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl hover:border-orange-500/40 dark:hover:border-orange-500/30 hover:shadow-lg transition-all duration-300 text-left group cursor-pointer"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-orange-50 dark:bg-orange-500/10 p-3 rounded-2xl text-orange-600 dark:text-orange-500 shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-gray-800 dark:text-neutral-200">Saved Places</h4>
                  <p className="text-xs text-gray-400 dark:text-neutral-450 mt-1">12 heritage & utility locations in Amravati</p>
                </div>
              </div>
              <span className="text-xs bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-neutral-300 font-extrabold px-2.5 py-1 rounded-full shrink-0">12</span>
            </button>

            {/* Saved Schemes */}
            <Link
              to="/saved"
              className="flex items-start justify-between p-5 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl hover:border-orange-500/40 dark:hover:border-orange-500/30 hover:shadow-lg transition-all duration-300 text-left group cursor-pointer"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-orange-50 dark:bg-orange-500/10 p-3 rounded-2xl text-orange-600 dark:text-orange-500 shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-gray-800 dark:text-neutral-200">Saved Schemes</h4>
                  <p className="text-xs text-gray-400 dark:text-neutral-450 mt-1">View your bookmarked welfare benefits</p>
                </div>
              </div>
              <span className="text-xs bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-neutral-300 font-extrabold px-2.5 py-1 rounded-full shrink-0">{savedSchemeIds.length}</span>
            </Link>

            {/* Chat History */}
            <button
              onClick={() => setActiveModal("history")}
              className="flex items-start justify-between p-5 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl hover:border-orange-500/40 dark:hover:border-orange-500/30 hover:shadow-lg transition-all duration-300 text-left group cursor-pointer"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-orange-50 dark:bg-orange-500/10 p-3 rounded-2xl text-orange-600 dark:text-orange-500 shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-gray-800 dark:text-neutral-200">Chat History</h4>
                  <p className="text-xs text-gray-400 dark:text-neutral-450 mt-1">Review sessions with AmraSathi AI assistant</p>
                </div>
              </div>
              <span className="text-xs bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-neutral-300 font-extrabold px-2.5 py-1 rounded-full shrink-0">{chatHistory.length}</span>
            </button>

            {/* My Reviews */}
            <button
              onClick={() => setActiveModal("myReviews")}
              className="flex items-start justify-between p-5 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl hover:border-orange-500/40 dark:hover:border-orange-500/30 hover:shadow-lg transition-all duration-300 text-left group cursor-pointer"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-orange-50 dark:bg-orange-500/10 p-3 rounded-2xl text-orange-600 dark:text-orange-500 shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-gray-800 dark:text-neutral-200">My Reviews</h4>
                  <p className="text-xs text-gray-400 dark:text-neutral-450 mt-1">
                    {loadingReviews ? "Loading contributions..." : `${myReviews.length} shared contributions & ratings`}
                  </p>
                </div>
              </div>
              <span className="text-xs bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-neutral-300 font-extrabold px-2.5 py-1 rounded-full shrink-0">
                {loadingReviews ? "..." : myReviews.length}
              </span>
            </button>

          </div>
        </div>

        {/* Business Administration / Connection Area */}
        {!loggedInUser.business ? (
          /* Connect your Business Card */
          <div className="bg-gradient-to-br from-white via-white to-orange-50/20 dark:from-neutral-900 dark:via-neutral-900 dark:to-orange-950/10 border border-gray-200 dark:border-neutral-800 hover:border-orange-500/20 dark:hover:border-orange-500/25 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden transition-all duration-300 transform hover:-translate-y-1">
            {/* Glow background accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="flex items-center space-x-3 mb-4">
              <span className="text-xs font-black text-orange-650 dark:text-orange-500 uppercase tracking-widest bg-orange-50 dark:bg-orange-500/10 px-3 py-1 rounded-full">
                Business Partner
              </span>
            </div>

            <h3 className="text-2xl font-black text-gray-900 dark:text-white leading-tight">
              Connect your Business
            </h3>
            <p className="text-sm text-gray-500 dark:text-neutral-400 mt-2 leading-relaxed">
              Register your organization, heritage foundation, NGO, local business, or civic agency with AmraSetu. Publish official updates, events, and list services directly to citizens while tracking audience reach.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-3 sm:space-y-0">
              <Link
                to="/profile/connect"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm rounded-xl transition shadow-md shadow-orange-600/15 cursor-pointer text-center space-x-2"
              >
                <span>Connect a Business Now</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <div className="text-xs text-gray-400 dark:text-neutral-500 flex items-center space-x-1.5 px-1">
                <span>⚡ Setup in 4 easy steps</span>
              </div>
            </div>
          </div>
        ) : (
          /* Business is Connected View: Organizational Access & Track Business */
          <div className="space-y-6 animate-fadeIn">
            
            {/* Primary Track your Business Widget */}
            <div
              onClick={() => navigate("/profile/business")}
              className="bg-gradient-to-r from-orange-600 to-amber-500 text-white border-0 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-2 text-left">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-white/20 text-white px-2.5 py-1 rounded-full inline-block">
                    Connected: {loggedInUser.business.name}
                  </span>
                  <h3 className="text-2xl font-black tracking-tight leading-none mt-1">
                    Track your Business
                  </h3>
                  <p className="text-sm text-orange-50/80 leading-relaxed max-w-lg">
                    Check organic reach, dashboard views, review profiles, active events metrics and update local organization parameters.
                  </p>
                </div>
                <div className="bg-white/10 group-hover:bg-white/20 p-4 rounded-2xl text-white shrink-0 transition-colors self-start sm:self-auto flex items-center justify-center">
                  <svg className="w-8 h-8 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Organizational Access control panel */}
            <div className="space-y-3">
              <span className="text-xs font-black text-gray-400 dark:text-neutral-500 uppercase tracking-widest px-1">
                Organizational Access
              </span>

              <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl overflow-hidden shadow-md divide-y divide-gray-100 dark:divide-neutral-800/80">
                
                {/* Create Event */}
                <button
                  onClick={() => alert(`Creating event module is active for ${loggedInUser.business.name}. Select a name, date, and banners on the management dashboard.`)}
                  className="w-full flex items-center justify-between p-5 hover:bg-gray-50 dark:hover:bg-neutral-850/40 transition-colors text-left group cursor-pointer border-0"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-orange-50 dark:bg-orange-500/10 p-2.5 rounded-xl text-orange-600 dark:text-orange-500 shrink-0">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-gray-800 dark:text-neutral-200">Create Event</h4>
                      <p className="text-xs text-gray-400 dark:text-neutral-400 mt-0.5">Publish new cultural walks, exhibitions, or heritage registrations</p>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400 dark:text-neutral-500 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Add Service */}
                <button
                  onClick={() => alert(`Adding service panel for ${loggedInUser.business.name}. List listings, offerings, catalog parameters, and hours.`)}
                  className="w-full flex items-center justify-between p-5 hover:bg-gray-50 dark:hover:bg-neutral-850/40 transition-colors text-left group cursor-pointer border-0"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-orange-50 dark:bg-orange-500/10 p-2.5 rounded-xl text-orange-600 dark:text-orange-500 shrink-0">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-gray-800 dark:text-neutral-200">Add Service</h4>
                      <p className="text-xs text-gray-400 dark:text-neutral-400 mt-0.5">Register administrative or business items on citizen listings directory</p>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400 dark:text-neutral-500 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* View Performance */}
                <button
                  onClick={() => navigate("/profile/business")}
                  className="w-full flex items-center justify-between p-5 hover:bg-gray-50 dark:hover:bg-neutral-850/40 transition-colors text-left group cursor-pointer border-0"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-orange-50 dark:bg-orange-500/10 p-2.5 rounded-xl text-orange-600 dark:text-orange-500 shrink-0">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-gray-800 dark:text-neutral-200">View Performance</h4>
                      <p className="text-xs text-gray-400 dark:text-neutral-400 mt-0.5">Check detailed stats, graphs, click metrics, and reach logs</p>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400 dark:text-neutral-500 group-hover:text-orange-500 group-hover:text-orange-400 transition-colors transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

              </div>
            </div>

          </div>
        )}


        {/* Preferences Section */}
        <div className="space-y-3">
          <span className="text-xs font-black text-gray-400 dark:text-neutral-500 uppercase tracking-widest px-1">
            Preferences
          </span>

          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl overflow-hidden shadow-md divide-y divide-gray-100 dark:divide-neutral-800/80">
            {/* Language Selector */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-5 gap-4">
              <div className="flex items-center space-x-4">
                <div className="bg-orange-50 dark:bg-orange-500/10 p-2.5 rounded-xl text-orange-600 dark:text-orange-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5c-.347 2.225-1.163 4.385-2.503 6.375m1.048-6.375A18.022 18.022 0 006.412 9m0 0a17.92 17.92 0 01-1.048-3.5" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-base font-bold text-gray-800 dark:text-neutral-200">Language Selection</h4>
                  <p className="text-xs text-gray-400 dark:text-neutral-400 mt-0.5">Switch system & chatbot assistant query language</p>
                </div>
              </div>
              
              {/* Language Pills */}
              <div className="flex items-center space-x-2 bg-gray-100 dark:bg-neutral-950 p-1.5 rounded-2xl border border-gray-200/50 dark:border-neutral-850 self-start sm:self-auto">
                {["English", "Hindi", "Marathi"].map((lang) => {
                  const isActive = selectedLanguage === lang;
                  // Hindi / Marathi translations for display inside pills
                  const nativeName = lang === "Hindi" ? "हिंदी" : lang === "Marathi" ? "मराठी" : "English";
                  return (
                    <button
                      key={lang}
                      onClick={() => setSelectedLanguage(lang)}
                      className={`px-3 py-1.5 text-xs font-extrabold rounded-xl transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "bg-orange-600 text-white shadow-md shadow-orange-600/20"
                          : "text-gray-500 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-neutral-100 hover:bg-gray-200/50 dark:hover:bg-neutral-900"
                      }`}
                    >
                      {nativeName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Settings */}
            <button
              onClick={() => setActiveModal("settings")}
              className="w-full flex items-center justify-between p-5 hover:bg-gray-50 dark:hover:bg-neutral-850/40 transition-colors text-left group cursor-pointer"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-orange-50 dark:bg-orange-500/10 p-2.5 rounded-xl text-orange-600 dark:text-orange-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-base font-bold text-gray-800 dark:text-neutral-200">Settings</h4>
                  <p className="text-xs text-gray-400 dark:text-neutral-400 mt-0.5">Manage notifications, Aadhaar sync, and secure biometric login</p>
                </div>
              </div>
              <svg className="w-5 h-5 text-gray-400 dark:text-neutral-500 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Help & Support */}
            <button
              onClick={() => setActiveModal("support")}
              className="w-full flex items-center justify-between p-5 hover:bg-gray-50 dark:hover:bg-neutral-850/40 transition-colors text-left group cursor-pointer"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-orange-50 dark:bg-orange-500/10 p-2.5 rounded-xl text-orange-600 dark:text-orange-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-base font-bold text-gray-800 dark:text-neutral-200">Help & Support</h4>
                  <p className="text-xs text-gray-400 dark:text-neutral-400 mt-0.5">Read FAQs, access toll-free welfare helpdesk, or email us</p>
                </div>
              </div>
              <svg className="w-5 h-5 text-gray-400 dark:text-neutral-500 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Sign Out Button */}
        <div className="flex justify-center pt-4">
          <button
            onClick={handleLogout}
            className="px-8 py-3.5 bg-white hover:bg-rose-500/5 dark:bg-neutral-900 dark:hover:bg-rose-500/10 text-gray-600 dark:text-neutral-300 hover:text-rose-600 dark:hover:text-rose-400 border border-gray-200 dark:border-neutral-800 hover:border-rose-200 dark:hover:border-rose-500/30 rounded-2xl font-bold shadow-sm transition-all duration-200 flex items-center space-x-2 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Sign Out Profile</span>
          </button>
        </div>

      </div>

      {/* ==================== INTERACTIVE MODALS ==================== */}

      {/* 1. Applied Schemes Modal */}
      {activeModal === "applied" && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-fadeIn">
            {/* Header */}
            <div className="p-6 border-b border-gray-100 dark:border-neutral-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-orange-50 dark:bg-orange-500/10 p-2 rounded-lg text-orange-600 dark:text-orange-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white">Applied Welfare Schemes</h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-neutral-250 p-1 bg-gray-100 dark:bg-neutral-800 rounded-full cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {/* Body */}
            <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
              {appliedSchemes.map((app) => (
                <div key={app.id} className="p-4 bg-gray-50/50 dark:bg-neutral-950/40 border border-gray-150/45 dark:border-neutral-850/50 rounded-2xl space-y-2">
                  <div className="flex items-start justify-between">
                    <h5 className="font-extrabold text-gray-800 dark:text-neutral-200 text-sm sm:text-base leading-snug">
                      {app.name}
                    </h5>
                    <span className={`text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full border shrink-0 ${app.statusColor}`}>
                      {app.status}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 dark:text-neutral-500 flex items-center space-x-1">
                    <span>Application ID:</span>
                    <span className="font-mono text-gray-650 dark:text-neutral-300 font-semibold">{app.id}</span>
                    <span className="px-1.5">•</span>
                    <span>Applied on: {app.appliedDate}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-neutral-400 pt-1.5 border-t border-dashed border-gray-200/50 dark:border-neutral-850/50">
                    {app.description}
                  </p>
                </div>
              ))}
            </div>
            {/* Footer */}
            <div className="p-5 border-t border-gray-100 dark:border-neutral-800 bg-gray-50/30 dark:bg-neutral-950/20 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2.5 bg-orange-650 hover:bg-orange-700 text-white font-extrabold rounded-xl shadow-md cursor-pointer text-sm"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Chat History Modal */}
      {activeModal === "history" && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-fadeIn">
            {/* Header */}
            <div className="p-6 border-b border-gray-100 dark:border-neutral-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-orange-50 dark:bg-orange-500/10 p-2 rounded-lg text-orange-600 dark:text-orange-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white">AmraSathi Chat History</h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-neutral-250 p-1 bg-gray-100 dark:bg-neutral-800 rounded-full cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {/* Body */}
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              <p className="text-xs text-gray-400 dark:text-neutral-450 italic mb-2">
                Click on any past question to ask the AI assistant again.
              </p>
              {chatHistory.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => {
                    setActiveModal(null);
                    navigate("/chatbot", { state: { initialQuery: chat.query } });
                  }}
                  className="p-4 bg-gray-50/50 dark:bg-neutral-950/40 border border-gray-150/45 dark:border-neutral-850/50 hover:border-orange-500/30 dark:hover:border-orange-500/20 rounded-2xl space-y-2 cursor-pointer transition-all hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-orange-600 dark:text-orange-500 uppercase tracking-wide">Citizen Question</span>
                    <span className="text-[10px] text-gray-400 dark:text-neutral-500">{chat.date}</span>
                  </div>
                  <h5 className="font-extrabold text-gray-805 dark:text-neutral-200 text-sm leading-snug">
                    "{chat.query}"
                  </h5>
                  <div className="text-xs text-gray-500 dark:text-neutral-450 bg-white dark:bg-neutral-900/60 p-2.5 rounded-xl border border-gray-100 dark:border-neutral-800/40">
                    <span className="font-bold text-[10px] text-emerald-500 uppercase block mb-1">AmraSathi response snippet</span>
                    <p className="line-clamp-2">{chat.responseSnippet}</p>
                  </div>
                </div>
              ))}
            </div>
            {/* Footer */}
            <div className="p-5 border-t border-gray-100 dark:border-neutral-800 bg-gray-50/30 dark:bg-neutral-950/20 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2.5 bg-orange-650 hover:bg-orange-700 text-white font-extrabold rounded-xl shadow-md cursor-pointer text-sm"
              >
                Close History
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Settings Modal */}
      {activeModal === "settings" && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl animate-fadeIn">
            {/* Header */}
            <div className="p-6 border-b border-gray-100 dark:border-neutral-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-orange-50 dark:bg-orange-500/10 p-2 rounded-lg text-orange-600 dark:text-orange-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  </svg>
                </div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white">Account Settings</h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-neutral-250 p-1 bg-gray-100 dark:bg-neutral-800 rounded-full cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {/* Body */}
            <div className="p-6 space-y-6">
              <div className="space-y-4">
                {/* SMS alerts */}
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-sm font-bold text-gray-800 dark:text-neutral-200">SMS scheme updates</h5>
                    <p className="text-xs text-gray-400 dark:text-neutral-450 mt-0.5">Receive text messages for application verification updates</p>
                  </div>
                  <button
                    onClick={() => toggleSetting("smsAlerts")}
                    className={`w-11 h-6 rounded-full transition-colors cursor-pointer relative shrink-0 ${
                      settings.smsAlerts ? "bg-orange-600" : "bg-gray-250 dark:bg-neutral-800"
                    }`}
                  >
                    <span className={`absolute top-0.5 left-0.5 bg-white w-5 h-5 rounded-full shadow transition-transform ${settings.smsAlerts ? "translate-x-5" : "translate-x-0"}`}></span>
                  </button>
                </div>

                {/* Email alerts */}
                <div className="flex items-center justify-between border-t border-gray-100 dark:border-neutral-800/60 pt-4">
                  <div>
                    <h5 className="text-sm font-bold text-gray-800 dark:text-neutral-200">Email Newsletters</h5>
                    <p className="text-xs text-gray-400 dark:text-neutral-450 mt-0.5">Monthly digest of new policies launched in {loggedInUser.state}</p>
                  </div>
                  <button
                    onClick={() => toggleSetting("emailAlerts")}
                    className={`w-11 h-6 rounded-full transition-colors cursor-pointer relative shrink-0 ${
                      settings.emailAlerts ? "bg-orange-600" : "bg-gray-250 dark:bg-neutral-800"
                    }`}
                  >
                    <span className={`absolute top-0.5 left-0.5 bg-white w-5 h-5 rounded-full shadow transition-transform ${settings.emailAlerts ? "translate-x-5" : "translate-x-0"}`}></span>
                  </button>
                </div>

                {/* Aadhaar Sync */}
                <div className="flex items-center justify-between border-t border-gray-100 dark:border-neutral-800/60 pt-4">
                  <div>
                    <h5 className="text-sm font-bold text-gray-800 dark:text-neutral-200">Aadhaar Data Sync</h5>
                    <p className="text-xs text-gray-400 dark:text-neutral-450 mt-0.5">Automatically pull scheme matches based on Aadhaar registration card</p>
                  </div>
                  <button
                    onClick={() => toggleSetting("aadhaarSync")}
                    className={`w-11 h-6 rounded-full transition-colors cursor-pointer relative shrink-0 ${
                      settings.aadhaarSync ? "bg-orange-600" : "bg-gray-250 dark:bg-neutral-800"
                    }`}
                  >
                    <span className={`absolute top-0.5 left-0.5 bg-white w-5 h-5 rounded-full shadow transition-transform ${settings.aadhaarSync ? "translate-x-5" : "translate-x-0"}`}></span>
                  </button>
                </div>

                {/* Biometrics */}
                <div className="flex items-center justify-between border-t border-gray-100 dark:border-neutral-800/60 pt-4">
                  <div>
                    <h5 className="text-sm font-bold text-gray-800 dark:text-neutral-200">Biometric Sign In</h5>
                    <p className="text-xs text-gray-400 dark:text-neutral-450 mt-0.5">Use fingerprint or Face ID lock to sign in on mobile devices</p>
                  </div>
                  <button
                    onClick={() => toggleSetting("biometrics")}
                    className={`w-11 h-6 rounded-full transition-colors cursor-pointer relative shrink-0 ${
                      settings.biometrics ? "bg-orange-600" : "bg-gray-250 dark:bg-neutral-800"
                    }`}
                  >
                    <span className={`absolute top-0.5 left-0.5 bg-white w-5 h-5 rounded-full shadow transition-transform ${settings.biometrics ? "translate-x-5" : "translate-x-0"}`}></span>
                  </button>
                </div>
              </div>
            </div>
            {/* Footer */}
            <div className="p-5 border-t border-gray-100 dark:border-neutral-800 bg-gray-50/30 dark:bg-neutral-950/20 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2.5 bg-orange-650 hover:bg-orange-700 text-white font-extrabold rounded-xl shadow-md cursor-pointer text-sm"
              >
                Save & Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Help & Support Modal */}
      {activeModal === "support" && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-fadeIn">
            {/* Header */}
            <div className="p-6 border-b border-gray-100 dark:border-neutral-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-orange-50 dark:bg-orange-500/10 p-2 rounded-lg text-orange-600 dark:text-orange-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white">Help & Support Desk</h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-neutral-250 p-1 bg-gray-100 dark:bg-neutral-800 rounded-full cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {/* Body */}
            <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
              
              {/* Toll free panel */}
              <div className="bg-orange-50/60 dark:bg-neutral-950/60 border border-orange-100/60 dark:border-neutral-850 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-orange-650 dark:text-orange-500 tracking-wider">Toll-Free National Helpline</span>
                  <p className="text-lg font-black text-gray-900 dark:text-white mt-0.5">1800-111-555</p>
                  <p className="text-xs text-gray-400 dark:text-neutral-450 mt-1">Available 24/7 (English, Hindi, Marathi, & local languages)</p>
                </div>
                <a
                  href="tel:1800111555"
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs rounded-xl shadow-md shadow-orange-600/10 text-center cursor-pointer"
                >
                  Call Now
                </a>
              </div>

              {/* Email / Web Support */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50/50 dark:bg-neutral-950/40 border border-gray-150/45 dark:border-neutral-850/50 rounded-2xl">
                  <span className="text-[10px] uppercase font-bold text-gray-400 dark:text-neutral-500 tracking-wider block mb-1">Email Support</span>
                  <a href="mailto:support@amrasetu.gov.in" className="text-sm font-extrabold text-orange-600 dark:text-orange-400 hover:underline">
                    support@amrasetu.gov.in
                  </a>
                  <p className="text-[11px] text-gray-400 dark:text-neutral-450 mt-1">Response within 24 hours.</p>
                </div>
                <div className="p-4 bg-gray-50/50 dark:bg-neutral-950/40 border border-gray-150/45 dark:border-neutral-850/50 rounded-2xl">
                  <span className="text-[10px] uppercase font-bold text-gray-400 dark:text-neutral-500 tracking-wider block mb-1">Grievance Portal</span>
                  <a href="https://pgportal.gov.in" target="_blank" rel="noopener noreferrer" className="text-sm font-extrabold text-orange-600 dark:text-orange-400 hover:underline">
                    pgportal.gov.in
                  </a>
                  <p className="text-[11px] text-gray-400 dark:text-neutral-450 mt-1">Official government grievance center.</p>
                </div>
              </div>

              {/* FAQs Accordion */}
              <div className="space-y-3 pt-2">
                <h5 className="font-extrabold text-gray-800 dark:text-neutral-200 text-sm uppercase tracking-wider">Frequently Asked Questions</h5>
                
                <div className="p-3 bg-gray-50/30 dark:bg-neutral-950/20 border border-gray-100 dark:border-neutral-850/40 rounded-xl space-y-1">
                  <p className="text-xs sm:text-sm font-extrabold text-gray-800 dark:text-neutral-300">How do I upload schemes documents?</p>
                  <p className="text-xs text-gray-400 dark:text-neutral-450 leading-relaxed">
                    Once you match a scheme on the catalog, tap the "Apply Online" button. You will be redirected to the respective ministry portal with your pre-filled citizen dashboard profiles.
                  </p>
                </div>

                <div className="p-3 bg-gray-50/30 dark:bg-neutral-950/20 border border-gray-100 dark:border-neutral-850/40 rounded-xl space-y-1">
                  <p className="text-xs sm:text-sm font-extrabold text-gray-800 dark:text-neutral-300">Is my Aadhaar data secure?</p>
                  <p className="text-xs text-gray-400 dark:text-neutral-450 leading-relaxed">
                    Yes, AmraSetu does not store Aadhaar numbers directly. We use state-encrypted verification hashes compliant with UIDAI security directives to query eligible welfare records.
                  </p>
                </div>
              </div>

            </div>
            {/* Footer */}
            <div className="p-5 border-t border-gray-100 dark:border-neutral-800 bg-gray-50/30 dark:bg-neutral-950/20 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2.5 bg-orange-650 hover:bg-orange-700 text-white font-extrabold rounded-xl shadow-md cursor-pointer text-sm"
              >
                Close Support
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Saved Places Modal */}
      {activeModal === "savedPlaces" && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="p-6 border-b border-gray-100 dark:border-neutral-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-orange-50 dark:bg-orange-500/10 p-2 rounded-lg text-orange-600 dark:text-orange-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white">Saved Places</h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-neutral-250 p-1 bg-gray-100 dark:bg-neutral-800 rounded-full cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {/* Body */}
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              {savedPlaces.map((place) => (
                <div key={place.id} className="p-4 bg-gray-50/50 dark:bg-neutral-950/40 border border-gray-150/45 dark:border-neutral-850/50 rounded-2xl flex justify-between items-start">
                  <div className="space-y-1 text-left">
                    <h5 className="font-extrabold text-gray-800 dark:text-neutral-200 text-sm sm:text-base leading-snug">
                      {place.name}
                    </h5>
                    <span className="text-[10px] bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-500 font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {place.category}
                    </span>
                    <p className="text-xs text-gray-400 dark:text-neutral-500 mt-1">{place.address}</p>
                  </div>
                  <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded-xl shrink-0">
                    ⭐ {place.rating}
                  </span>
                </div>
              ))}
            </div>
            {/* Footer */}
            <div className="p-5 border-t border-gray-100 dark:border-neutral-800 bg-gray-50/30 dark:bg-neutral-950/20 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2.5 bg-orange-650 hover:bg-orange-700 text-white font-extrabold rounded-xl shadow-md cursor-pointer text-sm"
              >
                Close Places
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. My Reviews Modal */}
      {activeModal === "myReviews" && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="p-6 border-b border-gray-100 dark:border-neutral-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-orange-50 dark:bg-orange-500/10 p-2 rounded-lg text-orange-600 dark:text-orange-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white">My Shared Reviews</h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-neutral-250 p-1 bg-gray-100 dark:bg-neutral-800 rounded-full cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {/* Body */}
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              {loadingReviews ? (
                <div className="text-center py-8 text-xs font-bold text-gray-455 dark:text-neutral-450">
                  <div className="inline-block animate-spin rounded-full h-6 w-6 border-2 border-orange-500 border-t-transparent mb-2"></div>
                  <div>Loading your reviews...</div>
                </div>
              ) : myReviews.length === 0 ? (
                <p className="text-xs text-gray-400 dark:text-neutral-550 text-center py-8 font-medium italic">
                  No reviews submitted yet.
                </p>
              ) : (
                myReviews.map((review) => (
                  <div key={review.id} className="p-4 bg-gray-50/50 dark:bg-neutral-950/40 border border-gray-150/45 dark:border-neutral-850/50 rounded-2xl space-y-2">
                    <div className="flex items-center justify-between">
                      <h5 className="font-extrabold text-gray-805 dark:text-neutral-200 text-sm">
                        {review.tags?.find(t => t.startsWith("business_name:"))?.split(":")[1] || "Local Business"}
                      </h5>
                      <span className="text-xs text-gray-405 dark:text-neutral-500 font-semibold">
                        {review.created_at ? new Date(review.created_at).toLocaleDateString() : "Just now"}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <span key={i} className="text-sm">⭐</span>
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-neutral-400 pt-1 leading-relaxed border-t border-dashed border-gray-200/50 dark:border-neutral-850/50">
                      "{review.comment}"
                    </p>
                  </div>
                ))
              )}
              {!loadingReviews && myReviews.length > 0 && (
                <p className="text-xs text-center text-gray-400 dark:text-neutral-500 italic mt-4 pt-2">
                  Showing {myReviews.length} of {myReviews.length} shared citizen reviews
                </p>
              )}
            </div>
            {/* Footer */}
            <div className="p-5 border-t border-gray-100 dark:border-neutral-800 bg-gray-50/30 dark:bg-neutral-950/20 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2.5 bg-orange-650 hover:bg-orange-700 text-white font-extrabold rounded-xl shadow-md cursor-pointer text-sm"
              >
                Close Reviews
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}

export default Profile;
