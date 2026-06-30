import { detectFood } from "../services/visionService.js";
import { getNutrition } from "../services/nutritionService.js";
import Meal from "../models/Meal.js";

export const uploadMeal = async (req, res) => {

  try {

    if (!req.file) {

      return res.status(400).json({
        success: false,
        message: "No Image Uploaded"
      });

    }

    const imagePath = req.file.path;

    const detectedFood = await detectFood(imagePath);

    const nutrition = await getNutrition(detectedFood);

    console.log("Nutrition Result:", nutrition);
    const meal = await Meal.create({

      user: req.user._id,

      foodName: detectedFood,

      image: req.file.filename,

      calories: nutrition.calories,

      protein: nutrition.protein,

      carbs: nutrition.carbs,

      fat: nutrition.fat

    });

    res.status(201).json({

      success: true,

      message: "Meal Saved Successfully",

      meal

    });

  }

  catch (error) {

    res.status(500).json({

      success: false,

      message: error.message

    });

  }

};
export const getMeals = async (req, res) => {
  try {

    const {
      search = "",
      mealType = "",
      date = "",
      page = 1,
      limit = 10
    } = req.query;

    const query = {
      user: req.user._id
    };

    // Search by food name
    if (search) {
      query.foodName = {
        $regex: search,
        $options: "i"
      };
    }

    // Filter by meal type
    if (mealType) {
      query.mealType = mealType;
    }

    // Filter by date
    if (date) {

      const start = new Date(date);
      start.setHours(0,0,0,0);

      const end = new Date(date);
      end.setHours(23,59,59,999);

      query.createdAt = {
        $gte:start,
        $lte:end
      };

    }

    const meals = await Meal.find(query)
      .sort({
        createdAt:-1
      })
      .skip((page-1)*limit)
      .limit(Number(limit));

    const total = await Meal.countDocuments(query);

    res.json({

      success:true,

      meals,

      total,

      currentPage:Number(page),

      totalPages:Math.ceil(total/limit)

    });

  }

  catch(error){

    res.status(500).json({

      success:false,

      message:error.message

    });

  }

};
export const deleteMeal = async (req, res) => {
  try {

    const meal = await Meal.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!meal) {
      return res.status(404).json({
        success: false,
        message: "Meal not found"
      });
    }

    await Meal.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Meal deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};