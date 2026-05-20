import express from "express";
import {
  getDepartmentOffices,
  getNearbyOffices,
  getOffice,
  getOfficeDepartments,
  getOffices,
  searchOffices,
} from "../controllers/officeController.js";
import {
  validateNearbyQuery,
  validatePagination,
  validateUuidParam,
} from "../middleware/validation.js";

const router = express.Router();

router.get("/", validatePagination, getOffices);
router.get("/search", validatePagination, searchOffices);
router.get("/nearby", validateNearbyQuery, getNearbyOffices);
router.get("/departments", getOfficeDepartments);
router.get(
  "/department/:departmentId",
  validateUuidParam("departmentId"),
  validatePagination,
  getDepartmentOffices
);
router.get("/:id", validateUuidParam("id"), getOffice);

export default router;
