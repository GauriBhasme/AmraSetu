import { createResourceController } from "./resourceControllerFactory.js";
import { userService } from "../services/userService.js";
import { successResponse, errorResponse } from "../utils/apiResponse.js";

export const userController = {
  ...createResourceController(userService, "Users"),

  me: async (req, res) => {
    try {
      const data = await userService.getById(req.user.id);
      return successResponse(res, { message: "Profile fetched successfully", data });
    } catch (error) {
      return errorResponse(res, { statusCode: 404, message: error.message });
    }
  },

  updateMe: async (req, res) => {
    try {
      const data = await userService.update(req.user.id, req.body);
      return successResponse(res, { message: "Profile updated successfully", data });
    } catch (error) {
      return errorResponse(res, { statusCode: 400, message: error.message });
    }
  },
};
