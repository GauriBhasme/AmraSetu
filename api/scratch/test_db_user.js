import { supabaseAdmin } from "../config/supabase.js";
import { v4 as uuidv4 } from "uuid"; // wait, let's check if uuid is available, otherwise just use a hardcoded or custom uuid string

async function test() {
  const testId = "00000000-0000-0000-0000-000000000001";
  console.log("Attempting direct insert into users table...");
  const { data, error } = await supabaseAdmin
    .from("users")
    .insert({
      id: testId,
      email: "test_direct@example.com",
      full_name: "Test Direct Insert",
      phone_number: "1234567890",
      role: "user"
    })
    .select();
  
  if (error) {
    console.error("Direct insert failed:", error.message);
  } else {
    console.log("Direct insert succeeded!", data);
    // Cleanup
    const { error: deleteError } = await supabaseAdmin
      .from("users")
      .delete()
      .eq("id", testId);
    console.log("Cleanup status:", deleteError ? deleteError.message : "Success");
  }
}

test();
