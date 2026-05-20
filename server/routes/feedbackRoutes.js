import express from "express";
import { feedbackController } from "../controllers/feedbackController.js";
import { verifySupabaseToken } from "../middleware/verifySupabaseToken.js";
import { requireFields, validateId, validateListQuery } from "../validators/commonValidators.js";

const router = express.Router();

router.get("/", validateListQuery, feedbackController.list);
router.post("/", verifySupabaseToken, requireFields(["rating", "comment"]), feedbackController.create);
router.get("/:id", validateId("id"), feedbackController.get);
router.patch("/:id", verifySupabaseToken, validateId("id"), feedbackController.update);

export default router;
