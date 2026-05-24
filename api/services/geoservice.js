import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

// API Key
const KEY =
  process.env.GEOAPIFY_KEY ||
  process.env.GEOAPIFY_API_KEY;

// -----------------------------
// Mock fallback databases
// -----------------------------

const fallbackHospitals = {
  features: [
    {
      type: "Feature",
      properties: {
        place_id: "hosp-pdmc",
        name: "PDMC Super Specialty Hospital",
        address_line1: "Panchavati Road",
        formatted:
          "Panchavati Road, Amravati, Maharashtra 444603",
        categories: ["healthcare.hospital"],
      },
      geometry: {
        type: "Point",
        coordinates: [77.7533, 20.9415],
      },
    },

    {
      type: "Feature",
      properties: {
        place_id: "hosp-irwin",
        name: "Irwin Government Hospital",
        address_line1: "Irwin Hospital Road",
        formatted:
          "Irwin Hospital Road, Amravati, Maharashtra 444601",
        categories: ["healthcare.hospital"],
      },
      geometry: {
        type: "Point",
        coordinates: [77.7725, 20.9332],
      },
    },
  ],
};

const fallbackFood = {
  features: [
    {
      type: "Feature",
      properties: {
        place_id: "food-varhadi",
        name: "Varhadi That Restaurant",
        address_line1:
          "Badnera Road, Near Rajapeth",
        formatted:
          "Badnera Road, Near Rajapeth, Amravati, Maharashtra 444601",
        categories: [
          "catering.restaurant",
        ],
      },
      geometry: {
        type: "Point",
        coordinates: [77.7845, 20.9388],
      },
    },

    {
      type: "Feature",
      properties: {
        place_id: "food-urban",
        name: "The Urban Cafe",
        address_line1:
          "Panchavati Square",
        formatted:
          "Panchavati Square, Amravati, Maharashtra 444603",
        categories: ["catering.cafe"],
      },
      geometry: {
        type: "Point",
        coordinates: [77.7688, 20.9455],
      },
    },
  ],
};

const fallbackTourism = {
  features: [
    {
      type: "Feature",
      properties: {
        place_id: "rec-ambadevi",
        name: "Ambadevi Temple",
        address_line1:
          "Gandhi Square",
        formatted:
          "Gandhi Square, Amravati, Maharashtra 444601",
        categories: [
          "tourism.sights.temple",
        ],
      },
      geometry: {
        type: "Point",
        coordinates: [77.7796, 20.9255],
      },
    },

    {
      type: "Feature",
      properties: {
        place_id: "rec-wadali",
        name: "Wadali Garden & Lake",
        address_line1:
          "Wadali Camp Road",
        formatted:
          "Wadali Camp Road, Amravati, Maharashtra 444602",
        categories: [
          "tourism.attraction",
        ],
      },
      geometry: {
        type: "Point",
        coordinates: [77.8188, 20.9411],
      },
    },
  ],
};

// -----------------------------
// Geocode
// -----------------------------

export const geocode = async (
  address
) => {
  try {
    return await axios.get(
      "https://api.geoapify.com/v1/geocode/search",
      {
        params: {
          text: address,
          apiKey: KEY,
        },
      }
    );
  } catch (error) {
    console.error(
      "Geoapify geocode failed:",
      error.message
    );

    return {
      data: {
        results: [
          {
            name:
              address || "Amravati",
            country: "India",
            state: "Maharashtra",
            city: "Amravati",
            lon: 77.7796,
            lat: 20.9374,
            formatted: `${
              address || "Amravati"
            }, Maharashtra, India`,
          },
        ],
      },
    };
  }
};

// -----------------------------
// Reverse Geocode
// -----------------------------

export const reverse = async (
  lat,
  lng
) => {
  try {
    return await axios.get(
      "https://api.geoapify.com/v1/geocode/reverse",
      {
        params: {
          lat,
          lon: lng,
          apiKey: KEY,
        },
      }
    );
  } catch (error) {
    console.error(
      "Geoapify reverse failed:",
      error.message
    );

    return {
      data: {
        results: [
          {
            city: "Amravati",
            state: "Maharashtra",
            country: "India",
            formatted:
              "Amravati, Maharashtra, India",
          },
        ],
      },
    };
  }
};

// -----------------------------
// Places API
// -----------------------------

export const places = async (
  lat,
  lng,
  categories = "commercial"
) => {
  try {
    return await axios.get(
      "https://api.geoapify.com/v2/places",
      {
        params: {
          categories,
          filter: `circle:${lng},${lat},5000`,
          limit: 20,
          apiKey: KEY,
        },
      }
    );
  } catch (error) {
    console.error(
      "Geoapify places failed:",
      error.message
    );

    const cats =
      categories.toLowerCase();

    if (cats.includes("hospital")) {
      return {
        data: fallbackHospitals,
      };
    }

    if (
      cats.includes("restaurant") ||
      cats.includes("cafe")
    ) {
      return {
        data: fallbackFood,
      };
    }

    return {
      data: fallbackTourism,
    };
  }
};

// -----------------------------
// Routing API
// -----------------------------

export const route = async (
  start,
  end
) => {
  try {
    return await axios.get(
      "https://api.geoapify.com/v1/routing",
      {
        params: {
          waypoints: `${start}|${end}`,
          mode: "drive",
          apiKey: KEY,
        },
      }
    );
  } catch (error) {
    console.error(
      "Geoapify route failed:",
      error.message
    );

    return {
      data: {
        features: [
          {
            type: "Feature",
            properties: {
              distance: 3500,
              time: 420,
            },

            geometry: {
              type: "LineString",
              coordinates: [
                start
                  .split(",")
                  .map(Number)
                  .reverse(),

                end
                  .split(",")
                  .map(Number)
                  .reverse(),
              ],
            },
          },
        ],
      },
    };
  }
};