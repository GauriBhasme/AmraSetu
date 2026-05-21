import { generateAIResponse } from '../services/aiService.js';
export const sendMessage = async (req, res) => {
   console.log("Chat Route Hit");
   try {
      const { message, language } = req.body;
      const reply =
         await generateAIResponse(message, language);

      res.status(200).json({
         reply,
      });
      // 1. detect intent

      // 2. search relevant data

      // 3. generate recommendation

      // 4. create AI prompt

      // 5. send to Gemini

      // 6. return response

   } catch (error) {
      console.log(error);
   }
}