import { detectIntent }
from "../services/intentService.js";

import { extractEntities }
from "../services/entityExtractor.js";

import { searchData }
from "../services/searchService.js";

import { rankResults }
from "../services/rankingService.js";

import { buildContext }
from "../services/contextBuilder.js";

import { generateAIResponse }
from "../services/aiService.js";

export const sendMessage =
async (req, res) => {

   try {

      // ---------------------------------
      // GET USER INPUT
      // ---------------------------------

      const {
         message,
         language,
         userId,
         lat,
         lng,
         history,
      } = req.body;

      // ---------------------------------
      // STEP 1 — DETECT INTENT
      // ---------------------------------

      const intent =
         detectIntent(message);

      // ---------------------------------
      // STEP 2 — EXTRACT ENTITIES
      // ---------------------------------

      const entities =
         extractEntities(message);

      // ---------------------------------
      // STEP 3 — SEARCH DATABASE
      // ---------------------------------

      const rawResults =
         await searchData({
            intent,
            entities,
            userMessage: message,
            lat,
            lng,
         });

      // ---------------------------------
      // STEP 4 — RANK RESULTS
      // ---------------------------------

      const rankedResults =
         rankResults({
            results: rawResults,
            entities,
         });

      // ---------------------------------
      // STEP 5 — BUILD CONTEXT
      // ---------------------------------

      const context =
         buildContext({
            userMessage: message,
            language,
            intent,
            entities,
            rankedResults,
         });

      // ---------------------------------
      // STEP 6 — GENERATE AI REPLY
      // ---------------------------------

      const reply =
         await generateAIResponse({
            context,
            language,
            history: history || [],
         });

      // ---------------------------------
      // STEP 7 — RETURN STRUCTURED RESPONSE
      // ---------------------------------

      res.status(200).json({

         success: true,

         intent,

         entities,

         reply,

         data: rankedResults,

      });

   } catch (error) {

      console.log(error);

      res.status(500).json({

         success: false,

         message:
            "Internal Server Error",

      });
   }
};