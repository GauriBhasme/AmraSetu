/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  anonymousLogin,
  getProfile,
  getSession,
  loginWithEmail,
  logoutUser,
  onAuthStateChange,
  signupWithEmail,
  supabase,
  syncProfile,
  upgradeAnonymousUser,
} from "../services/authService";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProfile = useCallback(async (activeSession) => {
    if (!activeSession?.access_token) {
      setProfile(null);
      return null;
    }

    try {
      const loadedProfile = await getProfile(activeSession.access_token);
      setProfile(loadedProfile);
      return loadedProfile;
    } catch {
      const createdProfile = await syncProfile(activeSession, {});
      setProfile(createdProfile);
      return createdProfile;
    }
  }, []);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const initialSession = await getSession();
        setSession(initialSession);

        if (initialSession?.user) {
          setUser(initialSession.user);
          await loadProfile(initialSession);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();

    const {
      data: { subscription },
    } = onAuthStateChange(async (_event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);
      if (newSession?.user) {
        await loadProfile(newSession);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, [loadProfile]);

  const login = useCallback((email, password) => loginWithEmail(email, password), []);
  const signup = useCallback((email, password, profileData) => signupWithEmail(email, password, profileData), []);
  const loginAsGuest = useCallback(() => anonymousLogin(), []);
  const logout = useCallback(() => logoutUser(), []);
  const upgradeGuest = useCallback((payload) => upgradeAnonymousUser(payload), []);
  const refreshProfile = useCallback(() => loadProfile(session), [loadProfile, session]);

  const value = useMemo(
    () => ({
      user,
      profile,
      session,
      loading,
      error,
      role: profile?.role ?? "guest",
      isAuthenticated: Boolean(user),
      isGuest: profile?.role === "guest" || profile?.is_anonymous === true,
      login,
      signup,
      loginAsGuest,
      logout,
      upgradeGuest,
      refreshProfile,
      supabase,
    }),
    [error, loading, login, loginAsGuest, logout, profile, refreshProfile, session, signup, upgradeGuest, user]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};
