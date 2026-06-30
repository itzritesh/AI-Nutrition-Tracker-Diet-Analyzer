import { Link, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUpload,
  FaHistory,
  FaRobot,
  FaChartBar,
  FaUtensils,
  FaBookOpen,
  FaLightbulb,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="sidebar">

      <h2>🥗 AI Nutrition</h2>

      <Link to="/dashboard">
        <FaHome /> Dashboard
      </Link>

      <Link to="/upload">
        <FaUpload /> Upload Meal
      </Link>

      <Link to="/history">
        <FaHistory /> Meal History
      </Link>

      <Link to="/recommendation">
        <FaRobot /> AI Recommendation
      </Link>

      <Link to="/analysis">
        <FaChartBar /> Weekly Analysis
      </Link>

      <Link to="/meal-plan">
        <FaUtensils /> Meal Plan
      </Link>

      <Link to="/recipes">
        <FaBookOpen /> Recipes
      </Link>

      <Link to="/insights">
        <FaLightbulb /> Insights
      </Link>
      <Link to="/barcode">
  📷 Barcode Scanner
</Link>

      <button onClick={logout}>
        <FaSignOutAlt /> Logout
      </button>

    </div>
  );
}

export default Sidebar;