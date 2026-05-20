import { successResponse, errorResponse } from "../utils/apiResponse.js";

export const createResourceController = (service, label) => ({
  list: async (req, res) => {
    try {
      const result = await service.list({ query: req.query, user: req.user });
      return successResponse(res, { message: `${label} fetched successfully`, ...result });
    } catch (error) {
      return errorResponse(res, { message: error.message });
    }
  },

  get: async (req, res) => {
    try {
      const data = await service.getById(req.params.id, { user: req.user });
      return successResponse(res, { message: `${label} details fetched successfully`, data });
    } catch (error) {
      return errorResponse(res, { statusCode: 404, message: error.message });
    }
  },

  create: async (req, res) => {
    try {
      const data = await service.create(req.body, { user: req.user });
      return successResponse(res, { statusCode: 201, message: `${label} created successfully`, data });
    } catch (error) {
      return errorResponse(res, { statusCode: 400, message: error.message });
    }
  },

  update: async (req, res) => {
    try {
      const data = await service.update(req.params.id, req.body, { user: req.user, mine: true });
      return successResponse(res, { message: `${label} updated successfully`, data });
    } catch (error) {
      return errorResponse(res, { statusCode: 400, message: error.message });
    }
  },

  mine: async (req, res) => {
    try {
      const result = await service.list({ query: req.query, user: req.user, mine: true });
      return successResponse(res, { message: `My ${label.toLowerCase()} fetched successfully`, ...result });
    } catch (error) {
      return errorResponse(res, { message: error.message });
    }
  },
});
