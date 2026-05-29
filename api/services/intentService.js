//2. Detect intent of User from Query
// Change keyword Intent extractor to LLM intent Extractor
export const detectIntent = (message) => {
  const msg = message.toLowerCase();

  if (
    msg.includes("hospital") ||
    msg.includes("clinic")
  ) {
    return "healthcare_search";
  }

  if (
    msg.includes("biryani") ||
    msg.includes("restaurant")
  ) {
    return "food_search";
  }

  if (
    msg.includes("scheme") ||
    msg.includes("yojana")
  ) {
    return "government_scheme";
  }

  if (
    msg.includes("event")
  ) {
    return "event_search";
  }

  return "general";
};