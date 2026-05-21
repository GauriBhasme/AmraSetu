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

// Context
import { useApp } from "./context/AppContext";

// Services (static data)
import {
  indianStates,
  occupationCategories,
  categories,
  initialSchemes,
} from "./services/schemeService";

function App() {
  const { theme } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  // Navigation View: "guest" | "login" | "register" | "dashboard"
  const [currentView, setCurrentView] = useState("guest");

  // Authentication State
  const [loggedInUser, setLoggedInUser] = useState(null);

  // Bookmarked / Saved schemes list (stores scheme IDs)
  const [savedSchemeIds, setSavedSchemeIds] = useState([]);

  // Mobile menu toggle
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Selected scheme for full details Modal
  const [activeSchemeDetail, setActiveSchemeDetail] = useState(null);

  // AI Chatbot messages and states
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: "Namaste! I am AmraSathi, your digital scheme assistant. Tell me a bit about yourself (e.g., 'I am a college student' or 'I am a farmer') and I'll recommend the best schemes for you!",
      timestamp: "Just now",
    },
  ]);

  // Form inputs for Login
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Form inputs for Registration
  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    mobile: "",
    state: "",
    age: "",
    category: "Student", // Default
  });

  // Validation Error States
  const [errors, setErrors] = useState({});

  // schemes list state managed locally (initialized from service data)
  const [schemes] = useState(initialSchemes);

  // Load existing session on component mount
  useEffect(() => {
    const savedUser = localStorage.getItem("amrasetu_user");
    const savedBookmarks = localStorage.getItem("amrasetu_bookmarks");

    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setLoggedInUser(parsedUser);
      setCurrentView("dashboard");
    }

    if (savedBookmarks) {
      setSavedSchemeIds(JSON.parse(savedBookmarks));
    }
  }, []);

  // Save Bookmarks to localStorage when modified
  const toggleBookmark = (schemeId) => {
    if (loggedInUser && loggedInUser.isGuest) {
      alert("Bookmarks are only available for registered citizen profiles. Please register or login to save schemes!");
      navigate("/login");
      return;
    }
    let updated;
    if (savedSchemeIds.includes(schemeId)) {
      updated = savedSchemeIds.filter((id) => id !== schemeId);
    } else {
      updated = [...savedSchemeIds, schemeId];
    }
    setSavedSchemeIds(updated);
    localStorage.setItem("amrasetu_bookmarks", JSON.stringify(updated));
  };

  // Filtered Schemes list
  const filteredSchemes = useMemo(() => {
    return schemes.filter((scheme) => {
      const matchesSearch =
        scheme.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scheme.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scheme.ministry.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory === "All" || scheme.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [schemes, searchQuery, selectedCategory]);

  // Recommended Schemes list based on user category
  const recommendedSchemes = useMemo(() => {
    if (!loggedInUser) return [];

    // Map full occupational category labels to the scheme category tags
    const matchedCategory = occupationCategories.find(
      (o) => o.value === loggedInUser.category
    );

    if (!matchedCategory) return [];

    return schemes.filter((s) => s.category === matchedCategory.schemeCategory);
  }, [schemes, loggedInUser]);

  // Saved Schemes detailed list
  const savedSchemesList = useMemo(() => {
    return schemes.filter((s) => savedSchemeIds.includes(s.id));
  }, [schemes, savedSchemeIds]);

  // Password Strength Estimator
  const getPasswordStrength = (pass) => {
    if (!pass) return "";
    if (pass.length < 6) return "Weak";

    let hasNumbers = /\D*/.test(pass);
    let hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pass);

    if (pass.length >= 8 && hasNumbers && hasSpecial) return "Strong";
    return "Medium";
  };

  // Real-time register input change
  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterForm((prev) => ({ ...prev, [name]: value }));
    // Clear errors for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validate and submit registration
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!registerForm.name.trim()) newErrors.name = "Full Name is required";

    // Email Check
    if (!registerForm.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(registerForm.email)) {
      newErrors.email = "Invalid Email address";
    }

    // Password Check
    if (!registerForm.password) {
      newErrors.password = "Password is required";
    } else if (registerForm.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    // Confirm Password
    if (registerForm.password !== registerForm.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Mobile Check
    if (!registerForm.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^[6-9]\d{9}$/.test(registerForm.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit Indian mobile number";
    }

    // State, Age, Category Check
    if (!registerForm.state) newErrors.state = "Please select your state";
    if (!registerForm.age.trim()) {
      newErrors.age = "Age is required";
    } else if (
      isNaN(registerForm.age) ||
      Number(registerForm.age) <= 0 ||
      Number(registerForm.age) > 120
    ) {
      newErrors.age = "Enter a valid age";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Create session
    const mockUser = {
      name: registerForm.name,
      email: registerForm.email,
      category: registerForm.category,
      mobile: registerForm.mobile,
      state: registerForm.state,
      age: registerForm.age,
    };

    localStorage.setItem("amrasetu_user", JSON.stringify(mockUser));
    setLoggedInUser(mockUser);
    setErrors({});

    // Reset form
    setRegisterForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      mobile: "",
      state: "",
      age: "",
      category: "Student",
    });

    setCurrentView("dashboard");
    navigate("/dashboard");
  };

  // Validate and submit Login
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!loginEmail.trim()) {
      newErrors.loginEmail = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(loginEmail)) {
      newErrors.loginEmail = "Invalid Email address";
    }

    if (!loginPassword) {
      newErrors.loginPassword = "Password is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Standard dummy logic
    let userCategory = "Student";
    let userName = loginEmail.split("@")[0];
    // Capitalize first letter
    userName = userName.charAt(0).toUpperCase() + userName.slice(1);

    // Let them set category dynamically for dummy credentials
    if (loginEmail.includes("farmer")) userCategory = "Farmer";
    else if (loginEmail.includes("women") || loginEmail.includes("woman")) userCategory = "Woman Entrepreneur";
    else if (loginEmail.includes("senior") || loginEmail.includes("elder")) userCategory = "Senior Citizen";
    else if (loginEmail.includes("unemployed") || loginEmail.includes("job")) userCategory = "Unemployed";
    else if (loginEmail.includes("startup") || loginEmail.includes("founder")) userCategory = "Startup Founder";
    else if (loginEmail.includes("disability") || loginEmail.includes("divyang")) userCategory = "Person with Disability";

    const mockUser = {
      name: userName,
      email: loginEmail,
      category: userCategory,
      mobile: "9876543210",
      state: "Maharashtra",
      age: "24",
    };

    localStorage.setItem("amrasetu_user", JSON.stringify(mockUser));
    setLoggedInUser(mockUser);
    setErrors({});

    setLoginEmail("");
    setLoginPassword("");
    setCurrentView("dashboard");
    navigate("/dashboard");
  };

  // Perform Logout
  const handleLogout = () => {
    localStorage.removeItem("amrasetu_user");
    setLoggedInUser(null);
    setCurrentView("guest");
    navigate("/");
  };

  // Perform Guest Login
  const handleGuestLogin = () => {
    const guestUser = {
      name: "Guest Citizen",
      email: "guest@amrasetu.gov.in",
      category: "Guest Profile",
      isGuest: true,
      mobile: "N/A",
      state: "N/A",
      age: "N/A",
    };
    localStorage.setItem("amrasetu_user", JSON.stringify(guestUser));
    setLoggedInUser(guestUser);
    setErrors({});
    setCurrentView("guest");
    navigate("/");
  };

  const submitChatQuery = async (text, language = selectedLanguage) => {
    if (!text.trim()) return;

    const userText = text.trim();
    const newMsg = {
      id: chatMessages.length + 1,
      sender: "user",
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setChatMessages((prev) => [...prev, newMsg]);
    setIsTyping(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const response = await fetch(`${apiUrl}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userText,
          language: language,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned status code: ${response.status}`);
      }

      const data = await response.json();
      const replyText = data.reply;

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
      console.error("Failed to fetch response from backend chat API:", error);

      // Local fallback simulation if API/server is offline
      setTimeout(() => {
        let replyText = "";
        const lower = userText.toLowerCase();

        if (language === "Hindi") {
          replyText = "मुझे समझ में आया। मुझे हमारे सरकारी योजना डेटाबेस को खोजने में आपकी मदद करने दें। क्या आप अपना राज्य या रुचि का विशिष्ट क्षेत्र प्रदान कर सकते हैं?";

          if (
            lower.includes("student") ||
            lower.includes("scholarship") ||
            lower.includes("college") ||
            lower.includes("study") ||
            lower.includes("छात्र") ||
            lower.includes("पढ़ाई")
          ) {
            replyText =
              "बढ़िया! पढ़ाई में आपकी रुचि के आधार पर, हम 'Post-Matric Scholarship Scheme' (उत्तर-मैट्रिक छात्रवृत्ति) या 'PM Swavalamban Skill Certification' की अत्यधिक अनुशंसा करते हैं। क्या आप पात्रता विवरण देखना चाहेंगे?";
          } else if (
            lower.includes("farmer") ||
            lower.includes("farm") ||
            lower.includes("kisan") ||
            lower.includes("agriculture") ||
            lower.includes("किसान") ||
            lower.includes("खेती")
          ) {
            replyText =
              "नमस्ते किसान मित्र! 🌾 'PM-KISAN Samman Nidhi' आपके लिए ही बनाई गई है, जो सीधे ₹6,000 की वार्षिक वित्तीय सहायता प्रदान करती है। सुनिश्चित करें कि आपके पास भूमि रिकॉर्ड और आधार लिंक हैं!";
          } else if (
            lower.includes("business") ||
            lower.includes("loan") ||
            lower.includes("finance") ||
            lower.includes("money") ||
            lower.includes("entrepreneur") ||
            lower.includes("व्यापार") ||
            lower.includes("ऋण")
          ) {
            replyText =
              "उत्कृष्ट! भारतीय स्टार्टअप और उद्यमियों को बढ़ावा देने के लिए, हम 'Stand-Up India Loan Scheme' प्रदान करते हैं जो ₹1 करोड़ तक का असुरक्षित बैंक क्रेडिट प्रदान करती है। हमारे पास महिला उद्यमियों के लिए भी विशेष योजनाएं हैं!";
          } else if (
            lower.includes("house") ||
            lower.includes("flat") ||
            lower.includes("housing") ||
            lower.includes("pmay") ||
            lower.includes("rent") ||
            lower.includes("घर") ||
            lower.includes("आवास")
          ) {
            replyText =
              "आवास योजना के तहत, सरकार यह सुनिश्चित करने के लिए ब्याज सब्सिडी प्रदान करती है कि हर परिवार को एक पक्का घर मिले।";
          } else if (
            lower.includes("health") ||
            lower.includes("hospital") ||
            lower.includes("medical") ||
            lower.includes("ayushman") ||
            lower.includes("doctor") ||
            lower.includes("स्वास्थ्य") ||
            lower.includes("अस्पताल")
          ) {
            replyText =
              "स्वास्थ्य देखभाल के लिए, आयुष्मान भारत स्वास्थ्य बीमा प्रति परिवार ₹5 लाख तक का कैशलेस इलाज प्रदान करता है।";
          }
        } else if (language === "Marathi") {
          replyText = "मला समजले. आमच्या सरकारी योजना डेटाबेसमध्ये शोधण्यात मला तुमची मदत करू द्या. तुम्ही तुमचे राज्य किंवा विशिष्ट आवडीचे क्षेत्र सांगू शकता का?";

          if (
            lower.includes("student") ||
            lower.includes("scholarship") ||
            lower.includes("college") ||
            lower.includes("study") ||
            lower.includes("विद्यार्थी") ||
            lower.includes("शिक्षण")
          ) {
            replyText =
              "उत्कृष्ट! आपल्या शिक्षणाच्या आवडीनुसार, आम्ही 'Post-Matric Scholarship Scheme' किंवा 'PM Swavalamban Skill Certification' ची शिफारस करतो. आपल्याला पात्रता निकष पाहायचे आहेत का?";
          } else if (
            lower.includes("farmer") ||
            lower.includes("farm") ||
            lower.includes("kisan") ||
            lower.includes("agriculture") ||
            lower.includes("शेतकरी") ||
            lower.includes("शेती")
          ) {
            replyText =
              "नमस्कार शेतकरी मित्र! 🌾 'PM-KISAN Samman Nidhi' तुमच्यासाठीच आहे, ज्यामध्ये प्रतिवर्ष ₹6,000 थेट मदत दिली जाते. तुमचे जमीन रेकॉर्ड आणि आधार लिंक असल्याची खात्री करा!";
          } else if (
            lower.includes("business") ||
            lower.includes("loan") ||
            lower.includes("finance") ||
            lower.includes("money") ||
            lower.includes("entrepreneur") ||
            lower.includes("व्यवसाय") ||
            lower.includes("कर्ज")
          ) {
            replyText =
              "उत्कृष्ट! भारतीय स्टार्टअप आणि उद्योजकांना चालना देण्यासाठी, आम्ही 'Stand-Up India Loan Scheme' अंतर्गत ₹1 कोटी पर्यंत कर्ज पुरवतो. आमच्याकडे महिला उद्योजकांसाठी विशेष योजना आहेत!";
          } else if (
            lower.includes("house") ||
            lower.includes("flat") ||
            lower.includes("housing") ||
            lower.includes("pmay") ||
            lower.includes("rent") ||
            lower.includes("घर") ||
            lower.includes("घरकुल")
          ) {
            replyText =
              "पंतप्रधान आवास योजनेअंतर्गत, प्रत्येकाला हक्काचे पक्के घर मिळावे यासाठी शासन गृहकर्ज व्याज सवलत प्रदान करते.";
          } else if (
            lower.includes("health") ||
            lower.includes("hospital") ||
            lower.includes("medical") ||
            lower.includes("ayushman") ||
            lower.includes("doctor") ||
            lower.includes("आरोग्य") ||
            lower.includes("दवाखाना")
          ) {
            replyText =
              "आरोग्यविषयक गरजांसाठी, आयुष्मान भारत विमा योजनेअंतर्गत कुटुंबाला प्रतिवर्ष ₹5 लाखांपर्यंतचे मोफत उपचार मिळतात.";
          }
        } else {
          // Default to English
          replyText =
            "I see. Let me help search our government schemes database. Could you provide your state or specific area of interest?";

          if (
            lower.includes("student") ||
            lower.includes("scholarship") ||
            lower.includes("college") ||
            lower.includes("study")
          ) {
            replyText =
              "Perfect! Based on your interest in studies, we highly recommend looking into the 'Post-Matric Scholarship Scheme' or the 'PM Swavalamban Skill Certification'. Would you like me to display eligibility steps?";
          } else if (
            lower.includes("farmer") ||
            lower.includes("farm") ||
            lower.includes("kisan") ||
            lower.includes("agriculture")
          ) {
            replyText =
              "Namaste, Farmer Friend! 🌾 The 'PM-KISAN Samman Nidhi' is designed exactly for you, offering ₹6,000 direct benefit support annually in direct transfers. Make sure you have land records and Aadhaar linked!";
          } else if (
            lower.includes("business") ||
            lower.includes("loan") ||
            lower.includes("finance") ||
            lower.includes("money") ||
            lower.includes("entrepreneur")
          ) {
            replyText =
              "Outstanding! To boost Indian startups and entrepreneurs, we offer the 'Stand-Up India Loan Scheme' providing unsecured bank credits up to ₹1 Crore. We also have specialized schemes for women entrepreneurs!";
          } else if (
            lower.includes("house") ||
            lower.includes("flat") ||
            lower.includes("housing") ||
            lower.includes("pmay") ||
            lower.includes("rent")
          ) {
            replyText =
              "Under the 'Pradhan Mantri Awas Yojana', the government provides excellent home loan interest subsidies to ensure everyone gets a safe, high-quality family pucca house.";
          } else if (
            lower.includes("health") ||
            lower.includes("hospital") ||
            lower.includes("medical") ||
            lower.includes("ayushman") ||
            lower.includes("doctor")
          ) {
            replyText =
              "For all healthcare needs, Ayushman Bharat health insurance provides up to ₹5 Lakh per family annually in absolute cashless hospitalization covers. You can get treated at any empaneled hospital without delay!";
          }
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
      }, 1000);
    } finally {
      setIsTyping(false);
    }
  };

  // Handle chatbot interactions
  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    submitChatQuery(chatInput);
    setChatInput("");
  };

  // Quick Chat Suggestion Trigger
  const handleQuickChatQuery = (queryText) => {
    submitChatQuery(queryText);
    setChatInput("");
    const scrollSection = document.getElementById("ai-assistant");
    if (scrollSection) {
      scrollSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Route-based Chat Trigger
  useEffect(() => {
    if (location.state && location.state.initialQuery) {
      const query = location.state.initialQuery;
      submitChatQuery(query);
      // Clean up state immediately so it doesn't run again on navigate/reload/back
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  const showNavAndFooter = location.pathname !== "/chatbot";

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${theme === "dark" ? "dark bg-neutral-950 text-neutral-100" : "bg-gray-50 text-gray-900"}`}>

      {showNavAndFooter && (
        <Navbar
          loggedInUser={loggedInUser}
          handleLogout={handleLogout}
          savedSchemeIds={savedSchemeIds}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          setSelectedCategory={setSelectedCategory}
          setSearchQuery={setSearchQuery}
        />
      )}

      <main className="flex-grow">

        <Routes>

          <Route
            path="/"
            element={
              <Home
                loggedInUser={loggedInUser}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                categories={categories}
                filteredSchemes={filteredSchemes}
                savedSchemeIds={savedSchemeIds}
                onToggleSave={toggleBookmark}
                onCheckDetail={setActiveSchemeDetail}
              />
            }
          />

          <Route
            path="/login"
            element={
              <Login
                loginEmail={loginEmail}
                setLoginEmail={setLoginEmail}
                loginPassword={loginPassword}
                setLoginPassword={setLoginPassword}
                handleLoginSubmit={handleLoginSubmit}
                errors={errors}
                onGuestLogin={handleGuestLogin}
              />
            }
          />

          <Route
            path="/register"
            element={
              <Register
                registerForm={registerForm}
                handleRegisterChange={handleRegisterChange}
                handleRegisterSubmit={handleRegisterSubmit}
                errors={errors}
                occupationCategories={occupationCategories}
                indianStates={indianStates}
                getPasswordStrength={getPasswordStrength}
              />
            }
          />

          <Route
            path="/dashboard"
            element={
              <Dashboard
                loggedInUser={loggedInUser}
                savedSchemeIds={savedSchemeIds}
                recommendedSchemes={recommendedSchemes}
                savedSchemesList={savedSchemesList}
                filteredSchemes={filteredSchemes}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                categories={categories}
                onToggleSave={toggleBookmark}
                onCheckDetail={setActiveSchemeDetail}
              />
            }
          />

          {/* SAVED SCHEMES ROUTE */}
          <Route
            path="/saved"
            element={
              <SavedPage
                savedSchemesList={savedSchemesList}
                onToggleSave={toggleBookmark}
                onCheckDetail={setActiveSchemeDetail}
              />
            }
          />

          {/* NEW PAGE */}
          <Route
            path="/schemes"
            element={
              <SchemesPage
                filteredSchemes={filteredSchemes}
                savedSchemeIds={savedSchemeIds}
                onToggleSave={toggleBookmark}
                onCheckDetail={setActiveSchemeDetail}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                categories={categories}
              />
            }
          />

          {/* CHATBOT PAGE */}
          <Route
            path="/chatbot"
            element={
              <ChatbotSection
                chatMessages={chatMessages}
                chatInput={chatInput}
                setChatInput={setChatInput}
                isTyping={isTyping}
                handleChatSubmit={handleChatSubmit}
                handleQuickChatQuery={handleQuickChatQuery}
                selectedLanguage={selectedLanguage}
                setSelectedLanguage={setSelectedLanguage}
              />
            }
          />

          {/* PROFILE PAGE */}
          <Route
            path="/profile"
            element={
              <Profile
                loggedInUser={loggedInUser}
                handleLogout={handleLogout}
                savedSchemeIds={savedSchemeIds}
                selectedLanguage={selectedLanguage}
                setSelectedLanguage={setSelectedLanguage}
              />
            }
          />

        </Routes>

      </main>

      <SchemeDetailModal
        activeSchemeDetail={activeSchemeDetail}
        setActiveSchemeDetail={setActiveSchemeDetail}
      />

      {showNavAndFooter && <Footer />}
    </div>
  );


  //   <div className="min-h-screen bg-gray-50 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
  //     {/* Sleek Top Accent Banner */}
  //     <div className="h-1.5 w-full bg-gradient-to-r from-orange-600 via-white to-emerald-600"></div>

  //     {/* NAVBAR */}
  //     <Navbar
  //       currentView={currentView}
  //       setCurrentView={setCurrentView}
  //       loggedInUser={loggedInUser}
  //       handleLogout={handleLogout}
  //       savedSchemeIds={savedSchemeIds}
  //       mobileMenuOpen={mobileMenuOpen}
  //       setMobileMenuOpen={setMobileMenuOpen}
  //       setSelectedCategory={setSelectedCategory}
  //       setSearchQuery={setSearchQuery}
  //     />

  //     {/* MAIN ROUTER ENGINE */}
  //     <main className="flex-grow">
  //       {currentView === "guest" && (
  //         <Home
  //           searchQuery={searchQuery}
  //           setSearchQuery={setSearchQuery}
  //           selectedCategory={selectedCategory}
  //           setSelectedCategory={setSelectedCategory}
  //           categories={categories}
  //           filteredSchemes={filteredSchemes}
  //           savedSchemeIds={savedSchemeIds}
  //           onToggleSave={toggleBookmark}
  //           onCheckDetail={setActiveSchemeDetail}
  //         />
  //       )}

  //       {currentView === "login" && (
  //         <Login
  //           loginEmail={loginEmail}
  //           setLoginEmail={setLoginEmail}
  //           loginPassword={loginPassword}
  //           setLoginPassword={setLoginPassword}
  //           handleLoginSubmit={handleLoginSubmit}
  //           errors={errors}
  //           setCurrentView={setCurrentView}
  //         />
  //       )}

  //       {currentView === "register" && (
  //         <Register
  //           registerForm={registerForm}
  //           handleRegisterChange={handleRegisterChange}
  //           handleRegisterSubmit={handleRegisterSubmit}
  //           errors={errors}
  //           setCurrentView={setCurrentView}
  //           occupationCategories={occupationCategories}
  //           indianStates={indianStates}
  //           getPasswordStrength={getPasswordStrength}
  //         />
  //       )}

  //       {currentView === "dashboard" && loggedInUser && (
  //         <Dashboard
  //           loggedInUser={loggedInUser}
  //           savedSchemeIds={savedSchemeIds}
  //           recommendedSchemes={recommendedSchemes}
  //           savedSchemesList={savedSchemesList}
  //           filteredSchemes={filteredSchemes}
  //           searchQuery={searchQuery}
  //           setSearchQuery={setSearchQuery}
  //           selectedCategory={selectedCategory}
  //           setSelectedCategory={setSelectedCategory}
  //           categories={categories}
  //           onToggleSave={toggleBookmark}
  //           onCheckDetail={setActiveSchemeDetail}
  //         />
  //       )}

  //       {/* AI Assistant Section */}
  //       <ChatbotSection
  //         chatMessages={chatMessages}
  //         chatInput={chatInput}
  //         setChatInput={setChatInput}
  //         isTyping={isTyping}
  //         handleChatSubmit={handleChatSubmit}
  //         handleQuickChatQuery={handleQuickChatQuery}
  //       />
  //     </main>

  //     {/* Government Scheme Detail Modal */}
  //     <SchemeDetailModal
  //       activeSchemeDetail={activeSchemeDetail}
  //       setActiveSchemeDetail={setActiveSchemeDetail}
  //     />

  //     {/* Footer */}
  //     <Footer />
  //   </div>
  // );
}

export default App;
