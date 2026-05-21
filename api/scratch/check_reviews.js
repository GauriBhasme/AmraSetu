import { supabaseAdmin } from "../config/supabase.js";

async function inspect() {
  const tables = ["feedback", "reviews"];
  for (const table of tables) {
    try {
      const { data, error } = await supabaseAdmin.from(table).select("*").limit(1);
      if (error) {
        console.log(`Table ${table} does not exist or has error:`, error.message);
      } else {
        console.log(`Table ${table} exists! Row count test:`, data.length);
        if (data.length > 0) {
          console.log(`Columns of ${table}:`, Object.keys(data[0]));
        } else {
          console.log(`Table ${table} is empty.`);
        }
      }
    } catch (e) {
      console.log(`Table ${table} check threw exception:`, e.message);
    }
  }
}

inspect();
