import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

async function testSingle() {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
  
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
    console.log("SUCCESS:", response.data?.candidates?.[0]?.content?.parts?.[0]?.text);
  } catch (error) {
    console.error("ERROR:", error?.response?.data || error.message);
  }
}

testSingle();
