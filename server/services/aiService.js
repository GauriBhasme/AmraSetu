import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the Gemini client using process.env for Node.js
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Sends a message to Gemini with system instructions for persona and language
 * @param {string} userMessage - The user's query
 * @param {string} language - English, Hindi, or Marathi
 * @param {Array} history - Previous message history (optional)
 */
export async function generateAIResponse(userMessage, language, history = []) {
  try {
    // Select the model (gemini-1.5-flash is stable, low latency, and highly reliable)
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      // System instructions lock the chatbot into its persona and enforce the selected language
      systemInstruction: `
        You are "AmraSathi", a helpful digital scheme assistant for the AmraSetu portal. 
        Your primary job is to suggest central or state government welfare schemes (such as student scholarships, agricultural inputs, business loans like Stand-Up India).
        
        CRITICAL RULES:
        1. You MUST respond ONLY in the following language: ${language}.
        2. Keep your replies concise, structured, and easy to read for citizens.
        3. If you recommend a scheme, list its key eligibility criteria.
      `,
    });

    // Format the chat history to feed into Gemini's expected message format
    const formattedHistory = history.map(msg => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.text }],
    }));

    // Start chat session
    const chat = model.startChat({
      history: formattedHistory,
    });

    // Send message and return the text output
    const result = await chat.sendMessage(userMessage);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Return a user-friendly fallback error message in the requested language
    if (language === "Hindi") return "माफ़ कीजिये, सर्वर से संपर्क करने में असमर्थ। कृपया पुनः प्रयास करें।";
    if (language === "Marathi") return "क्षमस्व, सर्व्हरशी जोडणी करण्यात अडचण आली आहे. कृपया पुन्हा प्रयत्न करा.";
    return "Sorry, I am having trouble connecting to my servers right now. Please try again.";
  }
}