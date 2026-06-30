import "dotenv/config";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const generateMealRecommendation = async (user, meals) => {
  try {
    const mealHistory = meals
      .map(
        (meal) =>
          `${meal.foodName} - Calories: ${meal.calories}, Protein: ${meal.protein}g, Carbs: ${meal.carbs}g, Fat: ${meal.fat}g`
      )
      .join("\n");

    const prompt = `
You are an expert nutritionist.

User Goal:
${user.goal}

Meal History:
${mealHistory}

Generate:

1. Breakfast
2. Lunch
3. Dinner
4. Snack

Also provide:

- Daily calorie advice
- Nutrition insights
- Foods to avoid
- Healthier alternatives

Return the response in Markdown format.
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    return completion.choices[0].message.content;

  } catch (error) {
    console.error(error);
    throw error;
  }
};
export const generateWeeklyAnalysis = async (meals) => {

  const mealHistory = meals
    .map(
      meal =>
        `${meal.foodName}
Calories:${meal.calories}
Protein:${meal.protein}
Carbs:${meal.carbs}
Fat:${meal.fat}`
    )
    .join("\n\n");

  const prompt = `

You are an expert nutritionist.

Analyze these meals.

${mealHistory}

Return:

1. Health Score (out of 10)

2. Weekly Summary

3. Nutritional Deficiencies

4. Foods to Increase

5. Foods to Avoid

6. Tips

Return in markdown.

`;

  const completion = await groq.chat.completions.create({

    model: "llama-3.3-70b-versatile",

    messages: [
      {
        role: "user",
        content: prompt
      }
    ],

    temperature: 0.5,

    max_tokens: 1200

  });

  return completion.choices[0].message.content;

};
export const generateMealPlan = async (user) => {

  const prompt = `
You are a certified nutritionist.

Create a 7-day meal plan.

User Goal:
${user.goal}

Daily Calorie Goal:
${user.calorieGoal}

Requirements:

1. Monday to Sunday
2. Breakfast
3. Lunch
4. Snack
5. Dinner
6. Estimated Calories
7. Protein Rich Foods
8. Indian foods whenever possible
9. Budget friendly
10. Healthy

Return the result in markdown format.
`;

  const completion = await groq.chat.completions.create({

    model: "llama-3.3-70b-versatile",

    messages: [
      {
        role: "user",
        content: prompt
      }
    ],

    temperature: 0.7,

    max_tokens: 1800

  });

  return completion.choices[0].message.content;

};
export const getRecipeSuggestion = async (query) => {

  const prompt = `
You are a professional nutritionist and chef.

User Request:
${query}

Provide:

1. Best Recipe
2. Ingredients
3. Cooking Steps
4. Calories
5. Protein
6. Carbs
7. Fat
8. Healthier Ingredient Substitutions
9. Suitable Diet (Weight Loss / Muscle Gain / General Health)

Return everything in clean Markdown.
`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: prompt
      }
    ],
    temperature: 0.7,
    max_tokens: 1800
  });

  return completion.choices[0].message.content;
};
export const generateNutritionInsights = async (meals) => {

  const mealHistory = meals
    .map(
      meal =>
        `${meal.foodName}
Calories: ${meal.calories}
Protein: ${meal.protein}
Carbs: ${meal.carbs}
Fat: ${meal.fat}`
    )
    .join("\n\n");

  const prompt = `
You are an expert nutritionist.

Analyze today's meals.

${mealHistory}

Return:

1. Nutrition Score (out of 10)
2. Calories Analysis
3. Protein Analysis
4. Carbs Analysis
5. Fat Analysis
6. Possible Micronutrient Deficiencies
7. Hydration Advice
8. Three Actionable Tips

Return the answer in clean Markdown.
`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: prompt
      }
    ],
    temperature: 0.5,
    max_tokens: 1200
  });

  return completion.choices[0].message.content;
};