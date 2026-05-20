import * as officeService from "../services/officeService.js";

const sendSuccess = (res, { data, pagination = null, message = "Request successful" }) => {
  return res.status(200).json({
    success: true,
    data,
    pagination,
    message,
  });
};

const sendError = (res, error, statusCode = 500) => {
  return res.status(statusCode).json({
    success: false,
    data: null,
    pagination: null,
    message: error.message || "Something went wrong",
  });
};

export const getOffices = async (req, res) => {
  try {
    const result = await officeService.listOffices(req.query);
    return sendSuccess(res, { ...result, message: "Offices fetched successfully" });
  } catch (error) {
    return sendError(res, error);
  }
};

export const getOffice = async (req, res) => {
  try {
    const data = await officeService.getOfficeById(req.params.id);
    return sendSuccess(res, { data, message: "Office fetched successfully" });
  } catch (error) {
    return sendError(res, error, 404);
  }
};

export const getDepartmentOffices = async (req, res) => {
  try {
    const result = await officeService.listOfficesByDepartment(req.params.departmentId, req.query);
    return sendSuccess(res, { ...result, message: "Department offices fetched successfully" });
  } catch (error) {
    return sendError(res, error);
  }
};

export const searchOffices = async (req, res) => {
  try {
    const result = await officeService.searchOffices(req.query);
    return sendSuccess(res, { ...result, message: "Office search completed successfully" });
  } catch (error) {
    return sendError(res, error);
  }
};

export const getNearbyOffices = async (req, res) => {
  try {
    const result = await officeService.getNearbyOffices(req.query);
    return sendSuccess(res, { ...result, message: "Nearby offices fetched successfully" });
  } catch (error) {
    return sendError(res, error);
  }
};

export const getOfficeDepartments = async (_req, res) => {
  try {
    const data = await officeService.listDepartments();
    return sendSuccess(res, { data, message: "Departments fetched successfully" });
  } catch (error) {
    return sendError(res, error);
  }
};
