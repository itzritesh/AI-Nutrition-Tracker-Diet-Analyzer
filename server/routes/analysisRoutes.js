import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { weeklyAnalysis } from "../controllers/analysisController.js";

const router = express.Router();

router.get("/", authMiddleware, weeklyAnalysis);

export default router;