import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../services/api";

function WeeklyAnalysis() {

  const [data, setData] = useState(null);

  useEffect(() => {
    loadAnalysis();
  }, []);

  const loadAnalysis = async () => {

    try {

      const res = await API.get("/analysis");

      setData(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  if (!data) {

    return (
      <Layout>
        <h2>Loading...</h2>
      </Layout>
    );

  }

  return (

    <Layout>

      <h1>📊 Weekly Analysis</h1>

      <div className="analysis-grid">

        <div className="stats-card">
          <h3>Calories</h3>
          <h2>{data.totalCalories}</h2>
        </div>

        <div className="stats-card">
          <h3>Protein</h3>
          <h2>{data.totalProtein} g</h2>
        </div>

        <div className="stats-card">
          <h3>Carbs</h3>
          <h2>{data.totalCarbs} g</h2>
        </div>

        <div className="stats-card">
          <h3>Fat</h3>
          <h2>{data.totalFat} g</h2>
        </div>

      </div>

      <div className="analysis-card">

        <h2>🤖 AI Weekly Analysis</h2>

        <pre>{data.analysis}</pre>

      </div>

    </Layout>

  );

}

export default WeeklyAnalysis;