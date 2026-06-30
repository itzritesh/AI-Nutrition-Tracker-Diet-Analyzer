import Meal from "../models/Meal.js";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const getInsights = async (req, res) => {
  try {

    const meals = await Meal.find({
      user: req.user._id
    });

    if (meals.length === 0) {
      return res.json({
        success: true,
        insights:
          "No meals found. Start logging meals to receive personalized nutrition insights."
      });
    }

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
You are a certified nutritionist.

Analyze this nutrition summary.

Calories: ${calories}
Protein: ${protein}
Carbs: ${carbs}
Fat: ${fat}

Generate:

1. Strengths
2. Weaknesses
3. Missing nutrients
4. Hydration advice
5. Exercise recommendation
6. Foods to add
7. Foods to reduce

Keep the response under 200 words.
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
      insights: completion.choices[0].message.content,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};