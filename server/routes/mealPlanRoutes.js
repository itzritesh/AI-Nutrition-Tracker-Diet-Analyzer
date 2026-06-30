import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { generateMealPlan } from "../controllers/mealPlanController.js";

const router = express.Router();

router.get("/", authMiddleware, generateMealPlan);

export default router;