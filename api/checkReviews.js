import { supabaseAdmin } from "./config/supabase.js";

async function inspectReviews() {
  try {
    const { data, error } = await supabaseAdmin.from("feedback").select("*").limit(1);
    if (error) {
      console.log("Table feedback check failed:", error.message);
    } else {
      console.log("Table feedback exists! Row count:", data.length);
      if (data.length > 0) {
        console.log("Columns of feedback:", Object.keys(data[0]));
      }
    }
  } catch (e) {
    console.log("Reviews exception:", e.message);
  }
}

inspectReviews();
