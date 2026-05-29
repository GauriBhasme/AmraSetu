import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

async function testModel(modelName) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
  
  try {
    const response = await axios.post(
      url,
      {
        contents: [
          {
            role: "user",
            parts: [{ text: "What is the weather today in Amravati?" }],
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
    console.log(`SUCCESS for ${modelName}:`, response.data?.candidates?.[0]?.content?.parts?.[0]?.text?.substring(0, 100));
  } catch (error) {
    console.error(`ERROR for ${modelName}:`, error?.response?.data || error.message);
  }
}

async function run() {
  await testModel("gemini-2.0-flash-lite");
  await testModel("gemini-2.0-flash-lite-001");
  await testModel("gemini-3.1-flash-lite");
  await testModel("gemini-3.5-flash");
}

run();
