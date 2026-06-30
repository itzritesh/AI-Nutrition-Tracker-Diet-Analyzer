import { useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";
import { toast } from "react-toastify";

function UploadMeal() {

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImage = (e) => {

    const file = e.target.files[0];

    setImage(file);

    setPreview(URL.createObjectURL(file));

  };

  const uploadMeal = async () => {

    if (!image) {
      return toast.error("Select an image first");
    }

    try {

      setLoading(true);

      const formData = new FormData();

      formData.append("image", image);

      const res = await API.post(
        "/meals/upload",
        formData
      );

      setResult(res.data);

      toast.success("Meal analyzed successfully");

    } catch (error) {

      toast.error("Upload Failed");

    } finally {

      setLoading(false);

    }

  };

  return (

    <Layout>

      <div className="upload-page">

        <h1>Upload Meal</h1>

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
        />

        {
          preview &&
          (
            <img
              src={preview}
              alt="Preview"
              className="preview"
            />
          )
        }

        <button onClick={uploadMeal}>
          {
            loading
              ? "Analyzing..."
              : "Analyze Meal"
          }
        </button>

        {
          result &&
          (
            <div className="nutrition-result">

              <h2>{result.meal.foodName}</h2>

              <p>
                Calories:
                {result.meal.calories}
              </p>

              <p>
                Protein:
                {result.meal.protein} g
              </p>

              <p>
                Carbs:
                {result.meal.carbs} g
              </p>

              <p>
                Fat:
                {result.meal.fat} g
              </p>

            </div>
          )
        }

      </div>

    </Layout>

  );

}

export default UploadMeal;