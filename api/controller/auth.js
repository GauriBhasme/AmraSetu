import { supabaseAdmin } from "../config/supabase.js";

const userColumns =
  "id,email,full_name,phone_number,language_preference,is_anonymous,is_verified,role,avatar_url,bio,address,city,state,pincode,created_at,updated_at";

export const profilePayload = (authUser, overrides = {}) => {
  const metadata = authUser?.user_metadata ?? {};

  return {
    id: authUser.id,
    email: authUser.email ?? overrides.email ?? null,
    full_name: overrides.full_name ?? overrides.name ?? metadata.full_name ?? metadata.name ?? "",
    phone_number: overrides.phone_number ?? overrides.phone ?? overrides.mobile ?? metadata.phone_number ?? "",
    language_preference: overrides.language_preference ?? overrides.languagePreference ?? "en",
    is_anonymous: overrides.is_anonymous ?? overrides.isAnonymous ?? authUser.is_anonymous ?? false,
    is_verified: overrides.is_verified ?? overrides.isVerified ?? Boolean(authUser.email_confirmed_at),
    role:
      overrides.role ??
      (overrides.is_anonymous || overrides.isAnonymous || authUser.is_anonymous ? "guest" : "user"),
    avatar_url: overrides.avatar_url ?? metadata.avatar_url ?? null,
    bio: overrides.bio ?? overrides.category ?? metadata.bio ?? "Student",
    state: overrides.state ?? metadata.state ?? "Maharashtra",
  };
};

export const upsertUserProfile = async (authUser, overrides = {}) => {
  const { data, error } = await supabaseAdmin
    .from("users")
    .upsert(profilePayload(authUser, overrides), { onConflict: "id" })
    .select(userColumns)
    .single();

  if (error) {
    throw error;
  }

  return data;
};

export const hydrateUserBusiness = async (user) => {
  if (!user) return null;
  user.name = user.full_name || "";
  user.mobile = user.phone_number || "";
  user.category = user.bio || "Student";
  const { data: business } = await supabaseAdmin
    .from("businesses")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();
  user.business = business || null;
  return user;
};

export const registerOrUpdateUser = async (req, res) => {
  try {
    const authUser = {
      id: req.user?.id ?? req.body.id,
      email: req.user?.email ?? req.body.email,
      user_metadata: req.body.user_metadata ?? {},
      is_anonymous: req.body.is_anonymous ?? req.body.isAnonymous ?? false,
      email_confirmed_at: req.body.email_confirmed_at,
    };

    if (!authUser.id) {
      return res.status(400).json({ message: "Supabase user id is required" });
    }

    const user = await upsertUserProfile(authUser, req.body);
    const hydratedUser = await hydrateUserBusiness(user);

    return res.status(200).json({
      message: "User profile saved",
      user: hydratedUser,
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to save user profile", error: error.message });
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    const { data: user, error } = await supabaseAdmin
      .from("users")
      .select(userColumns)
      .eq("id", req.user.id)
      .single();

    if (error) {
      return res.status(404).json({ message: "User profile not found", error: error.message });
    }

    const hydratedUser = await hydrateUserBusiness(user);

    return res.status(200).json({ user: hydratedUser });
  } catch (error) {
    return res.status(500).json({ message: "Unable to load user profile", error: error.message });
  }
};

export const upgradeUser = async (req, res) => {
  try {
    const {
      full_name,
      name,
      phone_number,
      phone,
      language_preference,
      languagePreference,
      address,
      city,
      state,
      pincode,
    } = req.body;

    const { data: user, error } = await supabaseAdmin
      .from("users")
      .update({
        full_name: full_name ?? name ?? "",
        phone_number: phone_number ?? phone ?? "",
        language_preference: language_preference ?? languagePreference ?? "en",
        address: address ?? null,
        city: city ?? null,
        state: state ?? null,
        pincode: pincode ?? null,
        is_anonymous: false,
        is_verified: true,
        role: "verified_user",
      })
      .eq("id", req.user.id)
      .select(userColumns)
      .single();

    if (error) {
      return res.status(404).json({ message: "User profile not found", error: error.message });
    }

    const hydratedUser = await hydrateUserBusiness(user);

    return res.status(200).json({
      message: "User upgraded successfully",
      user: hydratedUser,
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to upgrade user", error: error.message });
  }
};
