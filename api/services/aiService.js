import Groq from "groq-sdk";

// -------------------------------------
// INITIALIZE GROQ CLIENT
// -------------------------------------

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

/**
 * Generate grounded AI response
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

  try {

    // -------------------------------------
    // SYSTEM PROMPT
    // -------------------------------------

    const systemPrompt = `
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

    // -------------------------------------
    // FORMAT CHAT HISTORY
    // -------------------------------------

    const formattedHistory =
      history.map((msg) => ({
        role:
          msg.sender === "user"
            ? "user"
            : "assistant",

        content: msg.text,
      }));

    // -------------------------------------
    // FINAL MESSAGES ARRAY
    // -------------------------------------

    const messages = [

      // SYSTEM PROMPT
      {
        role: "system",
        content: systemPrompt,
      },

      // CHAT HISTORY
      ...formattedHistory,

      // CONTEXT AS USER MESSAGE
      {
        role: "user",
        content: context,
      },
    ];

    // -------------------------------------
    // GROQ API CALL
    // -------------------------------------

    const response =
      await client.chat.completions.create({

        model:
          "llama-3.3-70b-versatile",

        messages,

        // lower = less hallucination
        temperature: 0.4,

        max_tokens: 700,
      });

    // -------------------------------------
    // EXTRACT AI REPLY
    // -------------------------------------

    const aiReply =
      response.choices?.[0]
      ?.message?.content
      ||
      "Sorry, no response generated.";

    return aiReply;

  } catch (error) {

    console.error(
      "Groq API Error:",
      error
    );

    // -------------------------------------
    // MULTILINGUAL FALLBACKS
    // -------------------------------------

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
सर्व्हरशी जोडण्यात समस्या येत आहे.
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