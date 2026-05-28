import express from "express";
import { nearby, search, directions, reverse, navigation } from "../controller/geocontroller.js";

const router = express.Router();

router.get("/test", (req, res) => {
  res.json({
    message: "Geo route working"
  });
});

router.get("/places", nearby);
router.get("/search", search);
router.get("/route", directions);
router.get("/navigation", navigation);
router.get("/reverse", reverse);

export default router;