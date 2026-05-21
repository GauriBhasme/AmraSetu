import { supabaseAdmin } from "../config/supabase.js";

async function run() {
  const { data, error } = await supabaseAdmin.from("offices").select("*").limit(5);
  if (error) {
    console.error("Error:", error);
  } else {
    console.log("Offices data sample:", JSON.stringify(data, null, 2));
  }
}
run();
