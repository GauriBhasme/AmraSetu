import express from "express";
import { getAllOffices } from "../controller/offices.js";

const router = express.Router();

router.get("/", getAllOffices);

export default router;