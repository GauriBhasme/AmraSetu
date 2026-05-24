import React, { useState, useMemo, useEffect } from "react";
import Navbar from "./components/Navbar";
import ChatbotSection from "./components/ChatbotSection";
import Footer from "./components/Footer";
import SchemeDetailModal from "./components/SchemeDetailModal";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SchemesPage from "./pages/SchemesPage";
import SavedPage from "./pages/SavedPage";
import Profile from "./pages/Profile";
import ConnectBusiness from "./pages/ConnectBusiness";
import BusinessTracking from "./pages/BusinessTracking";
import OfficesPage from "./pages/OfficesPage";
import MapPage from "./pages/MapPage";

// Context
import { useApp } from "./context/AppContext";

// Services
import {
  indianStates,
  occupationCategories,
  categories,
} from "./services/schemeService";

function App() {

  const { theme } = useApp();

  const navigate = useNavigate();

  const location = useLocation();

  const API_URL = import.meta.env.VITE_API_URL || "/api";

  // =========================
  // STATES
  // =========================

  const [loggedInUser, setLoggedInUser] =
    useState(null);

  const [loginPrompt, setLoginPrompt] = useState({
    isOpen: false,
    message: "",
  });

  const triggerLoginPrompt = (message) => {
    setLoginPrompt({
      isOpen: true,
      message,
    });
  };

  const [savedSchemeIds, setSavedSchemeIds] =
    useState([]);

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const [searchQuery, setSearchQuery] =
    useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [activeSchemeDetail, setActiveSchemeDetail] =
    useState(null);

  const [schemes, setSchemes] =
    useState([]);

  const [chatInput, setChatInput] =
    useState("");

  const [isTyping, setIsTyping] =
    useState(false);

  const [userCoords, setUserCoords] =
    useState({ lat: 20.9374, lng: 77.7796 });

  const [selectedLanguage, setSelectedLanguage] =
    useState("English");

  const [chatMessages, setChatMessages] =
    useState([
      {
        id: 1,
        sender: "ai",
        text: "Namaste! I am AmraSathi, your digital scheme assistant.",
        timestamp: "Just now",
      },
    ]);

  const [loginEmail, setLoginEmail] =
    useState("");

  const [loginPassword, setLoginPassword] =
    useState("");

  const [registerForm, setRegisterForm] =
    useState({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      mobile: "",
      state: "",
      age: "",
      category: "Student",
    });

  const [errors, setErrors] =
    useState({});

  // =========================
  // FETCH SCHEMES
  // =========================

  useEffect(() => {

    const fetchSchemes = async () => {

      try {

        const response =
          await fetch(
            `${API_URL}/schemes`
          );

        const data =
          await response.json();

        if (!response.ok) {

          throw new Error(
            `Schemes fetch failed: ${
              data?.message ||
              response.statusText
            }`
          );
        }

        setSchemes(
          data?.data || []
        );

        console.log(
          "Fetched Schemes:",
          data?.data || []
        );

      } catch (error) {

        console.error(
          "Error fetching schemes:",
          error
        );
      }
    };

    fetchSchemes();

  }, []);

  // =========================
  // LOAD SESSION
  // =========================

  useEffect(() => {

    const savedUser =
      localStorage.getItem(
        "amrasetu_user"
      );

    const savedBookmarks =
      localStorage.getItem(
        "amrasetu_bookmarks"
      );

    if (savedUser) {

      const parsedUser =
        JSON.parse(savedUser);
      parsedUser.name = parsedUser.full_name || parsedUser.name || "";
      parsedUser.isGuest = parsedUser.role === 'guest' || parsedUser.is_anonymous || parsedUser.isGuest || false;

      setLoggedInUser(
        parsedUser
      );
    }

    if (savedBookmarks) {
      //SAVE array of Bookmarks
      setSavedSchemeIds(
        JSON.parse(savedBookmarks)
      );
    }

  }, []);

  // =========================
  // BROWSER GEOLOCATION
  // =========================
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log(`[App] Geolocation success: lat=${position.coords.latitude}, lng=${position.coords.longitude}`);
          setUserCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.warn("[App] Browser geolocation failed, defaulting to Amravati center:", error.message);
        }
      );
    } else {
      console.warn("[App] Browser does not support Geolocation API.");
    }
  }, []);

  // =========================
  // BOOKMARK
  // =========================
  //SAVE <-> UNSAVE
  const toggleBookmark = (
    schemeId
  ) => {
    if (!loggedInUser || loggedInUser.isGuest) {
      triggerLoginPrompt("Guest citizens cannot save schemes. Log in or register to bookmark welfare benefits.");
      return;
    }

    let updated;

    if (
      savedSchemeIds.includes(
        schemeId
      )
    ) {

      updated =
        savedSchemeIds.filter(
          (id) =>
            id !== schemeId
        );

    } else {

      updated = [
        ...savedSchemeIds,
        schemeId,
      ];
    }

    setSavedSchemeIds(updated);
    //add if saved
    localStorage.setItem(
      "amrasetu_bookmarks",
      JSON.stringify(updated)
    );
  };

  // ========================= FILTERED SCHEMES =========================

  const filteredSchemes =
    useMemo(() => {

      return schemes.filter(
        (scheme) => {

          const schemeName =
            scheme[
              "Scheme Name"
            ] || "";

          const benefits =
            scheme[
              "Benefits of Scheme"
            ] || "";

          const schemeType =
            scheme[
              "Scheme Type"
            ] || "";

          const assignedCategory =
            scheme[
              "Assigned Category"
            ] || "";
console.log("CATEGORY:", assignedCategory);
console.log("NAME:", schemeName);
          // SEARCH FILTER

          const matchesSearch =

            schemeName
              .toLowerCase()
              .includes(
                searchQuery.toLowerCase()
              ) ||

            benefits
              .toLowerCase()
              .includes(
                searchQuery.toLowerCase()
              ) ||

            schemeType
              .toLowerCase()
              .includes(
                searchQuery.toLowerCase()
              );

          // CATEGORY MAP

          const categoryMap = {

            Students: [
              "student",
              "students",
              "education",
              "scholarship",
              "school",
              "college",
            ],

            Farmers: [
  "farmer",
  "farmers",
  "agriculture",
  "agricultural",
  "crop",
  "kisan",
  "krishi",
  "farming",
  "farmland",
  "rural",
],

            Women: [
              "women",
              "woman",
              "girl",
              "girls",
              "female",
              "mahila",
            ],

            "Senior Citizens": [
              "senior",
              "citizen",
              "elder",
              "old",
              "retirement",
              "pension",
            ],

            Unemployed: [
              "employment",
              "job",
              "jobs",
              "unemployed",
              "skill",
              "rojgar",
            ],

            Startups: [
              "startup",
              "business",
              "entrepreneur",
              "msme",
              "industry",
            ],

            Disability: [
              "disability",
              "disabled",
              "divyang",
              "handicap",
              "special",
            ],
          };

          // CATEGORY FILTER

          const matchesCategory =

            selectedCategory ===
              "All" ||

            categoryMap[
              selectedCategory
            ]?.some(
              (keyword) =>

                (
                  assignedCategory +
" " +
schemeName +
" " +
benefits +
" " +
schemeType
                )
                  .toLowerCase()
                  .includes(
                    keyword
                  )
            );

          return (
            matchesSearch &&
            matchesCategory
          );
        }
      );

    }, [
      schemes,
      searchQuery,
      selectedCategory,
    ]);

  // =========================
  // RECOMMENDED SCHEMES
  // =========================

  const recommendedSchemes =
    useMemo(() => {

      if (!loggedInUser)
        return [];

      const matchedCategory =
        occupationCategories.find(
          (o) =>
            o.value ===
            loggedInUser.category
        );

      if (!matchedCategory)
        return [];

      return schemes.filter(
        (s) =>

          s[
            "Assigned Category"
          ]
            ?.toLowerCase()
            .includes(
              matchedCategory.schemeCategory.toLowerCase()
            )
      );

    }, [
      schemes,
      loggedInUser,
    ]);

  // =========================
  // SAVED SCHEMES
  // =========================

  const savedSchemesList =
    useMemo(() => {

      return schemes.filter(
        (s) =>
          savedSchemeIds.includes(
            s.id
          )
      );

    }, [
      schemes,
      savedSchemeIds,
    ]);

  // =========================
  // REGISTER
  // =========================

  const handleRegisterChange = (
    e
  ) => {

    const { name, value } =
      e.target;

    setRegisterForm(
      (prev) => ({
        ...prev,
        [name]: value,
      })
    );
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: registerForm.email,
          password: registerForm.password,
          name: registerForm.name,
          mobile: registerForm.mobile,
          state: registerForm.state,
          age: registerForm.age,
          category: registerForm.category,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrors({ general: data.message || "Registration failed" });
        return;
      }

      const profile = data.profile;
      profile.name = profile.full_name || profile.name || "";
      profile.isGuest = profile.role === 'guest' || profile.is_anonymous || profile.isGuest || false;

      localStorage.setItem("amrasetu_token", data.session.access_token);
      localStorage.setItem("amrasetu_user", JSON.stringify(profile));

      setLoggedInUser(profile);
      navigate("/");
    } catch (err) {
      console.error("Registration error:", err);
      setErrors({ general: "Unable to connect to auth server" });
    }
  };

  // =========================
  // LOGIN
  // =========================

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrors({ general: data.message || "Login failed" });
        return;
      }

      const profile = data.profile;
      profile.name = profile.full_name || profile.name || "";
      profile.isGuest = profile.role === 'guest' || profile.is_anonymous || profile.isGuest || false;

      localStorage.setItem("amrasetu_token", data.session.access_token);
      localStorage.setItem("amrasetu_user", JSON.stringify(profile));

      setLoggedInUser(profile);
      navigate("/");
    } catch (err) {
      console.error("Login error:", err);
      setErrors({ general: "Unable to connect to auth server" });
    }
  };

  // =========================
  // GUEST LOGIN
  // =========================

  const handleGuestLogin = async () => {
    setErrors({});
    try {
      const response = await fetch(`${API_URL}/auth/anonymous`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();
      if (response.ok) {
        const profile = data.profile;
        profile.name = profile.full_name || profile.name || "";
        profile.isGuest = profile.role === 'guest' || profile.is_anonymous || profile.isGuest || true;

        localStorage.setItem("amrasetu_token", data.session.access_token);
        localStorage.setItem("amrasetu_user", JSON.stringify(profile));
        setLoggedInUser(profile);
        navigate("/");
      } else {
        setErrors({ general: data.message || "Guest login failed" });
      }
    } catch (err) {
      console.error("Guest login failed:", err);
      setErrors({ general: "Unable to connect to auth server for guest login" });
    }
  };

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = async () => {
    const token = localStorage.getItem("amrasetu_token");
    try {
      await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (err) {
      console.error("Logout request error:", err);
    }
    localStorage.removeItem("amrasetu_user");
    localStorage.removeItem("amrasetu_token");
    setLoggedInUser(null);
    navigate("/");
  };

  // =========================
  // CHATBOT
  // =========================

  const submitChatQuery = async (text, currentHistory = chatMessages, language = selectedLanguage) => {
    if (!text.trim()) return;

    const userText = text.trim();
    setIsTyping(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userText,
          language: language,
          history: currentHistory,
          lat: userCoords?.lat || 20.9374,
          lng: userCoords?.lng || 77.7796,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned status: ${response.status}`);
      }

      const data = await response.json();
      const replyText = data.reply || "No response generated by the assistant.";

      setChatMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          sender: "ai",
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch (error) {
      console.warn("Failed to fetch response from backend chatbot API, using local fallback:", error.message);
      
      // Fallback response simulation inside client when server or model is offline
      setTimeout(() => {
        let replyText = "I apologize, but I am currently offline from the backend. Here is what I can recommend: ";
        const lower = userText.toLowerCase();
        if (lower.includes("hospital") || lower.includes("doctor") || lower.includes("clinic")) {
          replyText += "You can visit Irwin District General Hospital on Morshi Road (24h) or PDMC Super Specialty Hospital near Shivaji Nagar.";
        } else if (lower.includes("scheme") || lower.includes("yojana")) {
          replyText += "Meritorious students can check out the Post-Matric Scholarship Scheme. Small landholding farmers can apply for the PM-KISAN Samman Nidhi scheme.";
        } else if (lower.includes("food") || lower.includes("restaurant") || lower.includes("cafe")) {
          replyText += "Try the traditional Varhadi style thali at Mehfil on Camp Road, or the spicy Saoji non-veg curries near Rajapeth Square.";
        } else {
          replyText += "I am ready to help search local government offices, active schemes, and nearby emergency services once connection is re-established.";
        }

        setChatMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            sender: "ai",
            text: replyText,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ]);
      }, 800);
    } finally {
      setIsTyping(false);
    }
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput.trim();
    const newMsg = {
      id: chatMessages.length + 1,
      sender: "user",
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const updatedHistory = [...chatMessages, newMsg];
    setChatMessages(updatedHistory);
    setChatInput("");
    submitChatQuery(userText, updatedHistory);
  };

  const handleQuickChatQuery = (queryText) => {
    const newMsg = {
      id: chatMessages.length + 1,
      sender: "user",
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    const updatedHistory = [...chatMessages, newMsg];
    setChatMessages(updatedHistory);
    submitChatQuery(queryText, updatedHistory);
  };

  const showNavbar = true;
  const showFooter = location.pathname !== "/chatbot";

  // =========================
  // UI
  // =========================

  return (
    <div
      className={`min-h-screen flex flex-col ${
        theme === "dark"
          ? "dark bg-neutral-950 text-white"
          : "bg-gray-50 text-gray-900"
      }`}
    >

      {showNavbar && (

        <Navbar
          loggedInUser={
            loggedInUser
          }
          handleLogout={
            handleLogout
          }
          savedSchemeIds={
            savedSchemeIds
          }
          mobileMenuOpen={
            mobileMenuOpen
          }
          setMobileMenuOpen={
            setMobileMenuOpen
          }
          setSelectedCategory={
            setSelectedCategory
          }
          setSearchQuery={
            setSearchQuery
          }
        />

      )}

      <main className="flex-grow">

        <Routes>

          <Route
            path="/"
            element={
              <Home
                loggedInUser={
                  loggedInUser
                }
                searchQuery={
                  searchQuery
                }
                setSearchQuery={
                  setSearchQuery
                }
                selectedCategory={
                  selectedCategory
                }
                setSelectedCategory={
                  setSelectedCategory
                }
                triggerLoginPrompt={
                  triggerLoginPrompt
                }
              />
            }
          />

          <Route
            path="/login"
            element={
              <Login
                loginEmail={
                  loginEmail
                }
                setLoginEmail={
                  setLoginEmail
                }
                loginPassword={
                  loginPassword
                }
                setLoginPassword={
                  setLoginPassword
                }
                handleLoginSubmit={
                  handleLoginSubmit
                }
                errors={errors}
                onGuestLogin={handleGuestLogin}
              />
            }
          />

          <Route
            path="/register"
            element={
              <Register
                registerForm={
                  registerForm
                }
                handleRegisterChange={
                  handleRegisterChange
                }
                handleRegisterSubmit={
                  handleRegisterSubmit
                }
                errors={errors}
                occupationCategories={
                  occupationCategories
                }
                indianStates={
                  indianStates
                }
              />
            }
          />

          <Route
            path="/dashboard"
            element={
              <Dashboard
                loggedInUser={
                  loggedInUser
                }
                savedSchemeIds={
                  savedSchemeIds
                }
              />
            }
          />

          <Route
            path="/saved"
            element={
              <SavedPage
                loggedInUser={loggedInUser}
                savedSchemesList={
                  savedSchemesList
                }
              />
            }
          />

          <Route
            path="/schemes"
            element={
              <SchemesPage
                filteredSchemes={
                  filteredSchemes
                }
                savedSchemeIds={
                  savedSchemeIds
                }
                onToggleSave={
                  toggleBookmark
                }
                onCheckDetail={
                  setActiveSchemeDetail
                }
                searchQuery={
                  searchQuery
                }
                setSearchQuery={
                  setSearchQuery
                }
                selectedCategory={
                  selectedCategory
                }
                setSelectedCategory={
                  setSelectedCategory
                }
                categories={
                  categories
                }
              />
            }
          />

          <Route
            path="/offices"
            element={
              <OfficesPage />
            }
          />

          <Route
            path="/map"
            element={
              <MapPage />
            }
          />

          <Route
            path="/chatbot"
            element={
              <ChatbotSection
                chatMessages={
                  chatMessages
                }
                chatInput={
                  chatInput
                }
                setChatInput={
                  setChatInput
                }
                isTyping={
                  isTyping
                }
                handleChatSubmit={
                  handleChatSubmit
                }
                handleQuickChatQuery={
                  handleQuickChatQuery
                }
                selectedLanguage={
                  selectedLanguage
                }
                setSelectedLanguage={
                  setSelectedLanguage
                }
              />
            }
          />

          <Route
            path="/profile"
            element={
              <Profile
                loggedInUser={loggedInUser}
                setLoggedInUser={setLoggedInUser}
                handleLogout={handleLogout}
                savedSchemeIds={savedSchemeIds}
                selectedLanguage={selectedLanguage}
                setSelectedLanguage={setSelectedLanguage}
              />
            }
          />

          {/* CONNECT BUSINESS STEP BY STEP FORM */}
          <Route
            path="/profile/connect"
            element={
              <ConnectBusiness
                loggedInUser={loggedInUser}
                setLoggedInUser={setLoggedInUser}
              />
            }
          />

          {/* BUSINESS TRACKING PAGE */}
          <Route
            path="/profile/business"
            element={
              <BusinessTracking
                loggedInUser={loggedInUser}
                setLoggedInUser={setLoggedInUser}
              />
            }
          />

        </Routes>

      </main>

      <SchemeDetailModal
        activeSchemeDetail={
          activeSchemeDetail
        }
        setActiveSchemeDetail={
          setActiveSchemeDetail
        }
      />

      {showFooter && (
        <Footer />
      )}

      {loginPrompt.isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/65 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl p-6 space-y-6">
            <div className="text-center space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 dark:bg-neutral-850">
                <svg className="h-8 w-8 text-orange-600 dark:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v3m0-3h3m-3 0H9m12-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-gray-900 dark:text-white">Sign In Required</h3>
              <p className="text-sm text-gray-500 dark:text-neutral-400">
                {loginPrompt.message || "This feature requires a verified citizen account. Would you like to log in now?"}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  setLoginPrompt({ isOpen: false, message: "" });
                  navigate("/login");
                }}
                className="flex-1 rounded-xl bg-orange-600 py-3 text-center font-extrabold text-white shadow-md transition hover:bg-orange-700 cursor-pointer border-0"
              >
                Go to Login
              </button>
              <button
                onClick={() => setLoginPrompt({ isOpen: false, message: "" })}
                className="flex-1 rounded-xl bg-gray-100 py-3 text-center font-bold text-gray-700 transition hover:bg-gray-200 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-750 cursor-pointer border-0"
              >
                Browse as Guest
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
