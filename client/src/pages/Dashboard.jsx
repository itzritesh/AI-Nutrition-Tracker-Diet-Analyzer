import { useEffect, useState } from "react";
import API from "../services/api";
import StatsCard from "../components/StatsCard";
import NutritionChart from "../components/NutritionChart";
import Layout from "../components/Layout";
function Dashboard() {

  const [data, setData] = useState(null);

  const fetchDashboard = async () => {

    try {

      const res = await API.get("/dashboard");

      setData(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchDashboard();

  }, []);

  if (!data) {

    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  }

  return (
     <Layout>

    <div className="dashboard">

      <h1>Dashboard</h1>
      <div className="welcome-card">

<h1>

Welcome 👋

</h1>

<p>

Track your nutrition and stay healthy.

</p>

</div>

      <div className="stats-grid">

        <StatsCard

          title="Calories"

          value={data.totalCalories}

          unit="kcal"

        />

        <StatsCard

          title="Protein"

          value={data.totalProtein}

          unit="g"

        />

        <StatsCard

          title="Carbs"

          value={data.totalCarbs}

          unit="g"

        />

        <StatsCard

          title="Fat"

          value={data.totalFat}

          unit="g"

        />

      </div>

      <h2>Today's Meals</h2>
      <NutritionChart

calories={data.totalCalories}

protein={data.totalProtein}

carbs={data.totalCarbs}

fat={data.totalFat}

weeklyCalories={data.weeklyCalories}

/>

      {

        data.meals.length === 0 ?

        (

          <p>No meals uploaded today.</p>

        ) :

        (

          data.meals.map(meal => (

            <div key={meal._id} className="meal-item">

              <h3>{meal.foodName}</h3>

              <p>

                {meal.calories} kcal

              </p>

            </div>

          ))

        )

      }

    </div>
    </Layout>

  );

}

export default Dashboard;