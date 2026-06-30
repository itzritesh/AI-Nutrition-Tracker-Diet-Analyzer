import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../services/api";
import { FaRobot } from "react-icons/fa";

function Recommendation() {
  const [recommendation, setRecommendation] = useState("");
  const [loading, setLoading] = useState(true);

  const loadRecommendation = async () => {
    try {
      const res = await API.get("/recommendation");

      setRecommendation(res.data.recommendation);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecommendation();
  }, []);

  return (
    <Layout>

      <div className="ai-page">

        <div className="page-header">

          <FaRobot size={40} color="#2e7d32" />

          <div>

            <h1>AI Meal Recommendation</h1>

            <p>
              Personalized meals generated according to your health goal.
            </p>

          </div>

        </div>

        <div className="ai-card">

          {
            loading ?

            <h2>Generating Recommendation...</h2>

            :

            <pre>{recommendation}</pre>

          }

        </div>

        <button
          className="refresh-btn"
          onClick={loadRecommendation}
        >
          Generate Again
        </button>

      </div>

    </Layout>
  );
}

export default Recommendation;