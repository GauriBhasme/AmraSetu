import { supabaseAdmin } from "../config/supabase.js";
import { places as geoPlaces, geocode } from "./geoservice.js";

/**
 * Universal Search Service using Supabase & Geoapify
 */
export const searchData = async ({
  intent,
  entities,
  userMessage,
  lat = 20.9374,
  lng = 77.7796,
}) => {
  try {
    console.log(`[searchData] Searching for message: "${userMessage}" with intent: "${intent}" at coordinates: ${lat}, ${lng}`);

    // -----------------------------------
    // FOOD / RESTAURANTS (Geoapify + Supabase)
    // -----------------------------------
    if (intent === "food_search") {
      let results = [];
      
      // 1. Query Geoapify
      try {
        const geoRes = await geoPlaces(lat, lng, "catering.restaurant,catering.cafe");
        const features = geoRes?.data?.features || [];
        results = features.map((f, i) => {
          const prop = f.properties;
          return {
            id: prop.place_id || `food-${i}`,
            name: prop.name || prop.address_line1 || "Amravati Food Cafe",
            category: prop.categories?.includes("catering.cafe") ? "Cafe" : "Restaurant",
            description: prop.formatted || "Local dining in Amravati.",
            address: prop.formatted || "Amravati, Maharashtra",
            rating: 4.5,
            trustScore: 90,
            verified: true,
            contact: "N/A",
            timings: "N/A"
          };
        });
      } catch (err) {
        console.error("Geoapify food fetch error in searchService:", err.message);
      }

      // 2. Query Supabase businesses under food/catering
      try {
        const { data: dbBiz, error } = await supabaseAdmin
          .from("businesses")
          .select("*")
          .or("category.ilike.%food%,category.ilike.%catering%,name.ilike.%food%,name.ilike.%restaurant%");
        
        if (!error && dbBiz) {
          const mappedBiz = dbBiz.map(item => ({
            id: item.id,
            name: item.name,
            category: item.category,
            description: item.description,
            rating: null,
            trustScore: item.trust_score || 95,
            verified: item.is_verified || false,
            address: item.address || "Amravati, Maharashtra",
            contact: item.contact || item.email || "N/A",
            timings: item.timings || "N/A"
          }));
          results = [...mappedBiz, ...results];
        }
      } catch (err) {
        console.error("Supabase food fetch error in searchService:", err.message);
      }

      return results.slice(0, 20);
    }

    // -----------------------------------
    // HEALTHCARE SEARCH (Geoapify + Supabase)
    // -----------------------------------
    if (intent === "healthcare_search") {
      let results = [];

      // 1. Query Geoapify
      try {
        const geoRes = await geoPlaces(lat, lng, "healthcare.hospital");
        const features = geoRes?.data?.features || [];
        results = features.map((f, i) => {
          const prop = f.properties;
          return {
            id: prop.place_id || `hosp-${i}`,
            name: prop.name || prop.address_line1 || "Irwin Government Hospital",
            category: "Hospital",
            description: prop.formatted || "Healthcare facilities and emergency services in Amravati.",
            address: prop.formatted || "Amravati, Maharashtra",
            rating: 4.4,
            trustScore: 95,
            verified: true,
            contact: "N/A",
            timings: "N/A"
          };
        });
      } catch (err) {
        console.error("Geoapify healthcare fetch error in searchService:", err.message);
      }

      // 2. Query Supabase offices for hospital/medical
      try {
        const { data: dbOffices, error } = await supabaseAdmin
          .from("offices")
          .select("*")
          .or("Office Name.ilike.%hospital%,Office Name.ilike.%medical%,Office Name.ilike.%health%,Department Name.ilike.%health%");
        
        if (!error && dbOffices) {
          const mappedOffices = dbOffices.map(item => ({
            id: item.id,
            name: item["Office Name"],
            category: item["Assigned Category"] || "Healthcare",
            description: `Department: ${item["Department Name"] || "N/A"}. Services: ${item["Services Provided"] || "N/A"}.`,
            rating: null,
            trustScore: 100,
            verified: true,
            address: item.Address || "Amravati, Maharashtra",
            contact: item["Contact Number"] || "N/A",
            timings: item["Working Hours"] || "N/A"
          }));
          results = [...mappedOffices, ...results];
        }
      } catch (err) {
        console.error("Supabase healthcare office fetch error in searchService:", err.message);
      }

      return results.slice(0, 20);
    }

    // -----------------------------------
    // GOVERNMENT SCHEMES
    // -----------------------------------
    if (intent === "government_scheme") {
      try {
        let query = supabaseAdmin.from("schemes").select("*");
        if (userMessage) {
          query = query.or(`Scheme Name.ilike.%${userMessage}%,Benefits of Scheme.ilike.%${userMessage}%,Assigned Category.ilike.%${userMessage}%`);
        }
        const { data: dbSchemes, error } = await query.limit(20);
        if (error) throw error;
        
        return (dbSchemes || []).map(row => ({
          id: row.id,
          name: row["Scheme Name"],
          category: row["Assigned Category"] || "Government Scheme",
          description: `Type: ${row["Scheme Type"] || "N/A"}. Benefits: ${row["Benefits of Scheme"] || "N/A"}. Eligibility: ${row["Eligibility Criteria"] || "N/A"}. Required Documents: ${row["Required Documents"] || "N/A"}. Process: ${row["Application Process"] || "N/A"}.`,
          rating: null,
          trustScore: 100,
          verified: true,
          address: row["Related offices"] || "Amravati, Maharashtra",
          contact: row["Official Website Link"] || "N/A",
          timings: row["Processing Time"] || "N/A"
        }));
      } catch (err) {
        console.error("Schemes search error:", err.message);
        return [];
      }
    }

    // -----------------------------------
    // GOVERNMENT OFFICES
    // -----------------------------------
    if (intent === "government_office") {
      try {
        let query = supabaseAdmin.from("offices").select("*");
        if (userMessage) {
          query = query.or(`Office Name.ilike.%${userMessage}%,Services Provided.ilike.%${userMessage}%,Department Name.ilike.%${userMessage}%`);
        }
        const { data: dbOffices, error } = await query.limit(20);
        if (error) throw error;

        return (dbOffices || []).map(row => ({
          id: row.id,
          name: row["Office Name"],
          category: row["Assigned Category"] || row["Department Name"] || "Government Office",
          description: `Department: ${row["Department Name"] || "N/A"}. Services: ${row["Services Provided"] || "N/A"}. Type: ${row["Office Type"] || "N/A"}.`,
          rating: null,
          trustScore: 100,
          verified: true,
          address: row.Address || "Amravati, Maharashtra",
          contact: row["Contact Number"] || "N/A",
          timings: row["Working Hours"] || "N/A"
        }));
      } catch (err) {
        console.error("Offices search error:", err.message);
        return [];
      }
    }

    // -----------------------------------
    // EVENTS SEARCH
    // -----------------------------------
    if (intent === "event_search") {
      try {
        let query = supabaseAdmin.from("events").select("*");
        if (userMessage) {
          query = query.or(`name.ilike.%${userMessage}%,description.ilike.%${userMessage}%,type.ilike.%${userMessage}%`);
        }
        const { data: dbEvents, error } = await query.limit(20);
        if (error) throw error;

        return (dbEvents || []).map(row => ({
          id: row.id,
          name: row.name,
          category: row.type || "Local Event",
          description: row.description,
          rating: parseFloat(row.rating) || 4.8,
          trustScore: 98,
          verified: true,
          address: row.address || "Amravati, Maharashtra",
          contact: row.contact || "N/A",
          timings: row.timings || "N/A"
        }));
      } catch (err) {
        console.error("Events search error:", err.message);
        return [];
      }
    }

    // -----------------------------------
    // GENERAL SEARCH (Search all tables)
    // -----------------------------------
    // Search everything
    const [bizRes, eventRes, schemeRes, officeRes] = await Promise.all([
      supabaseAdmin.from("businesses").select("*").ilike("name", `%${userMessage}%`).limit(5),
      supabaseAdmin.from("events").select("*").ilike("name", `%${userMessage}%`).limit(5),
      supabaseAdmin.from("schemes").select("*").ilike("Scheme Name", `%${userMessage}%`).limit(5),
      supabaseAdmin.from("offices").select("*").ilike("Office Name", `%${userMessage}%`).limit(5)
    ]);

    const mappedBiz = (bizRes.data || []).map(row => ({
      id: row.id,
      name: row.name,
      category: row.category,
      description: row.description,
      rating: null,
      trustScore: row.trust_score || 95,
      verified: row.is_verified || false,
      address: row.address || "Amravati, Maharashtra",
      contact: row.contact || row.email || "N/A",
      timings: row.timings || "N/A"
    }));

    const mappedEvents = (eventRes.data || []).map(row => ({
      id: row.id,
      name: row.name,
      category: row.type || "Event",
      description: row.description,
      rating: parseFloat(row.rating) || 4.7,
      trustScore: 98,
      verified: true,
      address: row.address || "Amravati, Maharashtra",
      contact: row.contact || "N/A",
      timings: row.timings || "N/A"
    }));

    const mappedSchemes = (schemeRes.data || []).map(row => ({
      id: row.id,
      name: row["Scheme Name"],
      category: row["Assigned Category"] || "Scheme",
      description: `Benefits: ${row["Benefits of Scheme"]}. Eligibility: ${row["Eligibility Criteria"]}`,
      rating: null,
      trustScore: 100,
      verified: true,
      address: row["Related offices"] || "Amravati, Maharashtra",
      contact: row["Official Website Link"] || "N/A",
      timings: row["Processing Time"] || "N/A"
    }));

    const mappedOffices = (officeRes.data || []).map(row => ({
      id: row.id,
      name: row["Office Name"],
      category: row["Assigned Category"] || "Office",
      description: `Services: ${row["Services Provided"]}. Dept: ${row["Department Name"]}`,
      rating: null,
      trustScore: 100,
      verified: true,
      address: row.Address || "Amravati, Maharashtra",
      contact: row["Contact Number"] || "N/A",
      timings: row["Working Hours"] || "N/A"
    }));

    // Geoapify Geocoding for places / general spaces in user query
    let mappedGeoPlaces = [];
    const queryLower = userMessage.toLowerCase();
    const isLocationQuery = 
      queryLower.includes("where is") || 
      queryLower.includes("locate") || 
      queryLower.includes("find") || 
      queryLower.includes("directions") || 
      queryLower.includes("reach") || 
      queryLower.includes("distance") ||
      entities.location;

    if (isLocationQuery) {
      try {
        const queryText = entities.location || userMessage.replace(/(where is|locate|find|directions to|how to reach|distance to|distance from)/gi, "").trim();
        if (queryText.length > 2) {
          console.log(`[searchData] Querying Geoapify geocode search for: "${queryText}"`);
          const geoRes = await geocode(queryText);
          const results = geoRes?.data?.results || [];
          mappedGeoPlaces = results.slice(0, 3).map(item => ({
            id: item.place_id || `geo-${item.lon}-${item.lat}`,
            name: item.name || item.formatted?.split(",")[0] || queryText,
            category: "Location/Space",
            description: `Location details: ${item.formatted || "N/A"}. Result Type: ${item.result_type || "N/A"}. State: ${item.state || "N/A"}, Country: ${item.country || "N/A"}.`,
            rating: null,
            trustScore: 100,
            verified: true,
            address: item.formatted,
            contact: "N/A",
            timings: "N/A"
          }));
        }
      } catch (err) {
        console.error("Geoapify general geocode search error:", err.message);
      }
    }

    return [...mappedGeoPlaces, ...mappedBiz, ...mappedEvents, ...mappedSchemes, ...mappedOffices];
  } catch (error) {
    console.error("SEARCH SERVICE ERROR:", error);
    return [];
  }
};