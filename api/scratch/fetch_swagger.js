import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

async function run() {
  const url = `${process.env.SUPABASE_URL}/rest/v1/`;
  try {
    const res = await axios.get(url, {
      headers: {
        apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`
      }
    });
    const spec = res.data;
    console.log("Paths found:", Object.keys(spec.paths));
    
    // Let's inspect definitions or components.schemas
    const schemas = spec.definitions || (spec.components && spec.components.schemas);
    if (schemas) {
      console.log("Schemas found:", Object.keys(schemas));
      if (schemas.businesses) {
        console.log("Businesses properties:", Object.keys(schemas.businesses.properties));
      }
      if (schemas.events) {
        console.log("Events properties:", Object.keys(schemas.events.properties));
      }
      if (schemas.schemes) {
        console.log("Schemes properties:", Object.keys(schemas.schemes.properties));
      }
      if (schemas.offices) {
        console.log("Offices properties:", Object.keys(schemas.offices.properties));
      }
    } else {
      console.log("No definitions/schemas in swagger response");
    }
  } catch (e) {
    console.error("Error fetching swagger:", e.message);
  }
}

run();
