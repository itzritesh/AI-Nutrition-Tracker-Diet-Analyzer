import axios from "axios";

export const getNutrition = async (foodName) => {
  try {

    console.log("Searching:", foodName);

    // Search ingredient
    const searchResponse = await axios.get(
      "https://api.spoonacular.com/food/ingredients/search",
      {
        params: {
          query: foodName,
          number: 1,
          apiKey: process.env.SPOONACULAR_API_KEY,
        },
      }
    );

    if (searchResponse.data.results.length === 0) {
      throw new Error("Food not found");
    }

    const ingredientId = searchResponse.data.results[0].id;

    console.log("Ingredient ID:", ingredientId);

    // Get nutrition information
    const nutritionResponse = await axios.get(
      `https://api.spoonacular.com/food/ingredients/${ingredientId}/information`,
      {
        params: {
          amount: 100,
          unit: "g",
          apiKey: process.env.SPOONACULAR_API_KEY,
        },
      }
    );

    const nutrients = nutritionResponse.data.nutrition.nutrients;

    console.log(nutrients);

    const calories =
      nutrients.find((n) => n.name === "Calories")?.amount || 0;

    const protein =
      nutrients.find((n) => n.name === "Protein")?.amount || 0;

    const carbs =
      nutrients.find((n) => n.name === "Carbohydrates")?.amount || 0;

    const fat =
      nutrients.find((n) => n.name === "Fat")?.amount || 0;

    console.log({
      calories,
      protein,
      carbs,
      fat,
    });

    return {
      calories,
      protein,
      carbs,
      fat,
    };

  } catch (error) {

    console.error(error.response?.data || error.message);

    return {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
    };

  }
};