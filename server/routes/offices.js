import express from "express";
import { listOffices } from "../controller/offices.js";

const router = express.Router();

// GET /api/offices -> list all offices
router.get("/", listOffices);

export default router;
