import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../services/api";
import { FaUtensils } from "react-icons/fa";

function RecipeSuggestion() {

  const [recipes, setRecipes] = useState("");
  const [loading, setLoading] = useState(true);

  const loadRecipes = async () => {

    try {

      const res = await API.get("/recipes");

      setRecipes(res.data.recipes);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    loadRecipes();

  }, []);

  return (

    <Layout>

      <div className="recipe-page">

        <div className="page-header">

          <FaUtensils size={38} color="#2e7d32" />

          <div>

            <h1>AI Recipe Suggestions</h1>

            <p>
              Personalized recipes based on your health goals.
            </p>

          </div>

        </div>

        <div className="recipe-card">

          {
            loading ?

            <h2>Generating Recipes...</h2>

            :

            <pre>{recipes}</pre>

          }

        </div>

        <button
          className="refresh-btn"
          onClick={loadRecipes}
        >
          Generate New Recipes
        </button>

      </div>

    </Layout>

  );

}

export default RecipeSuggestion;