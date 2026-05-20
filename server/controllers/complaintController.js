import { createResourceController } from "./resourceControllerFactory.js";
import { complaintService } from "../services/complaintService.js";
import { successResponse, errorResponse } from "../utils/apiResponse.js";

export const complaintController = {
  ...createResourceController(complaintService, "Complaints"),

  track: async (req, res) => {
    try {
      const data = await complaintService.getById(req.params.id, { user: req.user });
      return successResponse(res, {
        message: "Complaint tracking fetched successfully",
        data: {
          id: data.id,
          title: data.title,
          status: data.status,
          priority: data.priority,
          notes: data.notes,
          updated_at: data.updated_at,
          created_at: data.created_at,
        },
      });
    } catch (error) {
      return errorResponse(res, { statusCode: 404, message: error.message });
    }
  },
};
