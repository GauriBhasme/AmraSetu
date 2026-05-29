// Transport Routes for AmraSetu API
import express from "express";
import { searchTransport } from "../controller/transportController.js";

const router = express.Router();

// Route: GET /api/transport/search
router.get("/search", searchTransport);

export default router;
