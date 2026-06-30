import express from "express";

import upload from "../middleware/uploadMiddleware.js";

import authMiddleware from "../middleware/authMiddleware.js";

import {

uploadMeal,

getMeals,

deleteMeal

} from "../controllers/mealController.js";

const router = express.Router();

router.post(

"/upload",

authMiddleware,

upload.single("image"),

uploadMeal

);

router.get(

"/",

authMiddleware,

getMeals

);
router.delete(
  "/:id",
  authMiddleware,
  deleteMeal
);

export default router;