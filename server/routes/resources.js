import express from "express";
import {
  createResource,
  deleteResource,
  getResource,
  listResources,
  updateResource,
} from "../controller/resources.js";
import { verifyRole, verifySupabaseToken } from "../middleware/verifySupabaseToken.js";

const router = express.Router();

router.use(verifySupabaseToken);

router.get("/:resource", listResources);
router.get("/:resource/:id", getResource);
router.post("/:resource", verifyRole(["user", "verified_user", "admin"]), createResource);
router.patch("/:resource/:id", verifyRole(["user", "verified_user", "admin"]), updateResource);
router.delete("/:resource/:id", verifyRole(["admin"]), deleteResource);

export default router;
