import express from "express";
import {
  createResource,
  deleteResource,
  getResource,
  listResources,
  updateResource,
} from "../controller/resources.js";
import { verifyRole, verifySupabaseToken, optionalSupabaseToken } from "../middleware/verifySupabaseToken.js";

const router = express.Router();

//router.use(verifySupabaseToken);

router.get("/:resource", optionalSupabaseToken, listResources);
router.get("/:resource/:id", optionalSupabaseToken, getResource);
router.post("/:resource", verifySupabaseToken, verifyRole(["user", "verified_user", "admin"]), createResource);
router.patch("/:resource/:id", verifySupabaseToken, verifyRole(["user", "verified_user", "admin"]), updateResource);
router.delete("/:resource/:id", verifySupabaseToken, verifyRole(["admin"]), deleteResource);

export default router;

