import { supabaseAdmin } from "../config/supabase.js";

async function run() {
  const { data, error } = await supabaseAdmin.from("schemes").select("*").limit(5);
  if (error) {
    console.error("Error:", error);
  } else {
    console.log("Schemes data sample:", JSON.stringify(data, null, 2));
  }
}
run();
