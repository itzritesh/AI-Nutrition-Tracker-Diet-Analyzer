import Meal from "../models/Meal.js";

export const getDashboard = async (req, res) => {
  try {

    const today = new Date();
    today.setHours(23,59,59,999);

    const startDate = new Date();
    startDate.setDate(today.getDate() - 6);
    startDate.setHours(0,0,0,0);

    const meals = await Meal.find({
      user: req.user._id,
      createdAt: {
        $gte: startDate,
        $lte: today
      }
    });

    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    const weeklyCalories = Array(7).fill(0);

    meals.forEach(meal => {

      totalCalories += meal.calories;
      totalProtein += meal.protein;
      totalCarbs += meal.carbs;
      totalFat += meal.fat;

      const mealDate = new Date(meal.createdAt);

      const diff = Math.floor(
        (mealDate - startDate) /
        (1000 * 60 * 60 * 24)
      );

      if (diff >= 0 && diff < 7) {
        weeklyCalories[diff] += meal.calories;
      }

    });

    res.json({

  success: true,

  totalCalories,

  totalProtein,

  totalCarbs,

  totalFat,

  weeklyCalories,

  dailyGoals: {

    calories: 2500,

    protein: 150,

    carbs: 250,

    fat: 70

  },

  meals

});

  }

  catch(error){

    res.status(500).json({

      success:false,

      message:error.message

    });

  }

};