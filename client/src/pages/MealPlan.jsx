import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../services/api";

function MealPlan() {

  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(true);

  const loadPlan = async () => {

    try {

      const res = await API.get("/meal-plan");

      setPlan(res.data.plan);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    loadPlan();

  }, []);

  return (

    <Layout>

      <h1>🍽 AI Meal Plan</h1>

      <div className="meal-plan-card">

        {

          loading ?

          <h2>Generating Meal Plan...</h2>

          :

          <pre>{plan}</pre>

        }

      </div>

      <button
        className="refresh-btn"
        onClick={loadPlan}
      >
        Generate New Plan
      </button>

    </Layout>

  );

}

export default MealPlan;