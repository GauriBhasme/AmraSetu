import dotenv from "dotenv";
import { supabaseAdmin } from "../config/supabase.js";

dotenv.config();

async function listAll() {
  const { data, error } = await supabaseAdmin.from("schemes").select('"Scheme Name", "Assigned Category"');
  if (error) {
    console.error(error);
  } else {
    data.forEach(item => {
      console.log(`- ${item["Scheme Name"]} (${item["Assigned Category"]})`);
    });
  }
}

listAll();
