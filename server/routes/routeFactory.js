import express from "express";
import { verifySupabaseToken } from "../middleware/verifySupabaseToken.js";
import { requireFields, validateId, validateListQuery } from "../validators/commonValidators.js";

export const createResourceRouter = (controller, options = {}) => {
  const router = express.Router();

  if (options.publicList) router.get("/", validateListQuery, controller.list);
  else router.get("/", verifySupabaseToken, validateListQuery, controller.list);

  if (options.mineRoute) router.get(options.mineRoute, verifySupabaseToken, validateListQuery, controller.mine);

  router.get("/:id", validateId("id"), options.publicGet ? controller.get : [verifySupabaseToken, controller.get]);

  if (options.create !== false) {
    router.post("/", verifySupabaseToken, requireFields(options.requiredCreateFields || []), controller.create);
  }

  if (options.update !== false) {
    router.patch("/:id", verifySupabaseToken, validateId("id"), controller.update);
  }

  return router;
};
