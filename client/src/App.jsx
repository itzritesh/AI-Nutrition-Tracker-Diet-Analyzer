import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import UploadMeal from "./pages/UploadMeal";
import MealHistory from "./pages/MealHistory";
import Recommendation from "./pages/Recommendation";
import WeeklyAnalysis from "./pages/WeeklyAnalysis";
import MealPlan from "./pages/MealPlan";
import RecipeSuggestion from "./pages/RecipeSuggestion";
import NutritionInsights from "./pages/NutritionInsights";
import BarcodeScanner from "./pages/BarcodeScanner";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/upload" element={<UploadMeal />} />

        <Route path="/history" element={<MealHistory />} />

        <Route path="/recommendation" element={<Recommendation />} />

        <Route path="/analysis" element={<WeeklyAnalysis />} />

        <Route path="/meal-plan" element={<MealPlan />} />

        <Route path="/recipes" element={<RecipeSuggestion />} />

        <Route path="/insights" element={<NutritionInsights />} />
        <Route
  path="/barcode"
  element={<BarcodeScanner />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;