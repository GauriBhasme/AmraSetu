import dotenv from "dotenv";
import { supabaseAdmin } from "../config/supabase.js";

dotenv.config({ path: "../.env" });

async function checkSchemes() {
  try {
    const { data, error } = await supabaseAdmin.from("schemes").select("*");
    if (error) throw error;
    console.log(`Total schemes in DB: ${data.length}`);
    if (data.length > 0) {
      console.log("First scheme sample:");
      console.log(JSON.stringify(data[0], null, 2));
    }
  } catch (error) {
    console.error(error.message);
  }
}

checkSchemes();
