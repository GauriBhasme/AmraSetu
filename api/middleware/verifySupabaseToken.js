import { supabaseAdmin } from "../config/supabase.js";

export const verifySupabaseToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Missing Authorization header with Bearer token",
      });
    }

    const token = authHeader.slice("Bearer ".length).trim();

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Invalid Authorization header format",
      });
    }

    const {
      data: { user },
      error,
    } = await supabaseAdmin.auth.getUser(token);

    if (error || !user) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token",
        error: error?.message,
      });
    }

    req.user = {
      id: user.id,
      email: user.email,
      app_metadata: user.app_metadata ?? {},
      user_metadata: user.user_metadata ?? {},
    };
    req.accessToken = token;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Token verification failed",
      error: error.message,
    });
  }
};

export const verifyRole = (requiredRoles = []) => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "User not authenticated",
        });
      }

      const { data: profile, error } = await supabaseAdmin
        .from("users")
        .select("role")
        .eq("id", req.user.id)
        .single();

      if (error || !profile) {
        return res.status(403).json({
          success: false,
          message: "User profile not found",
        });
      }

      if (requiredRoles.length > 0 && !requiredRoles.includes(profile.role)) {
        return res.status(403).json({
          success: false,
          message: `Insufficient permissions. Required roles: ${requiredRoles.join(", ")}`,
        });
      }

      req.user.role = profile.role;
      next();
    } catch (error) {
      return res.status(403).json({
        success: false,
        message: "Role verification failed",
        error: error.message,
      });
    }
  };
};
