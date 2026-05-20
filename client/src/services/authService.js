// Authentication Service
// Handles all auth-related API calls and session management

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

/**
 * Generic fetch wrapper for API calls
 */
const fetchAPI = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `API Error: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error);
    throw error;
  }
};

/**
 * Guest/Anonymous Login
 * Signs in the user anonymously without credentials
 */
export const loginAsGuest = async () => {
  try {
    const response = await fetchAPI("/auth/anonymous", {
      method: "POST",
    });

    if (!response.user || !response.session) {
      throw new Error("Invalid anonymous login response");
    }

    // Store session and user data
    const guestUser = {
      id: response.user.id,
      name: "Guest",
      email: response.user.email || null,
      category: "Guest",
      mobile: null,
      state: null,
      age: null,
      is_anonymous: true,
      role: "guest",
    };

    const sessionData = {
      user: guestUser,
      session: response.session,
      profile: response.profile,
    };

    // Store in localStorage
    localStorage.setItem("amrasetu_user", JSON.stringify(guestUser));
    localStorage.setItem("amrasetu_session", JSON.stringify(sessionData));
    localStorage.setItem("amrasetu_auth_token", response.session?.access_token || "");

    return {
      success: true,
      user: guestUser,
      session: response.session,
      profile: response.profile,
    };
  } catch (error) {
    console.error("Guest login failed:", error);

    const guestUser = {
      id: `guest-${Date.now()}`,
      name: "Guest",
      email: null,
      category: "Guest",
      mobile: null,
      state: null,
      age: null,
      is_anonymous: true,
      role: "guest",
    };

    const sessionData = {
      user: guestUser,
      session: null,
      profile: { role: "guest", is_anonymous: true, local_only: true },
    };

    localStorage.setItem("amrasetu_user", JSON.stringify(guestUser));
    localStorage.setItem("amrasetu_session", JSON.stringify(sessionData));
    localStorage.removeItem("amrasetu_auth_token");

    return {
      success: true,
      user: guestUser,
      session: null,
      profile: sessionData.profile,
      localOnly: true,
    };
  }
};

/**
 * Regular Email/Password Login
 */
export const loginWithEmailPassword = async (email, password) => {
  try {
    const response = await fetchAPI("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    if (!response.user || !response.session) {
      throw new Error("Invalid login response");
    }

    // Create user object from response
    const userData = {
      id: response.user.id,
      name: response.profile?.full_name || email.split("@")[0],
      email: response.user.email,
      category: response.profile?.role === "user" ? "User" : "Verified",
      mobile: response.profile?.phone_number || null,
      state: response.profile?.state || null,
      age: null,
      is_anonymous: false,
      role: response.profile?.role || "user",
    };

    const sessionData = {
      user: userData,
      session: response.session,
      profile: response.profile,
    };

    // Store in localStorage
    localStorage.setItem("amrasetu_user", JSON.stringify(userData));
    localStorage.setItem("amrasetu_session", JSON.stringify(sessionData));
    localStorage.setItem("amrasetu_auth_token", response.session?.access_token || "");

    return {
      success: true,
      user: userData,
      session: response.session,
      profile: response.profile,
    };
  } catch (error) {
    console.error("Email/password login failed:", error);
    throw new Error(error.message || "Login failed", { cause: error });
  }
};

/**
 * User Registration
 */
export const registerUser = async (registerData) => {
  try {
    const response = await fetchAPI("/auth/register", {
      method: "POST",
      body: JSON.stringify(registerData),
    });

    if (!response.user || !response.session) {
      throw new Error("Invalid registration response");
    }

    // Create user object from response
    const userData = {
      id: response.user.id,
      name: registerData.full_name || registerData.name || response.user.email?.split("@")[0],
      email: response.user.email,
      category: registerData.category || "User",
      mobile: registerData.phone_number || registerData.phone || null,
      state: registerData.state || null,
      age: registerData.age || null,
      is_anonymous: false,
      role: response.profile?.role || "user",
    };

    const sessionData = {
      user: userData,
      session: response.session,
      profile: response.profile,
    };

    // Store in localStorage
    localStorage.setItem("amrasetu_user", JSON.stringify(userData));
    localStorage.setItem("amrasetu_session", JSON.stringify(sessionData));
    localStorage.setItem("amrasetu_auth_token", response.session?.access_token || "");

    return {
      success: true,
      user: userData,
      session: response.session,
      profile: response.profile,
    };
  } catch (error) {
    console.error("Registration failed:", error);
    throw new Error(error.message || "Registration failed", { cause: error });
  }
};

/**
 * Get stored session from localStorage
 */
export const getStoredSession = () => {
  const sessionData = localStorage.getItem("amrasetu_session");
  const user = localStorage.getItem("amrasetu_user");

  if (sessionData && user) {
    try {
      return {
        session: JSON.parse(sessionData),
        user: JSON.parse(user),
      };
    } catch (e) {
      console.error("Failed to parse stored session:", e);
      return null;
    }
  }

  return null;
};

/**
 * Logout user - clear all session data
 */
export const logoutUser = async () => {
  try {
    localStorage.removeItem("amrasetu_user");
    localStorage.removeItem("amrasetu_session");
    localStorage.removeItem("amrasetu_auth_token");
    return { success: true };
  } catch (error) {
    console.error("Logout failed:", error);
    throw new Error("Logout failed", { cause: error });
  }
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  const user = localStorage.getItem("amrasetu_user");
  return !!user;
};

/**
 * Check if user is a guest
 */
export const isGuestUser = () => {
  const user = localStorage.getItem("amrasetu_user");
  if (!user) return false;

  try {
    const userData = JSON.parse(user);
    return userData.is_anonymous === true;
  } catch {
    return false;
  }
};

/**
 * Get current authenticated user
 */
export const getCurrentUser = () => {
  const user = localStorage.getItem("amrasetu_user");
  if (!user) return null;

  try {
    return JSON.parse(user);
  } catch (e) {
    console.error("Failed to parse user data:", e);
    return null;
  }
};

export default {
  loginAsGuest,
  loginWithEmailPassword,
  registerUser,
  getStoredSession,
  logoutUser,
  isAuthenticated,
  isGuestUser,
  getCurrentUser,
};
