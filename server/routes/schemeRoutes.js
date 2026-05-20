import express from "express";
import { schemeController } from "../controllers/schemeController.js";
import { verifySupabaseToken } from "../middleware/verifySupabaseToken.js";
import { requireFields, validateId, validateListQuery } from "../validators/commonValidators.js";

const router = express.Router();

router.get("/", validateListQuery, schemeController.list);
router.get("/active", validateListQuery, schemeController.active);
router.get("/category/:category", validateListQuery, schemeController.byCategory);
router.get("/:id", validateId("id"), schemeController.get);
router.post("/", verifySupabaseToken, requireFields(["title", "description", "department_id"]), schemeController.create);
router.patch("/:id", verifySupabaseToken, validateId("id"), schemeController.update);

export default router;
