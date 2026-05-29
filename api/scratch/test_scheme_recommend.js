import dotenv from "dotenv";
import axios from "axios";
import { supabaseAdmin } from "../config/supabase.js";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
console.log("Using API Key:", apiKey ? `${apiKey.substring(0, 5)}...` : "None");

async function testSchemeRecommend() {
  try {
    const { data: schemes, error } = await supabaseAdmin.from("schemes").select("*");
    if (error) throw error;

    const schemesDataStr = schemes.map(s => {
      return `Scheme Name: ${s["Scheme Name"]}
Category: ${s["Assigned Category"]}
Eligibility: ${s["Eligibility Criteria"]}
Benefits: ${s["Benefits of Scheme"]}
Process: ${s["Application Process"]}
Link: ${s["Official Website Link"]}\n---`;
    }).join("\n");

    const userQuestion = "I want a government scheme for my mother give me some suggestions.";
    const language = "English";

    const prompt = `
You are AmraSathi for AmraSetu, a helpful government schemes assistant.

Based ON ONLY the government schemes database below, suggest the most relevant schemes for the user. Do NOT invent any schemes or details. If no scheme is relevant, clearly state that but mention the closest options or general guidance.

Answer the user's question directly in the requested language: ${language}.

Database of Available Schemes:
${schemesDataStr}

User question:
${userQuestion}
`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`;
    
    const response = await axios.post(
      url,
      {
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ],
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

    console.log("AI RECOMMENDATION:");
    console.log(response.data?.candidates?.[0]?.content?.parts?.[0]?.text);
  } catch (error) {
    console.error("ERROR:", error?.response?.data || error.message);
  }
}

testSchemeRecommend();
