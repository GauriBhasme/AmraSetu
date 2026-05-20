import express from "express";
import { userController } from "../controllers/userController.js";
import { verifySupabaseToken } from "../middleware/verifySupabaseToken.js";
import { validateId, validateListQuery } from "../validators/commonValidators.js";

const router = express.Router();

router.use(verifySupabaseToken);
router.get("/me", userController.me);
router.patch("/me", userController.updateMe);
router.get("/", validateListQuery, userController.list);
router.get("/:id", validateId("id"), userController.get);

export default router;
