import { supabaseAdmin } from "./config/supabase.js";

async function run() {
  const { data, error } = await supabaseAdmin
    .from("feedback")
    .select("*, users(full_name, role)")
    .order("created_at", { ascending: false })
    .limit(5);

  if (error) {
    console.error("Error reading feedback table:", error.message);
  } else {
    console.log("Recent reviews in database:");
    data.forEach((row, i) => {
      console.log(`\nReview #${i+1}`);
      console.log("ID:", row.id);
      console.log("User Name:", row.users?.full_name || "N/A");
      console.log("User ID:", row.user_id);
      console.log("Rating:", row.rating);
      console.log("Comment:", row.comment);
      console.log("Anonymous:", row.is_anonymous);
      console.log("Tags:", row.tags);
      console.log("Created At:", row.created_at);
    });
  }
}

run();
