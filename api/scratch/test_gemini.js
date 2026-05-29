import dotenv from "dotenv";
import axios from "axios";

dotenv.config({ path: "../.env" });

const apiKey = process.env.GEMINI_API_KEY;
console.log("Using API Key:", apiKey ? `${apiKey.substring(0, 5)}...` : "None");

async function testGrounding(language) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`;
  
  const prompt = `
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

User question:
What is the weather today in Amravati?
`;

  try {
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
    console.log(`\n--- SUCCESS FOR ${language} ---`);
    console.log(response.data?.candidates?.[0]?.content?.parts?.[0]?.text);
  } catch (error) {
    console.error(`\n--- ERROR FOR ${language} ---`, error?.response?.data || error.message);
  }
}

async function runAll() {
  await testGrounding("Hindi");
  await testGrounding("Marathi");
  await testGrounding("English");
}

runAll();
