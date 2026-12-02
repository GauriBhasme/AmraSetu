import dotenv from "dotenv";
dotenv.config();
process.env.LANGFUSE_DEBUG = "true";

import "../services/langfuse.js";

import { detectAIIntent, answerSchemeQuery, answerGeneralQuestion, langfuse } from "../services/aiService.js";

async function runTests() {
  console.log("=== STARTING AI SERVICE INTEGRATION TESTS ===");

  // Test 1: Intent Detection
  try {
    console.log("\n--- TEST 1: Intent Detection for scheme ---");
    const intentResult = await detectAIIntent({
      message: "I want a government scheme for my mother give me some suggestions.",
      language: "English",
    });
    console.log("Intent Result:", JSON.stringify(intentResult, null, 2));
  } catch (err) {
    console.error("Test 1 failed:", err.message);
  }

  // Test 2: Scheme recommendation from DB
  try {
    console.log("\n--- TEST 2: Scheme recommendation from DB ---");
    const reply = await answerSchemeQuery({
      message: "I want a government scheme for my mother give me some suggestions.",
      language: "English",
      history: [],
    });
    console.log("Scheme Recommendation Reply:");
    console.log(reply);
  } catch (err) {
    console.error("Test 2 failed:", err.message);
  }

  // Test 3: Language check - Marathi Scheme suggestion
  try {
    console.log("\n--- TEST 3: Marathi Scheme suggestion ---");
    const reply = await answerSchemeQuery({
      message: "मला माझ्या आईसाठी सरकारी योजना सुचवा.",
      language: "Marathi",
      history: [],
    });
    console.log("Marathi Reply:");
    console.log(reply);
  } catch (err) {
    console.error("Test 3 failed:", err.message);
  }

  // Test 4: Web grounding fallback (asking something not in DB)
  try {
    console.log("\n--- TEST 4: General query with web search grounding ---");
    const reply = await answerGeneralQuestion({
      message: "Who is the current Chief Minister of Maharashtra in 2026?",
      language: "English",
      history: [],
    });
    console.log("General Grounded Reply:");
    console.log(reply);
  } catch (err) {
    console.error("Test 4 failed:", err.message);
  }

  console.log("\n=== TESTS COMPLETE ===");
  await langfuse.shutdownAsync();
}

runTests();
