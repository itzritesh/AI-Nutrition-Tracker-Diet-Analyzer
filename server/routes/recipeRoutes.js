import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { getRecipes } from "../controllers/recipeController.js";

const router = express.Router();

router.get("/", authMiddleware, getRecipes);

export default router;