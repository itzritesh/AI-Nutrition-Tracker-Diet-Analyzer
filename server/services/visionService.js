import axios from "axios";
import fs from "fs";

export const detectFood = async (imagePath) => {
  try {

    const image = fs.readFileSync(imagePath);

    const base64 = image.toString("base64");

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "meta-llama/llama-4-scout-17b-16e-instruct",

        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
               text:
`Identify the MAIN food ingredient or dish.

Rules:
- Return ONLY ONE simple food name.
- Do not use "and".
- Do not list multiple foods.
- Use words that exist in food databases.

Examples:
Burger
Pizza
French Fries
Apple
Banana
Rice
Chicken
Paneer
Pasta`,
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:image/jpeg;base64,${base64}`,
                },
              },
            ],
          },
        ],

        temperature: 0.2,

        max_tokens: 30,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    let food = response.data.choices[0].message.content.trim();

  // Remove punctuation
  food = food.replace(/[^\w\s]/gi, "");

   // Convert multiple spaces to one
  food = food.replace(/\s+/g, " ");

return food;

  } catch (error) {

    console.log(error.response?.data || error.message);

    throw new Error("Unable to identify food");

  }
};