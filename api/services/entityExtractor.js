//3. Retrieve Keywords from Query
//Simple Regex for Now upgrade to NLP, embedding later

export const extractEntities = (message) => {

  // convert to lowercase
  const text = message.toLowerCase();

  // final extracted object
  const entities = {
    category: null,
    foodItem: null,
    budget: null,
    location: null,
    openNow: false,
    sortBy: null,
    language: null,
    governmentDepartment: null,
    schemeType: null,
    eventType: null,
  };

  // -----------------------------
  // CATEGORY DETECTION
  // -----------------------------

  const foodKeywords = [
    "biryani",
    "pizza",
    "burger",
    "restaurant",
    "food",
    "cafe",
    "hotel"
  ];

  const hospitalKeywords = [
    "hospital",
    "clinic",
    "doctor",
    "medical"
  ];

  const governmentKeywords = [
    "scheme",
    "yojana",
    "government",
    "office",
    "pension",
    "goverment benefit"
  ];

  const eventKeywords = [
    "event",
    "concert",
    "festival",
    "show"
  ];

  // FOOD
  if (
    foodKeywords.some(word =>
      text.includes(word)
    )
  ) {
    entities.category = "food";
  }

  // HEALTHCARE
  if (
    hospitalKeywords.some(word =>
      text.includes(word)
    )
  ) {
    entities.category = "healthcare";
  }

  // GOVERNMENT
  if (
    governmentKeywords.some(word =>
      text.includes(word)
    )
  ) {
    entities.category = "government";
  }

  // EVENTS
  if (
    eventKeywords.some(word =>
      text.includes(word)
    )
  ) {
    entities.category = "events";
  }

  // -----------------------------
  // FOOD ITEM DETECTION
  // -----------------------------

  const foodItems = [
    "biryani",
    "pizza",
    "burger",
    "vada pav",
    "ice cream",
    "coffee",
    "tea",
    "sandwich"
  ];

  foodItems.forEach(item => {
    if (text.includes(item)) {
      entities.foodItem = item;
    }
  });

  // -----------------------------
  // BUDGET EXTRACTION
  // -----------------------------

  // examples:
  // under 200
  // below 500
  // less than 300

  const budgetRegex =
    /(under|below|less than)\s?₹?\s?(\d+)/;

  const budgetMatch =
    text.match(budgetRegex);

  if (budgetMatch) {
    entities.budget =
      parseInt(budgetMatch[2]);
  }

  // direct number like:
  // biryani 200

  if (!entities.budget) {

    const directNumber =
      text.match(/₹?\s?(\d+)/);

    if (directNumber) {
      entities.budget =
        parseInt(directNumber[1]);
    }
  }

  // -----------------------------
  // LOCATION EXTRACTION
  // -----------------------------

  const locations = [
    "station",
    "railway station",
    "bus stand",
    "amravati",
    "rajapeth",
    "badnera",
    "camp",
    "college road"
  ];

  locations.forEach(place => {
    if (text.includes(place)) {
      entities.location = place;
    }
  });

  // -----------------------------
  // OPEN NOW DETECTION
  // -----------------------------

  if (
    text.includes("open now") ||
    text.includes("currently open")
  ) {
    entities.openNow = true;
  }

  // -----------------------------
  // SORTING DETECTION
  // -----------------------------

  if (
    text.includes("best") ||
    text.includes("top rated")
  ) {
    entities.sortBy = "rating";
  }

  if (
    text.includes("nearest") ||
    text.includes("nearby")
  ) {
    entities.sortBy = "distance";
  }

  if (
    text.includes("cheap") ||
    text.includes("affordable")
  ) {
    entities.sortBy = "price_low";
  }

  // -----------------------------
  // GOVERNMENT SCHEME TYPE
  // -----------------------------

  if (
    text.includes("student")
  ) {
    entities.schemeType = "students";
  }

  if (
    text.includes("farmer")
  ) {
    entities.schemeType = "farmers";
  }

  if (
    text.includes("women")
  ) {
    entities.schemeType = "women";
  }

  if (
    text.includes("senior citizen")
  ) {
    entities.schemeType =
      "senior_citizens";
  }

  // -----------------------------
  // EVENT TYPE
  // -----------------------------

  if (
    text.includes("music")
  ) {
    entities.eventType = "music";
  }

  if (
    text.includes("startup")
  ) {
    entities.eventType = "startup";
  }

  if (
    text.includes("college")
  ) {
    entities.eventType = "college";
  }

  return entities;
};