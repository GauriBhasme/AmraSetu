import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config({ path: "../.env" });

const groqApiKey = process.env.GROQ_API_KEY;
console.log("Using Groq API Key:", groqApiKey ? `${groqApiKey.substring(0, 5)}...` : "None");

async function testGroqFallback(language) {
  const userQuestion = "What is the weather today in Amravati?";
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

Recent chat:
None

User question:
${userQuestion}
`;

  try {
    const client = new Groq({ apiKey: groqApiKey });
    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.35,
      max_tokens: 700,
      messages: [
        {
          role: "system",
          content: `Answer helpfully and directly in the requested language (${language}). You do not have live web access in this fallback, so clearly say when live/current data may need verification.`,
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    console.log(`\n--- GROQ RESPONSE FOR ${language} ---`);
    console.log(response.choices?.[0]?.message?.content);
  } catch (error) {
    console.error(`\n--- GROQ ERROR FOR ${language} ---`, error.message);
  }
}

async function runAll() {
  await testGroqFallback("Hindi");
  await testGroqFallback("Marathi");
  await testGroqFallback("English");
}

runAll();
