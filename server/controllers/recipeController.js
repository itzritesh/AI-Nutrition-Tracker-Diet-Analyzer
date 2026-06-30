import Groq from "groq-sdk";
import User from "../models/User.js";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const getRecipes = async (req, res) => {
  try {

    const user = await User.findById(req.user._id);

    const prompt = `
You are a professional chef and nutritionist.

Generate 5 healthy recipes.

User Goal:
${user.goal}

Diet:
${user.dietType}

Allergies:
${user.allergies}

For every recipe provide:

Recipe Name

Preparation Time

Ingredients

Cooking Steps

Calories

Protein

Carbs

Fat

Keep the response clean and readable.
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
      recipes: completion.choices[0].message.content,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};