import { supabaseAdmin } from "../config/supabase.js";

export const listOffices = async (req, res) => {
  try {
    // Return raw offices rows from Supabase
    const { data: offices, error } = await supabaseAdmin
      .from("offices")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase offices error:", error);
      return res.status(500).json({ success: false, message: error.message });
    }

    return res.status(200).json({ success: true, data: offices || [] });
  } catch (error) {
    console.error("listOffices error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export default { listOffices };