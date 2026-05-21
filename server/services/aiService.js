import { GoogleGenerativeAI }
from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

export const generateAIResponse =
async (message, language) => {

  const model =
    genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

  const prompt = `
  Reply in ${language} language.

  User Query:
  ${message}
  `;

  const result =
    await model.generateContent(prompt);

  return result.response.text();
};