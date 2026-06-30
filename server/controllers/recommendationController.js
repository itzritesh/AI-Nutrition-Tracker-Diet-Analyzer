import Meal from "../models/Meal.js";
import User from "../models/User.js";
import { generateMealRecommendation } from "../services/groqService.js";

export const getRecommendation = async (req, res) => {
  try {

    const user = await User.findById(req.user._id);

    const meals = await Meal.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    const recommendation = await generateMealRecommendation(user, meals);

    res.json({
      success: true,
      recommendation,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};