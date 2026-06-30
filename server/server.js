import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";

import mealRoutes from "./routes/mealRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js";
import analysisRoutes from "./routes/analysisRoutes.js";    
import mealPlanRoutes from "./routes/mealPlanRoutes.js";
import recipeRoutes from "./routes/recipeRoutes.js";
import insightRoutes from "./routes/insightRoutes.js";
import barcodeRoutes from "./routes/barcodeRoutes.js";
import path from "path";

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
  res.send("AI Nutrition Tracker Backend Running...");
});

app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5023;
app.use("/api/meals", mealRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/recommendation", recommendationRoutes);
app.use("/api/analysis", analysisRoutes);
app.use("/api/meal-plan", mealPlanRoutes);
app.use("/api/recipes", recipeRoutes);
app.use("/api/insights", insightRoutes);
app.use("/api/barcode", barcodeRoutes);
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});