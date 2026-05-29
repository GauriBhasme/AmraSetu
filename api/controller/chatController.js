import {
  answerGeneralQuestion,
  answerSchemeQuery,
  answerOfficeQuery,
  detectAIIntent,
} from "../services/aiService.js";
import {
  geocode,
  places as fetchGeoPlaces,
} from "../services/geoservice.js";
import { calculateTransportOptions } from "./transportController.js";
import { supabaseAdmin } from "../config/supabase.js";
const DEFAULT_LOCATION = {
  lat: 20.9374,
  lng: 77.7796,
  label: "Amravati, Maharashtra",
};

const GEOAPIFY_CATEGORIES = {
  hospital: "healthcare.hospital,healthcare.clinic_or_praxis",
  healthcare: "healthcare",
  clinic: "healthcare.clinic_or_praxis",
  pharmacy: "healthcare.pharmacy",
  room_rent: "accommodation",
  rent_room: "accommodation",
  pg: "accommodation",
  hostel: "accommodation.hostel",
  hotel: "accommodation.hotel",
  accommodation: "accommodation",
  cafe: "catering.cafe,commercial.food_and_drink.coffee_and_tea",
  restaurant: "catering.restaurant",
  food: "catering.restaurant,catering.cafe",
  temple: "religion,tourism",
  office: "service",
  government_office: "service",
  college: "education",
  school: "education.school",
  education: "education",
  atm: "commercial.atm",
  bank: "commercial.bank",
  shop: "commercial",
  mall: "commercial.shopping_mall",
  park: "leisure.park",
  parks: "leisure.park",
  garden: "leisure.park",
  gardens: "leisure.park",
  playground: "leisure.playground",
  recreation: "leisure",
  police: "service",
  transport: "public_transport",
  business: "commercial",
  service: "service,commercial",
};

const toNumber = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const getSearchCenter = async ({ intent, lat, lng }) => {
  const requestLat = toNumber(lat);
  const requestLng = toNumber(lng);

  if (intent.location) {
    const geoResponse = await geocode(
      `${intent.location}, Amravati, Maharashtra, India`
    );
    const first =
      geoResponse?.data?.features?.[0]?.properties ||
      geoResponse?.data?.results?.[0];

    const placeLat = toNumber(first?.lat);
    const placeLng = toNumber(first?.lon);

    if (placeLat !== null && placeLng !== null) {
      return {
        lat: placeLat,
        lng: placeLng,
        label: first?.formatted || intent.location,
      };
    }
  }

  if (requestLat !== null && requestLng !== null) {
    return {
      lat: requestLat,
      lng: requestLng,
      label: "Your current location",
    };
  }

  return DEFAULT_LOCATION;
};

const haversineKm = (from, to) => {
  if (!from?.lat || !from?.lng || !to?.lat || !to?.lng) {
    return null;
  }

  const earthRadiusKm = 6371;
  const dLat = ((to.lat - from.lat) * Math.PI) / 180;
  const dLng = ((to.lng - from.lng) * Math.PI) / 180;
  const lat1 = (from.lat * Math.PI) / 180;
  const lat2 = (to.lat * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) *
      Math.cos(lat2) *
      Math.sin(dLng / 2) ** 2;

  return Math.round(earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
};

const trustScoreFor = (place) => {
  let score = 3.8;
  if (place.name && place.name !== "Unnamed place") score += 0.4;
  if (place.address) score += 0.3;
  if (place.contact) score += 0.2;
  if (place.category) score += 0.2;
  return Math.min(5, Math.round(score * 10) / 10);
};

const normalizePlace = (feature, center) => {
  const props = feature?.properties || {};
  const [lon, lat] = feature?.geometry?.coordinates || [
    props.lon,
    props.lat,
  ];
  const placeLocation = {
    lat: toNumber(props.lat) ?? toNumber(lat),
    lng: toNumber(props.lon) ?? toNumber(lon),
  };
  const raw = props.datasource?.raw || {};
  const contact =
    raw.phone ||
    raw.contact_phone ||
    props.phone ||
    props.contact_phone ||
    null;
  const category =
    props.categories?.[0] ||
    props.category ||
    props.datasource?.sourcename ||
    "service";
  const distanceKm =
    props.distance !== undefined
      ? Math.round((Number(props.distance) / 1000) * 10) / 10
      : haversineKm(center, placeLocation);

  const normalized = {
    id:
      props.place_id ||
      props.osm_id ||
      `${props.name || "place"}-${placeLocation.lat}-${placeLocation.lng}`,
    name: props.name || props.address_line1 || "Unnamed place",
    address:
      props.formatted ||
      props.address_line2 ||
      props.address_line1 ||
      "Address not available",
    contact,
    category,
    distanceKm,
    trustScore: null,
    lat: placeLocation.lat,
    lng: placeLocation.lng,
    mapUrl:
      placeLocation.lat && placeLocation.lng
        ? `https://www.google.com/maps?q=${placeLocation.lat},${placeLocation.lng}`
        : null,
  };

  normalized.trustScore = trustScoreFor(normalized);
  return normalized;
};

const searchNearbyPlaces = async ({ intent, lat, lng }) => {
  const center = await getSearchCenter({ intent, lat, lng });
  const normalizedCategory =
    GEOAPIFY_CATEGORIES[intent.category] ||
    GEOAPIFY_CATEGORIES.service;

  const geoResponse = await fetchGeoPlaces(
    center.lat,
    center.lng,
    normalizedCategory
  );
  const features = geoResponse?.data?.features || [];

  const query = intent?.query || "";

let limit = 5;

if (
  /\b(top\s*10|top ten|show more|more places|all places|all results)\b/i.test(query)
) {
  limit = 10;
}

return {
  center,
  geoapifyCategories: normalizedCategory,
  places: features
    .map((feature) => normalizePlace(feature, center))
    .filter((place) => place.lat && place.lng)
    .slice(0, limit),
};
};

export const sendMessage = async (req, res) => {
  try {
    const {
      message,
      language = "English",
      lat,
      lng,
      history = [],
    } = req.body || {};

    if (!message || !String(message).trim()) {
      return res.status(400).json({
        success: false,
        type: "error",
        reply: "Please enter a message.",
      });
    }

   const rawMessage = String(message).trim();

const normalized = rawMessage
  .toLowerCase()
  .trim()
  .replace(/\s+/g, " ");

let ai = null;

let { data: faq, error: faqError } = await supabaseAdmin
  .from("faq_queries")
  .select("*")
  .eq("question", normalized)
  .maybeSingle();

if (!faq) {
  const { data: fuzzyFaq } = await supabaseAdmin
    .from("faq_queries")
    .select("*")
    .ilike("question", `%${normalized}%`)
    .limit(1)
    .maybeSingle();

  faq = fuzzyFaq;
}

if (faqError) {
  console.error("FAQ ERROR:", faqError);
}

console.log("FAQ RESULT:", faq);

if (faq) {
  console.log("FAQ HIT:", faq.question);
  console.log("FAQ SEARCH QUERY:", faq.search_query);

  ai = {
    intent: "location_search",
    category: faq.category || "service",
    location: faq.search_query,
    query: faq.search_query,
  };
}
if (!ai) {
  ai = await detectAIIntent({
    message: rawMessage,
    language,
    history: Array.isArray(history) ? history : [],
  });
}
    if (ai.intent === "location_search") {
      const locationResult = await searchNearbyPlaces({
        intent: ai,
        lat,
        lng,
      });

      return res.status(200).json({
        success: true,
        type: "location_search",
        intent: ai,
        reply: `I found ${locationResult.places.length} nearby ${ai.category.replace(/_/g, " ")} places.`,
        places: locationResult.places,
        center: locationResult.center,
        geoapifyCategories: locationResult.geoapifyCategories,
      });
    }

    if (ai.intent === "chat") {
      const reply =
        ai.reply ||
        (await answerGeneralQuestion({
          message: String(message).trim(),
          language,
          history: Array.isArray(history) ? history : [],
        }));

      return res.status(200).json({
        success: true,
        type: "chat",
        intent: ai,
        reply,
        places: [],
      });
    }

    if (ai.intent === "scheme_search") {
      const reply = await answerSchemeQuery({
        message: String(message).trim(),
        language,
        history: Array.isArray(history) ? history : [],
      });

      return res.status(200).json({
        success: true,
        type: "scheme_search",
        intent: ai,
        reply,
        places: [],
      });
    }

    if (ai.intent === "office_search") {
      const reply = await answerOfficeQuery({
        message: String(message).trim(),
        language,
        history: Array.isArray(history) ? history : [],
      });

      return res.status(200).json({
        success: true,
        type: "office_search",
        intent: ai,
        reply,
        places: [],
      });
    }

    if (ai.intent === "transport_search") {
      const fromParam = ai.from || null;
      const toParam = ai.to || null;

      const transportResult = await calculateTransportOptions({
        from: fromParam,
        to: toParam,
        fromLat: fromParam ? null : lat,
        fromLng: fromParam ? null : lng,
      });

      let reply = `Here are the travel options to get to **${transportResult.to}**:\n\n`;
      transportResult.options.forEach(opt => {
        const costStr = opt.type === "Walking" ? "Free" : `₹${opt.estimatedCostMin} - ₹${opt.estimatedCostMax}`;
        const tagStr = opt.tag ? ` *(${opt.tag})*` : "";
        reply += `${opt.icon} **${opt.type}**: ${costStr} | ⏱ ${opt.estimatedTime} mins${tagStr}\n`;
      });
      reply += `\n💡 *Practical Suggestion*: ${transportResult.contextualTips[0]}`;

      return res.status(200).json({
        success: true,
        type: "transport_search",
        intent: ai,
        reply,
        places: [],
        transport: transportResult,
      });
    }

    return res.status(200).json({
      success: true,
      type: ai.intent || "chat",
      intent: ai,
      reply:
        "I understood your request, but this part is not connected yet. Please try asking a general question or search for nearby places.",
      places: [],
    });
  } catch (error) {
    console.error("Chat Controller Error:", error);

    return res.status(500).json({
      success: false,
      type: "error",
      reply:
        "Sorry, I could not process that request right now. Please try again.",
      places: [],
    });
  }
};
