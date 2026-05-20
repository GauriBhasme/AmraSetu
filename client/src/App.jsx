import React, { useState, useMemo, useEffect } from "react";

function App() {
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
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: "Namaste! 🙏 I am AmraSathi, your digital scheme assistant. Tell me a bit about yourself (e.g., 'I am a college student' or 'I am a farmer') and I'll recommend the best schemes for you!",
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

  // List of Indian States for dropdown
  const indianStates = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
    "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
    "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
    "Delhi", "Jammu & Kashmir", "Ladakh", "Puducherry"
  ];

  // Occupation Categories matching scheme databases
  const occupationCategories = [
    { value: "Student", label: "Student", schemeCategory: "Students" },
    { value: "Farmer", label: "Farmer", schemeCategory: "Farmers" },
    { value: "Woman Entrepreneur", label: "Woman Entrepreneur", schemeCategory: "Women" },
    { value: "Senior Citizen", label: "Senior Citizen", schemeCategory: "Senior Citizens" },
    { value: "Unemployed", label: "Unemployed Youth", schemeCategory: "Unemployed" },
    { value: "Startup Founder", label: "Startup Founder", schemeCategory: "Startups" },
    { value: "Person with Disability", label: "Person with Disability (Divyangjan)", schemeCategory: "Disability" }
  ];

  // Comprehensive, realistic government schemes
  const [schemes] = useState([
    {
      id: 1,
      title: "Post-Matric Scholarship Scheme",
      category: "Students",
      ministry: "Ministry of Social Justice & Empowerment",
      benefit: "100% Tuition Fee & Maintenance Allowance",
      description: "Financial assistance for meritorious students belonging to minority, backward, or low-income families to pursue post-matric or post-secondary courses.",
      eligibility: "Students in registered colleges with annual family income less than ₹2.5 Lakhs.",
      documents: ["Income Certificate", "Caste Certificate", "Aadhaar Card", "Last Marksheet"],
      icon: (
        <svg className="w-8 h-8 text-orange-600 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm0 0V20.05" />
        </svg>
      ),
      badgeColor: "bg-blue-50 text-blue-700 border-blue-100",
    },
    {
      id: 2,
      title: "PM-KISAN Samman Nidhi",
      category: "Farmers",
      ministry: "Ministry of Agriculture & Farmers Welfare",
      benefit: "₹6,000 Direct Cash Benefit Annually",
      description: "An initiative by the government providing land-holding farmer families income support in three equal quarterly installments of ₹2,000.",
      eligibility: "Small and marginal landholder farmer families with cultivable land holdings.",
      documents: ["Land Revenue Documents", "Aadhaar Card", "Bank Account Passbook"],
      icon: (
        <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-100",
    },
    {
      id: 3,
      title: "Mahila Co-operative Startup Fund",
      category: "Women",
      ministry: "Ministry of Women & Child Development",
      benefit: "Low-interest loans up to ₹25 Lakhs & 50% subsidy",
      description: "Financial assistance and credit lines to support women entrepreneurs to set up co-operative stores, cloud kitchens, retail businesses, and small industries.",
      eligibility: "Women aged 18-55, running or starting a venture with minimum 51% female ownership.",
      documents: ["Business Plan Proof", "Identity Proof", "Address Proof", "Bank Statements"],
      icon: (
        <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      badgeColor: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-100",
    },
    {
      id: 4,
      title: "Pradhan Mantri Vaya Vandana Yojana (PMVVY)",
      category: "Senior Citizens",
      ministry: "Ministry of Finance / LIC",
      benefit: "Guaranteed 7.4% Return & Guaranteed Pension",
      description: "A secure retirement pension scheme designed to provide social security and protect elderly citizens against a future fall in interest yields.",
      eligibility: "Indian Citizens aged 60 years or above.",
      documents: ["Age Proof Certificate", "Aadhaar Card", "Bank Account Details", "PAN Card"],
      icon: (
        <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      badgeColor: "bg-amber-50 text-amber-700 border-amber-100",
    },
    {
      id: 5,
      title: "PM Swavalamban Skill Certification",
      category: "Unemployed",
      ministry: "Ministry of Skill Development & Entrepreneurship",
      benefit: "100% Free Training & ₹1,500/month Allowance",
      description: "Empowers youth to take up industry-relevant vocational training in artificial intelligence, robotics, digital marketing, and advanced technologies.",
      eligibility: "Unemployed youth or school/college dropouts aged 15-45.",
      documents: ["Aadhaar Card", "Education Marksheet", "Unemployed Declaration"],
      icon: (
        <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      badgeColor: "bg-rose-50 text-rose-700 border-rose-100",
    },
    {
      id: 6,
      title: "Stand-Up India Loan Scheme",
      category: "Startups",
      ministry: "Ministry of Finance",
      benefit: "₹10 Lakh to ₹1 Crore Business Loan Assistance",
      description: "A financial scheme fostering entrepreneurship among greenfield startups, providing easy bank credits to set up manufacturing, services, or trading enterprises.",
      eligibility: "Greenfield startups, with at least one SC/ST or woman entrepreneur holding 51%+ share.",
      documents: ["Detailed Project Report (DPR)", "Caste Certificate", "Company Pan Card", "Aadhaar Card"],
      icon: (
        <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-100",
    },
    {
      id: 7,
      title: "ADIP Scheme Assistance",
      category: "Disability",
      ministry: "Ministry of Social Justice & Empowerment",
      benefit: "Free Modern Aids, Wheelchairs & Assistive Tech",
      description: "Assists needy persons with disabilities in procuring durable, sophisticated, and standard aids and appliances that can promote their rehabilitation.",
      eligibility: "Indian citizens with 40% or more certified disability and monthly income under ₹30,000.",
      documents: ["Disability Certificate (UDID)", "Income Certificate", "Aadhaar Card", "Address Proof"],
      icon: (
        <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      ),
      badgeColor: "bg-sky-50 text-sky-700 border-sky-100",
    }
  ]);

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
    let updated;
    if (savedSchemeIds.includes(schemeId)) {
      updated = savedSchemeIds.filter(id => id !== schemeId);
    } else {
      updated = [...savedSchemeIds, schemeId];
    }
    setSavedSchemeIds(updated);
    localStorage.setItem("amrasetu_bookmarks", JSON.stringify(updated));
  };

  // Categories list
  const categories = ["All", "Students", "Farmers", "Women", "Senior Citizens", "Unemployed", "Startups", "Disability"];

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
    } else if (isNaN(registerForm.age) || Number(registerForm.age) <= 0 || Number(registerForm.age) > 120) {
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
  };

  // Perform Logout
  const handleLogout = () => {
    localStorage.removeItem("amrasetu_user");
    setLoggedInUser(null);
    setCurrentView("guest");
  };

  // Handle chatbot interactions
  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput.trim();
    const newMsg = {
      id: chatMessages.length + 1,
      sender: "user",
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, newMsg]);
    setChatInput("");
    setIsTyping(true);

    // AI logic response simulation
    setTimeout(() => {
      let replyText = "I see. Let me help search our government schemes database. Could you provide your state or specific area of interest?";
      const lower = userText.toLowerCase();

      if (lower.includes("student") || lower.includes("scholarship") || lower.includes("college") || lower.includes("study")) {
        replyText = "Perfect! Based on your interest in studies, we highly recommend looking into the 'Post-Matric Scholarship Scheme' or the 'PM Swavalamban Skill Certification'. Would you like me to display eligibility steps?";
      } else if (lower.includes("farmer") || lower.includes("farm") || lower.includes("kisan") || lower.includes("agriculture")) {
        replyText = "Namaste, Farmer Friend! 🌾 The 'PM-KISAN Samman Nidhi' is designed exactly for you, offering ₹6,000 direct benefit support annually in direct transfers. Make sure you have land records and Aadhaar linked!";
      } else if (lower.includes("business") || lower.includes("loan") || lower.includes("finance") || lower.includes("money") || lower.includes("entrepreneur")) {
        replyText = "Outstanding! To boost Indian startups and entrepreneurs, we offer the 'Stand-Up India Loan Scheme' providing unsecured bank credits up to ₹1 Crore. We also have specialized schemes for women entrepreneurs!";
      } else if (lower.includes("house") || lower.includes("flat") || lower.includes("housing") || lower.includes("pmay") || lower.includes("rent")) {
        replyText = "Under the 'Pradhan Mantri Awas Yojana', the government provides excellent home loan interest subsidies to ensure everyone gets a safe, high-quality family pucca house.";
      } else if (lower.includes("health") || lower.includes("hospital") || lower.includes("medical") || lower.includes("ayushman") || lower.includes("doctor")) {
        replyText = "For all healthcare needs, Ayushman Bharat health insurance provides up to ₹5 Lakh per family annually in absolute cashless hospitalization covers. You can get treated at any empaneled hospital without delay!";
      }

      setChatMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          sender: "ai",
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 1000);
  };

  // Quick Chat Suggestion Trigger
  const handleQuickChatQuery = (queryText) => {
    setChatInput(queryText);
    const scrollSection = document.getElementById("ai-assistant");
    if (scrollSection) {
      scrollSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      {/* Sleek Top Accent Banner */}
      <div className="h-1.5 w-full bg-gradient-to-r from-orange-600 via-white to-emerald-600"></div>

      {/* ---------- NAVBAR (Unified and Adaptive) ---------- */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md z-40 border-b border-orange-100 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo/Brand */}
            <div
              onClick={() => setCurrentView(loggedInUser ? "dashboard" : "guest")}
              className="flex items-center space-x-3 cursor-pointer group"
            >
              <div className="bg-orange-600 text-white p-2 rounded-xl shadow-md group-hover:scale-105 transition-transform duration-200">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tight text-gray-900 leading-none">
                  Amra<span className="text-orange-600">Setu</span>
                </span>
                <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest mt-1">
                  National Welfare Bridge
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8">
              {currentView === "guest" ? (
                <>
                  <a href="#hero" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">Home</a>
                  <a href="#schemes" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">Browse Schemes</a>
                  <a href="#ai-assistant" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">AmraSathi AI</a>
                  <a href="#stats" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">Our Impact</a>
                </>
              ) : currentView === "dashboard" ? (
                <>
                  <button
                    onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
                    className="text-gray-600 hover:text-orange-600 font-semibold transition-colors"
                  >
                    Welfare Dashboard
                  </button>
                  <a href="#saved-schemes" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">
                    Saved Schemes ({savedSchemeIds.length})
                  </a>
                  <a href="#all-catalog" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">Explore All</a>
                  <a href="#ai-assistant" className="text-gray-600 hover:text-orange-600 font-semibold transition-colors">AI Sathi</a>
                </>
              ) : (
                <button
                  onClick={() => setCurrentView("guest")}
                  className="text-gray-600 hover:text-orange-600 font-semibold transition-colors"
                >
                  ← Back to Portal Landing
                </button>
              )}
            </nav>

            {/* Action Buttons based on logged in state */}
            <div className="hidden md:flex items-center space-x-4">
              {loggedInUser ? (
                <div className="flex items-center space-x-4">
                  <div className="bg-orange-50 border border-orange-100 rounded-xl px-4 py-2 flex items-center space-x-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                    <span className="text-sm font-bold text-gray-700">{loggedInUser.name}</span>
                    <span className="text-[10px] bg-orange-600 text-white font-extrabold px-2 py-0.5 rounded-full">
                      {loggedInUser.category}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="bg-gray-150 hover:bg-orange-50 text-gray-700 hover:text-orange-700 font-bold px-4 py-2.5 rounded-xl border border-gray-200 hover:border-orange-200 transition-all flex items-center space-x-2 cursor-pointer"
                  >
                    <span>Logout</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                  </button>
                </div>
              ) : (
                <>
                  {currentView !== "login" && (
                    <button
                      onClick={() => setCurrentView("login")}
                      className="text-orange-600 hover:bg-orange-50 font-bold px-5 py-2.5 rounded-xl border border-orange-200 transition-all cursor-pointer"
                    >
                      Login
                    </button>
                  )}
                  {currentView !== "register" && (
                    <button
                      onClick={() => setCurrentView("register")}
                      className="bg-orange-600 hover:bg-orange-700 text-white font-extrabold px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                    >
                      Register Profile
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-orange-600 focus:outline-none p-2 rounded-lg"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 space-y-4 shadow-inner">
            <nav className="flex flex-col space-y-3">
              {currentView === "guest" ? (
                <>
                  <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 font-semibold py-2">Home</a>
                  <a href="#schemes" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 font-semibold py-2">Browse Schemes</a>
                  <a href="#ai-assistant" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 font-semibold py-2">AmraSathi AI</a>
                </>
              ) : loggedInUser ? (
                <>
                  <div className="bg-orange-50 border border-orange-100 rounded-xl p-3 mb-2 flex flex-col space-y-1">
                    <span className="text-xs text-gray-500 font-bold">Logged In Profile</span>
                    <span className="text-sm font-black text-gray-800">{loggedInUser.name}</span>
                    <span className="text-xs text-orange-700 font-semibold uppercase">{loggedInUser.category}</span>
                  </div>
                  <a href="#saved-schemes" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 font-semibold py-2">Saved Schemes ({savedSchemeIds.length})</a>
                  <a href="#all-catalog" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 font-semibold py-2">Explore All Catalog</a>
                  <a href="#ai-assistant" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 font-semibold py-2">AI Sathi Help</a>
                  <button onClick={() => { setMobileMenuOpen(false); handleLogout(); }} className="text-red-600 hover:text-red-700 font-bold py-2 text-left">Logout Session</button>
                </>
              ) : (
                <button onClick={() => { setMobileMenuOpen(false); setCurrentView("guest"); }} className="text-gray-700 hover:text-orange-600 font-semibold py-2">Back to Home</button>
              )}
            </nav>
            {!loggedInUser && (
              <div className="pt-4 border-t border-gray-100 flex flex-col space-y-3">
                <button
                  onClick={() => { setMobileMenuOpen(false); setCurrentView("login"); }}
                  className="w-full text-orange-600 font-bold py-2.5 rounded-xl border border-orange-200 text-center"
                >
                  Login
                </button>
                <button
                  onClick={() => { setMobileMenuOpen(false); setCurrentView("register"); }}
                  className="w-full bg-orange-600 text-white font-bold py-2.5 rounded-xl text-center shadow-md"
                >
                  Register Profile
                </button>
              </div>
            )}
          </div>
        )}
      </header>


      {/* ---------- MAIN ROUTER ENGINE ---------- */}
      <main className="flex-grow">

        {/* ==================== VIEW 1: GUEST HOMEPAGE ==================== */}
        {currentView === "guest" && (
          <>
            {/* Hero Section */}
            <section id="hero" className="relative bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 pt-16 pb-24 overflow-hidden shadow-inner">
              <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl opacity-30 animate-pulse"></div>
              <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-amber-400/20 rounded-full mix-blend-overlay filter blur-3xl opacity-30 animate-pulse"></div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="text-center max-w-4xl mx-auto">
                  <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full px-4 py-1.5 mb-8 text-sm font-semibold tracking-wide">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                    </span>
                    <span>Centralized Welfare Initiative (2026 Portal Live)</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight sm:leading-none mb-6 drop-shadow-md">
                    Bridging Citizens To <br className="hidden sm:inline" />
                    <span className="text-amber-100">Government Opportunities</span>
                  </h1>

                  <p className="text-lg sm:text-xl text-orange-50/90 font-medium leading-relaxed max-w-2xl mx-auto mb-12 drop-shadow-sm">
                    Discover customized central and state government schemes designed to fund your education, startup, agricultural lands, or healthy welfare.
                  </p>

                  {/* Embedded Premium Search & Filtering Card */}
                  <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-2xl border border-white/10 max-w-3xl mx-auto mb-6 transform transition-all duration-300 hover:shadow-orange-950/20 hover:-translate-y-1">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="relative flex-1">
                        <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                        </span>
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search by keywords (e.g. 'Scholarship', 'Farmer', 'PM-KISAN')..."
                          className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all font-medium text-gray-800 placeholder-gray-400"
                        />
                      </div>
                      <a
                        href="#schemes"
                        className="bg-orange-600 hover:bg-orange-700 text-white font-black px-8 py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center"
                      >
                        Search Schemes
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-4 text-xs font-semibold text-gray-500">
                      <span>Popular:</span>
                      <button onClick={() => { setSearchQuery("Scholarship"); setSelectedCategory("Students"); }} className="bg-orange-50 text-orange-700 border border-orange-100 hover:bg-orange-100 transition px-2.5 py-1 rounded-md">🎓 Scholarship</button>
                      <button onClick={() => { setSearchQuery("Farmer"); setSelectedCategory("Farmers"); }} className="bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100 transition px-2.5 py-1 rounded-md">🌾 Farmer Benefit</button>
                      <button onClick={() => { setSearchQuery("Loan"); setSelectedCategory("Startups"); }} className="bg-indigo-50 text-indigo-700 border border-indigo-100 hover:bg-indigo-100 transition px-2.5 py-1 rounded-md">💼 Startup Loan</button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Impact Stats Section */}
            <section id="stats" className="bg-orange-600 text-white py-12 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center animate-fadeIn">
                  <div>
                    <span className="block text-4xl sm:text-5xl font-black tracking-tight">1.2 Cr+</span>
                    <span className="block text-sm font-medium text-orange-100 uppercase tracking-widest mt-1">Connected Citizens</span>
                  </div>
                  <div>
                    <span className="block text-4xl sm:text-5xl font-black tracking-tight">180+</span>
                    <span className="block text-sm font-medium text-orange-100 uppercase tracking-widest mt-1">Welfare Schemes</span>
                  </div>
                  <div>
                    <span className="block text-4xl sm:text-5xl font-black tracking-tight">₹480 Cr+</span>
                    <span className="block text-sm font-medium text-orange-100 uppercase tracking-widest mt-1">Cash Benefits</span>
                  </div>
                  <div>
                    <span className="block text-4xl sm:text-5xl font-black tracking-tight">98.4%</span>
                    <span className="block text-sm font-medium text-orange-100 uppercase tracking-widest mt-1">Success Rate</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Live Search & Categories Filter Section */}
            <section id="schemes" className="py-20 bg-gray-50 border-b border-gray-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center max-w-3xl mx-auto mb-12">
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
                    Explore Schemes by Target Audience
                  </h2>
                  <p className="text-gray-600">
                    Filter opportunities based on your category to view targeted cash benefits, grants, pension funds, and business assistance loans.
                  </p>
                </div>

                {/* Categories filtering bar */}
                <div className="flex flex-wrap justify-center items-center gap-2 mb-10">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-200 border cursor-pointer ${selectedCategory === category
                        ? "bg-orange-600 border-orange-600 text-white shadow-md shadow-orange-500/20 scale-105"
                        : "bg-white border-gray-200 text-gray-600 hover:text-orange-600 hover:border-orange-200"
                        }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* Schemes Responsive Grid */}
                {filteredSchemes.length > 0 ? (
                  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredSchemes.map((scheme) => (
                      <div
                        key={scheme.id}
                        className="bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 hover:border-orange-100 p-6 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1.5"
                      >
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${scheme.badgeColor}`}>
                              {scheme.category}
                            </span>
                            <div className="bg-orange-50 p-2.5 rounded-xl border border-orange-100 flex items-center justify-center">
                              {scheme.icon}
                            </div>
                          </div>

                          <span className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                            {scheme.ministry}
                          </span>

                          <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 mb-2 leading-snug">
                            {scheme.title}
                          </h3>

                          <p className="text-sm text-gray-500 line-clamp-3 leading-relaxed mb-4">
                            {scheme.description}
                          </p>
                        </div>

                        <div>
                          <div className="bg-orange-50/50 rounded-xl px-4 py-3 border border-dashed border-orange-200 mb-5">
                            <span className="block text-[10px] uppercase font-bold text-orange-800 tracking-wider">
                              Primary Benefit
                            </span>
                            <span className="text-sm font-extrabold text-orange-900 leading-tight">
                              {scheme.benefit}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => toggleBookmark(scheme.id)}
                              className={`p-3 rounded-xl border transition-all ${savedSchemeIds.includes(scheme.id)
                                ? "bg-orange-50 border-orange-200 text-orange-600"
                                : "border-gray-200 text-gray-450 hover:bg-gray-50"
                                }`}
                              title={savedSchemeIds.includes(scheme.id) ? "Saved Scheme" : "Save Scheme"}
                            >
                              <svg className="w-5 h-5" fill={savedSchemeIds.includes(scheme.id) ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => setActiveSchemeDetail(scheme)}
                              className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl transition-all duration-200 shadow-sm flex items-center justify-center space-x-2 cursor-pointer"
                            >
                              <span>Check & Apply</span>
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl p-12 text-center border border-gray-200 max-w-xl mx-auto shadow-sm">
                    <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">No matching schemes found</h4>
                    <p className="text-sm text-gray-500 mb-6">
                      We couldn't find anything matching "{searchQuery}" under "{selectedCategory}". Try clearing your filters or testing other search terms.
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory("All");
                      }}
                      className="bg-orange-600 text-white font-bold px-6 py-2.5 rounded-xl hover:bg-orange-700 transition"
                    >
                      Reset All Filters
                    </button>
                  </div>
                )}
              </div>
            </section>
          </>
        )}


        {/* ==================== VIEW 2: LOGIN PORTAL ==================== */}
        {currentView === "login" && (
          <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-950 via-orange-900 to-amber-950 overflow-hidden">
            {/* Visual background element */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-600/20 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-md w-full relative z-10">
              <div className="text-center mb-8">
                <span className="text-orange-400 font-extrabold tracking-widest text-xs uppercase bg-orange-950/80 border border-orange-900 px-3 py-1 rounded-full">
                  Unified Citizen Login
                </span>
                <h2 className="text-3xl font-black text-white mt-4">Welcome back to AmraSetu</h2>
                <p className="text-orange-100/70 text-sm mt-2">
                  Access your profile to check eligibility, submit forms, or saved schemes.
                </p>
              </div>

              {/* Glassmorphic Login Card */}
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl text-white">
                <form onSubmit={handleLoginSubmit} className="space-y-6">
                  {/* Email */}
                  <div>
                    <label htmlFor="loginEmail" className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-2">
                      Email Address
                    </label>
                    <input
                      type="text"
                      id="loginEmail"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="e.g. citizen@gmail.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 transition-all text-white placeholder-white/30"
                    />
                    {errors.loginEmail && (
                      <p className="text-red-400 text-xs font-semibold mt-1.5 flex items-center">
                        <span className="mr-1">⚠</span> {errors.loginEmail}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <label htmlFor="loginPassword" className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-2">
                      Account Password
                    </label>
                    <input
                      type="password"
                      id="loginPassword"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 transition-all text-white placeholder-white/30"
                    />
                    {errors.loginPassword && (
                      <p className="text-red-400 text-xs font-semibold mt-1.5 flex items-center">
                        <span className="mr-1">⚠</span> {errors.loginPassword}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-3.5 rounded-xl transition duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-500 hover:-translate-y-0.5 transform cursor-pointer text-center"
                  >
                    Authenticate Account
                  </button>
                </form>

                {/* Switch to Register */}
                <div className="border-t border-white/10 mt-6 pt-6 text-center text-sm">
                  <span className="text-white/60">New to the unified platform?</span>{" "}
                  <button
                    onClick={() => setCurrentView("register")}
                    className="text-orange-400 hover:text-orange-350 font-bold hover:underline cursor-pointer"
                  >
                    Register Profile
                  </button>
                </div>

                {/* Help tip */}
                <div className="bg-orange-950/40 border border-orange-900/50 rounded-xl p-3 mt-6 text-xs text-orange-200/80 leading-relaxed text-center">
                  💡 <strong>Tip:</strong> Try logging in with keyword emails (e.g. <code>farmer@gmail.com</code> or <code>student@gmail.com</code>) to test different personalized dashboards!
                </div>
              </div>
            </div>
          </section>
        )}


        {/* ==================== VIEW 3: CITIZEN REGISTRATION ==================== */}
        {currentView === "register" && (
          <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-950 via-orange-900 to-amber-950 overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>

            <div className="max-w-2xl w-full relative z-10">
              <div className="text-center mb-8">
                <span className="text-orange-400 font-extrabold tracking-widest text-xs uppercase bg-orange-950/80 border border-orange-900 px-3 py-1 rounded-full">
                  Create Unified Profile
                </span>
                <h2 className="text-3xl font-black text-white mt-4">Join AmraSetu Welfare Portal</h2>
                <p className="text-orange-100/70 text-sm mt-2">
                  One profile maps you to central, state, and specialized beneficiary programs.
                </p>
              </div>

              {/* Glassmorphic Register Card */}
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl text-white">
                <form onSubmit={handleRegisterSubmit} className="space-y-5">

                  {/* Two-Column Grid */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label htmlFor="regName" className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5">
                        Full Name (as in Aadhaar)
                      </label>
                      <input
                        type="text"
                        id="regName"
                        name="name"
                        value={registerForm.name}
                        onChange={handleRegisterChange}
                        placeholder="e.g. Ramesh Kumar"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 text-white"
                      />
                      {errors.name && <p className="text-red-400 text-xs font-semibold mt-1">⚠ {errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="regEmail" className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="regEmail"
                        name="email"
                        value={registerForm.email}
                        onChange={handleRegisterChange}
                        placeholder="e.g. ramesh@gmail.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 text-white"
                      />
                      {errors.email && <p className="text-red-400 text-xs font-semibold mt-1">⚠ {errors.email}</p>}
                    </div>

                    {/* Mobile Number */}
                    <div>
                      <label htmlFor="regMobile" className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5">
                        Mobile Number (linked to Aadhaar)
                      </label>
                      <input
                        type="text"
                        id="regMobile"
                        name="mobile"
                        value={registerForm.mobile}
                        onChange={handleRegisterChange}
                        placeholder="e.g. 9876543210"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 text-white"
                      />
                      {errors.mobile && <p className="text-red-400 text-xs font-semibold mt-1">⚠ {errors.mobile}</p>}
                    </div>

                    {/* Occupation / User Category */}
                    <div>
                      <label htmlFor="regCategory" className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5">
                        Occupation / User Category
                      </label>
                      <select
                        id="regCategory"
                        name="category"
                        value={registerForm.category}
                        onChange={handleRegisterChange}
                        className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/20 text-white"
                      >
                        {occupationCategories.map((opt) => (
                          <option key={opt.value} value={opt.value} className="text-gray-900">
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Indian State */}
                    <div>
                      <label htmlFor="regState" className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5">
                        Residential State
                      </label>
                      <select
                        id="regState"
                        name="state"
                        value={registerForm.state}
                        onChange={handleRegisterChange}
                        className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/20 text-white"
                      >
                        <option value="" className="text-gray-900">Select State</option>
                        {indianStates.map((st) => (
                          <option key={st} value={st} className="text-gray-900">
                            {st}
                          </option>
                        ))}
                      </select>
                      {errors.state && <p className="text-red-400 text-xs font-semibold mt-1">⚠ {errors.state}</p>}
                    </div>

                    {/* Age */}
                    <div>
                      <label htmlFor="regAge" className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5">
                        Age (Years)
                      </label>
                      <input
                        type="text"
                        id="regAge"
                        name="age"
                        value={registerForm.age}
                        onChange={handleRegisterChange}
                        placeholder="e.g. 24"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 text-white"
                      />
                      {errors.age && <p className="text-red-400 text-xs font-semibold mt-1">⚠ {errors.age}</p>}
                    </div>

                    {/* Password */}
                    <div>
                      <label htmlFor="regPass" className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5">
                        Choose Password
                      </label>
                      <input
                        type="password"
                        id="regPass"
                        name="password"
                        value={registerForm.password}
                        onChange={handleRegisterChange}
                        placeholder="Min 6 characters"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 text-white"
                      />
                      {registerForm.password && (
                        <div className="flex items-center justify-between mt-1 text-[10px] font-bold">
                          <span>Strength:</span>
                          <span className={`${getPasswordStrength(registerForm.password) === "Strong" ? "text-emerald-400" :
                            getPasswordStrength(registerForm.password) === "Medium" ? "text-yellow-400" : "text-rose-400"
                            }`}>
                            {getPasswordStrength(registerForm.password)}
                          </span>
                        </div>
                      )}
                      {errors.password && <p className="text-red-400 text-xs font-semibold mt-1">⚠ {errors.password}</p>}
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label htmlFor="regConfirm" className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5">
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        id="regConfirm"
                        name="confirmPassword"
                        value={registerForm.confirmPassword}
                        onChange={handleRegisterChange}
                        placeholder="Retype password"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 text-white"
                      />
                      {errors.confirmPassword && <p className="text-red-400 text-xs font-semibold mt-1">⚠ {errors.confirmPassword}</p>}
                    </div>
                  </div>

                  {/* Register submit */}
                  <button
                    type="submit"
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-3.5 rounded-xl transition duration-200 shadow-md hover:shadow-lg mt-6 focus:outline-none focus:ring-2 focus:ring-orange-500 hover:-translate-y-0.5 transform cursor-pointer text-center"
                  >
                    Establish Verified Profile
                  </button>
                </form>

                {/* Switch to Login */}
                <div className="border-t border-white/10 mt-6 pt-6 text-center text-sm">
                  <span className="text-white/60">Already registered?</span>{" "}
                  <button
                    onClick={() => setCurrentView("login")}
                    className="text-orange-400 hover:text-orange-350 font-bold hover:underline cursor-pointer"
                  >
                    Sign In
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}


        {/* ==================== VIEW 4: PERSONALIZED DASHBOARD ==================== */}
        {currentView === "dashboard" && loggedInUser && (
          <section className="bg-gray-50 min-h-screen py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

              {/* Dashboard Welcome Header Card */}
              <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
                <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
                  <svg className="w-80 h-80 text-white translate-x-20 translate-y-20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                  </svg>
                </div>

                <div className="space-y-2 relative z-10">
                  <span className="bg-white/20 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-white/25">
                    Unified Citizen Dashboard
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black">
                    Namaste, {loggedInUser.name}! 👋
                  </h2>
                  <p className="text-orange-50/90 text-sm max-w-xl font-medium">
                    Your profile is completely verified. We've matched central and state schemes tailored specifically for your category: <strong>{loggedInUser.category}</strong>.
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center flex flex-col items-center justify-center w-full md:w-auto relative z-10 shrink-0">
                  <span className="text-[10px] uppercase font-bold text-orange-200 tracking-wider">Saved Schemes Bookmarks</span>
                  <span className="text-3xl font-black mt-1">{savedSchemeIds.length}</span>
                  <a href="#saved-schemes" className="text-xs text-amber-100 font-bold hover:underline mt-2">View Saved List →</a>
                </div>
              </div>


              {/* ==================== 1. ROLE-BASED PERSONALIZED RECOMMENDATIONS ==================== */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-orange-600 text-white p-2 rounded-xl">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-gray-900">Personalized Schemes For You</h3>
                    <p className="text-sm text-gray-500">Highly matched programs curated from your profile category: <strong>{loggedInUser.category}</strong></p>
                  </div>
                </div>

                {recommendedSchemes.length > 0 ? (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {recommendedSchemes.map((scheme) => (
                      <div
                        key={scheme.id}
                        className="bg-white border-2 border-orange-200/80 rounded-2xl shadow-md p-6 flex flex-col justify-between hover:shadow-lg transition transform hover:-translate-y-1 relative"
                      >
                        {/* High-priority Recommendation Ribbon */}
                        <div className="absolute -top-3 left-4 bg-gradient-to-r from-orange-600 to-amber-500 text-white font-extrabold text-[9px] uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                          High Match (100% Eligible)
                        </div>

                        <div className="mt-2">
                          <div className="flex justify-between items-start mb-4">
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${scheme.badgeColor}`}>
                              {scheme.category}
                            </span>
                            <div className="bg-orange-50 p-2.5 rounded-xl border border-orange-100 flex items-center justify-center">
                              {scheme.icon}
                            </div>
                          </div>

                          <span className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">
                            {scheme.ministry}
                          </span>

                          <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 mb-2 leading-snug">
                            {scheme.title}
                          </h3>

                          <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed mb-4">
                            {scheme.description}
                          </p>
                        </div>

                        <div>
                          <div className="bg-orange-50/50 rounded-xl px-4 py-2.5 border border-dashed border-orange-200 mb-5">
                            <span className="block text-[9px] uppercase font-bold text-orange-800 tracking-wider">
                              Assured Benefit
                            </span>
                            <span className="text-xs font-extrabold text-orange-950 leading-tight">
                              {scheme.benefit}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => toggleBookmark(scheme.id)}
                              className={`p-2.5 rounded-xl border transition-all ${savedSchemeIds.includes(scheme.id)
                                ? "bg-orange-50 border-orange-200 text-orange-600"
                                : "border-gray-200 text-gray-450 hover:bg-gray-50"
                                }`}
                            >
                              <svg className="w-5 h-5" fill={savedSchemeIds.includes(scheme.id) ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => setActiveSchemeDetail(scheme)}
                              className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 rounded-xl text-sm transition flex items-center justify-center space-x-1.5 cursor-pointer"
                            >
                              <span>Apply Now</span>
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl p-8 border border-gray-200 text-center text-sm text-gray-500">
                    No exact matching schemes for your category. Check back soon as new portals connect daily!
                  </div>
                )}
              </div>


              {/* ==================== 2. SAVED SCHEMES / BOOKMARKS SECTION ==================== */}
              <div id="saved-schemes" className="space-y-6 pt-6 border-t border-gray-200 scroll-mt-24">
                <div className="flex items-center space-x-3">
                  <div className="bg-orange-600 text-white p-2 rounded-xl">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-gray-900">Your Saved Welfare Schemes</h3>
                    <p className="text-sm text-gray-500">Bookmark schemes in the catalog to prepare applications or track status here.</p>
                  </div>
                </div>

                {savedSchemesList.length > 0 ? (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 animate-fadeIn">
                    {savedSchemesList.map((scheme) => (
                      <div
                        key={scheme.id}
                        className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6 flex flex-col justify-between hover:shadow-md transition"
                      >
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border bg-gray-50 text-gray-600 border-gray-200">
                              {scheme.category}
                            </span>
                            <button
                              onClick={() => toggleBookmark(scheme.id)}
                              className="text-orange-600 hover:text-orange-700"
                              title="Remove Bookmark"
                            >
                              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                              </svg>
                            </button>
                          </div>

                          <span className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">
                            {scheme.ministry}
                          </span>

                          <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug">
                            {scheme.title}
                          </h3>

                          <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed mb-4">
                            {scheme.description}
                          </p>
                        </div>

                        <div>
                          <div className="bg-orange-50/50 rounded-xl px-4 py-2 border border-dashed border-orange-200 mb-4">
                            <span className="block text-[9px] uppercase font-bold text-orange-800 tracking-wider">Saved Benefit</span>
                            <span className="text-xs font-extrabold text-orange-950">{scheme.benefit}</span>
                          </div>

                          <button
                            onClick={() => setActiveSchemeDetail(scheme)}
                            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 rounded-xl text-sm transition flex items-center justify-center space-x-1.5 cursor-pointer"
                          >
                            <span>Open Checklist & Apply</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl p-10 border border-dashed border-gray-300 text-center max-w-xl mx-auto shadow-sm">
                    <svg className="w-12 h-12 text-gray-450 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                    <h4 className="text-base font-bold text-gray-900 mb-1">No bookmarked schemes</h4>
                    <p className="text-xs text-gray-500 mb-4">
                      Browse schemes and click the bookmark ribbon icon to save your high-interest opportunities here.
                    </p>
                    <a
                      href="#all-catalog"
                      className="bg-orange-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-orange-700 transition inline-block"
                    >
                      Browse All Schemes
                    </a>
                  </div>
                )}
              </div>


              {/* ==================== 3. SEARCH AND FILTER WHOLE CATALOG ==================== */}
              <div id="all-catalog" className="space-y-6 pt-6 border-t border-gray-200 scroll-mt-24">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-orange-600 text-white p-2 rounded-xl">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-gray-900">Explore Unified Scheme Catalog</h3>
                      <p className="text-sm text-gray-500">Live search central, state, and regional directories instantly.</p>
                    </div>
                  </div>
                </div>

                {/* Dashboard-integrated search bar */}
                <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Type keywords (e.g. 'Ayushman', 'PMVVY', 'women')..."
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                    />
                  </div>

                  <div className="flex gap-2">
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-700"
                    >
                      {categories.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Global Catalog Grid */}
                {filteredSchemes.length > 0 ? (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredSchemes.map((scheme) => (
                      <div
                        key={scheme.id}
                        className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col justify-between hover:shadow-md transition"
                      >
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${scheme.badgeColor}`}>
                              {scheme.category}
                            </span>
                            <div className="bg-orange-50 p-2 rounded-xl border border-orange-100 flex items-center justify-center shrink-0">
                              {scheme.icon}
                            </div>
                          </div>

                          <span className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">
                            {scheme.ministry}
                          </span>

                          <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug">
                            {scheme.title}
                          </h3>

                          <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed mb-4">
                            {scheme.description}
                          </p>
                        </div>

                        <div>
                          <div className="bg-orange-50/50 rounded-xl px-4 py-2 border border-dashed border-orange-200 mb-4">
                            <span className="block text-[9px] uppercase font-bold text-orange-800 tracking-wider">Benefit</span>
                            <span className="text-xs font-extrabold text-orange-950 leading-tight">{scheme.benefit}</span>
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() => toggleBookmark(scheme.id)}
                              className={`p-2.5 rounded-xl border transition-all ${savedSchemeIds.includes(scheme.id)
                                ? "bg-orange-50 border-orange-200 text-orange-600"
                                : "border-gray-200 text-gray-450 hover:bg-gray-50"
                                }`}
                            >
                              <svg className="w-5 h-5" fill={savedSchemeIds.includes(scheme.id) ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => setActiveSchemeDetail(scheme)}
                              className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 rounded-xl text-sm transition"
                            >
                              Details
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl p-10 border border-gray-250 text-center max-w-md mx-auto">
                    No schemes match your query. Try resetting filters.
                  </div>
                )}
              </div>

              {/* ==================== 4. AI ASSISTANT SHORTCUT CARD ==================== */}
              <div className="bg-orange-50 border border-orange-100 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold bg-orange-200/60 border border-orange-200 text-orange-850 px-3 py-1 rounded-full">
                    🤖 Dynamic Virtual Guide
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-gray-900 leading-tight">
                    Instant Eligibility Search with AmraSathi AI
                  </h3>
                  <p className="text-sm text-gray-650 max-w-xl">
                    Ask natural questions like "Am I eligible for scholarship as a 20 year old student?" or "Can a startup founder get low interest credit lines?". Get instant matched results.
                  </p>
                </div>
                <a
                  href="#ai-assistant"
                  className="bg-orange-600 hover:bg-orange-700 text-white font-black px-6 py-3 rounded-xl text-sm transition shadow-md hover:shadow-lg inline-block text-center shrink-0 cursor-pointer"
                >
                  Start Chatting Now
                </a>
              </div>

            </div>
          </section>
        )}

        {/* ---------- AI Assistant Section ("AmraSathi AI") ---------- */}
        <section id="ai-assistant" className="py-20 bg-white scroll-mt-20 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 items-start">

              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center space-x-2 bg-orange-50 border border-orange-100 text-orange-700 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
                  <span>🤖 Intelligent Helper</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
                  Confused? Chat with <span className="text-orange-600">AmraSathi AI</span>
                </h2>
                <p className="text-gray-650 leading-relaxed">
                  Discover schemes based on your life situations instantly. Simply ask questions like <strong>"Are there grants for female students?"</strong> or <strong>"How can I get financial help to buy farming tools?"</strong>.
                </p>

                {/* Suggestions Grid */}
                <div className="space-y-3">
                  <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Tap to ask instantly:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleQuickChatQuery("Are there schemes for college students?")}
                      className="bg-gray-100 hover:bg-orange-50 hover:text-orange-700 border border-transparent hover:border-orange-100 text-gray-600 text-xs font-semibold px-3 py-2 rounded-xl transition-all"
                    >
                      🎓 Schemes for college students
                    </button>
                    <button
                      onClick={() => handleQuickChatQuery("How do I apply for farmer financial support?")}
                      className="bg-gray-100 hover:bg-orange-50 hover:text-orange-700 border border-transparent hover:border-orange-100 text-gray-600 text-xs font-semibold px-3 py-2 rounded-xl transition-all"
                    >
                      🌾 Help for landholding farmers
                    </button>
                    <button
                      onClick={() => handleQuickChatQuery("What is Stand-Up India business limit?")}
                      className="bg-gray-100 hover:bg-orange-50 hover:text-orange-700 border border-transparent hover:border-orange-100 text-gray-600 text-xs font-semibold px-3 py-2 rounded-xl transition-all"
                    >
                      💼 Stand-Up credit info
                    </button>
                  </div>
                </div>
              </div>

              {/* Interactive Chat Window Right */}
              <div className="lg:col-span-7">
                <div className="bg-gray-50 border border-gray-200 rounded-2xl shadow-xl overflow-hidden flex flex-col h-[500px]">
                  <div className="bg-orange-600 text-white px-6 py-4 flex items-center space-x-3 shadow-md">
                    <div className="bg-white/20 p-2 rounded-full relative">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                      </svg>
                      <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-orange-600"></span>
                    </div>
                    <div>
                      <h3 className="font-extrabold tracking-tight">AmraSathi Scheme Assistant</h3>
                      <span className="text-[10px] font-semibold text-orange-100 uppercase tracking-widest">Active & Online</span>
                    </div>
                  </div>

                  {/* Chat Message Logs */}
                  <div className="flex-1 p-6 overflow-y-auto space-y-4">
                    {chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm text-sm ${msg.sender === "user"
                            ? "bg-orange-600 text-white rounded-tr-none font-medium"
                            : "bg-white text-gray-850 border border-gray-200 rounded-tl-none leading-relaxed"
                            }`}
                        >
                          <p>{msg.text}</p>
                          <span
                            className={`block text-[10px] mt-1.5 ${msg.sender === "user" ? "text-orange-200 text-right" : "text-gray-400"
                              }`}
                          >
                            {msg.timestamp}
                          </span>
                        </div>
                      </div>
                    ))}

                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="bg-white text-gray-500 border border-gray-200 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm text-xs flex items-center space-x-1.5">
                          <span className="font-bold">AmraSathi is matching schemes</span>
                          <span className="flex space-x-1">
                            <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                            <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                            <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <form onSubmit={handleChatSubmit} className="bg-white border-t border-gray-200 p-4 flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Type your question (e.g., 'scholarship')..."
                      className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                    />
                    <button
                      type="submit"
                      className="bg-orange-600 hover:bg-orange-700 text-white rounded-xl px-5 py-3 shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center cursor-pointer"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </button>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>


      {/* ---------- Government Scheme Detail Modal ---------- */}
      {activeSchemeDetail && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 transform transition-all animate-scaleUp">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-orange-600 to-amber-500 text-white px-6 py-6 rounded-t-3xl flex justify-between items-start">
              <div>
                <span className="bg-white/20 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full text-white border border-white/20 block w-max mb-2">
                  {activeSchemeDetail.category} Details
                </span>
                <h3 className="text-xl sm:text-2xl font-black leading-snug">
                  {activeSchemeDetail.title}
                </h3>
                <span className="text-xs font-semibold text-orange-100 mt-1 block">
                  {activeSchemeDetail.ministry}
                </span>
              </div>
              <button
                onClick={() => setActiveSchemeDetail(null)}
                className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition text-white focus:outline-none cursor-pointer"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Highlight Benefit */}
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4">
                <span className="block text-xs uppercase font-extrabold text-emerald-800 tracking-wider mb-1">
                  Verified Government Benefit:
                </span>
                <p className="text-lg font-black text-emerald-950">
                  {activeSchemeDetail.benefit}
                </p>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest">
                  About Scheme
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {activeSchemeDetail.description}
                </p>
              </div>

              {/* Eligibility */}
              <div className="space-y-2 border-t border-gray-100 pt-4">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest">
                  Eligibility Criteria
                </h4>
                <div className="bg-orange-50/50 border border-orange-100/50 rounded-xl p-3 text-sm text-gray-700 leading-relaxed flex items-start space-x-2">
                  <span className="mt-1">📋</span>
                  <span>{activeSchemeDetail.eligibility}</span>
                </div>
              </div>

              {/* Documents Checklist */}
              <div className="space-y-3 border-t border-gray-100 pt-4">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest">
                  Required Documents Checklist
                </h4>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {activeSchemeDetail.documents.map((doc, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                      <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer Buttons */}
            <div className="bg-gray-50 border-t border-gray-100 px-6 py-4 rounded-b-3xl flex flex-col sm:flex-row gap-3 justify-end">
              <button
                onClick={() => setActiveSchemeDetail(null)}
                className="w-full sm:w-auto bg-white hover:bg-gray-100 text-gray-700 font-bold border border-gray-200 px-6 py-3 rounded-xl transition"
              >
                Close Window
              </button>
              <button
                onClick={() => alert("Redirecting to the official Welfare Application Portal. Please have your Aadhaar card ready.")}
                className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white font-bold px-8 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <span>Proceed to Apply</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}


      {/* ---------- Footer ---------- */}
      <footer className="bg-gray-900 border-t-4 border-orange-600 text-gray-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 mb-12">

            {/* Column 1 - Brand Info */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center space-x-3 text-white">
                <div className="bg-orange-600 p-2 rounded-xl">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-xl font-black tracking-tight">
                  Amra<span className="text-orange-500">Setu</span>
                </span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                AmraSetu is an all-in-one smart portal built to make government welfare schemes transparent, straightforward, and instantly accessible to every single citizen across our nation.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-500 hover:text-white transition">🔵</a>
                <a href="#" className="text-gray-500 hover:text-white transition">🐦</a>
                <a href="#" className="text-gray-500 hover:text-white transition">💻</a>
              </div>
            </div>

            {/* Column 2 - Link Category */}
            <div className="lg:col-span-3 lg:col-start-6 space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest">
                Support & Help
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#" className="hover:text-white transition">Toll-free Helpdesk</a></li>
                <li><a href="#" className="hover:text-white transition">Aadhaar Card Link Guide</a></li>
                <li><a href="#" className="hover:text-white transition">Direct Benefit (DBT) Help</a></li>
                <li><a href="#" className="hover:text-white transition">Submit Grievance</a></li>
              </ul>
            </div>

            {/* Column 3 - Official Portals */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest">
                Official Portals
              </h4>
              <ul className="space-y-2.5 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition">Digital India Portal ↗</a></li>
                <li><a href="#" className="hover:text-white transition">National Scholarship Portal ↗</a></li>
                <li><a href="#" className="hover:text-white transition">MyGov Welfare Initiatives ↗</a></li>
                <li><a href="#" className="hover:text-white transition">Ministry of Finance ↗</a></li>
              </ul>
            </div>

          </div>

          {/* Footer Line & Disclaimer */}
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4 text-center md:text-left">
            <div className="space-y-1">
              <p>© {new Date().getFullYear()} AmraSetu Initiative. Managed by Department of Public Welfare & Technology.</p>
              <p className="text-gray-600">Disclaimer: All official policy listings and terms are subject to changes based on official government gazettes.</p>
            </div>
            <div className="flex space-x-4">
              <a href="#" className="hover:underline">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:underline">Terms of Service</a>
              <span>•</span>
              <a href="#" className="hover:underline">Sitemap</a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}

export default App;
