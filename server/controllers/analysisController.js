import Meal from "../models/Meal.js";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const weeklyAnalysis = async (req, res) => {
  try {

    const meals = await Meal.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    let calories = 0;
    let protein = 0;
    let carbs = 0;
    let fat = 0;

    meals.forEach((meal) => {
      calories += meal.calories;
      protein += meal.protein;
      carbs += meal.carbs;
      fat += meal.fat;
    });

    const prompt = `
Analyze this nutrition summary.

Calories: ${calories}
Protein: ${protein}
Carbs: ${carbs}
Fat: ${fat}

Give:
1. Strengths
2. Weaknesses
3. Improvement Tips

Maximum 150 words.
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    res.json({
      success: true,
      totalCalories: calories,
      totalProtein: protein,
      totalCarbs: carbs,
      totalFat: fat,
      analysis: completion.choices[0].message.content,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};