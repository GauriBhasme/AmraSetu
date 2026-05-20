import { createResourceController } from "./resourceControllerFactory.js";
import { schemeService, listActiveSchemes, listSchemesByCategory } from "../services/schemeService.js";
import { successResponse, errorResponse } from "../utils/apiResponse.js";

export const schemeController = {
  ...createResourceController(schemeService, "Schemes"),

  active: async (req, res) => {
    try {
      const result = await listActiveSchemes(req.query);
      return successResponse(res, { message: "Active schemes fetched successfully", ...result });
    } catch (error) {
      return errorResponse(res, { message: error.message });
    }
  },

  byCategory: async (req, res) => {
    try {
      const result = await listSchemesByCategory(req.params.category, req.query);
      return successResponse(res, { message: "Category schemes fetched successfully", ...result });
    } catch (error) {
      return errorResponse(res, { message: error.message });
    }
  },
};
