import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../services/api";
import { FaLightbulb } from "react-icons/fa";

function NutritionInsights() {

  const [insights, setInsights] = useState("");
  const [loading, setLoading] = useState(true);

  const loadInsights = async () => {

    try {

      const res = await API.get("/insights");

      setInsights(res.data.insights);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    loadInsights();

  }, []);

  return (

    <Layout>

      <div className="insight-page">

        <div className="page-header">

          <FaLightbulb
            size={40}
            color="#ff9800"
          />

          <div>

            <h1>Nutrition Insights</h1>

            <p>
              AI analyzes your eating habits and provides personalized health advice.
            </p>

          </div>

        </div>

        <div className="insight-card">

          {

            loading ?

            <h2>Analyzing your nutrition...</h2>

            :

            <pre>{insights}</pre>

          }

        </div>

        <button
          className="refresh-btn"
          onClick={loadInsights}
        >
          Refresh Analysis
        </button>

      </div>

    </Layout>

  );

}

export default NutritionInsights;