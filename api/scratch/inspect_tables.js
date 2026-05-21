import { supabaseAdmin } from "../config/supabase.js";

async function inspect() {
  const tables = ["businesses", "events", "schemes", "offices"];
  for (const table of tables) {
    console.log(`--- Table: ${table} ---`);
    // Query information_schema.columns via RPC or raw query if possible, or just select 1 limit 1
    const { data: cols, error: err } = await supabaseAdmin.rpc('get_table_columns', { table_name: table });
    if (err) {
      // If RPC doesn't exist, let's just do a generic postgrest metadata query
      // or check the table columns using an empty select or select with wrong filter to see if we can get list of columns
      console.log(`RPC get_table_columns failed: ${err.message}. Trying generic select...`);
      const { data, error } = await supabaseAdmin.from(table).select("*").limit(1);
      if (error) {
        console.log(`Error querying ${table}:`, error.message);
      } else {
        console.log(`Successfully fetched from ${table}. Rows: ${data.length}`);
        if (data.length > 0) {
          console.log(`Columns:`, Object.keys(data[0]));
        } else {
          // Since table is empty, we can try to insert a dummy row or fetch schema from PostgREST Swagger definitions if available,
          // or we can query information_schema by executing custom SQL. But wait, can we execute custom SQL?
          // Let's try to query the table's OpenAPI definition if possible, or execute a query that fails to show columns.
          // Wait, actually, let's run a query to insert a null row and rollback, or select columns by checking error messages.
          // Or let's see if we can read the table's definition from postgrest /
          console.log(`Table ${table} is empty. Let's try to query information_schema via a function or check database schema.`);
        }
      }
    } else {
      console.log(`Columns from RPC:`, cols);
    }
  }
}

inspect();
