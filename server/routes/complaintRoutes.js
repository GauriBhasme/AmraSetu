import express from "express";
import { complaintController } from "../controllers/complaintController.js";
import { verifySupabaseToken } from "../middleware/verifySupabaseToken.js";
import { requireFields, validateId, validateListQuery } from "../validators/commonValidators.js";

const router = express.Router();

router.use(verifySupabaseToken);
router.get("/", validateListQuery, complaintController.list);
router.get("/my-complaints", validateListQuery, complaintController.mine);
router.get("/:id/track", validateId("id"), complaintController.track);
router.get("/:id", validateId("id"), complaintController.get);
router.post("/", requireFields(["title", "description", "department_id"]), complaintController.create);
router.patch("/:id", validateId("id"), complaintController.update);

export default router;
