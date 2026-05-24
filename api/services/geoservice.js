import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const KEY = process.env.GEOAPIFY_KEY;

// Mock fallback databases
const fallbackHospitals = {
  features: [
    {
      type: "Feature",
      properties: {
        place_id: "hosp-pdmc",
        name: "PDMC Super Specialty Hospital",
        address_line1: "Panchavati Road",
        formatted: "Panchavati Road, Amravati, Maharashtra 444603",
        categories: ["healthcare.hospital"]
      },
      geometry: { type: "Point", coordinates: [77.7533, 20.9415] }
    },
    {
      type: "Feature",
      properties: {
        place_id: "hosp-irwin",
        name: "Irwin Government Hospital",
        address_line1: "Irwin Hospital Road",
        formatted: "Irwin Hospital Road, Amravati, Maharashtra 444601",
        categories: ["healthcare.hospital"]
      },
      geometry: { type: "Point", coordinates: [77.7725, 20.9332] }
    },
    {
      type: "Feature",
      properties: {
        place_id: "hosp-deopujari",
        name: "Radhabai Deopujari Hospital",
        address_line1: "Rajkamal Square",
        formatted: "Rajkamal Square, Amravati, Maharashtra 444601",
        categories: ["healthcare.hospital"]
      },
      geometry: { type: "Point", coordinates: [77.7812, 20.9298] }
    }
  ]
};

const fallbackFood = {
  features: [
    {
      type: "Feature",
      properties: {
        place_id: "food-varhadi",
        name: "Varhadi That Restaurant",
        address_line1: "Badnera Road, Near Rajapeth",
        formatted: "Badnera Road, Near Rajapeth, Amravati, Maharashtra 444601",
        categories: ["catering.restaurant"]
      },
      geometry: { type: "Point", coordinates: [77.7845, 20.9388] }
    },
    {
      type: "Feature",
      properties: {
        place_id: "food-urban",
        name: "The Urban Cafe",
        address_line1: "Panchavati Square",
        formatted: "Panchavati Square, Amravati, Maharashtra 444603",
        categories: ["catering.cafe"]
      },
      geometry: { type: "Point", coordinates: [77.7688, 20.9455] }
    },
    {
      type: "Feature",
      properties: {
        place_id: "food-panchavati",
        name: "Panchavati Dining Hall",
        address_line1: "Panchavati Square",
        formatted: "Panchavati Square, Amravati, Maharashtra 444603",
        categories: ["catering.restaurant"]
      },
      geometry: { type: "Point", coordinates: [77.7521, 20.9422] }
    }
  ]
};

const fallbackTourism = {
  features: [
    {
      type: "Feature",
      properties: {
        place_id: "rec-ambadevi",
        name: "Ambadevi Temple",
        address_line1: "Gandhi Square",
        formatted: "Gandhi Square, Amravati, Maharashtra 444601",
        categories: ["tourism.sights.temple"]
      },
      geometry: { type: "Point", coordinates: [77.7796, 20.9255] }
    },
    {
      type: "Feature",
      properties: {
        place_id: "rec-chhatri",
        name: "Chhatri Talao Scenic Spot",
        address_line1: "Chhatri Talao Road",
        formatted: "Chhatri Talao Road, Amravati, Maharashtra 444606",
        categories: ["tourism.attraction"]
      },
      geometry: { type: "Point", coordinates: [77.8012, 20.9122] }
    },
    {
      type: "Feature",
      properties: {
        place_id: "rec-wadali",
        name: "Wadali Garden & Lake",
        address_line1: "Wadali Camp Road",
        formatted: "Wadali Camp Road, Amravati, Maharashtra 444602",
        categories: ["tourism.attraction"]
      },
      geometry: { type: "Point", coordinates: [77.8188, 20.9411] }
    }
  ]
};

export const geocode = async (address) => {
  try {
    return await axios.get("https://api.geoapify.com/v1/geocode/search", {
      params: { text: address, apiKey: KEY }
    });
  } catch (error) {
    console.error("Geoapify geocode failed, returning mock:", error.message);
    return {
      data: {
        results: [
          {
            name: address || "Amravati",
            country: "India",
            state: "Maharashtra",
            city: "Amravati",
            lon: 77.7796,
            lat: 20.9374,
            formatted: `${address || "Amravati"}, Amravati, Maharashtra, India`,
            address_line1: address || "Amravati",
            address_line2: "Maharashtra, India"
          }
        ]
      }
    };
  }
};

export const reverse = async (lat, lng) => {
  try {
    return await axios.get("https://api.geoapify.com/v1/geocode/reverse", {
      params: { lat, lon: lng, apiKey: KEY }
    });
  } catch (error) {
    console.error("Geoapify reverse failed, returning mock:", error.message);
    return {
      data: {
        results: [
          {
            name: "Amravati Local Area",
            city: "Amravati",
            state: "Maharashtra",
            country: "India",
            formatted: "Amravati, Maharashtra, India"
          }
        ]
      }
    };
  }
};

export const places = async (lat, lng, categories = "commercial") => {
  try {
    return await axios.get("https://api.geoapify.com/v2/places", {
      params: {
        categories,
        filter: `circle:${lng},${lat},5000`,
        limit: 20,
        apiKey: KEY
      }
    });
  } catch (error) {
    console.error("Geoapify places failed, returning mock:", error.message);
    const cats = categories || "";
    if (cats.includes("hospital")) {
      return { data: fallbackHospitals };
    } else if (cats.includes("restaurant") || cats.includes("cafe") || cats.includes("catering")) {
      return { data: fallbackFood };
    } else {
      return { data: fallbackTourism };
    }
  }
};

export const route = async (start, end) => {
  try {
    return await axios.get("https://api.geoapify.com/v1/routing", {
      params: { waypoints: `${start}|${end}`, mode: "drive", apiKey: KEY }
    });
  } catch (error) {
    console.error("Geoapify route failed, returning mock:", error.message);
    return {
      data: {
        features: [
          {
            type: "Feature",
            properties: {
              distance: 3500,
              time: 420
            },
            geometry: {
              type: "LineString",
              coordinates: [
                start.split(",").map(Number).reverse(),
                end.split(",").map(Number).reverse()
              ]
            }
          }
        ]
      }
    };
  }
};