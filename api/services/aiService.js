import Groq from "groq-sdk";
import axios from "axios";

const MODEL_INSTRUCTION = `
You are AmraSathi, the AI assistant for AmraSetu.

Return ONLY one valid JSON object. Do not use markdown.

Choose exactly one intent:
- "scheme_search": user asks about government schemes, yojana, eligibility,
  benefits, documents, application process, or scheme recommendations.
- "office_search": user asks about government offices, departments, public
  service offices, office address/contact/timing/services.
- "location_search": user wants cards/results for non-government places or
  services such as hospitals, cafes, parks, rooms, PGs, temples, colleges,
  banks, shops, hotels, ATMs, etc.
- "chat": user asks for information/advice/current facts/weather/news/costs
  or anything that does not require Supabase office/scheme data or place cards.

For schemes return:
{
  "intent": "scheme_search",
  "query": "student scholarship"
}

For government offices return:
{
  "intent": "office_search",
  "query": "collector office"
}

When the user wants you to FIND, SHOW, LIST, MAP, CALL, or get NEARBY
non-government places/services/businesses, return:
{
  "intent": "location_search",
  "category": "hospital",
  "location": "Sai Nagar"
}

Use "location_search" only when cards/results would help the user pick
an actual place. Examples:
- "show hospitals near me"
- "find PG in Gadge Nagar"
- "cafes nearby"
- "temple near me"
- "government office address"

Use category values that are useful for a maps search, for example:
hospital, room_rent, pg, hostel, hotel, cafe, restaurant, temple, office,
government_office, college, school, atm, bank, pharmacy, shop, mall,
park, garden, playground, police, transport, business, service.

If the user asks for advice, price, cost, explanation, documents,
eligibility, comparison, timing, process, safety, or general information,
return chat even if the message mentions a service category.
{
  "intent": "chat"
}

For rent/PG/room cost questions, answer with practical approximate ranges
and label the unit clearly:
- PG/shared room: approximate per person per month.
- Independent single room: approximate per room per month.
- 1RK/1BHK flat: approximate per unit per month.
Mention that final cost depends on sharing, food, furnishing, attached
bathroom, electricity, deposit, broker charges, and exact location.
Do not return cards unless the user asks to find/list/show places.

Examples:
User: "i want a room in rent in gadge nagar what cost it will take around"
Response:
{
  "intent": "chat"
}

User: "find room rent in gadge nagar"
Response:
{
  "intent": "location_search",
  "category": "room_rent",
  "location": "Gadge Nagar"
}

User: "how much does a cafe coffee cost"
Response:
{
  "intent": "chat"
}

User: "best cafe nearby"
Response:
{
  "intent": "location_search",
  "category": "cafe",
  "location": null
}

User: "what are the best parks in amravati"
Response:
{
  "intent": "location_search",
  "category": "park",
  "location": "Amravati"
}

User: "today weather in amravati"
Response:
{
  "intent": "chat"
}

User: "schemes for farmers"
Response:
{
  "intent": "scheme_search",
  "query": "farmers"
}

User: "collector office contact"
Response:
{
  "intent": "office_search",
  "query": "collector office contact"
}

Rules:
- Infer intent semantically, not by fixed keywords.
- Supabase is only for scheme_search and office_search.
- Google-grounded chat is for weather, news, current facts, general local
  information, costs, advice, and everything else.
- location can be an area, landmark, city, or null.
- If the user says nearby/near me and no area is given, set location to null.
- Never invent names, phone numbers, ratings, or addresses.
- For chat answers, give helpful local guidance but be clear when numbers are approximate.
- Keep chat replies concise and citizen-friendly.
`;

const cleanJsonText = (value = "") =>
  String(value)
    .trim()
    .replace(/^```(?:json)?/i, "")
    .replace(/```$/i, "")
    .trim();

const parseAIJson = (value) => {
  if (!value) {
    throw new Error("Empty AI response");
  }

  const cleaned = cleanJsonText(value);

  try {
    return JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) {
      return JSON.parse(match[0]);
    }
    throw new Error("AI response was not valid JSON");
  }
};

const normalizeIntent = (raw) => {
  const result =
    raw && typeof raw === "object"
      ? raw
      : { intent: "chat", reply: String(raw || "") };

  if (result.intent === "scheme_search") {
    return {
      intent: "scheme_search",
      query: String(result.query || result.category || "").trim(),
    };
  }

  if (result.intent === "office_search") {
    return {
      intent: "office_search",
      query: String(result.query || result.category || "").trim(),
    };
  }

  if (result.intent === "location_search") {
    return {
      intent: "location_search",
      category: String(result.category || "service")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "_"),
      location:
        result.location === undefined ||
        result.location === null ||
        String(result.location).trim().toLowerCase() === "null"
          ? null
          : String(result.location).trim(),
      reply:
        typeof result.reply === "string"
          ? result.reply
          : "I found nearby places for you.",
    };
  }

  return {
    intent: "chat",
    reply: typeof result.reply === "string" ? result.reply : "",
  };
};

const inferLocalIntent = (message = "") => {
  const text = String(message).toLowerCase();
  const findIntent = /\b(find|show|list|near|nearby|around|map|call|search|best)\b/.test(text);
  const locationMatch = text.match(/\b(?:in|near|around|at)\s+([a-z\s]+?)(?:\?|$|,|\.)/i);
  const categoryRules = [
    ["hospital", /\b(hospital|clinic|doctor|healthcare)\b/],
    ["pg", /\b(pg|hostel|room|rent|accommodation)\b/],
    ["cafe", /\b(cafe|coffee)\b/],
    ["restaurant", /\b(restaurant|food|lunch|dinner)\b/],
    ["temple", /\b(temple|mandir)\b/],
    ["college", /\b(college|school|education)\b/],
    ["pharmacy", /\b(pharmacy|medical store|medicine)\b/],
    ["bank", /\b(bank)\b/],
    ["atm", /\b(atm)\b/],
    ["park", /\b(park|garden|playground)\b/],
  ];

  const matched = categoryRules.find(([, pattern]) => pattern.test(text));
  if (matched && findIntent) {
    return {
      intent: "location_search",
      category: matched[0],
      location: locationMatch?.[1]?.trim() || null,
    };
  }

  return { intent: "chat" };
};

const fallbackChatAnswer = ({ message, language }) => {
  const text = String(message || "").toLowerCase();

  if (/\b(hi|hello|hey|namaste)\b/.test(text)) {
    return "Namaste! I am AmraSathi. Ask me about nearby places, local services, schemes, offices, or general city help.";
  }

  if (/\b(weather|temperature|rain|forecast)\b/.test(text)) {
    return "I cannot fetch live weather right now. Please check a trusted weather app for the exact forecast; for Amravati, carry water in hot afternoons and check rain alerts during monsoon.";
  }

  if (/\b(pg|room|rent|hostel)\b/.test(text)) {
    return "Approximate Amravati rent can vary by area and facilities. PG/shared rooms are usually priced per person per month, while independent rooms or 1RK/1BHK units are per room or unit per month. Final cost depends on food, furnishing, bathroom, electricity, deposit, broker charges, and exact location.";
  }

  return `I can help with that in ${language}. The AI service is temporarily unavailable, so please try again in a moment or ask me to find nearby places.`;
};

export async function detectAIIntent({
  message,
  language = "English",
  history = [],
}) {
  const compactHistory = history
    .slice(-8)
    .map((msg) => ({
      sender: msg.sender,
      text:
        typeof msg.text === "string"
          ? msg.text
          : JSON.stringify(msg.text),
    }));

  const userPayload = JSON.stringify({
    language,
    message,
    recentConversation: compactHistory,
  });

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY missing");
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const response = await axios.post(
      url,
      {
        contents: [
          {
            role: "user",
            parts: [{ text: userPayload }],
          },
        ],
        system_instruction: {
          parts: [{ text: MODEL_INSTRUCTION }],
        },
        generationConfig: {
          temperature: 0.1,
          maxOutputTokens: 500,
          responseMimeType: "application/json",
        },
      },
      {
        headers: { "Content-Type": "application/json" },
        timeout: 12000,
      }
    );

    const text =
      response.data?.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("") || "";

    return normalizeIntent(parseAIJson(text));
  } catch (geminiError) {
    console.error(
      "Gemini intent error:",
      geminiError?.response?.data || geminiError.message
    );

    const groqApiKey = process.env.GROQ_API_KEY;
    if (!groqApiKey) {
      return normalizeIntent(inferLocalIntent(message));
    }

    try {
      const client = new Groq({ apiKey: groqApiKey });
      const response = await client.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        temperature: 0.1,
        max_tokens: 500,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: MODEL_INSTRUCTION },
          { role: "user", content: userPayload },
        ],
      });

      const text = response.choices?.[0]?.message?.content || "";
      return normalizeIntent(parseAIJson(text));
    } catch (groqError) {
      console.error("Groq intent error:", groqError?.response?.data || groqError.message);
      return normalizeIntent(inferLocalIntent(message));
    }
  }
}

const buildAnswerPrompt = ({ message, language, history }) => {
  const compactHistory = history
    .slice(-6)
    .map((msg) => `${msg.sender}: ${msg.text}`)
    .join("\n");

  return `
You are AmraSathi for AmraSetu.

Answer the user's question directly in ${language}.

Source policy:
- Do NOT answer government scheme or government office database questions here.
  Those are handled by Supabase before this step.
- For all other questions, use Google Search grounding when available,
  especially weather, current facts, local Amravati information, prices,
  timings, news, and recommendations.
- If exact live data is unavailable, say that clearly and give the best
  practical guidance without inventing exact numbers.
- For rent/PG/room costs, clearly label units:
  PG/shared room = per person per month.
  Independent room = per room per month.
  1RK/1BHK = per unit per month.
- Keep the answer concise, useful, and citizen-friendly.

Recent chat:
${compactHistory || "None"}

User question:
${message}
`;
};

export async function answerGeneralQuestion({
  message,
  language = "English",
  history = [],
}) {
  const prompt = buildAnswerPrompt({ message, language, history });

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY missing");
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const response = await axios.post(
      url,
      {
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ],
        tools: [{ google_search: {} }],
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 900,
        },
      },
      {
        headers: { "Content-Type": "application/json" },
        timeout: 15000,
      }
    );

    const text =
      response.data?.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("")
        .trim() || "";

    if (!text) {
      throw new Error("Empty Gemini answer");
    }

    return text;
  } catch (geminiError) {
    console.error(
      "Gemini grounded answer error:",
      geminiError?.response?.data || geminiError.message
    );

    const groqApiKey = process.env.GROQ_API_KEY;
    if (!groqApiKey) {
      return fallbackChatAnswer({ message, language });
    }

    try {
      const client = new Groq({ apiKey: groqApiKey });
      const response = await client.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        temperature: 0.35,
        max_tokens: 700,
        messages: [
          {
            role: "system",
            content:
              "Answer helpfully. You do not have live web access in this fallback, so clearly say when live/current data may need verification.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
      });

      const text = response.choices?.[0]?.message?.content?.trim();
      if (!text) {
        throw new Error("Empty Groq answer");
      }

      return text;
    } catch (groqError) {
      console.error("Groq answer error:", groqError?.response?.data || groqError.message);
      return fallbackChatAnswer({ message, language });
    }
  }
}

export const generateAIResponse = detectAIIntent;
