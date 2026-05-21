import { supabase } from "../lib/supabase";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export { supabase };

const authHeaders = (token) => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${token}`,
});

export const getSession = async () => {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error) throw error;
  return session;
};

export const getCurrentUser = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) throw error;
  return user;
};

export const getProfile = async (token) => {
  const response = await fetch(`${API_URL}/auth/me`, {
    headers: authHeaders(token),
  });

  if (!response.ok) {
    throw new Error("Unable to load profile");
  }

  const payload = await response.json();
  return payload.user;
};

export const syncProfile = async (session, profile = {}) => {
  const response = await fetch(`${API_URL}/auth/profile`, {
    method: "POST",
    headers: authHeaders(session.access_token),
    body: JSON.stringify(profile),
  });

  if (!response.ok) {
    throw new Error("Unable to sync profile");
  }

  const payload = await response.json();
  return payload.user;
};

export const loginWithEmail = async (email, password) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Login failed");
  }

  const data = await response.json();
  
  // Set the session in Supabase client
  if (data.session) {
    await supabase.auth.setSession(data.session);
  }
  
  return data;
};

export const signupWithEmail = async (email, password, profile = {}) => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      password,
      full_name: profile.full_name ?? profile.name ?? "",
      phone_number: profile.phone_number ?? profile.phone ?? "",
      language_preference: profile.language_preference ?? "en",
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Registration failed");
  }

  const data = await response.json();
  
  // Set the session in Supabase client
  if (data.session) {
    await supabase.auth.setSession(data.session);
  }
  
  return data;
};

export const anonymousLogin = async () => {
  const response = await fetch(`${API_URL}/auth/anonymous`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Anonymous login failed");
  }

  const data = await response.json();
  
  // Set the session in Supabase client
  if (data.session) {
    await supabase.auth.setSession(data.session);
  }
  
  return data;
};

export const upgradeAnonymousUser = async ({ email, password, ...profile }) => {
  const { data, error } = await supabase.auth.updateUser({
    email,
    password,
    data: {
      full_name: profile.full_name ?? profile.name ?? "",
      phone_number: profile.phone_number ?? profile.phone ?? "",
      language_preference: profile.language_preference ?? "en",
    },
  });

  if (error) throw error;

  const session = await getSession();
  const upgradedProfile = session
    ? await syncProfile(session, { ...profile, email, is_anonymous: false, role: "verified_user" })
    : null;

  return { user: data.user, profile: upgradedProfile };
};

export const updateUserProfile = async (token, profile) => {
  const response = await fetch(`${API_URL}/auth/upgrade`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(profile),
  });

  if (!response.ok) {
    throw new Error("Unable to update profile");
  }

  return response.json();
};

export const logoutUser = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

export const onAuthStateChange = (callback) => supabase.auth.onAuthStateChange(callback);
