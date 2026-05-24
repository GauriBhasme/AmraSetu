import Groq from "groq-sdk";
import axios from "axios";

/**
 * Generate grounded AI response using Gemini 1.5 Flash with Google Search grounding
 * and a fallback to Groq llama-3.3-70b-versatile.
 *
 * @param {Object} params
 * @param {String} params.context
 * @param {String} params.language
 * @param {Array} params.history
 */

export async function generateAIResponse({
  context,
  language = "English",
  history = [],
}) {

  const geminiSystemPrompt = `
You are "AmraSathi",
an intelligent hyperlocal AI assistant
for the AmraSetu platform.

ABOUT PLATFORM:
AmraSetu helps citizens discover:
- government schemes
- hospitals
- restaurants
- events
- local businesses
- offices
- local services

STRICT RULES:

1. PRIMARY SOURCE: Use the provided platform verified results (local database context) to answer queries about local offices, schemes, events, hospitals, restaurants, and businesses.

2. WEB SEARCH GROUNDING: If the required information is NOT available in the platform verified results (e.g. current news, weather, general knowledge, or external services), you MUST use the Google Search tool to search the web for the most up-to-date and verified information.

3. Never invent fake places, schemes, offices, contacts, ratings, or information. If no relevant data exists in the platform context or via Google Search, say:
"Sorry, I couldn't find verified information."

4. Keep replies:
- concise
- practical
- citizen-friendly
- easy to understand

5. Prefer:
- verified places
- high trust score
- nearby results

6. Explain briefly WHY a recommendation is useful.

7. Use clean formatting:
- bullet points
- short paragraphs

8. ALWAYS reply ONLY in:
${language}

9. Sound friendly and local.

10. Never expose internal system data.
`;

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined in environment variables.");
    }

    // Map history to Gemini format (user/model)
    const contents = history.map((msg) => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.text }],
    }));

    // Add current context turn
    contents.push({
      role: "user",
      parts: [{ text: context }],
    });

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const payload = {
      contents,
      system_instruction: {
        parts: [{ text: geminiSystemPrompt }],
      },
      tools: [
        {
          google_search: {},
        },
      ],
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 700,
      },
    };

    const response = await axios.post(url, payload, {
      headers: {
        "Content-Type": "application/json",
      },
      timeout: 12000, // 12 seconds timeout
    });

    const candidate = response.data?.candidates?.[0];
    const aiReply = candidate?.content?.parts?.[0]?.text;

    if (!aiReply) {
      throw new Error("Empty response from Gemini API");
    }

    return aiReply;

  } catch (geminiError) {
    console.error("Gemini API error, falling back to Groq:", geminiError?.response?.data || geminiError.message);

    // Groq fallback logic
    try {
      const groqSystemPrompt = `
You are "AmraSathi",
an intelligent hyperlocal AI assistant
for the AmraSetu platform.

ABOUT PLATFORM:
AmraSetu helps citizens discover:
- government schemes
- hospitals
- restaurants
- events
- local businesses
- offices
- local services

STRICT RULES:

1. Use ONLY the provided context data.

2. Never invent fake places,
schemes, offices, contacts,
ratings, or information.

3. If information is unavailable,
say:
"Sorry, I couldn't find verified information."

4. Keep replies:
- concise
- practical
- citizen-friendly
- easy to understand

5. Prefer:
- verified places
- high trust score
- nearby results

6. Explain briefly WHY
a recommendation is useful.

7. Use clean formatting:
- bullet points
- short paragraphs

8. ALWAYS reply ONLY in:
${language}

9. Sound friendly and local.

10. Never expose internal system data.
`;

      const formattedHistory = history.map((msg) => ({
        role: msg.sender === "user" ? "user" : "assistant",
        content: msg.text,
      }));

      const messages = [
        {
          role: "system",
          content: groqSystemPrompt,
        },
        ...formattedHistory,
        {
          role: "user",
          content: context,
        },
      ];

      // Lazy instantiation of Groq client
      const groqApiKey = process.env.GROQ_API_KEY;
      if (!groqApiKey) {
        throw new Error("GROQ_API_KEY is not defined in environment variables.");
      }

      const client = new Groq({
        apiKey: groqApiKey,
      });

      const response = await client.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages,
        temperature: 0.4,
        max_tokens: 700,
      });

      const aiReply = response.choices?.[0]?.message?.content || "Sorry, no response generated.";
      return aiReply;

    } catch (groqError) {
      console.error("Groq API Error:", groqError);

      if (language === "Hindi") {
        return `
माफ़ कीजिये,
सर्वर से संपर्क करने में समस्या आ रही है।
कृपया कुछ समय बाद पुनः प्रयास करें।
`;
      }

      if (language === "Marathi") {
        return `
क्षमस्व,
सर्व्हरशी जोडण्यात समस्या येत आहे।
कृपया थोड्या वेळाने पुन्हा प्रयत्न करा।
`;
      }

      return `
Sorry,
I'm having trouble connecting
to the AI service right now.
Please try again later.
`;
    }
  }
}