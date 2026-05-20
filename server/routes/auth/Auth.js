import express from "express";
import { getCurrentUser, registerOrUpdateUser, upgradeUser, upsertUserProfile } from "../../controller/auth.js";
import { supabaseAuth, supabaseAdmin } from "../../config/supabase.js";
import { verifySupabaseToken } from "../../middleware/verifySupabaseToken.js";

const authRouter = express.Router();

authRouter.post("/register", async (req, res) => {
  try {
    const { email, password, full_name, name, phone_number, phone, language_preference } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const { data, error } = await supabaseAuth.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: full_name ?? name ?? "",
          phone_number: phone_number ?? phone ?? "",
          language_preference: language_preference ?? "en",
        },
      },
    });

    if (error) {
      return res.status(400).json({ message: error.message });
    }

    const profile = data.user
      ? await upsertUserProfile(data.user, {
          full_name: full_name ?? name ?? "",
          phone_number: phone_number ?? phone ?? "",
          language_preference,
          role: "user",
          is_anonymous: false,
        })
      : null;

    return res.status(201).json({
      message: "Registration successful",
      user: data.user,
      session: data.session,
      profile,
    });
  } catch (error) {
    return res.status(500).json({ message: "Registration failed", error: error.message });
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    console.log("=== LOGIN ENDPOINT CALLED ===");
    console.log("Request body:", req.body);
    
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    console.log("Attempting Supabase signin for:", email);

    const { data, error } = await supabaseAuth.auth.signInWithPassword({ email, password });

    console.log("Supabase response - error:", error, "data:", data ? "received" : "null");

    if (error) {
      console.error("Supabase error:", JSON.stringify(error));
      return res.status(401).json({ message: error.message, error_details: error });
    }

    const profile = await upsertUserProfile(data.user, { role: "user", is_anonymous: false });

    return res.status(200).json({
      message: "Login successful",
      user: data.user,
      session: data.session,
      profile,
    });
  } catch (error) {
    console.error("===LOGIN ERROR===", error);
    return res.status(500).json({ message: "Login failed", error: error.toString(), stack: error.stack });
  }
});

authRouter.post("/anonymous", async (_req, res) => {
  try {
    const { data, error } = await supabaseAuth.auth.signInAnonymously();

    if (error) {
      console.error("Anonymous Supabase auth error:", error);
      return res.status(error.status || 401).json({ message: error.message });
    }

    const profile = await upsertUserProfile(data.user, {
      is_anonymous: true,
      role: "guest",
      full_name: "Guest",
    });

    return res.status(200).json({
      message: "Anonymous login successful",
      user: data.user,
      session: data.session,
      profile,
    });
  } catch (error) {
    console.error("Anonymous login failed:", error);
    return res.status(500).json({ message: "Anonymous login failed", error: error.message });
  }
});

authRouter.post("/logout", verifySupabaseToken, async (req, res) => {
  try {
    const { error } = await supabaseAdmin.auth.admin.signOut(req.accessToken);

    if (error) {
      return res.status(400).json({ message: error.message });
    }

    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Logout failed", error: error.message });
  }
});

authRouter.post("/profile", verifySupabaseToken, registerOrUpdateUser);
authRouter.get("/me", verifySupabaseToken, getCurrentUser);
authRouter.post("/upgrade", verifySupabaseToken, upgradeUser);

export default authRouter;
