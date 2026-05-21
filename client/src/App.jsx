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

      setLoggedInUser(
        parsedUser
      );
    }

    if (savedBookmarks) {

      setSavedSchemeIds(
        JSON.parse(savedBookmarks)
      );
    }

  }, []);

  // =========================
  // BOOKMARK
  // =========================

  const toggleBookmark = (
    schemeId
  ) => {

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

    localStorage.setItem(
      "amrasetu_bookmarks",
      JSON.stringify(updated)
    );
  };

  // =========================
  // FILTERED SCHEMES
  // =========================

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

      localStorage.setItem("amrasetu_token", data.session.access_token);
      localStorage.setItem("amrasetu_user", JSON.stringify(data.profile));

      setLoggedInUser(data.profile);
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

      localStorage.setItem("amrasetu_token", data.session.access_token);
      localStorage.setItem("amrasetu_user", JSON.stringify(data.profile));

      setLoggedInUser(data.profile);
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
    try {
      const response = await fetch(`${API_URL}/auth/anonymous`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem("amrasetu_token", data.session.access_token);
        localStorage.setItem("amrasetu_user", JSON.stringify(data.profile));
        setLoggedInUser(data.profile);
        navigate("/");
      }
    } catch (err) {
      console.error("Guest login failed:", err);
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

  const handleChatSubmit = (
    e
  ) => {

    e.preventDefault();

    if (!chatInput.trim())
      return;

    const newMsg = {
      id:
        chatMessages.length +
        1,
      sender: "user",
      text: chatInput,
      timestamp: "Now",
    };

    setChatMessages(
      (prev) => [
        ...prev,
        newMsg,
      ]
    );

    setChatInput("");
  };

  const handleQuickChatQuery = (
    queryText
  ) => {

    setChatInput(
      queryText
    );
  };

  const showNavAndFooter =
    location.pathname !==
    "/chatbot";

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

      {showNavAndFooter && (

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

      {showNavAndFooter && (
        <Footer />
      )}

    </div>
  );
}

export default App;
