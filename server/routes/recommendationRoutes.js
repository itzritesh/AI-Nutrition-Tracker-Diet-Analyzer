import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { getRecommendation } from "../controllers/recommendationController.js";

const router = express.Router();

router.get(
  "/",
  authMiddleware,
  getRecommendation
);

export default router;