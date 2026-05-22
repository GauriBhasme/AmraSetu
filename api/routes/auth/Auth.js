import express from "express";
import crypto from "crypto";
import { getCurrentUser, registerOrUpdateUser, upgradeUser, hydrateUserBusiness } from "../../controller/auth.js";
import { supabaseAdmin } from "../../config/supabase.js";
import { verifySupabaseToken } from "../../middleware/verifySupabaseToken.js";

const authRouter = express.Router();

// Custom registration bypassing Supabase Auth
authRouter.post("/register", async (req, res) => {
  try {
    const { email, password, name, mobile, state, age, category } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // Check if user already exists in DB
    const { data: existingUser } = await supabaseAdmin
      .from("users")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const id = crypto.randomUUID();
    const { data: newUser, error } = await supabaseAdmin
      .from("users")
      .insert({
        id,
        email,
        full_name: name || "",
        phone_number: mobile || "",
        state: state || "",
        bio: category || "Student", // Storing category in bio
        role: "user",
        is_verified: true,
      })
      .select()
      .single();

    if (error) {
      return res.status(400).json({ message: error.message });
    }

    const hydratedUser = await hydrateUserBusiness(newUser);

    return res.status(201).json({
      message: "Registration successful",
      user: hydratedUser,
      session: {
        access_token: hydratedUser.id,
        token_type: "Bearer",
        expires_in: 3600,
        refresh_token: "mock-refresh-token",
        user: hydratedUser,
      },
      profile: hydratedUser,
    });
  } catch (error) {
    return res.status(500).json({ message: "Registration failed", error: error.message });
  }
});

// Custom login bypassing Supabase Auth
authRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // Look up user by email in the users table
    const { data: user, error } = await supabaseAdmin
      .from("users")
      .select("*")
      .eq("email", email)
      .maybeSingle();

    if (error) {
      return res.status(500).json({ message: "Database error during login", error: error.message });
    }

    if (!user) {
      return res.status(401).json({ message: "User profile not found. Please register." });
    }

    const hydratedUser = await hydrateUserBusiness(user);

    return res.status(200).json({
      message: "Login successful",
      user: hydratedUser,
      session: {
        access_token: hydratedUser.id, // User ID is used as token
        token_type: "Bearer",
        expires_in: 3600,
        refresh_token: "mock-refresh-token",
        user: hydratedUser,
      },
      profile: hydratedUser,
    });
  } catch (error) {
    return res.status(500).json({ message: "Login failed", error: error.message });
  }
});

// Guest login bypassing Supabase Auth
authRouter.post("/anonymous", async (_req, res) => {
  try {
    const id = crypto.randomUUID();
    const { data: guestUser, error } = await supabaseAdmin
      .from("users")
      .insert({
        id,
        email: `guest_${id.slice(0, 8)}@amrasetu.local`,
        full_name: "Guest Citizen",
        role: "guest",
        is_anonymous: true,
        is_verified: false,
      })
      .select()
      .single();

    if (error) {
      return res.status(400).json({ message: error.message });
    }

    const hydratedUser = await hydrateUserBusiness(guestUser);

    return res.status(200).json({
      message: "Anonymous login successful",
      user: hydratedUser,
      session: {
        access_token: hydratedUser.id,
        token_type: "Bearer",
        expires_in: 3600,
        refresh_token: "mock-refresh-token",
        user: hydratedUser,
      },
      profile: hydratedUser,
    });
  } catch (error) {
    return res.status(500).json({ message: "Anonymous login failed", error: error.message });
  }
});

// Mock logout
authRouter.post("/logout", async (req, res) => {
  return res.status(200).json({ message: "Logged out successfully" });
});

authRouter.post("/profile", verifySupabaseToken, registerOrUpdateUser);
authRouter.get("/me", verifySupabaseToken, getCurrentUser);
authRouter.post("/upgrade", verifySupabaseToken, upgradeUser);

export default authRouter;
