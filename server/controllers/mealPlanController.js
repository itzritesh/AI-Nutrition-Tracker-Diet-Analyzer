import Groq from "groq-sdk";
import User from "../models/User.js";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const generateMealPlan = async (req, res) => {
  try {

    const user = await User.findById(req.user._id);

    const prompt = `
You are an expert nutritionist.

Create a 7-day meal plan.

Goal:
${user.goal}

Diet:
${user.dietType}

Allergies:
${user.allergies}

For each day include:

Breakfast

Lunch

Dinner

Snack

Keep it clean and readable.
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
      plan: completion.choices[0].message.content,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};