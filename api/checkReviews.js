import { supabaseAdmin } from "./config/supabase.js";

async function inspectReviews() {
  try {
    const { data, error } = await supabaseAdmin.from("reviews").select("*").limit(1);
    if (error) {
      console.log("Table reviews check failed:", error.message);
    } else {
      console.log("Table reviews exists! Row count:", data.length);
      if (data.length > 0) {
        console.log("Columns of reviews:", Object.keys(data[0]));
      }
    }
  } catch (e) {
    console.log("Reviews exception:", e.message);
  }
}

inspectReviews();
