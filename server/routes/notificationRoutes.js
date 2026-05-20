import express from "express";
import { notificationController } from "../controllers/notificationController.js";
import { verifySupabaseToken } from "../middleware/verifySupabaseToken.js";
import { validateId, validateListQuery } from "../validators/commonValidators.js";

const router = express.Router();

router.use(verifySupabaseToken);
router.get("/", validateListQuery, notificationController.mine);
router.get("/:id", validateId("id"), notificationController.get);
router.patch("/:id", validateId("id"), notificationController.update);

export default router;
