// Transport Controller for AmraSetu
// Handles searching travel options, routing calculations, and fare estimations.

import * as geo from "../services/geoservice.js";
import { estimateTransport } from "../services/transportEstimator.js";
import { supabaseAdmin } from "../config/supabase.js";

// Helper for straight-line distance if routing API fails
const calculateHaversineDistance = (lat1, lon1, lat2, lon2) => {
  if (!lat1 || !lon1 || !lat2 || !lon2) return null;
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10; // Round to 1 decimal place
};

export const calculateTransportOptions = async ({ from, to, fromLat, fromLng, toLat, toLng }) => {
  let startCoords = null;
  let endCoords = null;
  let fromName = from || "Current Location";
  let toName = to || "Destination";

  // 1. Resolve Start Coordinates
  if (fromLat && fromLng) {
    startCoords = { lat: Number(fromLat), lng: Number(fromLng) };
    if (!from || from === "Current Location") {
      try {
        const revRes = await geo.reverse(startCoords.lat, startCoords.lng);
        const result = revRes?.data?.results?.[0];
        if (result) {
          fromName = result.address_line1 || result.formatted || "Current Location";
          if (result.suburb) fromName = result.suburb;
          else if (result.neighbourhood) fromName = result.neighbourhood;
          else if (result.village) fromName = result.village;
        }
      } catch (e) {
        console.warn("Reverse geocode failed for start:", e.message);
      }
    }
  } else if (fromName && fromName !== "Current Location") {
    try {
      const geoRes = await geo.geocode(`${fromName}, Amravati, Maharashtra, India`);
      const first = geoRes?.data?.results?.[0] || geoRes?.data?.features?.[0]?.properties;
      if (first) {
        startCoords = { lat: Number(first.lat), lng: Number(first.lon || first.lng) };
        fromName = first.name || first.formatted || fromName;
      }
    } catch (e) {
      console.warn("Geocode failed for start location:", e.message);
    }
  }

  // 2. Resolve End Coordinates
  if (toLat && toLng) {
    endCoords = { lat: Number(toLat), lng: Number(toLng) };
    if (!to) {
      try {
        const revRes = await geo.reverse(endCoords.lat, endCoords.lng);
        const result = revRes?.data?.results?.[0];
        if (result) {
          toName = result.address_line1 || result.formatted || "Destination";
          if (result.suburb) toName = result.suburb;
          else if (result.neighbourhood) toName = result.neighbourhood;
        }
      } catch (e) {
        console.warn("Reverse geocode failed for destination:", e.message);
      }
    }
  } else if (toName && toName !== "Destination") {
    try {
      const geoRes = await geo.geocode(`${toName}, Amravati, Maharashtra, India`);
      const first = geoRes?.data?.results?.[0] || geoRes?.data?.features?.[0]?.properties;
      if (first) {
        endCoords = { lat: Number(first.lat), lng: Number(first.lon || first.lng) };
        toName = first.name || first.formatted || toName;
      }
    } catch (e) {
      console.warn("Geocode failed for end location:", e.message);
    }
  }

  // Fallbacks
  if (!startCoords) {
    startCoords = { lat: 20.9374, lng: 77.7796 }; // Amravati Center
  }
  if (!endCoords) {
    endCoords = { lat: 20.9332, lng: 77.7515 }; // Amravati Station
  }

  // 3. Compute Distance and Duration
  let distanceKm = 0;
  let durationMin = 0;
  let routeGeometry = [];

  try {
    const startStr = `${startCoords.lat},${startCoords.lng}`;
    const endStr = `${endCoords.lat},${endCoords.lng}`;
    const routeRes = await geo.route(startStr, endStr);
    const data = routeRes?.data || routeRes;
    const feature = data?.features?.[0];

    if (feature) {
      const distMeters = feature.properties?.distance || 0;
      const durSeconds = feature.properties?.time || 0;
      distanceKm = Math.round((distMeters / 1000) * 10) / 10;
      durationMin = Math.round(durSeconds / 60);

      const rawCoords = feature.geometry?.coordinates || [];
      if (feature.geometry?.type === "LineString") {
        routeGeometry = rawCoords.map(([lon, lat]) => [lat, lon]);
      } else if (feature.geometry?.type === "MultiLineString") {
        routeGeometry = rawCoords.flatMap(segment => segment.map(([lon, lat]) => [lat, lon]));
      }
    } else {
      distanceKm = calculateHaversineDistance(startCoords.lat, startCoords.lng, endCoords.lat, endCoords.lng);
      durationMin = Math.max(2, Math.round(distanceKm * 2.4));
      routeGeometry = [
        [startCoords.lat, startCoords.lng],
        [endCoords.lat, endCoords.lng]
      ];
    }
  } catch (routeError) {
    console.error("Routing calculation failed, using Haversine fallback:", routeError.message);
    distanceKm = calculateHaversineDistance(startCoords.lat, startCoords.lng, endCoords.lat, endCoords.lng);
    durationMin = Math.max(2, Math.round(distanceKm * 2.4));
    routeGeometry = [
      [startCoords.lat, startCoords.lng],
      [endCoords.lat, endCoords.lng]
    ];
  }

  // 4. Generate dynamic estimates
  let options = estimateTransport(distanceKm, durationMin);

  // 5. Query Supabase
  try {
    const cleanWord = (name) => name.split(",")[0].trim();
    const fromClean = cleanWord(fromName);
    const toClean = cleanWord(toName);

    const { data: dbRoutes, error: dbError } = await supabaseAdmin
      .from("transport_routes")
      .select("*")
      .ilike("from_location", `%${fromClean}%`)
      .ilike("to_location", `%${toClean}%`);

    if (!dbError && dbRoutes && dbRoutes.length > 0) {
      options = options.map(opt => {
        const matchingDb = dbRoutes.find(
          db => db.transport_type.toLowerCase() === opt.type.toLowerCase()
        );

        if (matchingDb) {
          return {
            ...opt,
            estimatedCostMin: matchingDb.estimated_cost_min,
            estimatedCostMax: matchingDb.estimated_cost_max,
            estimatedTime: matchingDb.estimated_time || opt.estimatedTime,
            distance: Number(matchingDb.distance) || opt.distance,
            availability: matchingDb.availability || opt.availability,
            verified: matchingDb.verified !== undefined ? matchingDb.verified : opt.verified,
            popularityScore: Number(matchingDb.popularity_score) || opt.popularityScore,
            isFromDb: true,
          };
        }
        return opt;
      });
    }
  } catch (dbQueryError) {
    console.warn("Supabase transport_routes query failed (falling back entirely to dynamic formulas):", dbQueryError.message);
  }

  // 6. Calculate Transit Hubs
  const AMRAVATI_TRANSIT_HUBS = [
    { name: "Amravati Railway Station", type: "Railway Station", lat: 20.9332, lng: 77.7515 },
    { name: "Badnera Railway Station Junction", type: "Railway Junction", lat: 20.8615, lng: 77.7210 },
    { name: "Rajapeth Bus Stop / Stand", type: "Bus Stand", lat: 20.9258, lng: 77.7645 },
    { name: "Jaistambh Chowk Auto Stand", type: "Auto Stand", lat: 20.9338, lng: 77.7588 },
    { name: "Panchavati Square Bus Stop", type: "Bus Stop", lat: 20.9439, lng: 77.7562 },
    { name: "Irwin Government Hospital Auto Stand", type: "Auto Stand", lat: 20.9351, lng: 77.7610 },
    { name: "MSRTC Central Bus Terminal", type: "Major Bus Station", lat: 20.9318, lng: 77.7595 }
  ];

  const nearbyTransit = AMRAVATI_TRANSIT_HUBS.map(hub => {
    const dist = calculateHaversineDistance(startCoords.lat, startCoords.lng, hub.lat, hub.lng);
    return { ...hub, distanceKm: dist };
  })
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, 3);

  // 7. Contextual tips
  let contextualTips = [];
  const lowerTo = toName.toLowerCase();
  
  if (lowerTo.includes("collector") || lowerTo.includes("court") || lowerTo.includes("office") || lowerTo.includes("tehsil")) {
    contextualTips.push("Buses stop right outside main government offices. Auto rickshaws charge standard rates, but shared autos are cheaper if dropping at nearby squares.");
  }
  if (lowerTo.includes("hospital") || lowerTo.includes("clinic") || lowerTo.includes("medical")) {
    contextualTips.push("Irwin Government Hospital has 24/7 auto availability. Cabs can drop you right inside the clinic gates.");
  }
  if (lowerTo.includes("station") || lowerTo.includes("badnera")) {
    contextualTips.push("Avoid taking unmetered single autos from station exits. Walk 100 meters to the main road to catch highly frequent Shared Autos for 1/5th the price!");
  }

  return {
    success: true,
    type: "transport_search",
    from: fromName,
    to: toName,
    fromCoords: startCoords,
    toCoords: endCoords,
    distanceKm,
    durationMin,
    routeGeometry,
    options,
    nearbyTransit,
    contextualTips: contextualTips.length > 0 ? contextualTips : [
      "Shared autos are the lifeline of Amravati. For trips under 5km, they cost only ₹20-₹30.",
      "Always confirm the fare with the Auto driver before starting your trip."
    ]
  };
};

export const searchTransport = async (req, res) => {
  try {
    const { from, to, fromLat, fromLng, toLat, toLng } = req.query;

    if ((!from && (!fromLat || !fromLng)) || (!to && (!toLat || !toLng))) {
      return res.status(400).json({
        success: false,
        message: "Missing travel parameters. Please specify start and end locations.",
      });
    }

    const results = await calculateTransportOptions({ from, to, fromLat, fromLng, toLat, toLng });
    return res.json(results);

  } catch (error) {
    console.error("Transport Search Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error calculating travel routes.",
    });
  }
};
